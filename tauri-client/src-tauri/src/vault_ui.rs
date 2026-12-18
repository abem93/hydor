//! Native vault controls. Recovery text stays in private IPC and native-selected files.
use serde_json::{json, Value};
use std::{
    collections::HashMap,
    fs::OpenOptions,
    io::{Read, Write},
    path::Path,
    sync::{
        atomic::{AtomicU64, Ordering},
        mpsc, Mutex,
    },
    time::{Duration, Instant, SystemTime, UNIX_EPOCH},
};
use tauri::{Manager, WebviewWindow};
use zeroize::Zeroizing;
const ERROR: &str =
    "The vault could not complete this action. Check its state and the selected recovery file.";
struct Pending {
    generation: u64,
    expires: Instant,
    sender: mpsc::Sender<Result<Value, String>>,
}
#[derive(Default)]
pub struct VaultUi {
    actions: Mutex<()>,
    generation: AtomicU64,
    pending: Mutex<HashMap<String, Pending>>,
}
impl VaultUi {
    fn reset(&self, generation: u64) {
        self.generation.store(generation, Ordering::Release);
        if let Ok(mut pending) = self.pending.lock() {
            for (_, p) in pending.drain() {
                let _ = p.sender.send(Err(ERROR.into()));
            }
        }
    }
    fn receive(&self, message: &Value) {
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
        let answer =
            if message["ok"] == true && p.expires > Instant::now() && message["answer"].is_object()
            {
                Ok(message["answer"].clone())
            } else {
                Err(ERROR.into())
            };
        let _ = p.sender.send(answer);
    }
}
pub fn event(app: &tauri::AppHandle, message: &Value) {
    let Some(state) = app.try_state::<VaultUi>() else {
        return;
    };
    match message["type"].as_str() {
        Some("ready") => {
            let generation = message["generation"].as_u64().unwrap_or(0);
            if state.generation.load(Ordering::Acquire) != generation {
                state.reset(generation);
            }
        }
        Some("backend-stopped") => state.reset(0),
        Some("vault-client-reply") => state.receive(message),
        _ => {}
    }
}
pub fn disconnected(app: &tauri::AppHandle) {
    if let Some(state) = app.try_state::<VaultUi>() {
        state.reset(0);
    }
}
fn ask(app: &tauri::AppHandle, generation: u64, op: &str, payload: Value) -> Result<Value, String> {
    let state = app.try_state::<VaultUi>().ok_or(ERROR)?;
    if generation == 0 || state.generation.load(Ordering::Acquire) != generation {
        return Err(ERROR.into());
    }
    let id = uuid::Uuid::new_v4().to_string();
    let (sender, receiver) = mpsc::channel();
    let expires = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map_err(|_| ERROR)?
        .as_millis()
        + 300000;
    {
        let mut pending = state.pending.lock().map_err(|_| ERROR)?;
        if pending.len() >= 8 || state.generation.load(Ordering::Acquire) != generation {
            return Err(ERROR.into());
        }
        pending.insert(
            id.clone(),
            Pending {
                generation,
                expires: Instant::now() + Duration::from_secs(300),
                sender,
            },
        );
    }
    let sent=app.try_state::<Mutex<crate::ManagedHost>>().is_some_and(|host|host.lock().ok().is_some_and(|host|crate::write_reply(&host.input,&json!({"type":"vault-client-request","id":id,"generation":generation,"expiresAt":expires as u64,"op":op,"payload":payload})).is_ok()));
    let answer = if sent {
        receiver
            .recv_timeout(Duration::from_secs(301))
            .unwrap_or_else(|_| Err(ERROR.into()))
    } else {
        Err(ERROR.into())
    };
    if let Ok(mut pending) = state.pending.lock() {
        pending.remove(&id);
    }
    answer
}
fn checked_ask(
    window: &WebviewWindow,
    app: &tauri::AppHandle,
    generation: u64,
    op: &str,
    payload: Value,
) -> Result<Value, String> {
    if !crate::desktop_bridge::authorized(window) {
        return Err("The owned app page changed".into());
    }
    ask(app, generation, op, payload)
}
fn write_recovery(path: &Path, text: &str) -> Result<(), String> {
    if !path.is_absolute() || text.len() > 65536 {
        return Err("Invalid recovery destination".into());
    }
    let parent = path
        .parent()
        .ok_or("Invalid recovery destination")?
        .canonicalize()
        .map_err(|_| "Recovery folder is unavailable")?;
    let path = parent.join(path.file_name().ok_or("Invalid recovery destination")?);
    let mut options = OpenOptions::new();
    options.write(true).create_new(true);
    #[cfg(unix)]
    {
        use std::os::unix::fs::OpenOptionsExt;
        options
            .mode(0o600)
            .custom_flags(libc::O_NOFOLLOW | libc::O_NONBLOCK);
    }
    let mut file = options
        .open(&path)
        .map_err(|_| "Choose a new recovery filename; existing files are never replaced")?;
    file.write_all(text.as_bytes())
        .and_then(|_| file.sync_all())
        .map_err(|_| "The recovery file was not fully saved; choose a new filename".to_string())
}
fn read_recovery(path: &Path) -> Result<Zeroizing<String>, String> {
    let mut options = OpenOptions::new();
    options.read(true);
    #[cfg(unix)]
    {
        use std::os::unix::fs::OpenOptionsExt;
        options.custom_flags(libc::O_NOFOLLOW | libc::O_NONBLOCK);
    }
    let file = options
        .open(path)
        .map_err(|_| "Choose the recovery file itself, not a link")?;
    let metadata = file
        .metadata()
        .map_err(|_| "The recovery file is unavailable")?;
    if !metadata.is_file() || metadata.len() > 65536 {
        return Err("Not a recovery file of at most 64 KB".into());
    }
    let mut bytes = Zeroizing::new(Vec::new());
    file.take(65537)
        .read_to_end(&mut bytes)
        .map_err(|_| "The recovery file could not be read")?;
    if bytes.len() > 65536 {
        return Err("The recovery file is too large".into());
    }
    Ok(Zeroizing::new(
        String::from_utf8(bytes.to_vec()).map_err(|_| "The recovery file is not UTF-8 text")?,
    ))
}
fn state_answer(answer: Value) -> Result<Value, String> {
    let state = answer
        .get("state")
        .filter(|state| state.is_object())
        .ok_or(ERROR)?;
    if !["sealed", "file", "locked", "opening"]
        .iter()
        .any(|mode| state["mode"] == *mode)
        || !state["canSeal"].is_boolean()
    {
        return Err(ERROR.into());
    }
    // Only the metadata returned by the existing public vault state is exposed to the app page.
    let mut public = serde_json::Map::new();
    for field in [
        "mode",
        "store",
        "why",
        "headlessAt",
        "error",
        "canSeal",
        "switch",
        "recovery",
        "recoveryAt",
        "offerDismissed",
        "message",
    ] {
        if let Some(value) = state.get(field) {
            public.insert(field.into(), value.clone());
        }
    }
    Ok(json!({"state":public}))
}
#[cfg(target_os = "macos")]
fn confirmed(window: &WebviewWindow, fixture: bool, title: &str, body: &str) -> bool {
    fixture
        || rfd::MessageDialog::new()
            .set_parent(window)
            .set_title(title)
            .set_description(body)
            .set_level(rfd::MessageLevel::Warning)
            .set_buttons(rfd::MessageButtons::YesNo)
            .show()
            == rfd::MessageDialogResult::Yes
}
#[tauri::command]
pub async fn vault_action(
    window: WebviewWindow,
    op: String,
    on: Option<bool>,
) -> Result<Value, String> {
    if !crate::desktop_bridge::authorized(&window) {
        return Err("Vault controls are available only in this Mac's own app pages".into());
    }
    let (fixture, folder) = crate::desktop_bridge::owned_fixture(&window)?;
    let app = window.app_handle().clone();
    let generation = app.state::<VaultUi>().generation.load(Ordering::Acquire);
    tauri::async_runtime::spawn_blocking(move || {
        let state = app.state::<VaultUi>();
        let _action = if op == "state" { None } else {
            Some(state.actions.try_lock().map_err(|_| "Another vault action is already pending".to_string())?)
        };

        if !crate::desktop_bridge::authorized(&window){return Err("The owned app page changed".into());}
        match op.as_str(){
            "state"=>state_answer(checked_ask(&window,&app,generation,"state",json!({}))?),
            #[cfg(target_os="macos")]
            "switch"=>{
                let on=on.ok_or("Missing vault switch value")?;
                if !confirmed(&window,fixture,if on{"Move the vault key into Keychain?"}else{"Put the vault key back in a file?"},if on{"The app will protect this vault key with macOS Keychain."}else{"Other programs running as you could read the key file. Existing sign-ins will remain encrypted with this key."}){return state_answer(checked_ask(&window,&app,generation,"state",json!({}))?);}
                state_answer(checked_ask(&window,&app,generation,"switch",json!({"on":on}))?)
            },
            #[cfg(target_os="macos")]
            "new"=>{
                if !confirmed(&window,fixture,"Start with a new vault key?","Keys, connected-service sign-ins, saved passwords and signatures protected by the old key cannot be read again. Use a recovery file instead when available."){return state_answer(checked_ask(&window,&app,generation,"state",json!({}))?);}
                state_answer(checked_ask(&window,&app,generation,"new",json!({}))?)
            },
            #[cfg(target_os="macos")]
            "save"=>{
                let selected=if fixture{Some(folder.ok_or("Missing private recovery fixture folder")?.join("generated-vault-recovery.txt"))}else{rfd::FileDialog::new().set_parent(&window).set_title("Save Hydor recovery key").set_file_name("Hydor recovery key.txt").save_file()};
                let Some(file)=selected else{return Ok(Value::Null);};
                if !crate::desktop_bridge::authorized(&window){return Err("The owned app page changed".into());}
                let mut answer=checked_ask(&window,&app,generation,"export",json!({}))?;
                let id=answer["id"].as_str().ok_or(ERROR)?.to_string();
                let text=match answer.get_mut("text").map(Value::take){Some(Value::String(text))=>Zeroizing::new(text),_=>return Err(ERROR.into())};
                if !crate::desktop_bridge::authorized(&window){return Err("The owned app page changed".into());}
                write_recovery(&file,&text)?;
                checked_ask(&window,&app,generation,"exported",json!({"id":id}))?;
                Ok(json!({"path":file.to_string_lossy()}))
            },
            #[cfg(target_os="macos")]
            "recover"=>{
                let selected=if fixture{Some(folder.ok_or("Missing private recovery fixture folder")?.join("generated-vault-recovery.txt"))}else{rfd::FileDialog::new().set_parent(&window).set_title("Choose your Hydor recovery file; it stays on this Mac").pick_file()};
                let Some(file)=selected else{return Ok(Value::Null);};
                if !crate::desktop_bridge::authorized(&window){return Err("The owned app page changed".into());}
                let text=read_recovery(&file)?;
                state_answer(checked_ask(&window,&app,generation,"import",json!({"text":text.as_str()}))?)
            },
            _=>Err("Unknown native vault action".into())
        }
    }).await.map_err(|_|"The native vault action stopped".to_string())?
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn recovery_files_are_private_bounded_and_never_overwritten() {
        let root = std::env::temp_dir().join(format!("hydor-vault-ui-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir(&root).unwrap();
        let file = root.join("generated.txt");
        write_recovery(&file, "generated recovery fixture").unwrap();
        assert_eq!(
            read_recovery(&file).unwrap().as_str(),
            "generated recovery fixture"
        );
        assert!(write_recovery(&file, "replace").is_err());
        assert_eq!(
            std::fs::read_to_string(&file).unwrap(),
            "generated recovery fixture"
        );
        #[cfg(unix)]
        {
            use std::os::unix::fs::{symlink, PermissionsExt};
            assert_eq!(
                std::fs::metadata(&file).unwrap().permissions().mode() & 0o777,
                0o600
            );
            let link = root.join("link");
            symlink(&file, &link).unwrap();
            assert!(read_recovery(&link).is_err());
            assert!(write_recovery(&link, "replace").is_err());
        }
        assert!(read_recovery(&root).is_err());
        std::fs::write(root.join("large"), vec![0u8; 65537]).unwrap();
        assert!(read_recovery(&root.join("large")).is_err());
        std::fs::remove_dir_all(root).unwrap();
    }
    #[test]
    fn private_replies_are_generation_bound_and_reset_cancels_waiters() {
        let state = VaultUi::default();
        state.reset(1);
        let (sender, receiver) = mpsc::channel();
        state.pending.lock().unwrap().insert(
            "generated".into(),
            Pending {
                generation: 1,
                expires: Instant::now() + Duration::from_secs(5),
                sender,
            },
        );
        state.receive(&json!({"id":"generated","generation":2,"ok":true,"answer":{"state":{}}}));
        assert!(receiver.try_recv().is_err());
        state.receive(&json!({"id":"generated","generation":1,"ok":true,"answer":{"state":{}}}));
        assert!(receiver.recv().unwrap().is_ok());
        let (sender, receiver) = mpsc::channel();
        state.pending.lock().unwrap().insert(
            "reset".into(),
            Pending {
                generation: 1,
                expires: Instant::now() + Duration::from_secs(5),
                sender,
            },
        );
        state.reset(2);
        assert!(receiver.recv().unwrap().is_err());
        assert!(state.pending.lock().unwrap().is_empty());
    }
    #[test]
    fn app_state_never_returns_a_recovery_text_or_password() {
        let answer=state_answer(json!({"state":{"mode":"file","canSeal":false,"switch":"off","recovery":"none","password":"generated","text":"generated"},"text":"generated"})).unwrap();
        assert!(answer["state"].get("password").is_none());
        assert!(answer["state"].get("text").is_none());
        assert!(answer.get("text").is_none());
    }
}
