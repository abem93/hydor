//! Fixed macOS permission operations, only on the owned backend's private IPC.
use std::process::ChildStdin;
use std::sync::{Arc,Mutex};
#[derive(Clone,Copy,Debug,PartialEq,Eq)]
enum Operation { Inspect, Accessibility, Screen }
fn operation(message:&serde_json::Value,now:u128)->Option<Operation>{
    uuid::Uuid::parse_str(message["id"].as_str()?).ok()?;
    message["generation"].as_u64().filter(|n|*n>0)?;
    let deadline=u128::from(message["expiresAt"].as_u64()?);
    if deadline<now||deadline>now.saturating_add(12500){return None;}
    match (message["what"].as_str(),message.get("which")) {
        (Some("permissions"),None)=>Some(Operation::Inspect),
        (Some("request"),Some(which)) if which=="accessibility"=>Some(Operation::Accessibility),
        (Some("request"),Some(which)) if which=="screen"=>Some(Operation::Screen),
        _=>None,
    }
}
#[cfg(target_os="macos")]
mod mac {
    use super::Operation;
    use core_foundation::{base::TCFType,boolean::CFBoolean,dictionary::{CFDictionary,CFDictionaryRef},string::{CFString,CFStringRef}};
    #[link(name="ApplicationServices",kind="framework")]
    unsafe extern "C" {
        fn AXIsProcessTrusted()->u8;
        fn AXIsProcessTrustedWithOptions(options:CFDictionaryRef)->u8;
        static kAXTrustedCheckOptionPrompt:CFStringRef;
    }
    #[link(name="CoreGraphics",kind="framework")]
    unsafe extern "C" {
        fn CGPreflightScreenCaptureAccess()->bool;
        fn CGRequestScreenCaptureAccess()->bool;
    }
    unsafe fn named_string(name:&'static [u8])->Option<CFString>{
        let address=libc::dlsym(libc::RTLD_DEFAULT,name.as_ptr().cast()) as *const CFStringRef;
        if address.is_null()||(*address).is_null(){None}else{Some(CFString::wrap_under_get_rule(*address))}
    }
    unsafe fn trusted(prompt:bool)->bool{
        let mut pairs=Vec::new();
        let target=named_string(b"kAXTrustedCheckOptionTargetBundleIdentifier\0");
        let all=named_string(b"kAXTrustedCheckTargetAllApplications\0");
        match (target,all){
            (Some(key),Some(value))=>pairs.push((key,value.as_CFType())),
            (None,None)=>{},
            _=>return false,
        }
        if prompt{pairs.push((CFString::wrap_under_get_rule(kAXTrustedCheckOptionPrompt),CFBoolean::true_value().as_CFType()));}
        if pairs.is_empty(){return AXIsProcessTrusted()!=0;}
        let options=CFDictionary::from_CFType_pairs(&pairs);
        AXIsProcessTrustedWithOptions(options.as_concrete_TypeRef())!=0
    }
    fn settings(which:&str){let _=std::process::Command::new("/usr/bin/open").arg(format!("x-apple.systempreferences:com.apple.preference.security?{which}")).status();}
    pub fn perform(op:Operation)->serde_json::Value {unsafe{
        match op {
            Operation::Inspect=>{},
            Operation::Accessibility=>if !trusted(false)&&!trusted(true){settings("Privacy_Accessibility");},
            Operation::Screen=>if !CGPreflightScreenCaptureAccess(){let _=CGRequestScreenCaptureAccess();settings("Privacy_ScreenCapture");},
        }
        // A failed preflight does not distinguish denial from a first request.
        serde_json::json!({"accessibility":trusted(false),"screen":if CGPreflightScreenCaptureAccess(){"granted"}else{"unknown"}})
    }}
}
fn perform(op:Operation,fixture:bool)->Result<serde_json::Value,String>{
    if fixture{return Ok(serde_json::json!({"accessibility":false,"screen":"unknown"}));}
    #[cfg(target_os="macos")] { Ok(mac::perform(op)) }
    #[cfg(not(target_os="macos"))] {let _=op;Err("Mac permissions are unavailable on this platform".into())}
}
pub fn request(app:&tauri::AppHandle,input:Arc<Mutex<ChildStdin>>,message:&serde_json::Value,fixture:bool){
    let now=||std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|d|d.as_millis()).unwrap_or(u128::MAX);
    let Some(op)=operation(message,now()) else{return;};
    let generation=message["generation"].as_u64().unwrap();
    let Some(revision)=crate::computer_control::backend_revision(app,generation) else{return;};
    let id=message["id"].clone();let message=message.clone();let native=app.clone();
    let run=move||{
        let result=if operation(&message,now())==Some(op)&&crate::computer_control::backend_accepts(&native,revision){perform(op,fixture)}else{Err("The permission request expired or its backend changed".into())};
        let reply=match result{Ok(answer)=>serde_json::json!({"type":"mac-permission-reply","id":id,"generation":generation,"ok":true,"answer":answer}),Err(_)=>serde_json::json!({"type":"mac-permission-reply","id":id,"generation":generation,"ok":false})};
        let _=crate::write_reply(&input,&reply);
    };
    // Inspection never prompts and can answer during backend startup. Human requests use the UI thread.
    if op==Operation::Inspect{run();}else{let _=app.run_on_main_thread(run);}
}
#[cfg(test)]
mod tests{
    use super::*;
    #[test]
    fn only_typed_unexpired_private_requests_are_accepted(){
        let mut m=serde_json::json!({"id":uuid::Uuid::new_v4().to_string(),"generation":1,"expiresAt":2000,"what":"permissions"});
        assert_eq!(operation(&m,1000),Some(Operation::Inspect));
        m["what"]="request".into();m["which"]="screen".into();assert_eq!(operation(&m,1000),Some(Operation::Screen));
        m["which"]="accessibility".into();assert_eq!(operation(&m,1000),Some(Operation::Accessibility));
        m["which"]="shell".into();assert_eq!(operation(&m,1000),None);
        m["which"]="screen".into();assert_eq!(operation(&m,2001),None);assert_eq!(operation(&m,0),Some(Operation::Screen));
        m["expiresAt"]=20000.into();assert_eq!(operation(&m,1000),None);
        m["expiresAt"]=2000.into();m["generation"]=0.into();assert_eq!(operation(&m,1000),None);
    }
    #[test]
    fn fixture_never_consults_or_requests_real_permissions(){
        for op in [Operation::Inspect,Operation::Accessibility,Operation::Screen]{assert_eq!(perform(op,true).unwrap(),serde_json::json!({"accessibility":false,"screen":"unknown"}));}
    }
}
