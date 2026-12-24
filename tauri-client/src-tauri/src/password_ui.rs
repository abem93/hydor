//! Native saved-login and owned personal-tab actions. Values stay on private pipes.
use serde_json::{json, Value};
use std::{
    collections::HashMap,
    sync::{
        atomic::{AtomicBool, AtomicU64, Ordering},
        mpsc, Arc, Condvar, Mutex,
    },
    time::{Duration, Instant, SystemTime, UNIX_EPOCH},
};
use tauri::{Manager, WebviewWindow};
use zeroize::{Zeroize, Zeroizing};
const ERROR: &str = "The saved-password action could not be completed.";
const WAIT: Duration = Duration::from_secs(15);
const CLIPBOARD_MS: u64 = 30_000;
struct PrivateValue(Value);
fn scrub(value: &mut Value) {
    match value {
        Value::String(text) => text.zeroize(),
        Value::Array(values) => values.iter_mut().for_each(scrub),
        Value::Object(values) => values.values_mut().for_each(scrub),
        _ => {}
    }
}
impl Drop for PrivateValue {
    fn drop(&mut self) {
        scrub(&mut self.0);
    }
}
struct Pending {
    generation: u64,
    expires: Instant,
    sender: mpsc::Sender<Result<PrivateValue, String>>,
}
#[derive(Clone)]
struct Lease {
    id: String,
    count: isize,
    fixture: bool,
    deadline: Instant,
    queued: bool,
}
#[derive(Default)]
struct Expiry {
    lease: Mutex<Option<Lease>>,
    changed: Condvar,
    started: AtomicBool,
    stopped: AtomicBool,
}
#[derive(Default)]
struct FixtureClipboard {
    count: isize,
    text: Zeroizing<String>,
}
impl FixtureClipboard {
    fn put(&mut self, text: &str) -> isize {
        self.count += 1;
        self.text = Zeroizing::new(text.to_string());
        self.count
    }
    fn clear_if(&mut self, count: isize) -> bool {
        if self.count != count {
            return false;
        }
        self.put("");
        true
    }
}
struct Imported {
    source: crate::password_import::Source,
    generation: u64,
    expires: Instant,
}
#[derive(Default)]
pub struct PasswordUi {
    actions: Mutex<()>,
    imports: Mutex<HashMap<String, Imported>>,
    generation: AtomicU64,
    pending: Mutex<HashMap<String, Pending>>,
    expiry: Arc<Expiry>,
    clipboard: Mutex<FixtureClipboard>,
}
impl PasswordUi {
    fn reset(&self, generation: u64) {
        self.generation.store(generation, Ordering::Release);
        if let Ok(mut imports) = self.imports.lock() {
            imports.clear();
        }
        if let Ok(mut pending) = self.pending.lock() {
            for (_, p) in pending.drain() {
                let _ = p.sender.send(Err(ERROR.into()));
            }
        }
    }
    fn receive(&self, message: &mut Value) {
        let answer = PrivateValue(
            message
                .get_mut("answer")
                .map(Value::take)
                .unwrap_or(Value::Null),
        );
        let Some(id) = message["id"].as_str() else {
            return;
        };
        let Ok(mut pending) = self.pending.lock() else {
            return;
        };
        let Some(p) = pending.get(id) else {
            return;
        };
        if message["generation"].as_u64() != Some(p.generation)
            || self.generation.load(Ordering::Acquire) != p.generation
        {
            return;
        }
        let p = pending.remove(id).unwrap();
        let result = if message["ok"] == true && p.expires > Instant::now() && answer.0.is_object()
        {
            Ok(answer)
        } else {
            Err(ERROR.into())
        };
        let _ = p.sender.send(result);
    }
}
pub fn event(app: &tauri::AppHandle, message: &mut Value) -> bool {
    let Some(state) = app.try_state::<PasswordUi>() else {
        return false;
    };
    match message["type"].as_str() {
        Some("ready") => {
            let generation = message["generation"].as_u64().unwrap_or(0);
            if state.generation.load(Ordering::Acquire) != generation {
                state.reset(generation);
            }
        }
        Some("backend-stopped") => state.reset(0),
        Some("password-client-reply") => {
            state.receive(message);
            return true;
        }
        _ => {}
    }
    false
}
pub fn disconnected(app: &tauri::AppHandle) {
    if let Some(state) = app.try_state::<PasswordUi>() {
        state.reset(0);
    }
}
fn current(app: &tauri::AppHandle, generation: u64) -> bool {
    generation != 0
        && app
            .try_state::<PasswordUi>()
            .is_some_and(|state| state.generation.load(Ordering::Acquire) == generation)
}
fn authorized(window: &WebviewWindow, generation: u64) -> bool {
    crate::desktop_bridge::authorized(window) && current(window.app_handle(), generation)
}
fn ask(
    window: &WebviewWindow,
    generation: u64,
    op: &str,
    fields: Value,
) -> Result<PrivateValue, String> {
    let fields = PrivateValue(fields);
    if !authorized(window, generation) {
        return Err("The owned app page changed".into());
    }
    let app = window.app_handle();
    let state = app.state::<PasswordUi>();
    let id = uuid::Uuid::new_v4().to_string();
    let expires = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map_err(|_| ERROR)?
        .as_millis()
        + WAIT.as_millis();
    let (sender, receiver) = mpsc::channel();
    {
        let mut pending = state.pending.lock().map_err(|_| ERROR)?;
        if pending.len() >= 8 || !current(app, generation) {
            return Err(ERROR.into());
        }
        pending.insert(
            id.clone(),
            Pending {
                generation,
                expires: Instant::now() + WAIT,
                sender,
            },
        );
    }
    let mut fields = fields;
    let request = PrivateValue(
        json!({"type":"password-client-request","id":id,"generation":generation,"expiresAt":expires as u64,"op":op,"payload":fields.0.take()}),
    );
    let sent = app
        .try_state::<Mutex<crate::ManagedHost>>()
        .is_some_and(|host| {
            host.lock()
                .ok()
                .is_some_and(|host| crate::write_reply(&host.input, &request.0).is_ok())
        });
    let result = if sent {
        receiver
            .recv_timeout(WAIT + Duration::from_secs(1))
            .unwrap_or_else(|_| Err(ERROR.into()))
    } else {
        Err(ERROR.into())
    };
    if let Ok(mut pending) = state.pending.lock() {
        pending.remove(&id);
    }
    if !authorized(window, generation) {
        return Err("The owned app page changed".into());
    }
    result
}
fn target_id(value: &Value) -> bool {
    value.as_str().is_some_and(|s| !s.is_empty() && s.len() <= 128 && s.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'_' || b == b'-'))
}
fn tab_fields(value: &Value) -> bool {
    exact(value, &["target","host","password","signup"], &[]) && target_id(&value["target"]) &&
        bounded(&value["host"],1024) && value["password"].is_boolean() && value["signup"].is_boolean()
}
fn fill_result(value: &Value) -> bool {
    exact(value, &["filled"], &[]) && value["filled"].as_u64().is_some_and(|n| n <= 10000)
}
fn passkey_state(value: &Value) -> bool {
    let platform = if cfg!(target_os="macos") {"mac"} else if cfg!(target_os="windows") {"windows"} else {"linux"};
    exact(value, &["platform","securityKeys","platformAuth","synced","browserWindow"], &[]) &&
        value["platform"] == platform && value["platformAuth"] == "none" && value["synced"] == false &&
        value["securityKeys"].is_boolean() && value["browserWindow"] == value["securityKeys"]
}
fn pending_id(value:&Value)->bool {
 value.as_str().and_then(|id|id.strip_prefix("pq_")).is_some_and(|id|id.len()==22&&id.bytes().all(|b|b.is_ascii_alphanumeric()||b==b'_'||b==b'-'))
}
fn pending_state(value:&Value)->bool {
 if !exact(value,&["tabs","pending"],&[]){return false;}
 let (Some(tabs),Some(questions))=(value["tabs"].as_array(),value["pending"].as_array())else{return false;};
 if tabs.len()>64||questions.len()>64{return false;}
 let mut targets=std::collections::HashSet::new();let mut ids=std::collections::HashSet::new();
 tabs.iter().all(|tab|tab_fields(tab)&&targets.insert(tab["target"].as_str().unwrap_or("")))&&questions.iter().all(|q|exact(q,&["id","target","host","username","kind"],&[])&&pending_id(&q["id"])&&ids.insert(q["id"].as_str().unwrap_or(""))&&q["target"].as_str().is_some_and(|t|targets.contains(t))&&bounded(&q["host"],1024)&&bounded(&q["username"],500)&&(q["kind"]=="save"||q["kind"]=="update"))
}
fn record_id(value: &Value) -> bool {
    value
        .as_str()
        .and_then(|id| id.strip_prefix("lg_"))
        .is_some_and(|id| {
            id.len() == 12
                && id
                    .bytes()
                    .all(|b| b.is_ascii_alphanumeric() || b == b'_' || b == b'-')
        })
}
fn bounded(value: &Value, limit: usize) -> bool {
    value
        .as_str()
        .is_some_and(|text| text.encode_utf16().count() <= limit)
}
fn exact(value: &Value, required: &[&str], optional: &[&str]) -> bool {
    value.as_object().is_some_and(|map| {
        required.iter().all(|key| map.contains_key(*key))
            && map
                .keys()
                .all(|key| required.contains(&key.as_str()) || optional.contains(&key.as_str()))
    })
}
fn save_fields(value: &Value) -> bool {
    exact(value, &[], &["id", "url", "username", "password", "note"])
        && value.as_object().is_some_and(|map| !map.is_empty())
        && value.get("id").is_none_or(record_id)
        && [
            ("url", 8192),
            ("username", 500),
            ("password", 4096),
            ("note", 2000),
        ]
        .iter()
        .all(|(key, max)| value.get(*key).is_none_or(|v| bounded(v, *max)))
}
fn metadata(answer: &mut PrivateValue) -> Result<Value, String> {
    let login = answer
        .0
        .get_mut("login")
        .filter(|value| value.is_object())
        .ok_or(ERROR)?;
    if !record_id(&login["id"]) || login.get("password").is_some() {
        return Err(ERROR.into());
    }
    let mut result = serde_json::Map::new();
    for key in [
        "id",
        "host",
        "origin",
        "username",
        "note",
        "agent",
        "agentNames",
        "createdAt",
        "updatedAt",
        "usedAt",
        "breached",
        "checkedAt",
    ] {
        if let Some(value) = login.get_mut(key) {
            result.insert(key.into(), value.take());
        }
    }
    Ok(json!({"login":result}))
}
fn secret(answer: &mut PrivateValue, key: &str, limit: usize) -> Result<Zeroizing<String>, String> {
    if !bounded(&answer.0[key], limit) {
        return Err(ERROR.into());
    }
    match answer.0.get_mut(key).map(Value::take) {
        Some(Value::String(text)) => Ok(Zeroizing::new(text)),
        _ => Err(ERROR.into()),
    }
}
#[cfg(target_os = "macos")]
fn native_put(text: &str) -> Result<isize, String> {
    use objc2_app_kit::{NSPasteboard, NSPasteboardTypeString};
    use objc2_foundation::{MainThreadMarker, NSString};
    let _main = MainThreadMarker::new().ok_or("Clipboard writes require the main thread")?;
    let board = NSPasteboard::generalPasteboard();
    board.clearContents();
    if !board.setString_forType(&NSString::from_str(text), unsafe { NSPasteboardTypeString }) {
        return Err("The clipboard is unavailable".into());
    }
    Ok(board.changeCount())
}
#[cfg(target_os = "macos")]
fn native_clear(count: isize) -> bool {
    use objc2_app_kit::NSPasteboard;
    if objc2_foundation::MainThreadMarker::new().is_none() {
        return false;
    }
    let board = NSPasteboard::generalPasteboard();
    if board.changeCount() != count {
        return false;
    }
    board.clearContents();
    true
}
fn retire(app: &tauri::AppHandle, id: &str) {
    let Some(state) = app.try_state::<PasswordUi>() else {
        return;
    };
    let Ok(mut pending) = state.expiry.lease.lock() else {
        return;
    };
    let Some(lease) = pending.as_ref().filter(|lease| lease.id == id) else {
        return;
    };
    if lease.fixture {
        if let Ok(mut clipboard) = state.clipboard.lock() {
            clipboard.clear_if(lease.count);
        }
    } else {
        #[cfg(target_os = "macos")]
        {
            native_clear(lease.count);
        }
    }
    *pending = None;
    state.expiry.changed.notify_all();
}
fn worker(app: tauri::AppHandle) {
    let state = app.state::<PasswordUi>();
    let expiry = state.expiry.clone();
    if expiry.started.swap(true, Ordering::AcqRel) {
        return;
    }
    std::thread::spawn(move || {
        let Ok(mut pending) = expiry.lease.lock() else {
            return;
        };
        while !expiry.stopped.load(Ordering::Acquire) {
            if let Some(lease) = pending.as_mut().filter(|lease| !lease.queued) {
                let delay = lease.deadline.saturating_duration_since(Instant::now());
                if !delay.is_zero() {
                    let Ok((next, _)) = expiry.changed.wait_timeout(pending, delay) else {
                        break;
                    };
                    pending = next;
                    continue;
                }
                lease.queued = true;
                let id = lease.id.clone();
                drop(pending);
                let target = app.clone();
                if app
                    .run_on_main_thread(move || retire(&target, &id))
                    .is_err()
                {
                    expiry.stopped.store(true, Ordering::Release);
                    break;
                }
                let Ok(next) = expiry.lease.lock() else {
                    break;
                };
                pending = next;
            } else {
                let Ok(next) = expiry.changed.wait(pending) else {
                    break;
                };
                pending = next;
            }
        }
    });
}
fn copy(
    window: &WebviewWindow,
    generation: u64,
    fixture: bool,
    value: Zeroizing<String>,
) -> Result<bool, String> {
    let app = window.app_handle().clone();
    let window = window.clone();
    let (sender, receiver) = mpsc::channel();
    let active = Arc::new(AtomicBool::new(true));
    let ticket = active.clone();
    let deadline = Instant::now() + Duration::from_secs(8);
    let native = app.clone();
    app.run_on_main_thread(move || {
        let result = (|| {
            if !ticket.load(Ordering::Acquire)
                || Instant::now() >= deadline
                || !authorized(&window, generation)
            {
                return Err("The owned app page changed or expired".into());
            }
            let state = native.state::<PasswordUi>();
            let mut lease = state.expiry.lease.lock().map_err(|_| ERROR)?;
            if state.expiry.stopped.load(Ordering::Acquire) {
                return Err("Clipboard expiry is unavailable".into());
            }
            let count = if fixture {
                state.clipboard.lock().map_err(|_| ERROR)?.put(&value)
            } else {
                #[cfg(target_os = "macos")]
                {
                    native_put(&value)?
                }
                #[cfg(not(target_os = "macos"))]
                {
                    return Err("Native clipboard is unavailable".into());
                }
            };
            *lease = Some(Lease {
                id: uuid::Uuid::new_v4().to_string(),
                count,
                fixture,
                deadline: Instant::now() + Duration::from_millis(CLIPBOARD_MS),
                queued: false,
            });
            drop(lease);
            state.expiry.changed.notify_all();
            worker(native.clone());
            Ok(true)
        })();
        let _ = sender.send(result);
    })
    .map_err(|_| ERROR)?;
    let result = receiver
        .recv_timeout(Duration::from_secs(8))
        .unwrap_or_else(|_| Err("Native clipboard did not answer".into()));
    active.store(false, Ordering::Release);
    result
}
pub fn shutdown(app: &tauri::AppHandle) {
    let Some(state) = app.try_state::<PasswordUi>() else {
        return;
    };
    state.reset(0);
    state.expiry.stopped.store(true, Ordering::Release);
    state.expiry.changed.notify_all();
    let id = state
        .expiry
        .lease
        .lock()
        .ok()
        .and_then(|lease| lease.as_ref().map(|lease| lease.id.clone()));
    if let Some(id) = id {
        retire(app, &id);
    }
}
#[tauri::command]
pub async fn password_action(
    window: WebviewWindow,
    op: String,
    fields: Value,
) -> Result<Value, String> {
    let fields = PrivateValue(fields);
    if !crate::desktop_bridge::authorized(&window) {
        return Err("Saved passwords are available only in this Mac's own app pages".into());
    }
    let (fixture, folder) = crate::desktop_bridge::owned_fixture(&window)?;
    let app = window.app_handle().clone();
    let generation = app.state::<PasswordUi>().generation.load(Ordering::Acquire);
    tauri::async_runtime::spawn_blocking(move || {
        let state = app.state::<PasswordUi>(); let _action = state.actions.try_lock().map_err(|_| "Another saved-password action is pending")?;
        if !authorized(&window,generation) { return Err("The owned app page changed".into()); }
        let mut fields = fields;
        match op.as_str() {
            "pending-state" if exact(&fields.0,&[],&[]) => {
                let answer=ask(&window,generation,"pending-state",json!({}))?;
                if !pending_state(&answer.0){return Err(ERROR.into());}Ok(answer.0.clone())
            }
            "pending-show" if exact(&fields.0,&["id"],&[])&&pending_id(&fields.0["id"]) => {
                let mut answer=ask(&window,generation,"pending-show",fields.0.take())?;
                let value=secret(&mut answer,"password",4096)?;
                if !authorized(&window,generation){return Err("The owned app page changed".into());}Ok(Value::String(value.to_string()))
            }
            "pending-save" if exact(&fields.0,&["id"],&["username","password"])&&pending_id(&fields.0["id"])&&fields.0.get("username").is_none_or(|v|bounded(v,500))&&fields.0.get("password").is_none_or(|v|bounded(v,4096)) => {
                let mut answer=ask(&window,generation,"pending-save",fields.0.take())?;metadata(&mut answer)
            }
            "pending-never"|"pending-dismiss" if exact(&fields.0,&["id"],&[])&&pending_id(&fields.0["id"]) => {
                let answer=ask(&window,generation,&op,fields.0.take())?;
                if !exact(&answer.0,&["ok"],&[])||answer.0["ok"]!=true{return Err(ERROR.into());}Ok(Value::Bool(true))
            }

            "tab" if exact(&fields.0,&["target"],&[]) && target_id(&fields.0["target"]) => {
                let target=fields.0["target"].clone();
                let answer=ask(&window,generation,"tab",fields.0.take())?;
                if !tab_fields(&answer.0) || answer.0["target"] != target { return Err(ERROR.into()); }
                Ok(answer.0.clone())
            }
            "suggest" if exact(&fields.0,&["target"],&[]) && target_id(&fields.0["target"]) => {
                let answer=ask(&window,generation,"suggest",fields.0.take())?;if !fill_result(&answer.0){return Err(ERROR.into());}Ok(json!({"filled":answer.0["filled"]}))
            }
            "passkeys" if exact(&fields.0,&[],&[]) => {
                let answer=ask(&window,generation,"passkeys",json!({}))?;
                if !passkey_state(&answer.0) { return Err(ERROR.into()); }
                Ok(answer.0.clone())
            }
            "fill" if exact(&fields.0,&["target","id"],&[]) && target_id(&fields.0["target"]) && record_id(&fields.0["id"]) => {
                let answer=ask(&window,generation,"fill",fields.0.take())?;
                if !fill_result(&answer.0) { return Err(ERROR.into()); }
                Ok(json!({"filled":answer.0["filled"]}))
            }
            "save" if save_fields(&fields.0) => { let mut answer = ask(&window,generation,"save",fields.0.take())?; metadata(&mut answer) }
            "reveal" if exact(&fields.0,&["id"],&[]) && record_id(&fields.0["id"]) => {
                let mut answer = ask(&window,generation,"get",json!({"id":fields.0["id"],"use":false}))?;
                let value = secret(&mut answer,"password",4096)?;
                if !authorized(&window,generation) { return Err("The owned app page changed".into()); }
                Ok(Value::String(value.to_string()))
            }
            "copy" if exact(&fields.0,&["id","what"],&[]) && record_id(&fields.0["id"]) && ["password","username"].iter().any(|what| fields.0["what"]==*what) => {
                let mut answer = ask(&window,generation,"get",json!({"id":fields.0["id"],"use":false}))?;
                let what = fields.0["what"].as_str().ok_or(ERROR)?; let value = secret(&mut answer,what,if what=="password" {4096} else {500})?;
                Ok(Value::Bool(copy(&window,generation,fixture,value)?))
            }
            #[cfg(target_os="macos")]
            "import-pick" if exact(&fields.0,&[],&[]) || (fixture&&exact(&fields.0,&["file"],&[])&&fields.0["file"].as_str().is_some_and(|file|matches!(file,"generated-passwords.csv"|"generated-clean.csv"))) => {
                {let mut imports=state.imports.lock().map_err(|_|ERROR)?;imports.retain(|_,ticket|ticket.expires>Instant::now()&&ticket.generation==generation);if imports.len()>=8{return Err("Too many password imports are waiting".into());}}
                let selected=if fixture{Some(folder.as_ref().ok_or("Missing private import fixture folder")?.join(fields.0["file"].as_str().unwrap_or("generated-passwords.csv")))}else{rfd::FileDialog::new().set_parent(&window).set_title("Import passwords").add_filter("Passwords (CSV)",&["csv"]).pick_file()};
                let Some(file)=selected else{return Ok(Value::Null);};
                if !authorized(&window,generation){return Err("The owned app page changed".into());}
                let mut snapshot=crate::password_import::Snapshot::read(&file)?;
                let reply=ask(&window,generation,"import-text",json!({"text":std::mem::take(&mut *snapshot.text),"name":snapshot.name}))?;
                let token=reply.0["token"].as_str().filter(|token|token.len()==16&&token.bytes().all(|b|b.is_ascii_alphanumeric()||b==b'_'||b==b'-')).ok_or(ERROR)?.to_string();
                let name=reply.0["name"].as_str().ok_or(ERROR)?.to_string();
                state.imports.lock().map_err(|_|ERROR)?.insert(token.clone(),Imported{source:snapshot.source,generation,expires:Instant::now()+Duration::from_secs(900)});
                Ok(json!({"token":token,"name":name}))
            }
            "import-trash" if exact(&fields.0,&["token"],&[])&&fields.0["token"].as_str().is_some_and(|token|token.len()==16&&token.bytes().all(|b|b.is_ascii_alphanumeric()||b==b'_'||b==b'-')) => {
                let token=fields.0["token"].as_str().ok_or(ERROR)?;
                let source={let imports=state.imports.lock().map_err(|_|ERROR)?;let ticket=imports.get(token).filter(|ticket|ticket.expires>Instant::now()&&ticket.generation==generation).ok_or("Choose the export again (Import…)")?;ticket.source.clone()};
                let imported=ask(&window,generation,"import-state",json!({"token":token}))?;
                if imported.0["available"]!=true||imported.0["applied"]!=true{return Err("Import the selected snapshot before moving its export to Trash".into());}
                if !authorized(&window,generation){return Err("The owned app page changed".into());}
                source.trash(if fixture{Some(folder.as_ref().ok_or("Missing private import fixture folder")?.as_path())}else{None})?;
                state.imports.lock().map_err(|_|ERROR)?.remove(token);
                let _=ask(&window,generation,"import-forget",json!({"token":token}));
                Ok(Value::Bool(true))
            }
            "fixture-change-import" if fixture&&exact(&fields.0,&["token"],&[]) => {
                let token=fields.0["token"].as_str().ok_or(ERROR)?;
                let imports=state.imports.lock().map_err(|_|ERROR)?;
                let source=&imports.get(token).ok_or(ERROR)?.source;source.replace_fixture(folder.as_ref().ok_or("Missing private import fixture folder")?)?;Ok(Value::Bool(true))
            }
            "fixture-clipboard" if fixture && exact(&fields.0,&["expected"],&[]) && bounded(&fields.0["expected"],4096) => {
                let active = state.expiry.lease.lock().map_err(|_| ERROR)?.is_some();
                let clipboard = state.clipboard.lock().map_err(|_| ERROR)?;
                Ok(json!({"fixture":true,"matches":clipboard.text.as_str()==fields.0["expected"].as_str().unwrap(),"empty":clipboard.text.is_empty(),"expiryMs":CLIPBOARD_MS,"active":active}))
            }
            "fixture-replace" if fixture && exact(&fields.0,&["text"],&[]) && bounded(&fields.0["text"],4096) => {
                state.clipboard.lock().map_err(|_| ERROR)?.put(fields.0["text"].as_str().unwrap()); Ok(Value::Bool(true))
            }
            _ => Err("Unknown or invalid saved-password action".into())
        }
    }).await.map_err(|_| "The native saved-password action stopped".to_string())?
}
#[cfg(test)]
mod tests {
    #[test]
    fn pending_snapshots_never_carry_passwords_or_foreign_duplicate_targets() {
        let id=format!("pq_{}","a".repeat(22));
        let base=serde_json::json!({"tabs":[{"target":"tab","host":"example.test","password":false,"signup":false}],"pending":[{"id":id,"target":"tab","host":"example.test","username":"generated","kind":"save"}]});
        assert!(super::pending_state(&base));
        let mut secret=base.clone();secret["pending"][0]["password"]="never metadata".into();assert!(!super::pending_state(&secret));
        let mut foreign=base.clone();foreign["pending"][0]["target"]="foreign".into();assert!(!super::pending_state(&foreign));
        let mut duplicate=base.clone();duplicate["pending"].as_array_mut().unwrap().push(base["pending"][0].clone());assert!(!super::pending_state(&duplicate));
        assert!(!super::pending_id(&serde_json::json!("pq_short")));
    }

    use super::*;
    #[test]
    fn passkey_capabilities_are_exact_platform_metadata() {
        let platform=if cfg!(target_os="macos") {"mac"} else if cfg!(target_os="windows") {"windows"} else {"linux"};
        let base=json!({"platform":platform,"securityKeys":true,"platformAuth":"none","synced":false,"browserWindow":true});
        assert!(passkey_state(&base));
        let mut closed=base.clone();closed["securityKeys"]=false.into();closed["browserWindow"]=false.into();assert!(passkey_state(&closed));
        for (key,value) in [("password",json!("generated secret")),("securityKeys",json!("true")),("browserWindow",json!(false)),("platform",json!("other")),("platformAuth",json!("windows-hello")),("synced",json!(true))] {
            let mut invalid=base.clone();invalid[key]=value;assert!(!passkey_state(&invalid));
        }
        let mut missing=base;missing.as_object_mut().unwrap().remove("browserWindow");assert!(!passkey_state(&missing));
    }
    #[test]
    fn personal_form_actions_are_bounded_metadata_only() {
        assert!(target_id(&json!("generated-target")));
        for v in [json!(""),json!("../target"),json!("x".repeat(129)),json!(42)] { assert!(!target_id(&v)); }
        assert!(tab_fields(&json!({"target":"generated-target","host":"example.test","password":true,"signup":false})));
        assert!(!tab_fields(&json!({"target":"generated-target","host":"example.test","password":"secret","signup":false})));
        assert!(!tab_fields(&json!({"target":"generated-target","host":"example.test","password":true,"signup":false,"value":"secret"})));
        assert!(fill_result(&json!({"filled":2})));
        for v in [json!({"filled":-1}),json!({"filled":10001}),json!({"filled":1,"password":"secret"})] { assert!(!fill_result(&v)); }
    }
    #[test]
    fn request_fields_keep_record_ids_explicit_and_apply_upstream_limits() {
        assert!(save_fields(
            &json!({"url":"https://generated.example","username":"generated","password":"generated"})
        ));
        assert!(save_fields(
            &json!({"id":"lg_abcdefgh1234","password":"generated"})
        ));
        for value in [
            json!({}),
            json!({"id":"../generated"}),
            json!({"password":"x".repeat(4097)}),
            json!({"username":"x".repeat(501)}),
            json!({"note":"x".repeat(2001)}),
            json!({"password":false}),
            json!({"password":"generated","what":"pw-get"}),
        ] {
            assert!(!save_fields(&value));
        }
        assert!(bounded(&json!("😀".repeat(2048)), 4096));
        assert!(!bounded(&json!("😀".repeat(2049)), 4096));
    }
    #[test]
    fn replies_are_generation_bound_expire_and_cancel_without_exposing_values() {
        let state = PasswordUi::default();
        state.reset(1);
        let (sender, receiver) = mpsc::channel();
        state.pending.lock().unwrap().insert(
            "generated".into(),
            Pending {
                generation: 1,
                expires: Instant::now() + WAIT,
                sender,
            },
        );
        state.receive(&mut json!({"id":"generated","generation":2,"ok":true,"answer":{"password":"generated"}}));
        assert!(receiver.try_recv().is_err());
        let mut message =
            json!({"id":"generated","generation":1,"ok":true,"answer":{"password":"generated"}});
        state.receive(&mut message);
        assert!(message["answer"].is_null());
        assert!(receiver.recv().unwrap().is_ok());
        let (sender, receiver) = mpsc::channel();
        state.pending.lock().unwrap().insert(
            "expired".into(),
            Pending {
                generation: 1,
                expires: Instant::now() - Duration::from_secs(1),
                sender,
            },
        );
        state.receive(
            &mut json!({"id":"expired","generation":1,"ok":true,"answer":{"password":"generated"}}),
        );
        assert!(receiver.recv().unwrap().is_err());
        let (sender, receiver) = mpsc::channel();
        state.pending.lock().unwrap().insert(
            "cancelled".into(),
            Pending {
                generation: 1,
                expires: Instant::now() + WAIT,
                sender,
            },
        );
        state.reset(2);
        assert!(receiver.recv().unwrap().is_err());
    }
    #[test]
    fn fixture_clipboard_expiry_never_erases_a_later_copy() {
        let mut clipboard = FixtureClipboard::default();
        let first = clipboard.put("generated password");
        assert!(clipboard.clear_if(first));
        assert!(clipboard.text.is_empty());
        let second = clipboard.put("generated password");
        clipboard.put("later generated copy");
        assert!(!clipboard.clear_if(second));
        assert_eq!(clipboard.text.as_str(), "later generated copy");
        assert_eq!(CLIPBOARD_MS, 30_000);
    }
    #[test]
    fn public_login_metadata_excludes_password_values_and_private_fields_are_wiped() {
        let mut answer = PrivateValue(
            json!({"login":{"id":"lg_abcdefgh1234","username":"generated","note":"generated","unknown":"private"}}),
        );
        let public = metadata(&mut answer).unwrap();
        assert!(public["login"].get("unknown").is_none());
        assert!(public["login"].get("password").is_none());
        let mut bad =
            PrivateValue(json!({"login":{"id":"lg_abcdefgh1234","password":"generated"}}));
        assert!(metadata(&mut bad).is_err());
        let mut value = json!({"password":"generated","nested":["generated"]});
        scrub(&mut value);
        assert_eq!(value["password"], "");
        assert_eq!(value["nested"][0], "");
    }
}
