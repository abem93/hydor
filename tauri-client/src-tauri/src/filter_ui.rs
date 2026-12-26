//! Personal filtering controls on the existing owned private pipe; no public endpoint.
use std::{collections::HashMap,sync::{Arc,Mutex,mpsc,atomic::{AtomicU64,Ordering}},time::{Duration,Instant,SystemTime,UNIX_EPOCH}};
use serde_json::{json,Value};
use tauri::{Manager,WebviewWindow};
const ERROR:&str="The filtering action could not be completed.";
struct Pending {generation:u64,expires:Instant,reply:mpsc::Sender<Result<Value,String>>}
pub struct FilterUi {input:Arc<Mutex<std::process::ChildStdin>>,origin:String,generation:AtomicU64,pending:Mutex<HashMap<String,Pending>>}
impl FilterUi {fn reset(&self,generation:u64){self.generation.store(generation,Ordering::Release);if let Ok(mut pending)=self.pending.lock(){for (_,p) in pending.drain(){let _=p.reply.send(Err(ERROR.into()));}}}}
pub fn install(app:&tauri::App,input:Arc<Mutex<std::process::ChildStdin>>,origin:String)->Result<(),Box<dyn std::error::Error>>{
 app.add_capability(json!({"identifier":"owned-browser-filtering","local":false,"webviews":["hydor"],"platforms":["macOS"],"remote":{"urls":[format!("{origin}/browser"),format!("{origin}/settings")]},"permissions":["allow-filtering-action"]}).to_string())?;
 app.manage(FilterUi{input,origin,generation:AtomicU64::new(0),pending:Mutex::new(HashMap::new())});Ok(())
}
pub fn event(app:&tauri::AppHandle,message:&Value)->bool{
 let Some(state)=app.try_state::<FilterUi>()else{return false;};
 match message["type"].as_str(){
  Some("ready")=>{let generation=message["generation"].as_u64().unwrap_or(0);if state.generation.load(Ordering::Acquire)!=generation{state.reset(generation);}},
  Some("backend-stopped")=>state.reset(0),
  Some("filter-client-reply")=>{if let Some(id)=message["id"].as_str(){if let Ok(mut all)=state.pending.lock(){let valid=all.get(id).is_some_and(|p|message["generation"].as_u64()==Some(p.generation)&&state.generation.load(Ordering::Acquire)==p.generation);if valid{if let Some(p)=all.remove(id){let answer=message["answer"].clone();let valid=message["ok"]==true&&p.expires>Instant::now()&&answer.is_object()&&serde_json::to_vec(&answer).is_ok_and(|bytes|bytes.len()<=128*1024);let _=p.reply.send(if valid{Ok(answer)}else{Err(ERROR.into())});}}}}return true;},
  _=>{}
 }false
}
pub fn disconnected(app:&tauri::AppHandle){if let Some(state)=app.try_state::<FilterUi>(){state.reset(0);}}
fn allowed(url:&tauri::Url,origin:&str,page:bool)->bool{url.origin().ascii_serialization()==origin&&url.username().is_empty()&&url.password().is_none()&&(url.path()=="/browser"||!page&&url.path()=="/settings")}
fn valid_fields(op:&str,fields:&Value)->bool{
 let Some(fields)=fields.as_object()else{return false;};
 if op=="page"{fields.len()==1&&fields.get("target").and_then(Value::as_str).is_some_and(|target|!target.is_empty()&&target.len()<=128&&target.bytes().all(|byte|byte.is_ascii_alphanumeric()||byte==b'-'||byte==b'_'))}
 else{matches!(op,"stats"|"reset"|"update")&&fields.is_empty()}
}
fn authorized(window:&WebviewWindow,state:&FilterUi,generation:u64,op:&str)->bool{generation!=0&&state.generation.load(Ordering::Acquire)==generation&&crate::desktop_bridge::authorized(window)&&window.url().is_ok_and(|url|allowed(&url,&state.origin,op=="page"))}
#[tauri::command]
pub async fn filtering_action(window:WebviewWindow,op:String,fields:Value)->Result<Value,String>{
 tauri::async_runtime::spawn_blocking(move||{
  let state=window.app_handle().try_state::<FilterUi>().ok_or(ERROR)?;let generation=state.generation.load(Ordering::Acquire);
  if !valid_fields(&op,&fields)||!authorized(&window,&state,generation,&op){return Err(ERROR.into());}
  let id=uuid::Uuid::new_v4().to_string();let(send,receive)=mpsc::channel();let wait=Duration::from_secs(if op=="update"{120}else{15});
  let expires=SystemTime::now().duration_since(UNIX_EPOCH).map_err(|_|ERROR)?.as_millis()+wait.as_millis();
  {let mut pending=state.pending.lock().map_err(|_|ERROR)?;if pending.len()>=8||!authorized(&window,&state,generation,&op){return Err(ERROR.into());}pending.insert(id.clone(),Pending{generation,expires:Instant::now()+wait,reply:send});}
  let result=if crate::write_reply(&state.input,&json!({"type":"filter-client-request","id":id,"generation":generation,"expiresAt":expires as u64,"op":op,"payload":fields})).is_ok(){receive.recv_timeout(wait+Duration::from_secs(1)).unwrap_or_else(|_|Err(ERROR.into()))}else{Err(ERROR.into())};
  if let Ok(mut pending)=state.pending.lock(){pending.remove(&id);}
  if !authorized(&window,&state,generation,&op){return Err(ERROR.into());}result
 }).await.map_err(|_|ERROR.to_string())?
}
#[cfg(test)]mod tests{
 use super::*;
 #[test]fn filtering_pages_and_fields_are_narrow(){
  let origin="http://127.0.0.1:12345";
  for path in ["/browser","/settings"]{assert!(allowed(&format!("{origin}{path}").parse().unwrap(),origin,false));}
  assert!(!allowed(&format!("{origin}/settings").parse().unwrap(),origin,true));
  for url in ["https://foreign.invalid/browser","http://127.0.0.1:12345/m/x/browser","http://127.0.0.1:12345/p/shared","http://user@127.0.0.1:12345/browser"]{assert!(!allowed(&url.parse().unwrap(),origin,false));}
  assert!(valid_fields("page",&json!({"target":"generated-tab"})));assert!(valid_fields("stats",&json!({})));
  for(op,fields)in [("shell",json!({})),("page",json!({"target":"../file"})),("page",json!({"target":"tab","method":"Runtime.evaluate"})),("reset",json!({"path":"/private/file"}))]{assert!(!valid_fields(op,&fields));}
 }
}
