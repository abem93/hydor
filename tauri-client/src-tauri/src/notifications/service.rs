use super::{Alive,Click,Completion,Operation,local_path,parse,uuid};
use serde_json::{Value,json};
use std::collections::{HashMap,VecDeque};
use std::process::ChildStdin;
use std::sync::{Arc,Mutex,mpsc,atomic::{AtomicBool,AtomicU64,Ordering}};
use tauri::{Manager,WebviewWindow};
const ERROR:&str="The owned notification service did not confirm the request.";
pub fn paths()->&'static [String]{
    static PATHS:std::sync::OnceLock<Vec<String>>=std::sync::OnceLock::new();
    PATHS.get_or_init(||serde_json::from_str(include_str!("../../../native/owned-pages.json")).unwrap_or_default())
}
fn allowed_path(path:&str)->bool{paths().iter().any(|pattern|pattern.strip_suffix('*').map_or(path==pattern,|prefix|path.starts_with(prefix)))}
fn authorized(window:&WebviewWindow)->bool{crate::desktop_bridge::owned_window(window)&&window.url().is_ok_and(|url|allowed_path(url.path()))}
pub fn capability(origin:&str)->String{json!({"identifier":"owned-notifications","local":false,"webviews":["hydor"],"platforms":["macOS"],"remote":{"urls":paths().iter().map(|path|format!("{origin}{path}")).collect::<Vec<_>>()},"permissions":["allow-listen-notices","allow-notices-state","allow-test-notice","allow-notice-settings"]}).to_string()}

struct Client{generation:u64,op:String,reply:mpsc::Sender<Result<Value,String>>}
struct Fake{
    authorization:String,answers:VecDeque<String>,deliveries:VecDeque<bool>,history:HashMap<String,Option<String>>,click_history:bool,attempts:u64,accepted:u64,removed:u64,authorizations:u64,fallbacks:u64,
}
impl Fake{
 fn new(options:Option<&Value>,origin:&str)->Self{
    let mut result=Self{authorization:"not-determined".into(),answers:VecDeque::new(),deliveries:VecDeque::new(),history:HashMap::new(),click_history:false,attempts:0,accepted:0,removed:0,authorizations:0,fallbacks:0};
    if let Some(options)=options{
        if let Some(value)=options["initialAuthorization"].as_str().filter(|value|["not-determined","denied","authorized","provisional"].contains(value)){result.authorization=value.into();}
        result.answers=options["authorization"].as_array().into_iter().flatten().take(20).filter_map(|value|value.as_str()).filter(|value|["denied","authorized","provisional"].contains(value)).map(str::to_owned).collect();
        result.deliveries=options["delivery"].as_array().into_iter().flatten().take(100).filter_map(Value::as_bool).collect();
        result.click_history=options["clickHistory"]==true;
        for item in options["history"].as_array().into_iter().flatten().take(50){if let(Some(id),Some(path))=(item["id"].as_str(),item["path"].as_str()){if uuid(id){if let Some(path)=local_path(path,origin){result.history.insert(id.into(),Some(path));}}}}
    }result
 }
 fn dispatch(&mut self,operation:Operation)->(Value,Option<(String,Option<String>)>){
    let mut click=None;
    let answer=match operation{
        Operation::Status=>json!({"authorization":self.authorization}),
        Operation::Authorize=>{self.authorizations+=1;self.authorization=self.answers.pop_front().unwrap_or_else(||"denied".into());json!({"authorization":self.authorization})},
        Operation::History=>{let list:Vec<_>=self.history.iter().filter_map(|(id,path)|path.as_ref().map(|path|json!({"id":id,"path":path}))).take(50).collect();
            if self.click_history{self.click_history=false;click=self.history.iter().next().map(|(id,path)|(id.clone(),path.clone()));}json!({"notifications":list})},
        Operation::Remove(id)=>{self.removed+=1;self.history.remove(&id);json!({"removed":true})},
        Operation::Deliver{id,path,..}=>{self.attempts+=1;let allowed=["authorized","provisional"].contains(&self.authorization.as_str())&&self.deliveries.pop_front().unwrap_or(true)&&self.history.len()<100;
            if allowed{self.accepted+=1;self.history.insert(id,path);}json!({"delivered":allowed})},
        Operation::Window=>json!({"path":null}),Operation::Badge(_)=>json!({"updated":true}),
    };(answer,click)
 }
}
struct Service{
    input:Arc<Mutex<ChildStdin>>,origin:String,fixture:bool,generation:AtomicU64,badge_revision:AtomicU64,listening:AtomicBool,
    backlog:Mutex<VecDeque<Value>>,clients:Mutex<HashMap<String,Client>>,fake:Mutex<Fake>,
}
fn now()->u64{std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|d|d.as_millis().min(u128::from(u64::MAX)) as u64).unwrap_or(u64::MAX)}
pub fn install(app:&mut tauri::App,input:Arc<Mutex<ChildStdin>>,origin:String,fixture:bool,options:Option<&Value>)->Result<(),String>{
    let fake=Fake::new(if fixture{options}else{None},&origin);
    app.manage(Service{input,origin:origin.clone(),fixture,generation:AtomicU64::new(0),badge_revision:AtomicU64::new(0),listening:AtomicBool::new(false),backlog:Mutex::new(VecDeque::new()),clients:Mutex::new(HashMap::new()),fake:Mutex::new(fake)});
    if !fixture{
        let native=app.handle().clone();let click:Click=Arc::new(move|id,path|clicked(&native,id,path));
        #[cfg(target_os="macos")] super::mac::install(origin,click)?;
        #[cfg(not(target_os="macos"))] {let _=click;return Err("Native notifications are unavailable on this platform".into());}
    }Ok(())
}
fn clicked(app:&tauri::AppHandle,id:String,path:Option<String>){
    let Some(state)=app.try_state::<Service>()else{return;};let generation=state.generation.load(Ordering::Acquire);
    if generation==0{present(app,json!({"kind":"open","value":path}));return;}
    let _=crate::write_reply(&state.input,&json!({"type":"notification-event","event":"click","id":id,"path":path,"generation":generation}));
}
fn show_window(app:&tauri::AppHandle){
    let Some(state)=app.try_state::<Service>()else{return;};if state.fixture{return;}
    if let Some(window)=app.get_webview_window("hydor"){let _=window.show();let _=window.set_focus();}
}
fn present(app:&tauri::AppHandle,event:Value){
    let Some(state)=app.try_state::<Service>()else{return;};
    if event["kind"]=="open"{show_window(app);}
    let window=app.get_webview_window("hydor");
    let available=window.as_ref().is_some_and(authorized);
    if !available||!state.listening.load(Ordering::Acquire){if let Ok(mut backlog)=state.backlog.lock(){if backlog.len()>=50{backlog.pop_front();}backlog.push_back(event);}return;}
    if let Some(window)=window{let _=window.eval(format!("window.dispatchEvent(new CustomEvent('__hydorNativeNotice',{{detail:{}}}));",event));}
}
pub fn page_loading(app:&tauri::AppHandle){if let Some(state)=app.try_state::<Service>(){state.listening.store(false,Ordering::Release);}}
pub fn in_view(app:&tauri::AppHandle){if let Some(state)=app.try_state::<Service>(){
    state.badge_revision.fetch_add(1,Ordering::AcqRel);
    if !state.fixture{if let Some(window)=app.get_webview_window("hydor"){let _=window.set_badge_count(None);}}
    let _=crate::write_reply(&state.input,&json!({"type":"notification-in-view","generation":state.generation.load(Ordering::Acquire)}));
}}
pub fn frame(app:&tauri::AppHandle,message:&Value)->bool{
    let Some(state)=app.try_state::<Service>()else{return false;};
    let kind=message["type"].as_str().unwrap_or("");
    if kind=="computer-generation"||kind=="backend-stopped"{
        let generation=if kind=="computer-generation"{message["generation"].as_u64().unwrap_or(0)}else{0};state.generation.store(generation,Ordering::Release);
        if let Ok(mut clients)=state.clients.lock(){for (_,client)in clients.drain(){let _=client.reply.send(Err(ERROR.into()));}}return false;
    }
    if !kind.starts_with("notification-"){return false;}
    let generation=state.generation.load(Ordering::Acquire);
    if generation==0||message["generation"].as_u64()!=Some(generation){return true;}
    match kind{
        "notification-request"=>{
            let Some(operation)=parse(message,&state.origin,now())else{return true;};
            let Some(revision)=crate::computer_control::backend_revision(app,generation)else{return true;};
            let native=app.clone();let deadline=message["expiresAt"].as_u64().unwrap();let alive:Alive=Arc::new(move||now()<=deadline&&native.try_state::<Service>().is_some_and(|state|state.generation.load(Ordering::Acquire)==generation)&&crate::computer_control::backend_accepts(&native,revision));
            let input=state.input.clone();let id=message["id"].clone();let op=message["op"].clone();let valid=alive.clone();
            let reply=Completion::new(Box::new(move|result|{let answer=match result{Ok(answer)if valid()=>json!({"type":"notification-reply","id":id,"op":op,"generation":generation,"ok":true,"answer":answer}),_=>json!({"type":"notification-reply","id":id,"op":op,"generation":generation,"ok":false})};let _=crate::write_reply(&input,&answer);}));
            if !alive(){reply.finish(Err(ERROR.into()));return true;}
            match operation{
                Operation::Window=>{let path=app.get_webview_window("hydor").filter(|window|window.is_visible().unwrap_or(false)&&window.is_focused().unwrap_or(false)).and_then(|window|window.url().ok()).and_then(|url|if url.origin().ascii_serialization()==state.origin{local_path(url.path(),&state.origin)}else{None});reply.finish(Ok(json!({"path":path})));},
                Operation::Badge(count)=>{
                    let ticket=state.badge_revision.fetch_add(1,Ordering::AcqRel)+1;
                    if state.fixture{reply.finish(Ok(json!({"updated":true})));}else{
                        let native=app.clone();let valid=alive.clone();let result=Completion::new(Box::new(move|permission|{
                            if !valid(){reply.finish(Err(ERROR.into()));return;}
                            let allowed=permission.is_ok_and(|value|value["allowed"]==true);
                            let failed=reply.clone();let ui=native.clone();
                            if native.run_on_main_thread(move||{
                                if !valid(){reply.finish(Err(ERROR.into()));return;}
                                let Some(state)=ui.try_state::<Service>()else{reply.finish(Err(ERROR.into()));return;};
                                if state.badge_revision.load(Ordering::Acquire)!=ticket{reply.finish(Ok(json!({"updated":true})));return;}
                                let result=ui.get_webview_window("hydor").ok_or(tauri::Error::AssetNotFound("main window".into())).and_then(|window|window.set_badge_count(if count==0||!allowed{None}else{Some(count as i64)}));
                                reply.finish(result.map(|_|json!({"updated":true})).map_err(|_|ERROR.into()));
                            }).is_err(){failed.finish(Err(ERROR.into()));}
                        }));
                        #[cfg(target_os="macos")] super::mac::can_badge(alive,result);
                        #[cfg(not(target_os="macos"))] result.finish(Err(ERROR.into()));
                    }
                },
                operation=>if state.fixture{let result=state.fake.lock().map(|mut fake|fake.dispatch(operation));match result{Ok((answer,click))=>{reply.finish(Ok(answer));if let Some((id,path))=click{clicked(app,id,path);}},Err(_)=>reply.finish(Err(ERROR.into()))}}else{
                    #[cfg(target_os="macos")] super::mac::dispatch(operation,state.origin.clone(),alive,reply);
                    #[cfg(not(target_os="macos"))] reply.finish(Err(ERROR.into()));
                },
            }
        },
        "notification-fallback"=>{if let Some(value)=message.get("notice"){if serde_json::to_vec(value).is_ok_and(|bytes|bytes.len()<=49152){if state.fixture{if let Ok(mut fake)=state.fake.lock(){fake.fallbacks+=1;}}present(app,json!({"kind":"notice","value":value}));}}},
        "notification-open"=>{let path=if message["path"].is_null(){None}else{let Some(path)=message["path"].as_str().and_then(|path|local_path(path,&state.origin))else{return true;};Some(path)};present(app,json!({"kind":"open","value":path}));},
        "notification-client-reply"=>{let Some(id)=message["id"].as_str()else{return true;};if let Ok(mut clients)=state.clients.lock(){if let Some(client)=clients.remove(id){
            let value=&message["answer"];let shape=if client.op=="state"{value["shows"].is_null()||value["shows"].is_boolean()}else{value["ok"].is_boolean()};
            let valid=client.generation==generation&&message["ok"]==true&&value.as_object().is_some_and(|object|if client.op=="state"{object.contains_key("shows")}else{object.contains_key("ok")})&&shape&&value["error"].as_str().is_some_and(|error|error.len()<=1024);
            let answer=if valid{let mut answer=value.clone();if state.fixture{if let Ok(fake)=state.fake.lock(){answer["fixture"]=json!({"attempts":fake.attempts,"accepted":fake.accepted,"removed":fake.removed,"authorizations":fake.authorizations,"retained":fake.history.len()});}}Ok(answer)}else{Err(ERROR.into())};
            let _=client.reply.send(answer);
        }}},_=>{},
    }true
}
async fn client(window:WebviewWindow,op:&str,payload:Value)->Result<Value,String>{
    if !authorized(&window){return Err("Notifications are available only in this app's owned pages".into());}
    owned_client(window.app_handle().clone(),op,payload).await
}
async fn owned_client(native:tauri::AppHandle,op:&str,payload:Value)->Result<Value,String>{
    let op=op.to_owned();
    tauri::async_runtime::spawn_blocking(move||{
        let state=native.try_state::<Service>().ok_or(ERROR)?;let generation=state.generation.load(Ordering::Acquire);if generation==0{return Err(ERROR.into());}
        let id=uuid::Uuid::new_v4().to_string();let (send,receive)=mpsc::channel();
        {let mut pending=state.clients.lock().map_err(|_|ERROR)?;if pending.len()>=8{return Err(ERROR.into());}pending.insert(id.clone(),Client{generation,op:op.clone(),reply:send});}
        let result=if crate::write_reply(&state.input,&json!({"type":"notification-client-request","id":id,"op":op,"payload":payload,"generation":generation})).is_ok(){receive.recv_timeout(std::time::Duration::from_secs(35)).unwrap_or_else(|_|Err(ERROR.into()))}else{Err(ERROR.into())};
        if let Ok(mut pending)=state.clients.lock(){pending.remove(&id);}result
    }).await.map_err(|_|ERROR.to_string())?
}
pub(crate) async fn quick_failure(app:tauri::AppHandle,body:String)->Result<bool,String>{
    if body.chars().count()>200{return Err(ERROR.into());}
    owned_client(app,"quick-failed",json!({"body":body})).await.map(|value|value["ok"]==true)
}
pub(crate) async fn quick_shortcut(app:tauri::AppHandle,shown:String)->Result<bool,String>{
    if shown.chars().count()>80{return Err(ERROR.into());}
    owned_client(app,"quick-shortcut",json!({"shown":shown})).await.map(|v|v["ok"]==true)
}
pub(crate) fn fixture_facts(app:&tauri::AppHandle)->Value{
    app.try_state::<Service>().filter(|state|state.fixture).and_then(|state|state.fake.lock().ok().map(|fake|json!({"attempts":fake.attempts,"accepted":fake.accepted,"authorizations":fake.authorizations,"fallbacks":fake.fallbacks}))).unwrap_or(Value::Null)
}
#[tauri::command]pub fn listen_notices(window:WebviewWindow)->Result<Value,String>{
    if !authorized(&window){return Err(ERROR.into());}
    let state=window.app_handle().try_state::<Service>().ok_or(ERROR)?;let mut backlog=state.backlog.lock().map_err(|_|ERROR)?;
    state.listening.store(true,Ordering::Release);let events:Vec<_>=backlog.drain(..).collect();if events.iter().any(|event|event["kind"]=="open"){show_window(window.app_handle());}Ok(json!(events))
}
#[tauri::command]pub async fn notices_state(window:WebviewWindow)->Result<Value,String>{client(window,"state",json!({})).await}
#[tauri::command]pub async fn test_notice(window:WebviewWindow,title:String,body:String)->Result<Value,String>{if title.len()>2048||body.len()>32768{return Err(ERROR.into());}client(window,"test",json!({"title":title,"body":body})).await}
#[tauri::command]pub fn notice_settings(window:WebviewWindow)->Result<bool,String>{
    if !authorized(&window){return Err(ERROR.into());}let state=window.app_handle().try_state::<Service>().ok_or(ERROR)?;if state.fixture{return Ok(true);}
    #[cfg(target_os="macos")] {Ok(std::process::Command::new("/usr/bin/open").arg("x-apple.systempreferences:com.apple.preference.notifications?id=com.abraham.hydor-tauri").status().is_ok_and(|status|status.success()))}
    #[cfg(not(target_os="macos"))] {Ok(false)}
}

#[cfg(test)]mod tests{
 use super::*;
 #[test]fn device_notice_permissions_are_explicit_and_routes_are_never_shared(){
  for path in ["/","/settings","/browser","/guide/start","/system","/projects/example"]{assert!(allowed_path(path),"{path}");}
  for path in ["/m/foreign/settings","/p/shared","/api/files/raw","/apps/untrusted","/nbframe"]{assert!(!allowed_path(path),"{path}");}
  let value:Value=serde_json::from_str(&capability("http://127.0.0.1:12345")).unwrap();
  assert_eq!(value["permissions"].as_array().unwrap().len(),4);assert!(!capability("http://127.0.0.1:12345").contains("allow-choose-folder"));
 }
}
