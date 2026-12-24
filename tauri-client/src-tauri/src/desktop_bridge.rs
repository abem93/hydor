use std::path::{Path, PathBuf};
use tauri::{Manager, State, WebviewWindow};
use std::sync::{atomic::{AtomicBool, Ordering}, mpsc, Arc, Mutex};
use std::collections::HashMap;

// These are app pages, never file/API responses or forwarded-machine/shared pages.
fn page_paths()->&'static [String]{crate::notifications::paths()}

pub struct DesktopBridge {
    origin: String,
    fixture_folder: Option<PathBuf>,
    fixture: bool,
    serving: Arc<AtomicBool>,
    signing_in: Mutex<HashMap<String, mpsc::Sender<bool>>>,
    settings_requests: std::sync::atomic::AtomicUsize,
}

impl DesktopBridge {
    pub fn new(origin: String, fixture_folder: Option<PathBuf>, fixture: bool, serving: Arc<AtomicBool>) -> Self { Self { origin, fixture_folder, fixture, serving, signing_in:Mutex::new(HashMap::new()), settings_requests:std::sync::atomic::AtomicUsize::new(0) } }
    fn authorize(&self, window: &WebviewWindow) -> Result<(), String> {
        if !self.serving.load(Ordering::Acquire) { return Err("The owned backend is not available".into()); }
        self.authorize_context(window)
    }
    fn authorize_context(&self, window: &WebviewWindow) -> Result<(), String> {
        let url = window.url().map_err(|_| "The app page is unavailable")?;
        if window.label() != "hydor" || !allowed_page(&url, &self.origin) { return Err("Native actions are available only in this Mac's own app pages".into()); }
        Ok(())
    }
}

fn allowed_page(url: &tauri::Url, origin: &str) -> bool {
    url.origin().ascii_serialization() == origin && url.username().is_empty() && url.password().is_none() && page_paths().iter().any(|pattern| {
        if let Some(prefix) = pattern.strip_suffix('*') { url.path().starts_with(prefix) } else { url.path() == *pattern }
    })
}

pub fn capability(origin: &str) -> String {
    serde_json::json!({
        "identifier":"owned-desktop-files", "local":false, "webviews":["hydor"],
        "platforms":["macOS"], "remote":{"urls":page_paths().iter().map(|p|format!("{origin}{p}")).collect::<Vec<_>>()},
        "permissions":["allow-choose-folder","allow-full-disk-access","allow-reveal-file","allow-refresh-sign-in","allow-open-external","allow-stop-computer","allow-vault-action","allow-password-action"]
    }).to_string()
}

fn existing_local(target: &str) -> Option<PathBuf> {
    if target.starts_with("//") || target.starts_with("\\\\") || target.contains('\0') || !Path::new(target).is_absolute() { return None; }
    let real = std::fs::canonicalize(target).ok()?;
    if !real.is_absolute() || !real.exists() { return None; }
    Some(real)
}

fn web_address(target: &str) -> Option<tauri::Url> {
    if target.len() > 16384 || target.trim() != target || target.chars().any(char::is_control) { return None; }
    let url: tauri::Url = target.parse().ok()?;
    if !matches!(url.scheme(), "http" | "https") || url.host_str().is_none() || !url.username().is_empty() || url.password().is_some() { return None; }
    Some(url)
}

fn dispatch_external(window: &WebviewWindow, state: &DesktopBridge, target: &str) -> Result<bool, String> {
    state.authorize(window)?;
    launch_external(state,target)
}
fn launch_external(state:&DesktopBridge,target:&str)->Result<bool,String>{
    let Some(url) = web_address(target) else { return Ok(false); };
    if state.fixture { return Ok(true); }
    #[cfg(target_os = "macos")] {
        return Ok(std::process::Command::new("/usr/bin/open").arg(url.as_str()).status().map(|s|s.success()).unwrap_or(false));
    }
    #[cfg(not(target_os = "macos"))] { let _ = url; Ok(false) }
}

/// Quick ask has its own exact view/route scope, independent of the main page's current route.
pub fn quick_external(window:&WebviewWindow,target:&tauri::Url)->bool{
 if !crate::quick::authorized(window)||web_address(target.as_str()).is_none(){return false;}
 let window=window.clone();let target=target.to_string();std::thread::spawn(move||{if let Some(state)=window.app_handle().try_state::<DesktopBridge>(){if crate::quick::authorized(&window){let _=launch_external(&state,&target);}}});true
}

#[tauri::command]
pub async fn open_external(window: WebviewWindow, target: String) -> Result<bool, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let state = window.app_handle().try_state::<DesktopBridge>().ok_or("Native actions are unavailable")?;
        dispatch_external(&window, &state, &target)
    }).await.map_err(|_| "The browser handoff stopped".to_string())?
}

/// A popup requested by an owned app page opens as a normal web link, with no native privileges.
pub fn owned_destination(window: &WebviewWindow, target: &tauri::Url) -> bool {
    window.app_handle().try_state::<DesktopBridge>().is_some_and(|state| state.authorize(window).is_ok() && allowed_page(target, &state.origin))
}

/// Route authorization is shared; each command group keeps an explicit capability list.
pub fn owned_fixture(window:&WebviewWindow)->Result<(bool,Option<PathBuf>),String>{
    let state=window.app_handle().try_state::<DesktopBridge>().ok_or("Native actions are unavailable")?;
    state.authorize(window)?;
    Ok((state.fixture,state.fixture_folder.clone()))
}

pub fn owned_window(window:&WebviewWindow)->bool{
    window.app_handle().try_state::<DesktopBridge>().is_some_and(|state|state.serving.load(Ordering::Acquire)&&window.label()=="hydor"&&window.url().is_ok_and(|url|url.origin().ascii_serialization()==state.origin&&url.username().is_empty()&&url.password().is_none()))
}

/// Native menus use only the backend origin installed by the private supervisor.
#[cfg(target_os = "macos")]
pub fn owned_origin(app: &tauri::AppHandle) -> Option<String> {
    let state = app.try_state::<DesktopBridge>()?;
    state.serving.load(Ordering::Acquire).then(|| state.origin.clone())
}

pub fn authorized(window: &WebviewWindow) -> bool {
    window.app_handle().try_state::<DesktopBridge>().is_some_and(|state| state.authorize(window).is_ok())
}

pub fn requested_external(window: &WebviewWindow, target: &tauri::Url) -> bool {
    if !authorized(window) || web_address(target.as_str()).is_none() { return false; }
    let window = window.clone(); let target = target.to_string();
    std::thread::spawn(move || {
        if let Some(state) = window.app_handle().try_state::<DesktopBridge>() { let _ = dispatch_external(&window, &state, &target); }
    });
    true
}

#[tauri::command]
pub async fn stop_computer(window: WebviewWindow, state: State<'_, DesktopBridge>) -> Result<usize, String> {
    // Stop remains reachable while readiness is lost; it can revoke, never grant, access.
    state.authorize_context(&window)?;
    crate::computer_control::request_stop(window.app_handle().clone()).await
}

pub fn fixture_proof(app: &tauri::AppHandle) -> Option<serde_json::Value> {
    let state = app.try_state::<DesktopBridge>()?;
    state.fixture.then(|| serde_json::json!({"fixture":true,"fullDiskRequests":state.settings_requests.load(Ordering::Relaxed)}))
}

#[tauri::command]
pub async fn full_disk_access(window: WebviewWindow) -> Result<bool, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let state = window.app_handle().try_state::<DesktopBridge>().ok_or("Native settings are unavailable")?;
        state.authorize(&window)?;
        if state.fixture { return Ok(true); }
        #[cfg(target_os = "macos")] {
            state.settings_requests.fetch_add(1, Ordering::Relaxed);
            return Ok(std::process::Command::new("/usr/bin/open")
                .arg("x-apple.systempreferences:com.apple.preference.security?Privacy_AllFiles")
                .status().map(|status| status.success()).unwrap_or(false));
        }
        #[cfg(not(target_os = "macos"))] { Ok(false) }
    }).await.map_err(|_| "The settings action stopped".to_string())?
}

#[tauri::command]
pub fn choose_folder(window: WebviewWindow, state: State<'_, DesktopBridge>, current: String) -> Result<Option<String>, String> {
    state.authorize(&window)?;
    if state.fixture { return Ok(state.fixture_folder.as_ref().map(|p|p.to_string_lossy().to_string())); }
    #[cfg(target_os = "macos")] {
        let mut dialog = rfd::FileDialog::new().set_parent(&window).set_title("Choose a folder");
        if let Some(folder) = existing_local(&current).filter(|p| p.is_dir()) { dialog = dialog.set_directory(folder); }
        return Ok(dialog.pick_folder().map(|p|p.to_string_lossy().to_string()));
    }
    #[cfg(not(target_os = "macos"))] { let _ = current; Ok(None) }
}

#[tauri::command]
pub fn reveal_file(window: WebviewWindow, state: State<'_, DesktopBridge>, target: String) -> Result<bool, String> {
    state.authorize(&window)?;
    let Some(real) = existing_local(&target) else { return Ok(false); };
    if state.fixture { return Ok(state.fixture_folder.as_ref().is_some_and(|folder|real.starts_with(folder))); }
    #[cfg(target_os = "macos")] {
        // Reveal, never open or execute the selected item. Arguments never pass through a shell.
        return Ok(std::process::Command::new("/usr/bin/open").arg("-R").arg(real).status().map(|s|s.success()).unwrap_or(false));
    }
    #[cfg(not(target_os = "macos"))] { let _ = real; Ok(false) }
}

#[tauri::command]
pub async fn refresh_sign_in(window: WebviewWindow, state: State<'_, DesktopBridge>) -> Result<bool, String> {
    state.authorize(&window)?;
    renew_owned_sign_in(window.app_handle().clone()).await
}

/// Fixed-purpose renewal for an already authorized owned view; the cookie never reaches JavaScript.
pub async fn renew_owned_sign_in(app:tauri::AppHandle)->Result<bool,String>{
    let state=app.try_state::<DesktopBridge>().ok_or("Native sign-in is unavailable")?;
    if !state.serving.load(Ordering::Acquire){return Ok(false);}
    let id = uuid::Uuid::new_v4().to_string();
    let (sender, receiver) = mpsc::channel();
    {
        let mut waiting = state.signing_in.lock().map_err(|_| "Native sign-in is unavailable")?;
        if waiting.len() >= 8 { return Err("Native sign-in is already pending".into()); }
        waiting.insert(id.clone(), sender);
    }
    let sent = app.try_state::<Mutex<crate::ManagedHost>>().is_some_and(|host| {
        host.lock().ok().is_some_and(|host| crate::write_reply(&host.input, &serde_json::json!({"type":"sign-in"})).is_ok())
    });
    let result = if sent {
        tauri::async_runtime::spawn_blocking(move || receiver.recv_timeout(std::time::Duration::from_secs(8)).unwrap_or(false)).await.unwrap_or(false)
    } else { false };
    if let Ok(mut waiting) = state.signing_in.lock() { waiting.remove(&id); }
    Ok(result)
}

pub fn signed_in(app: &tauri::AppHandle, ready: bool) -> bool {
    #[cfg(target_os = "macos")] crate::tray::backend(app, ready);
    if let Some(state) = app.try_state::<DesktopBridge>() {
        state.serving.store(ready, Ordering::Release);
        if ready { crate::native_links::ready(app); }
        if let Ok(mut waiting) = state.signing_in.lock() {
            let requested = !waiting.is_empty();
            for (_, reply) in waiting.drain() { let _ = reply.send(ready); }
            return requested;
        }
    }
    false
}

pub fn install(app: &tauri::App, origin: String, fixture_folder: Option<PathBuf>, fixture: bool) -> tauri::Result<()> {
    #[cfg(target_os = "macos")] {
        app.add_capability(capability(&origin))?;
        app.add_capability(crate::notifications::capability(&origin))?;
        let serving = app.try_state::<Mutex<crate::ManagedHost>>().and_then(|host|host.lock().ok().map(|host|host.available.clone())).unwrap_or_else(||Arc::new(AtomicBool::new(false)));
        app.manage(DesktopBridge::new(origin, fixture_folder, fixture, serving));
    }
    #[cfg(not(target_os = "macos"))] { let _ = (app, origin, fixture_folder, fixture); }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn native_files_reject_foreign_shared_and_forwarded_contexts() {
        let origin = "http://127.0.0.1:41415";
        for path in ["/", "/s/claude%3Afixture", "/settings?s=wiki", "/wiki/notes", "/file?path=%2Ftmp%2Ffixture"] {
            assert!(allowed_page(&format!("{origin}{path}").parse().unwrap(), origin), "{path}");
        }
        for path in ["/m/remote/s/x", "/p/shared", "/w/untrusted/", "/api/files/raw", "/s/../m/remote", "/s/%2e%2e/m/remote", "/settings/raw"] {
            assert!(!allowed_page(&format!("{origin}{path}").parse().unwrap(), origin), "{path}");
        }
        for url in ["http://localhost:41415/settings", "http://127.0.0.1:41416/settings", "https://example.invalid/settings", "file:///settings", "tauri://localhost/settings", "http://user@127.0.0.1:41415/settings"] {
            assert!(!allowed_page(&url.parse().unwrap(), origin), "{url}");
        }
    }
    #[test]
    fn external_links_are_web_urls_never_commands_or_local_files() {
        for value in ["https://example.invalid/sign-in?state=generated-fixture", "http://127.0.0.1:41416/authorize", "https://example.invalid/a%20file"] { assert!(web_address(value).is_some(), "{value}"); }
        for value in ["javascript:alert(1)", "file:///tmp/fixture", "data:text/html,fixture", "mailto:a@example.invalid", "hydor://settings", "x-apple.systempreferences:privacy", "--args", "//example.invalid/path", "https://user:pass@example.invalid/", "https://example.invalid/\n", " https://example.invalid/"] { assert!(web_address(value).is_none(), "{value}"); }
        assert!(web_address(&format!("https://example.invalid/{}", "x".repeat(16384))).is_none());
    }
    #[test]
    fn reveal_requires_an_existing_absolute_local_path_and_resolves_links() {
        let root = std::env::temp_dir().join(format!("hydor-reveal-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir(&root).unwrap();
        let file = root.join("a file; $(not-a-command).txt"); std::fs::write(&file, "fixture").unwrap();
        assert_eq!(existing_local(file.to_str().unwrap()).unwrap(), file.canonicalize().unwrap());
        for value in ["relative.txt", "//server/share", "\\\\server\\share", "file:///tmp/example", "/not-there-hydor-fixture", "/tmp/invalid\0name"] { assert!(existing_local(value).is_none()); }
        #[cfg(unix)] { let alias = root.join("alias"); std::os::unix::fs::symlink(&file, &alias).unwrap(); assert_eq!(existing_local(alias.to_str().unwrap()).unwrap(), file.canonicalize().unwrap()); }
        std::fs::remove_dir_all(root).unwrap();
    }
}
