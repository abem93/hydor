//! Owned browser printing; page bytes are read only from a fixed one-use private job.
use std::{collections::HashMap,io::Read,path::{Path,PathBuf},sync::{Arc,Mutex,mpsc,atomic::{AtomicBool,AtomicU64,Ordering}},time::{Duration,SystemTime,UNIX_EPOCH}};
use serde_json::{json,Value};
use tauri::{Manager,WebviewWindow};
const ERROR:&str="The page could not be prepared for printing.";
const MAX:usize=32*1024*1024;
struct Pending {generation:u64,reply:mpsc::Sender<Result<Value,String>>}
pub struct PrintUi {input:Arc<Mutex<std::process::ChildStdin>>,origin:String,data:PathBuf,fixture:bool,generation:AtomicU64,pending:Mutex<HashMap<String,Pending>>,validated:AtomicU64,busy:Arc<AtomicBool>}
impl PrintUi {
 fn reset(&self,generation:u64){self.generation.store(generation,Ordering::Release);if let Ok(mut pending)=self.pending.lock(){for (_,p) in pending.drain(){let _=p.reply.send(Err(ERROR.into()));}}}
}
pub fn install(app:&tauri::App,input:Arc<Mutex<std::process::ChildStdin>>,origin:String,data:&Path,fixture:bool)->Result<(),Box<dyn std::error::Error>>{
 app.add_capability(json!({"identifier":"owned-browser-print","local":false,"webviews":["hydor"],"platforms":["macOS"],"remote":{"urls":[format!("{origin}/browser")]},"permissions":["allow-print-browser"]}).to_string())?;
 app.manage(PrintUi{input,origin,data:data.canonicalize()?,fixture,generation:AtomicU64::new(0),pending:Mutex::new(HashMap::new()),validated:AtomicU64::new(0),busy:Arc::new(AtomicBool::new(false))});Ok(())
}
pub fn event(app:&tauri::AppHandle,message:&Value)->bool{
 let Some(state)=app.try_state::<PrintUi>()else{return false;};
 match message["type"].as_str(){
  Some("ready")=>{let generation=message["generation"].as_u64().unwrap_or(0);if state.generation.load(Ordering::Acquire)!=generation{state.reset(generation);}},
  Some("backend-stopped")=>state.reset(0),
  Some("print-client-reply")=>{if let Some(id)=message["id"].as_str(){if let Ok(mut all)=state.pending.lock(){let valid=all.get(id).is_some_and(|p|message["generation"].as_u64()==Some(p.generation)&&state.generation.load(Ordering::Acquire)==p.generation);if valid{if let Some(p)=all.remove(id){let _=p.reply.send(if message["ok"]==true{Ok(message["answer"].clone())}else{Err(ERROR.into())});}}}}return true;},
  _=>{}
 }false
}
pub fn disconnected(app:&tauri::AppHandle){if let Some(state)=app.try_state::<PrintUi>(){state.reset(0);}}
pub fn fixture_proof(app:&tauri::AppHandle)->Option<Value>{
 let state=app.try_state::<PrintUi>()?;if !state.fixture{return None;}
 #[cfg(target_os="macos")]let requests=unsafe{hydor_print_os_requests()};
 #[cfg(not(target_os="macos"))]let requests=0;
 Some(json!({"fixture":true,"validated":state.validated.load(Ordering::Acquire),"nativePrintRequests":requests}))
}
fn current(state:&PrintUi,generation:u64)->bool{generation!=0&&state.generation.load(Ordering::Acquire)==generation}
fn browser_url(url:&tauri::Url,origin:&str)->bool{url.origin().ascii_serialization()==origin&&url.username().is_empty()&&url.password().is_none()&&url.path()=="/browser"}
fn browser_page(window:&WebviewWindow,state:&PrintUi,generation:u64)->bool{
 current(state,generation)&&crate::desktop_bridge::authorized(window)&&window.url().is_ok_and(|url|browser_url(&url,&state.origin))
}
fn ask(window:&WebviewWindow,generation:u64,op:&str,payload:Value)->Result<Value,String>{
 let state=window.app_handle().try_state::<PrintUi>().ok_or(ERROR)?;
 if !current(&state,generation)||(op!="cancel"&&!browser_page(window,&state,generation)){return Err(ERROR.into());}
 let id=uuid::Uuid::new_v4().to_string();let (send,receive)=mpsc::channel();
 let duration=if op=="prepare"{34000}else{5000};
 let expires=SystemTime::now().duration_since(UNIX_EPOCH).map_err(|_|ERROR)?.as_millis()+duration;
 {let mut pending=state.pending.lock().map_err(|_|ERROR)?;if pending.len()>=4{return Err(ERROR.into());}pending.insert(id.clone(),Pending{generation,reply:send});}
 let result=if crate::write_reply(&state.input,&json!({"type":"print-client-request","id":id,"generation":generation,"expiresAt":expires as u64,"op":op,"payload":payload})).is_ok(){receive.recv_timeout(Duration::from_millis(duration as u64+1000)).unwrap_or_else(|_|Err(ERROR.into()))}else{Err(ERROR.into())};
 if let Ok(mut pending)=state.pending.lock(){pending.remove(&id);}result
}
fn job_id(id:&str)->bool{uuid::Uuid::parse_str(id).is_ok_and(|value|value.get_version_num()==4&&value.to_string()==id)}
fn read_job(root:&Path,job:&str,receipt:&Value)->Result<zeroize::Zeroizing<Vec<u8>>,String>{
 if !job_id(job)||receipt["job"]!=job||!receipt.as_object().is_some_and(|value|value.len()==4&&["job","bytes","sha256","title"].iter().all(|key|value.contains_key(*key)))||!receipt["title"].as_str().is_some_and(|title|title.len()<=2048){return Err(ERROR.into());}
 let count=receipt["bytes"].as_u64().filter(|count|*count>=8&&*count<=MAX as u64).ok_or(ERROR)?;
 let hash=receipt["sha256"].as_str().filter(|hash|hash.len()==64&&hash.bytes().all(|b|b.is_ascii_hexdigit()&&!b.is_ascii_uppercase())).ok_or(ERROR)?;
 #[cfg(unix)]{
  use std::os::unix::fs::{MetadataExt,OpenOptionsExt};use sha2::{Digest,Sha256};
  for dir in [root.join("print-jobs"),root.join("print-jobs").join(job)]{
   let stat=std::fs::symlink_metadata(&dir).map_err(|_|ERROR)?;
   if !stat.is_dir()||stat.file_type().is_symlink()||stat.mode()&0o077!=0||stat.uid()!=unsafe{libc::getuid()}||dir.canonicalize().map_err(|_|ERROR)?!=dir{return Err(ERROR.into());}
  }
  let file=std::fs::OpenOptions::new().read(true).custom_flags(libc::O_NOFOLLOW|libc::O_CLOEXEC).open(root.join("print-jobs").join(job).join("page.pdf")).map_err(|_|ERROR)?;
  let stat=file.metadata().map_err(|_|ERROR)?;
  if !stat.is_file()||stat.len()!=count||stat.nlink()!=1||stat.mode()&0o077!=0||stat.uid()!=unsafe{libc::getuid()}{return Err(ERROR.into());}
  let mut bytes=zeroize::Zeroizing::new(Vec::with_capacity(count as usize));file.take(count+1).read_to_end(&mut bytes).map_err(|_|ERROR)?;
  if bytes.len()!=count as usize||!bytes.starts_with(b"%PDF-")||!bytes[bytes.len().saturating_sub(1024)..].windows(5).any(|part|part==b"%%EOF")||format!("{:x}",Sha256::digest(&*bytes))!=hash{return Err(ERROR.into());}Ok(bytes)
 }
 #[cfg(not(unix))]{let _=(root,count,hash);Err(ERROR.into())}
}
struct Busy(Arc<AtomicBool>);
impl Drop for Busy{fn drop(&mut self){self.0.store(false,Ordering::Release);}}
#[cfg(target_os="macos")]
unsafe extern "C"{fn hydor_print_pdf(bytes:*const u8,len:usize,title:*const u8,title_len:usize,fixture:bool)->i32;fn hydor_print_os_requests()->u64;}
fn present(window:&WebviewWindow,generation:u64,bytes:zeroize::Zeroizing<Vec<u8>>,title:String,busy:Busy)->Result<Value,String>{
 let (send,receive)=mpsc::channel();let own=window.clone();
 window.run_on_main_thread(move||{
  let _busy=busy;let result=(||{
   let state=own.app_handle().try_state::<PrintUi>().ok_or(ERROR)?;if !browser_page(&own,&state,generation){return Err(ERROR.into());}
   #[cfg(target_os="macos")]{
    if !state.fixture{own.show().map_err(|_|ERROR)?;own.set_focus().map_err(|_|ERROR)?;}
    let result=unsafe{hydor_print_pdf(bytes.as_ptr(),bytes.len(),title.as_ptr(),title.len(),state.fixture)};
    match result{2 if state.fixture=>{state.validated.fetch_add(1,Ordering::AcqRel);Ok(json!({"printed":false,"fixture":true,"validatedPdf":true,"nativePrintRequests":unsafe{hydor_print_os_requests()}}))},1=>Ok(json!({"printed":true,"cancelled":false})),0=>Ok(json!({"printed":false,"cancelled":true})),_=>Err("The printable PDF could not be opened".into())}
   }
   #[cfg(not(target_os="macos"))]{let _=(bytes,title);Err("Native printing is unavailable on this platform".into())}
  })();let _=send.send(result);
 }).map_err(|_|ERROR)?;
 receive.recv().map_err(|_|ERROR.to_string())?
}
#[tauri::command]
pub async fn print_browser(window:WebviewWindow,target:String)->Result<Value,String>{
 tauri::async_runtime::spawn_blocking(move||{
  let state=window.app_handle().try_state::<PrintUi>().ok_or(ERROR)?;let generation=state.generation.load(Ordering::Acquire);
  if !browser_page(&window,&state,generation)||target.is_empty()||target.len()>128||!target.bytes().all(|b|b.is_ascii_alphanumeric()||b==b'-'){return Err(ERROR.into());}
  if state.busy.swap(true,Ordering::AcqRel){return Err("A page is already being prepared for printing".into());}let busy=Busy(state.busy.clone());
  let job=uuid::Uuid::new_v4().to_string();
  let work=(||{
   let receipt=ask(&window,generation,"prepare",json!({"job":job,"target":target}))?;
   let bytes=read_job(&state.data,&job,&receipt)?;let title=receipt["title"].as_str().filter(|value|value.len()<=2048).ok_or(ERROR)?.to_owned();
   if ask(&window,generation,"claim",json!({"job":job}))?["ready"]!=true{return Err(ERROR.into());}
   present(&window,generation,bytes,title,busy)
  })();
  if work.is_err(){let _=ask(&window,generation,"cancel",json!({"job":job}));}work
 }).await.map_err(|_|ERROR.to_string())?
}
#[cfg(all(test,unix))]
mod tests{
 use super::*;use std::os::unix::fs::{PermissionsExt,symlink};use sha2::{Digest,Sha256};
 struct Files{root:PathBuf,job:String,bytes:Vec<u8>,receipt:Value}
 impl Files{
  fn new()->Self{
   let root=std::env::temp_dir().join(format!("hydor-native-print-{}",uuid::Uuid::new_v4()));std::fs::create_dir(&root).unwrap();let root=root.canonicalize().unwrap();
   let job=uuid::Uuid::new_v4().to_string();let dir=root.join("print-jobs").join(&job);std::fs::create_dir_all(&dir).unwrap();
   for path in [root.join("print-jobs"),dir.clone()]{std::fs::set_permissions(path,std::fs::Permissions::from_mode(0o700)).unwrap();}
   let bytes=b"%PDF-1.4\nGenerated structural fixture\n%%EOF\n".to_vec();let file=dir.join("page.pdf");std::fs::write(&file,&bytes).unwrap();std::fs::set_permissions(&file,std::fs::Permissions::from_mode(0o600)).unwrap();
   let receipt=json!({"job":job,"bytes":bytes.len(),"sha256":format!("{:x}",Sha256::digest(&bytes)),"title":"Generated page"});Self{root,job,bytes,receipt}
  }
  fn file(&self)->PathBuf{self.root.join("print-jobs").join(&self.job).join("page.pdf")}
  fn read(&self)->Result<zeroize::Zeroizing<Vec<u8>>,String>{read_job(&self.root,&self.job,&self.receipt)}
 }
 impl Drop for Files{fn drop(&mut self){let _=std::fs::remove_dir_all(&self.root);}}
 #[test]fn reads_only_exact_private_snapshot_and_rejects_receipt_changes(){
  let mut f=Files::new();assert_eq!(&**f.read().unwrap(),f.bytes.as_slice());
  assert!(read_job(&f.root,"../outside",&f.receipt).is_err());
  f.receipt["path"]="/outside/page.pdf".into();assert!(f.read().is_err());f.receipt.as_object_mut().unwrap().remove("path");
  f.receipt["job"]=uuid::Uuid::new_v4().to_string().into();assert!(f.read().is_err());f.receipt["job"]=f.job.clone().into();
  f.receipt["sha256"]="0".repeat(64).into();assert!(f.read().is_err());
 }
 #[test]fn refuses_public_files_links_and_changed_bytes(){
  let f=Files::new();std::fs::set_permissions(f.file(),std::fs::Permissions::from_mode(0o644)).unwrap();assert!(f.read().is_err());std::fs::set_permissions(f.file(),std::fs::Permissions::from_mode(0o600)).unwrap();
  let outside=f.root.join("generated-outside.pdf");std::fs::rename(f.file(),&outside).unwrap();symlink(&outside,f.file()).unwrap();assert!(f.read().is_err());std::fs::remove_file(f.file()).unwrap();
  std::fs::hard_link(&outside,f.file()).unwrap();assert!(f.read().is_err());std::fs::remove_file(f.file()).unwrap();std::fs::rename(&outside,f.file()).unwrap();
  let mut bytes=f.bytes.clone();bytes[12]=b'Z';std::fs::write(f.file(),bytes).unwrap();assert!(f.read().is_err());
 }
 #[test]fn refuses_replaced_parent_and_oversized_receipts(){
  let mut f=Files::new();let dir=f.file().parent().unwrap().to_owned();let outside=f.root.join("generated-outside");std::fs::rename(&dir,&outside).unwrap();symlink(&outside,&dir).unwrap();assert!(f.read().is_err());std::fs::remove_file(&dir).unwrap();std::fs::rename(&outside,&dir).unwrap();
  f.receipt["bytes"]=(MAX as u64+1).into();assert!(f.read().is_err());
 }
 #[test]fn browser_print_scope_excludes_other_pages_and_origins(){
  let origin="http://127.0.0.1:12345";
  assert!(browser_url(&format!("{origin}/browser?tab=generated").parse().unwrap(),origin));
  for value in ["http://127.0.0.1:54321/browser","https://outside.invalid/browser","http://127.0.0.1:12345/api/browser","http://127.0.0.1:12345/m/peer/browser","http://127.0.0.1:12345/quick","http://user@127.0.0.1:12345/browser"]{assert!(!browser_url(&value.parse().unwrap(),origin),"{value}");}
 }
}
