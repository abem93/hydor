//! Incoming user-selected pages and the system's browser choice, never a general URL launcher.
use std::{collections::VecDeque,path::{Path,PathBuf},sync::{Arc,Mutex,mpsc,atomic::{AtomicBool,AtomicUsize,Ordering}},time::Duration};
use serde_json::{json,Value};
use tauri::{Manager,WebviewWindow};
const LIMIT:usize=10;
const ERROR:&str="The browser request could not be completed.";
pub struct Links {
    fixture:bool,
    fixture_root:Option<PathBuf>,
    pending:Mutex<VecDeque<String>>,
    default_choice:AtomicBool,
    active:Arc<AtomicUsize>,
    received:AtomicUsize,
}
impl Links {
    fn new(fixture:bool,fixture_root:Option<PathBuf>)->Self{Self{fixture,fixture_root,pending:Mutex::new(VecDeque::new()),default_choice:AtomicBool::new(false),active:Arc::new(AtomicUsize::new(0)),received:AtomicUsize::new(0)}}
    fn enqueue(&self,values:impl IntoIterator<Item=String>)->usize{
        let Ok(mut pending)=self.pending.lock()else{return 0;};let mut added=0;
        for value in values.into_iter().take(LIMIT){if pending.len()>=LIMIT{break;}if !pending.contains(&value){pending.push_back(value);added+=1;}}
        self.received.fetch_add(added,Ordering::Relaxed);added
    }
}
fn html(path:&Path)->bool{path.extension().and_then(|s|s.to_str()).is_some_and(|s|matches!(s.to_ascii_lowercase().as_str(),"html"|"htm"|"xhtml"|"xht"|"shtml"))}
fn link(value:&str)->Option<String>{
    if value.is_empty()||value.len()>8192||value.trim()!=value||value.chars().any(char::is_control){return None;}
    let url=if Path::new(value).is_absolute(){tauri::Url::from_file_path(value).ok()?}else{value.parse::<tauri::Url>().ok()?};
    if !url.username().is_empty()||url.password().is_some(){return None;}
    match url.scheme(){
        "http"|"https"=>url.host_str().is_some().then(||url.to_string()),
        "file"=>{
            if !matches!(url.host_str(),None|Some("")|Some("localhost")){return None;}
            let path=url.to_file_path().ok()?;if !html(&path){return None;}
            let real=path.canonicalize().ok()?;
            if !html(&real)||!real.is_file(){return None;}
            tauri::Url::from_file_path(real).ok().map(|u|u.to_string())
        },
        _=>None,
    }
}
fn fixture_link(value:&str,root:Option<&Path>)->Option<String>{
    let value=link(value)?;let url=value.parse::<tauri::Url>().ok()?;
    match url.scheme(){
        "http" if url.host_str()==Some("127.0.0.1")&&url.port().is_some_and(|p|p!=0&&p!=8790)=>Some(value),
        "file" if root.is_some_and(|root|url.to_file_path().is_ok_and(|file|file.starts_with(root)))=>Some(value),
        _=>None,
    }
}
pub fn install(app:&tauri::App,origin:&str,fixture:bool,root:Option<PathBuf>)->tauri::Result<()>{
    #[cfg(target_os="macos")] {
        app.add_capability(json!({"identifier":"owned-browser-choice","local":false,"webviews":["hydor"],"platforms":["macOS"],"remote":{"urls":crate::notifications::paths().iter().map(|p|format!("{origin}{p}")).collect::<Vec<_>>()},"permissions":["allow-browser-defaults","allow-take-open-links"]}).to_string())?;
        app.manage(Links::new(fixture,root));
    }
    #[cfg(not(target_os="macos"))]let _=(app,origin,fixture,root);
    Ok(())
}
fn signal(app:&tauri::AppHandle){
    let Some(state)=app.try_state::<Links>()else{return;};
    if let Some(window)=app.get_webview_window("hydor"){
        if !state.fixture{let _=window.show();let _=window.set_focus();}
        if crate::desktop_bridge::authorized(&window){let _=window.eval("window.dispatchEvent(new Event('__hydorOpenLinks'))");}
        #[cfg(target_os="macos")]
        if !state.fixture&&!crate::desktop_bridge::authorized(&window){if let Some(origin)=crate::desktop_bridge::owned_origin(app){if let Ok(root)=format!("{origin}/").parse::<tauri::Url>(){let _=window.navigate(root);}}}
    }
}
pub fn ready(app:&tauri::AppHandle){
    if app.try_state::<Links>().is_some_and(|state|state.pending.lock().is_ok_and(|pending|!pending.is_empty())){signal(app);}
}
pub fn opened(app:&tauri::AppHandle,urls:&[tauri::Url]){
    let Some(state)=app.try_state::<Links>()else{return;};if state.fixture{return;}
    if state.enqueue(urls.iter().take(LIMIT).filter_map(|url|link(url.as_str())))>0{signal(app);}
}
pub fn initial(app:&tauri::AppHandle,args:&[String]){
    let Some(state)=app.try_state::<Links>()else{return;};if state.fixture{return;}
    let mut skip=false;let mut pages=Vec::new();
    for arg in args.iter().skip(1){
        if skip{skip=false;continue;}
        if matches!(arg.as_str(),"--scratch-backend"|"--scratch-proof"|"--scratch-script"|"--scratch-open-url"){skip=true;continue;}
        if arg.starts_with('-'){continue;}
        if let Some(url)=link(arg){pages.push(url);if pages.len()==LIMIT{break;}}
    }
    if state.enqueue(pages)>0{signal(app);}
}
/// Only a private scratch proof can seed generated loopback pages or files in its validated fixture folder.
pub fn seed_fixture(app:&tauri::AppHandle,values:&[String])->Result<(),String>{
    let state=app.try_state::<Links>().ok_or(ERROR)?;
    if !state.fixture||values.len()>LIMIT{return Err(ERROR.into());}
    let pages=values.iter().map(|value|fixture_link(value,state.fixture_root.as_deref()).ok_or("Only generated local pages may enter a scratch link proof".to_string())).collect::<Result<Vec<_>,_>>()?;
    state.enqueue(pages);signal(app);Ok(())
}
#[tauri::command]
pub fn take_open_links(window:WebviewWindow)->Result<Vec<String>,String>{
    crate::desktop_bridge::owned_fixture(&window)?;
    let state=window.app_handle().try_state::<Links>().ok_or(ERROR)?;
    let mut pending=state.pending.lock().map_err(|_|ERROR)?;Ok(pending.drain(..).collect())
}
fn choice(state:i32)->&'static str{match state{2=>"yes",1=>"no",_=>"unknown"}}
struct Active(Arc<AtomicUsize>);
impl Active{
    fn claim(count:&Arc<AtomicUsize>)->Result<Self,String>{
        let mut current=count.load(Ordering::Acquire);
        loop{
            if current>=8{return Err("Too many browser requests are waiting".into());}
            match count.compare_exchange_weak(current,current+1,Ordering::AcqRel,Ordering::Acquire){Ok(_)=>return Ok(Self(count.clone())),Err(value)=>current=value}
        }
    }
}
impl Drop for Active{fn drop(&mut self){self.0.fetch_sub(1,Ordering::AcqRel);}}
#[tauri::command]
pub async fn browser_defaults(window:WebviewWindow,op:String)->Result<Value,String>{
    if !matches!(op.as_str(),"state"|"make"){return Err("Unknown browser choice action".into());}
    let (fixture,_)=crate::desktop_bridge::owned_fixture(&window)?;
    let state=window.app_handle().try_state::<Links>().ok_or(ERROR)?;
    if fixture{
        if op=="make"{state.default_choice.store(true,Ordering::Release);}
        let value=if state.default_choice.load(Ordering::Acquire){"yes"}else{"no"};
        refresh_choice(window.app_handle());
        return Ok(if op=="state"{json!({"state":value,"can":true,"how":"dialog"})}else{json!({"ok":true,"state":value,"how":"dialog"})});
    }
    let active=Active::claim(&state.active)?;
    let app=window.app_handle().clone();
    let result=tauri::async_runtime::spawn_blocking(move||{let _active=active;native_operation(window,op=="make")}).await.map_err(|_|ERROR.to_string())?;
    if result.is_ok(){refresh_choice(&app);}result
}
#[cfg(target_os="macos")]
extern "C" {
    fn hydor_default_browser_state(can:*mut bool)->i32;
    fn hydor_default_browser_make(context:*mut std::ffi::c_void,reply:unsafe extern "C" fn(*mut std::ffi::c_void,bool,i32))->bool;
    fn hydor_default_browser_reads()->u64;
    fn hydor_default_browser_requests()->u64;
}
#[cfg(target_os="macos")]
unsafe extern "C" fn completed(context:*mut std::ffi::c_void,ok:bool,state:i32){
    if context.is_null(){return;}
    // AppKit retains this one reply until completion, even if the waiting page has gone away.
    let reply=Box::from_raw(context as *mut mpsc::Sender<Result<Value,String>>);
    let _=reply.send(Ok(json!({"ok":ok,"state":choice(state),"how":"dialog"})));
}
fn native_operation(window:WebviewWindow,make:bool)->Result<Value,String>{
    #[cfg(target_os="macos")] {
        let (send,receive)=mpsc::channel();let alive=Arc::new(AtomicBool::new(true));let current=alive.clone();let page=window.clone();
        window.run_on_main_thread(move||{
            if !current.load(Ordering::Acquire)||!crate::desktop_bridge::authorized(&page){let _=send.send(Err(ERROR.into()));return;}
            unsafe{
                if !make{let mut can=false;let value=hydor_default_browser_state(&mut can);let _=send.send(Ok(json!({"state":choice(value),"can":can,"how":"dialog"})));return;}
                let context=Box::into_raw(Box::new(send.clone())) as *mut std::ffi::c_void;
                if !hydor_default_browser_make(context,completed){drop(Box::from_raw(context as *mut mpsc::Sender<Result<Value,String>>));let _=send.send(Err(ERROR.into()));}
            }
        }).map_err(|_|ERROR)?;
        let result=receive.recv_timeout(Duration::from_secs(if make{120}else{8})).unwrap_or_else(|_|Err(ERROR.into()));alive.store(false,Ordering::Release);result
    }
    #[cfg(not(target_os="macos"))]{let _=(window,make);Err(ERROR.into())}
}
pub fn is_default(app:&tauri::AppHandle)->bool{app.try_state::<Links>().is_some_and(|state|state.default_choice.load(Ordering::Acquire))}
pub fn refresh_now(app:&tauri::AppHandle)->bool{
    let Some(state)=app.try_state::<Links>()else{return false;};
    #[cfg(target_os="macos")]
    if !state.fixture{let mut can=false;let value=unsafe{hydor_default_browser_state(&mut can)};if value!=0{state.default_choice.store(value==2,Ordering::Release);}}
    let yes=state.default_choice.load(Ordering::Acquire);
    #[cfg(target_os="macos")]crate::tray::default_browser(app,yes);
    yes
}
pub fn refresh_choice(app:&tauri::AppHandle){let app=app.clone();let current=app.clone();let _=app.run_on_main_thread(move||{refresh_now(&current);});}
pub fn fixture_proof(app:&tauri::AppHandle)->Option<Value>{
    let state=app.try_state::<Links>()?;if !state.fixture{return None;}
    #[cfg(target_os="macos")]let (reads,requests)=unsafe{(hydor_default_browser_reads(),hydor_default_browser_requests())};
    #[cfg(not(target_os="macos"))]let (reads,requests)=(0,0);
    Some(json!({"fixture":true,"defaultReads":reads,"defaultRequests":requests,"received":state.received.load(Ordering::Relaxed)}))
}
#[cfg(test)]mod tests{
    use super::*;
    #[test]fn incoming_links_are_web_addresses_or_existing_local_html(){
        for value in ["https://example.invalid/page?q=1","http://127.0.0.1:41415/page"]{assert!(link(value).is_some(),"{value}");}
        for value in ["javascript:alert(1)","data:text/html,x","hydor://settings","https://user:pass@example.invalid/","https://example.invalid/\n"," https://example.invalid/","file://elsewhere.invalid/page.html","file:///missing-generated-page.html","/tmp/page.txt"]{assert!(link(value).is_none(),"{value}");}
        assert!(link(&format!("https://example.invalid/{}","x".repeat(8192))).is_none());
        let root=std::env::temp_dir().join(format!("hydor-open-links-{}",uuid::Uuid::new_v4()));std::fs::create_dir(&root).unwrap();
        let file=root.join("generated page.HTML");std::fs::write(&file,"<title>Generated fixture</title>").unwrap();let url=tauri::Url::from_file_path(&file).unwrap();assert_eq!(link(url.as_str()),link(file.to_str().unwrap()));
        let not_html=root.join("private.txt");std::fs::write(&not_html,"Generated non-HTML fixture").unwrap();
        #[cfg(unix)]{let alias=root.join("alias.html");std::os::unix::fs::symlink(&not_html,&alias).unwrap();assert!(link(alias.to_str().unwrap()).is_none());}
        assert!(fixture_link(url.as_str(),Some(&root.canonicalize().unwrap())).is_some());assert!(fixture_link(url.as_str(),Some(&root.join("other"))).is_none());std::fs::remove_dir_all(root).unwrap();
    }
    #[test]fn scratch_links_stay_on_generated_local_destinations(){
        assert!(fixture_link("http://127.0.0.1:41415/a",None).is_some());
        for value in ["http://127.0.0.1:8790/a","https://example.invalid/a","http://example.invalid/a","https://127.0.0.1:41415/a","http://user@127.0.0.1:41415/a"]{assert!(fixture_link(value,None).is_none(),"{value}");}
    }
    #[test]fn pending_links_are_ordered_bounded_and_deduplicated(){
        let state=Links::new(true,None);assert_eq!(state.enqueue(["one".into(),"two".into(),"one".into()]),2);state.enqueue((0..20).map(|n|format!("page{n}")));let mut queue=state.pending.lock().unwrap();assert_eq!(queue.len(),LIMIT);assert_eq!(queue.pop_front().unwrap(),"one");assert_eq!(queue.pop_front().unwrap(),"two");
    }
    #[test]fn native_requests_are_bounded_under_contention_and_released(){
        let count=Arc::new(AtomicUsize::new(0));let accepted=Arc::new(AtomicUsize::new(0));let gate=Arc::new(std::sync::Barrier::new(33));let mut threads=Vec::new();
        for _ in 0..32{let count=count.clone();let accepted=accepted.clone();let gate=gate.clone();threads.push(std::thread::spawn(move||{let claim=Active::claim(&count);if claim.is_ok(){accepted.fetch_add(1,Ordering::Relaxed);}gate.wait();drop(claim);}));}
        gate.wait();for thread in threads{thread.join().unwrap();}assert_eq!(accepted.load(Ordering::Relaxed),8);assert_eq!(count.load(Ordering::Acquire),0);let claim=Active::claim(&count).unwrap();drop(claim);assert_eq!(count.load(Ordering::Acquire),0);
    }
    #[cfg(target_os="macos")]
    #[test]fn browser_completion_survives_a_dropped_receiver_without_os_calls(){
        let (send,receive)=mpsc::channel::<Result<Value,String>>();unsafe{completed(Box::into_raw(Box::new(send)) as *mut _,true,2);}assert_eq!(receive.recv().unwrap().unwrap()["state"],"yes");
        let (send,receive)=mpsc::channel::<Result<Value,String>>();drop(receive);unsafe{completed(Box::into_raw(Box::new(send)) as *mut _,false,0);}
    }
}
