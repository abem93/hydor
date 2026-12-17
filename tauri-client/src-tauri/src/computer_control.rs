//! Native stop controls. No path here grants computer permissions or starts an agent.
use std::collections::HashMap;
use std::process::ChildStdin;
use std::sync::{mpsc, Arc, Mutex};
use tauri::Manager;
use std::sync::{Condvar,atomic::{AtomicU64,AtomicBool,Ordering}};
use crate::control_overlay::{Overlay,Words,Step};

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Key { Escape, Emergency }
trait Keys {
    fn register(&mut self, key: Key) -> Result<(), String>;
    fn release(&mut self, key: Key) -> Result<(), String>;
}
#[derive(Default)]
struct Model { active: bool, lent: bool, escape: bool, emergency: bool }
impl Model {
    fn clear(&mut self, keys: &mut impl Keys) -> Result<(), String> {
        let mut result = Ok(());
        if self.escape { match keys.release(Key::Escape) { Ok(()) => self.escape = false, Err(e) => result = Err(e) } }
        if self.emergency { match keys.release(Key::Emergency) { Ok(()) => self.emergency = false, Err(e) => result = Err(e) } }
        self.active = self.escape || self.emergency;
        self.lent = false;
        result
    }
    fn update(&mut self, keys: &mut impl Keys, active: bool, lent: bool) -> Result<(), String> {
        if !active { return self.clear(keys); }
        self.active = true; self.lent = lent;
        let result = (|| {
            if !self.emergency { keys.register(Key::Emergency)?; self.emergency = true; }
            if lent && self.escape { keys.release(Key::Escape)?; self.escape = false; }
            if !lent && !self.escape { keys.register(Key::Escape)?; self.escape = true; }
            Ok(())
        })();
        if result.is_err() { let _ = self.clear(keys); }
        result
    }
    fn stops(&self, key: Key) -> bool { self.active && match key { Key::Escape => self.escape && !self.lent, Key::Emergency => self.emergency } }
}
// A queued main-thread update must belong to the same live backend as when it was received.
#[derive(Default)]
struct Fence { generation: u64, revision: u64, connected: bool }
impl Fence {
    fn begin(&mut self, generation: u64) -> Option<u64> {
        if generation == 0 || generation <= self.generation { return None; }
        self.generation = generation; self.revision += 1; self.connected = true;
        Some(self.revision)
    }
    fn disconnect(&mut self) -> u64 { self.revision += 1; self.connected = false; self.revision }
    fn ticket(&self, generation: u64) -> Option<u64> {
        (self.connected && self.generation == generation).then_some(self.revision)
    }
    fn accepts(&self, revision: u64) -> bool { self.connected && self.revision == revision }
}
struct Timeline{revision:u64,ticket:u64,steps:Vec<Step>,started:std::time::Instant}
#[derive(Default)]struct PointerQueue{job:Mutex<Option<Timeline>>,changed:Condvar}
struct Service {
    input: Arc<Mutex<ChildStdin>>,
    fixture: bool,
    overlay:Mutex<Overlay>,
    pointer_epoch:AtomicU64,
    pointer_queue:Arc<PointerQueue>,
    model: Mutex<Model>,
    fence: Mutex<Fence>,
    pending: Mutex<HashMap<String, mpsc::Sender<Result<usize, String>>>>,
}
struct NativeKeys<'a> { app: &'a tauri::AppHandle, fixture: bool }
#[cfg(target_os = "macos")]
fn shortcut(key: Key) -> tauri_plugin_global_shortcut::Shortcut {
    use tauri_plugin_global_shortcut::{Code, Modifiers, Shortcut};
    Shortcut::new(if key == Key::Emergency { Some(Modifiers::SUPER | Modifiers::SHIFT) } else { None }, Code::Escape)
}
impl Keys for NativeKeys<'_> {
    fn register(&mut self, key: Key) -> Result<(), String> {
        if self.fixture { return Ok(()); }
        #[cfg(target_os = "macos")] {
            use tauri_plugin_global_shortcut::GlobalShortcutExt;
            self.app.global_shortcut().register(shortcut(key)).map_err(|_| "A required computer-stop shortcut is unavailable".to_string())
        }
        #[cfg(not(target_os = "macos"))] { let _ = key; Err("Native stop shortcuts are unavailable on this platform".into()) }
    }
    fn release(&mut self, key: Key) -> Result<(), String> {
        if self.fixture { return Ok(()); }
        #[cfg(target_os = "macos")] {
            use tauri_plugin_global_shortcut::GlobalShortcutExt;
            // This registry tracks only this application's keys. Never release another app's shortcut.
            if self.app.global_shortcut().is_registered(shortcut(key)) { self.app.global_shortcut().unregister(shortcut(key)).map_err(|_|"A required computer-stop shortcut could not be released".to_string())?; }
            Ok(())
        }
        #[cfg(not(target_os = "macos"))] { let _ = key; Ok(()) }
    }
}

pub fn install(app: &mut tauri::App, input: Arc<Mutex<ChildStdin>>, fixture: bool) -> tauri::Result<()> {
    #[cfg(target_os = "macos")]
    {
        // Initializing the plugin owns no global key; scratch mode never calls its registration API.
        use tauri_plugin_global_shortcut::ShortcutState;
        app.handle().plugin(tauri_plugin_global_shortcut::Builder::new().with_handler(|app, pressed, event| {
            if event.state() != ShortcutState::Pressed { return; }
            let key = if pressed == &shortcut(Key::Escape) { Key::Escape } else if pressed == &shortcut(Key::Emergency) { Key::Emergency } else { return; };
            let stop = app.try_state::<Service>().is_some_and(|state| state.model.lock().ok().is_some_and(|model| model.stops(key)));
            if stop { let app = app.clone(); tauri::async_runtime::spawn(async move { let _ = request_stop(app).await; }); }
        }).build())?;
    }
    let pointer_queue=Arc::new(PointerQueue::default());
    app.manage(Service { input, fixture, overlay:Mutex::new(Overlay::new(fixture)),pointer_epoch:AtomicU64::new(0),pointer_queue:pointer_queue.clone(), model:Mutex::new(Model::default()), fence:Mutex::new(Fence::default()), pending:Mutex::new(HashMap::new()) });
    start_pointer_worker(app.handle().clone(),pointer_queue);
    Ok(())
}

pub fn begin_generation(app: &tauri::AppHandle, message: &serde_json::Value) {
    let Some(generation) = message["generation"].as_u64() else { return; };
    let Some(state) = app.try_state::<Service>() else { return; };
    let revision = state.fence.lock().ok().and_then(|mut fence| fence.begin(generation));
    if let Some(revision) = revision { clear_controls(app, revision); }
}

/// Share the private backend-generation fence, never frontend authorization.
pub fn backend_revision(app: &tauri::AppHandle, generation: u64) -> Option<u64> {
    app.try_state::<Service>()?.fence.lock().ok()?.ticket(generation)
}
pub fn backend_accepts(app: &tauri::AppHandle, revision: u64) -> bool {
    app.try_state::<Service>().is_some_and(|state|state.fence.lock().ok().is_some_and(|fence|fence.accepts(revision)))
}

fn clear_controls(app: &tauri::AppHandle, revision: u64) {
    let native = app.clone();
    let _ = app.run_on_main_thread(move || {
        let Some(state) = native.try_state::<Service>() else { return; };
        let Ok(fence) = state.fence.lock() else { return; };
        if fence.revision != revision { return; }
        state.pointer_epoch.fetch_add(1,Ordering::AcqRel);state.pointer_queue.changed.notify_one();
        if let Ok(mut model) = state.model.lock() { let _ = model.clear(&mut NativeKeys{app:&native,fixture:state.fixture});
            #[cfg(target_os="macos")] crate::tray::controls(&native,model.active,"An agent is using your Mac");
        };
        if let Ok(mut overlay)=state.overlay.lock(){overlay.clear();};
    });
}

pub fn event(app:&tauri::AppHandle,message:&serde_json::Value){
 let Some(generation)=message["generation"].as_u64()else{return;};let Some(state)=app.try_state::<Service>()else{return;};
 let Some(revision)=state.fence.lock().ok().and_then(|fence|fence.ticket(generation))else{return;};
 if message["event"]=="pointer"{
  let Some(steps)=crate::control_overlay::steps(&message["steps"])else{return;};
  let ticket=state.pointer_epoch.fetch_add(1,Ordering::AcqRel)+1;
  if let Ok(mut job)=state.pointer_queue.job.lock(){*job=Some(Timeline{revision,ticket,steps,started:std::time::Instant::now()});state.pointer_queue.changed.notify_one();}return;
 }
 let event=message["event"].as_str().unwrap_or("");
 let action=match event{"computer"=>message["active"].as_bool().map(|active|(Some(active),None)),"esc"=>message["on"].as_bool().map(|on|(None,Some(!on))),"glow" if message["show"]==true=>Some((None,None)),_=>None};
 let Some((active,lent))=action else{return;};let words=Words::read(message);let event=event.to_string();let native=app.clone();
 let _=app.run_on_main_thread(move||{
  let Some(state)=native.try_state::<Service>()else{return;};let Ok(fence)=state.fence.lock()else{return;};if !fence.accepts(revision){return;}
  let failed=(||{let mut model=state.model.lock().map_err(|_|())?;let mut overlay=state.overlay.lock().map_err(|_|())?;
   if event=="glow"{if !model.active||!model.emergency{return Ok(());}return overlay.restore().map_err(|_|());}
   let active=active.unwrap_or(model.active);let lent=lent.unwrap_or(model.lent);
   model.update(&mut NativeKeys{app:&native,fixture:state.fixture},active,lent).map_err(|_|())?;
   if event=="computer"{let using=words.using.clone();if active{overlay.activate(words).map_err(|_|())?;}else{state.pointer_epoch.fetch_add(1,Ordering::AcqRel);state.pointer_queue.changed.notify_one();if !model.active{overlay.clear();}}
    #[cfg(target_os="macos")] crate::tray::controls(&native,model.active,&using);
   }Ok::<_,()>(())
  })().is_err();
  if failed{let app=native.clone();tauri::async_runtime::spawn(async move{let _=request_stop(app).await;});}
 });
}
fn pointer_current(app:&tauri::AppHandle,revision:u64,ticket:u64)->bool{
 backend_accepts(app,revision)&&app.try_state::<Service>().is_some_and(|state|state.pointer_epoch.load(Ordering::Acquire)==ticket)
}
fn start_pointer_worker(app:tauri::AppHandle,queue:Arc<PointerQueue>){
 std::thread::spawn(move||{
  let in_flight=Arc::new(AtomicBool::new(false));
  'jobs:loop{
   let job={let Ok(mut job)=queue.job.lock()else{return;};while job.is_none(){job=match queue.changed.wait(job){Ok(job)=>job,Err(_)=>return};}job.take().unwrap()};
   let mut frames=Vec::new();for step in job.steps{frames.push(step.clone());if step.act=="drag"{let mut end=step;end.at=end.at.saturating_add(end.ms);end.act="up".into();frames.push(end);}}frames.sort_by_key(|step|step.at);
   for step in frames{
    loop{
     if !pointer_current(&app,job.revision,job.ticket){continue 'jobs;}
     let Ok(queued)=queue.job.lock()else{return;};if queued.is_some(){continue 'jobs;}
     let elapsed=job.started.elapsed().as_millis();if !in_flight.load(Ordering::Acquire)&&elapsed>=u128::from(step.at){break;}
     let delay=std::time::Duration::from_millis(16.min((u128::from(step.at).saturating_sub(elapsed)).max(1) as u64));
     if queue.changed.wait_timeout(queued,delay).is_err(){return;}
    }
    in_flight.store(true,Ordering::Release);let flight=in_flight.clone();let native=app.clone();let failed=in_flight.clone();
    if app.run_on_main_thread(move||{
     struct Complete(Arc<AtomicBool>);impl Drop for Complete{fn drop(&mut self){self.0.store(false,Ordering::Release);}}
     let _complete=Complete(flight);
     if !pointer_current(&native,job.revision,job.ticket){return;}
     if let Some(state)=native.try_state::<Service>(){if let Ok(model)=state.model.lock(){if !model.active||!model.emergency{return;}}else{return;};if let Ok(mut overlay)=state.overlay.lock(){overlay.point(&step);};}
    }).is_err(){failed.store(false,Ordering::Release);}
   }
  }
 });
}

fn unexpired(expires: u64) -> bool {
    let now = std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|d| d.as_millis()).unwrap_or(u128::MAX);
    u128::from(expires) >= now && u128::from(expires) <= now.saturating_add(1500)
}

/// Private readiness, capture concealment and Escape lending all share the owned backend fence.
pub fn request(app:&tauri::AppHandle,message:&serde_json::Value){
 let what=match message["what"].as_str(){Some("computer-controls")=>"computer-controls",Some("glow") if message["show"]==false=>"glow",Some("esc") if message["on"]==false=>"esc",_=>return};
 let (Some(id),Some(generation),Some(expires))=(message["id"].as_str(),message["generation"].as_u64(),message["expiresAt"].as_u64())else{return;};
 if !uuid::Uuid::parse_str(id).is_ok_and(|value|value.to_string()==id){return;}
 let Some(state)=app.try_state::<Service>()else{return;};let revision=state.fence.lock().ok().and_then(|fence|fence.ticket(generation));
 let id=id.to_string();let native=app.clone();
 let _=app.run_on_main_thread(move||{
  let Some(state)=native.try_state::<Service>()else{return;};let mut failed=false;
  let ok=(||{
   if !unexpired(expires){return false;}let Ok(fence)=state.fence.lock()else{return false;};if !revision.is_some_and(|revision|fence.accepts(revision)){return false;}
   let Ok(mut model)=state.model.lock()else{return false;};if !model.active||!model.emergency{return false;}
   match what{
    "esc"=>{let result=model.update(&mut NativeKeys{app:&native,fixture:state.fixture},true,true);failed=result.is_err();result.is_ok()&&model.emergency&&!model.escape},
    "computer-controls"=>{if !model.escape||model.lent{return false;}let Ok(mut overlay)=state.overlay.lock()else{return false;};failed=overlay.refresh().is_err();!failed&&overlay.ready()},
    "glow"=>{state.pointer_epoch.fetch_add(1,Ordering::AcqRel);state.pointer_queue.changed.notify_one();let Ok(mut overlay)=state.overlay.lock()else{return false;};failed=overlay.conceal().is_err();!failed&&overlay.concealed()},_=>false,
   }
  })();
  if matches!(what,"glow"|"computer-controls")&&ok{
   // Allow the visibility change to commit, then recheck its state on the main thread.
   // Window sharing hints alone do not prove capture concealment on newer macOS.
   let callback=native.clone();std::thread::spawn(move||{std::thread::sleep(std::time::Duration::from_millis(60));let owned=callback.clone();let _=callback.run_on_main_thread(move||{
    let Some(state)=owned.try_state::<Service>()else{return;};let keys=state.model.lock().ok().is_some_and(|model|model.active&&model.emergency&&(what=="glow"||(model.escape&&!model.lent)));
    let visible=state.overlay.lock().ok().is_some_and(|overlay|if what=="glow"{overlay.concealed()}else{overlay.ready()});
    let valid=unexpired(expires)&&revision.is_some_and(|revision|backend_accepts(&owned,revision))&&keys&&visible;
    let _=crate::write_reply(&state.input,&serde_json::json!({"type":"computer-control-reply","id":id,"generation":generation,"what":what,"ok":valid}));
   });});
  }else{let _=crate::write_reply(&state.input,&serde_json::json!({"type":"computer-control-reply","id":id,"generation":generation,"what":what,"ok":ok}));}
  if failed{let app=native.clone();tauri::async_runtime::spawn(async move{let _=request_stop(app).await;});}
 });
}

pub fn backend_gone(app: &tauri::AppHandle) {
    if let Some(state) = app.try_state::<Service>() {
        if let Ok(mut pending) = state.pending.lock() { for (_, reply) in pending.drain() { let _ = reply.send(Err("The backend stopped".into())); } }
    }
    if let Some(state) = app.try_state::<Service>() {
        let revision = state.fence.lock().ok().map(|mut fence| fence.disconnect());
        if let Some(revision) = revision { clear_controls(app, revision); }
    }
}

pub fn reply(app: &tauri::AppHandle, message: &serde_json::Value) {
    let Some(id) = message["id"].as_str() else { return; };
    let Some(state) = app.try_state::<Service>() else { return; };
    if let Ok(mut pending) = state.pending.lock() {
        if let Some(reply) = pending.remove(id) {
            let result = if message["ok"] == true { message["stopped"].as_u64().and_then(|n|usize::try_from(n).ok()).ok_or_else(||"Invalid stop confirmation".to_string()) } else { Err("The backend did not confirm computer stop".into()) };
            let _ = reply.send(result);
        }
    };
}

pub async fn request_stop(app: tauri::AppHandle) -> Result<usize, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let state = app.try_state::<Service>().ok_or("There is no owned backend to stop")?;
        let (generation, revision) = {
            let fence = state.fence.lock().map_err(|_|"Native stop controls are unavailable")?;
            let revision = fence.ticket(fence.generation).ok_or("The owned backend is unavailable")?;
            (fence.generation,revision)
        };
        let id = uuid::Uuid::new_v4().to_string(); let (sender, receiver) = mpsc::channel();
        {
            let mut pending = state.pending.lock().map_err(|_|"Native stop controls are unavailable")?;
            if pending.len() >= 8 { return Err("Computer stop is already pending".into()); }
            pending.insert(id.clone(),sender);
        }
        let sent = crate::write_reply(&state.input,&serde_json::json!({"type":"computer-stop","id":id,"generation":generation})).is_ok();
        let result = if sent { receiver.recv_timeout(std::time::Duration::from_secs(6)).unwrap_or_else(|_|Err("The backend did not confirm computer stop".into())) } else { Err("The owned backend channel is unavailable".into()) };
        if let Ok(mut pending) = state.pending.lock() { pending.remove(&id); }
        // An unconfirmed stop keeps the keys armed, so a user can retry.
        if !state.fence.lock().map_err(|_|"Native stop controls are unavailable")?.accepts(revision) {
            return Err("The backend changed before computer stop was confirmed".into());
        }
        // Backend active=false events are ordered on its pipe. A later stop reply must not
        // clear controls armed by a newly approved action in the same backend generation.
        result
    }).await.map_err(|_|"Native computer stop failed".to_string())?
}

#[cfg(target_os = "macos")]
pub fn menu(app: &mut tauri::App) -> tauri::Result<()> {
    use tauri::menu::{MenuItem, SubmenuBuilder};
    if app.try_state::<Service>().is_none() { return Ok(()); }
    let stop = MenuItem::with_id(app,"computer-stop","Stop",true,Some("Cmd+Shift+Escape"))?;
    let submenu = SubmenuBuilder::new(app,"Computer").item(&stop).build()?;
    if let Some(menu) = app.menu() { menu.append(&submenu)?; }
    app.on_menu_event(|app,event| { if event.id().as_ref()=="computer-stop" { let app=app.clone();tauri::async_runtime::spawn(async move { let _=request_stop(app).await; }); } });
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn queued_old_backend_updates_and_stop_results_cannot_change_new_controls() {
        let mut fence = Fence::default();
        assert!(fence.ticket(0).is_none());
        let old = fence.begin(1).unwrap();
        assert_eq!(fence.ticket(1),Some(old));
        fence.disconnect();
        assert!(!fence.accepts(old)); assert!(fence.ticket(1).is_none());
        let current = fence.begin(2).unwrap();
        assert!(!fence.accepts(old)); assert!(fence.accepts(current));
        assert!(fence.ticket(1).is_none()); assert_eq!(fence.ticket(2),Some(current));
        assert!(fence.begin(1).is_none()); assert!(fence.begin(2).is_none());
        assert!(fence.accepts(current));
    }
    #[derive(Default)]
    struct FakeKeys { held:Vec<Key>, fail:Option<Key>, fail_release:Option<Key> }
    impl Keys for FakeKeys {
        fn register(&mut self,key:Key)->Result<(),String>{if self.fail==Some(key){return Err("fixture conflict".into());}assert!(!self.held.contains(&key));self.held.push(key);Ok(())}
        fn release(&mut self,key:Key)->Result<(),String>{if self.fail_release==Some(key){return Err("fixture release failure".into());}assert!(self.held.contains(&key));self.held.retain(|held|*held!=key);Ok(())}
    }
    #[test]
    fn stop_keys_exist_only_while_active_and_lending_esc_keeps_the_emergency_key() {
        let mut model=Model::default();let mut keys=FakeKeys::default();
        assert!(!model.stops(Key::Emergency));model.update(&mut keys,true,false).unwrap();
        assert!(model.stops(Key::Escape)&&model.stops(Key::Emergency));
        model.update(&mut keys,true,true).unwrap();assert!(!model.stops(Key::Escape));assert!(model.stops(Key::Emergency));
        model.update(&mut keys,true,true).unwrap();assert_eq!(keys.held,vec![Key::Emergency]);
        model.update(&mut keys,true,false).unwrap();assert!(model.stops(Key::Escape));
        model.update(&mut keys,false,false).unwrap();assert!(keys.held.is_empty());assert!(!model.stops(Key::Emergency));
    }
    #[test]
    fn failed_escape_release_cannot_be_acknowledged_or_forget_the_owned_key() {
        let mut model=Model::default();let mut keys=FakeKeys::default();
        model.update(&mut keys,true,false).unwrap(); keys.fail_release=Some(Key::Escape);
        assert!(model.update(&mut keys,true,true).is_err());
        assert!(model.escape && model.stops(Key::Escape));
        assert_eq!(keys.held,vec![Key::Escape]);
        keys.fail_release=None; model.clear(&mut keys).unwrap();assert!(keys.held.is_empty());
    }
    #[test]
    fn expired_requests_and_implausible_future_deadlines_are_refused() {
        assert!(!unexpired(0)); assert!(!unexpired(u64::MAX));
        let now=std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).unwrap().as_millis() as u64;
        assert!(unexpired(now+1000)); assert!(!unexpired(now+5000));
    }
    #[test]
    fn shortcut_conflict_rolls_back_only_owned_keys_and_cannot_leave_control_active() {
        for failure in [Key::Emergency,Key::Escape] {
            let mut model=Model::default();let mut keys=FakeKeys{fail:Some(failure),..Default::default()};
            assert!(model.update(&mut keys,true,false).is_err());assert!(!model.active);assert!(keys.held.is_empty());
            assert!(!model.stops(Key::Escape)&&!model.stops(Key::Emergency));
        }
    }
}
