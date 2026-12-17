//! Typed native notification operations; service wiring owns origin and lifecycle authorization.
#[cfg(target_os="macos")]
pub mod mac;
mod service;
pub use service::*;
use std::sync::{Arc,Mutex};
use serde_json::Value;
#[cfg(test)] use serde_json::json;
#[derive(Clone,Debug)]
pub enum Operation {
    Status, Authorize, History, Window, Badge(u64), Remove(String),
    Deliver{id:String,title:String,body:String,path:Option<String>},
}
pub type Alive=Arc<dyn Fn()->bool+Send+Sync>;
pub type Click=Arc<dyn Fn(String,Option<String>)+Send+Sync>;
pub type Reply=Box<dyn FnOnce(Result<Value,String>)+Send>;
#[derive(Clone)]
pub struct Completion(Arc<Mutex<Option<Reply>>>);
impl Completion {
    pub fn new(reply:Reply)->Self{Self(Arc::new(Mutex::new(Some(reply))))}
    pub fn finish(&self,value:Result<Value,String>){let reply=self.0.lock().ok().and_then(|mut pending|pending.take());if let Some(reply)=reply{reply(value);}}
}
pub fn uuid(value:&str)->bool{uuid::Uuid::parse_str(value).is_ok_and(|id|id.to_string()==value)}
pub fn local_path(value:&str,origin:&str)->Option<String>{
    if value.len()>8192||!value.starts_with('/')||value.starts_with("//")||value.contains('\\')||value.chars().any(char::is_control){return None;}
    let base=tauri::Url::parse(origin).ok()?;
    if base.scheme()!="http"||base.host_str()!=Some("127.0.0.1")||base.origin().ascii_serialization()!=origin{return None;}
    let url=base.join(value).ok()?;
    if url.origin()!=base.origin()||!url.username().is_empty()||url.password().is_some()||url.path()=="/api"||url.path().starts_with("/api/"){return None;}
    let mut path=url.path().to_owned();if let Some(query)=url.query(){path.push('?');path.push_str(query);}if let Some(hash)=url.fragment(){path.push('#');path.push_str(hash);}
    (path.len()<=8192).then_some(path)
}
pub fn parse(message:&Value,origin:&str,now:u64)->Option<Operation>{
    if serde_json::to_vec(message).ok()?.len()>49152||!uuid(message["id"].as_str()?)||message["generation"].as_u64()?==0{return None;}
    let op=message["op"].as_str()?;let deadline=message["expiresAt"].as_u64()?;
    if deadline<now||deadline>now.saturating_add(if op=="authorize"{31000}else{3000}){return None;}
    let payload=&message["payload"];
    Some(match op{
        "status"=>Operation::Status,"authorize"=>Operation::Authorize,"history"=>Operation::History,"window"=>Operation::Window,
        "badge"=>Operation::Badge(payload["count"].as_u64().filter(|count|*count<=9999)?),
        "remove"=>{let id=payload["id"].as_str()?;if !uuid(id){return None;}Operation::Remove(id.into())},
        "deliver"=>{
            let id=payload["id"].as_str()?;if !uuid(id){return None;}
            let title=payload["title"].as_str()?;let body=payload["body"].as_str()?;
            if title.len()>2048||body.len()>32768{return None;}
            let path=match payload.get("path"){Some(value)=>Some(local_path(value.as_str()?,origin)?),None=>None};
            Operation::Deliver{id:id.into(),title:title.into(),body:body.into(),path}
        },_=>return None,
    })
}
/// A scratch provider is deliberately unable to invoke a native framework.
#[cfg(test)]
pub fn fixture(operation:Operation,reply:Completion){reply.finish(Ok(match operation{
    Operation::Window=>json!({"path":null}),Operation::Badge(_)=>json!({"updated":true}),
    Operation::Status=>json!({"authorization":"not-determined"}),
    Operation::Authorize=>json!({"authorization":"denied"}),
    Operation::History=>json!({"notifications":[]}),
    Operation::Remove(_)=>json!({"removed":true}),
    Operation::Deliver{..}=>json!({"delivered":false}),
}));}
#[cfg(test)]mod tests{
 use super::*;
 #[test]fn private_schema_rejects_expired_foreign_or_unbounded_requests(){
  let mut m=json!({"id":uuid::Uuid::new_v4().to_string(),"generation":1,"expiresAt":2000,"op":"status","payload":{}});
  assert!(matches!(parse(&m,"http://127.0.0.1:12345",1000),Some(Operation::Status)));
  assert!(parse(&m,"http://127.0.0.1:12345",2001).is_none());m["op"]="shell".into();assert!(parse(&m,"http://127.0.0.1:12345",1000).is_none());
  assert!(local_path("//outside.invalid","http://127.0.0.1:12345").is_none());assert!(local_path("/api/secrets","http://127.0.0.1:12345").is_none());
  assert_eq!(local_path("/m/example/s/key","http://127.0.0.1:12345").as_deref(),Some("/m/example/s/key"));
 }
 #[test]fn completion_settles_once_and_fixture_never_grants_or_delivers(){
  let (send,receive)=std::sync::mpsc::channel();let reply=Completion::new(Box::new(move|result|{send.send(result).unwrap();}));
  fixture(Operation::Authorize,reply.clone());reply.finish(Ok(json!({"authorization":"authorized"})));
  assert_eq!(receive.recv().unwrap().unwrap()["authorization"],"denied");assert!(receive.try_recv().is_err());
 }
}
