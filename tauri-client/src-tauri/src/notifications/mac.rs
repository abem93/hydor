//! UserNotifications objects stay inside their native callback; only Rust data crosses threads.
use super::{Alive,Click,Completion,Operation,local_path,uuid};
use block2::{RcBlock,DynBlock};
use objc2::{define_class,msg_send,DefinedClass,AnyThread};
use objc2::rc::Retained;
use objc2::runtime::ProtocolObject;
use objc2_foundation::{NSObject,NSObjectProtocol,NSString,NSArray,NSDictionary,NSError};
use objc2_user_notifications::*;
use serde_json::{Value,json};
use std::ptr::NonNull;
use std::sync::atomic::{AtomicBool,Ordering};
const PREFIX:&str="hydor-workstation:";
const PATH:&str="hydor-workstation-path";
const ERROR:&str="The system did not confirm this notification.";
struct Ivars{click:Click,origin:String}
define_class!(
    #[unsafe(super=NSObject)]
    #[ivars=Ivars]
    struct HydorNoticeDelegate;
    unsafe impl NSObjectProtocol for HydorNoticeDelegate{}
    unsafe impl UNUserNotificationCenterDelegate for HydorNoticeDelegate{
        #[unsafe(method(userNotificationCenter:willPresentNotification:withCompletionHandler:))]
        fn present(&self,_center:&UNUserNotificationCenter,_notification:&UNNotification,done:&DynBlock<dyn Fn(UNNotificationPresentationOptions)>){
            done.call((UNNotificationPresentationOptions::Banner|UNNotificationPresentationOptions::List|UNNotificationPresentationOptions::Sound,));
        }
        #[unsafe(method(userNotificationCenter:didReceiveNotificationResponse:withCompletionHandler:))]
        fn clicked(&self,_center:&UNUserNotificationCenter,response:&UNNotificationResponse,done:&DynBlock<dyn Fn()>){
            if &*response.actionIdentifier()==unsafe{UNNotificationDefaultActionIdentifier}{
                let request=response.notification().request();
                if let Some(id)=identifier(&request.identifier().to_string()){
                    let path=content_path(&request.content(),&self.ivars().origin);
                    (self.ivars().click)(id,path);
                }
            }
            done.call(());
        }
    }
);
static INSTALLED:AtomicBool=AtomicBool::new(false);
pub fn install(origin:String,click:Click)->Result<(),String>{
    if INSTALLED.swap(true,Ordering::AcqRel){return Err("Native notifications are already initialized".into());}
    let allocated=HydorNoticeDelegate::alloc().set_ivars(Ivars{origin,click});
    let delegate:Retained<HydorNoticeDelegate>=unsafe{msg_send![super(allocated),init]};
    UNUserNotificationCenter::currentNotificationCenter().setDelegate(Some(ProtocolObject::from_ref(&*delegate)));
    // The framework's delegate property is weak. Retain this one object for the app's lifetime.
    std::mem::forget(delegate);Ok(())
}
fn identifier(value:&str)->Option<String>{let id=value.strip_prefix(PREFIX)?;uuid(id).then(||id.to_owned())}
fn content_path(content:&UNNotificationContent,origin:&str)->Option<String>{
    let value=content.userInfo().objectForKey(&*NSString::from_str(PATH))?;
    let text=value.downcast::<NSString>().ok()?.to_string();local_path(&text,origin)
}
fn status(value:UNAuthorizationStatus)->&'static str{
    if value==UNAuthorizationStatus::Authorized{"authorized"}else if value==UNAuthorizationStatus::Provisional{"provisional"}else if value==UNAuthorizationStatus::NotDetermined{"not-determined"}else{"denied"}
}
fn allowed(value:UNAuthorizationStatus)->bool{value==UNAuthorizationStatus::Authorized||value==UNAuthorizationStatus::Provisional}
fn can_deliver(settings:&UNNotificationSettings)->bool{allowed(settings.authorizationStatus())&&(settings.alertSetting()==UNNotificationSetting::Enabled||settings.notificationCenterSetting()==UNNotificationSetting::Enabled)}
pub fn can_badge(alive:Alive,reply:Completion){
    if !alive(){reply.finish(Err(ERROR.into()));return;}
    UNUserNotificationCenter::currentNotificationCenter().getNotificationSettingsWithCompletionHandler(&RcBlock::new(move|settings:NonNull<UNNotificationSettings>|{
        if !alive(){reply.finish(Err(ERROR.into()));return;}
        let settings=unsafe{settings.as_ref()};reply.finish(Ok(json!({"allowed":allowed(settings.authorizationStatus())&&settings.badgeSetting()==UNNotificationSetting::Enabled})));
    }));
}
fn remove(id:&str){
    let ids=NSArray::from_slice(&[&*NSString::from_str(&format!("{PREFIX}{id}"))]);let center=UNUserNotificationCenter::currentNotificationCenter();
    center.removePendingNotificationRequestsWithIdentifiers(&ids);center.removeDeliveredNotificationsWithIdentifiers(&ids);
}
pub fn dispatch(operation:Operation,origin:String,alive:Alive,reply:Completion){
    if !alive(){reply.finish(Err(ERROR.into()));return;}
    let center=UNUserNotificationCenter::currentNotificationCenter();
    match operation{
        Operation::Window|Operation::Badge(_)=>reply.finish(Err(ERROR.into())),
        Operation::Status=>center.getNotificationSettingsWithCompletionHandler(&RcBlock::new(move|settings:NonNull<UNNotificationSettings>|{
            if !alive(){reply.finish(Err(ERROR.into()));return;}
            reply.finish(Ok(json!({"authorization":status(unsafe{settings.as_ref()}.authorizationStatus()),"delivers":can_deliver(unsafe{settings.as_ref()})})));
        })),
        Operation::Authorize=>center.requestAuthorizationWithOptions_completionHandler(UNAuthorizationOptions::Alert|UNAuthorizationOptions::Sound|UNAuthorizationOptions::Badge,&RcBlock::new(move|granted:objc2::runtime::Bool,error:*mut NSError|{
            if !alive()||!error.is_null(){reply.finish(Err(ERROR.into()));return;}
            reply.finish(Ok(json!({"authorization":if granted.as_bool(){"authorized"}else{"denied"}})));
        })),
        Operation::Remove(id)=>{remove(&id);reply.finish(Ok(json!({"removed":true})));},
        Operation::History=>center.getDeliveredNotificationsWithCompletionHandler(&RcBlock::new(move|items:NonNull<NSArray<UNNotification>>|{
            if !alive(){reply.finish(Err(ERROR.into()));return;}
            let mut result=Vec::<Value>::new();let mut bytes=0;
            for item in unsafe{items.as_ref()}.iter(){
                let request=item.request();let Some(id)=identifier(&request.identifier().to_string())else{continue;};let Some(path)=content_path(&request.content(),&origin)else{continue;};
                bytes+=path.len()+64;if result.len()>=50||bytes>45000{break;}result.push(json!({"id":id,"path":path}));
            }
            reply.finish(Ok(json!({"notifications":result})));
        })),
        Operation::Deliver{id,title,body,path}=>center.getNotificationSettingsWithCompletionHandler(&RcBlock::new(move|settings:NonNull<UNNotificationSettings>|{
            if !alive()||!can_deliver(unsafe{settings.as_ref()}){reply.finish(Err(ERROR.into()));return;}
            let content=UNMutableNotificationContent::new();content.setTitle(&NSString::from_str(&title));content.setBody(&NSString::from_str(&body));content.setSound(Some(&UNNotificationSound::defaultSound()));
            if let Some(path)=&path{
                content.setThreadIdentifier(&NSString::from_str(path));let key=NSString::from_str(PATH);let value=NSString::from_str(path);
                let info=NSDictionary::from_slices(&[&*key],&[&*value]);
                // Erasing NSDictionary generic parameters preserves NSString key/value ownership.
                unsafe{content.setUserInfo(info.cast_unchecked());}
            }
            let request=UNNotificationRequest::requestWithIdentifier_content_trigger(&NSString::from_str(&format!("{PREFIX}{id}")),&content,None);
            let id=id.clone();let alive=alive.clone();let reply=reply.clone();
            UNUserNotificationCenter::currentNotificationCenter().addNotificationRequest_withCompletionHandler(&request,Some(&RcBlock::new(move|error:*mut NSError|{
                if !alive()||!error.is_null(){remove(&id);reply.finish(Err(ERROR.into()));return;}
                reply.finish(Ok(json!({"delivered":true})));
            })));
        })),
    }
}
