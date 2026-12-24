//! Quick ask has a separate IPC identity. Clipboard/files belong only to that exact window.
#[cfg(target_os = "macos")]
mod capture;
#[cfg(target_os = "macos")]
mod mac;
mod model;
use serde_json::{json, Value};
use std::path::PathBuf;
use std::sync::{Arc, Mutex};
use tauri::{Manager, WebviewWindow};
struct Service {
    origin: String,
    file: PathBuf,
    fixture: bool,
    restored: bool,
    fixture_taken: Option<String>,
    startup_settled: std::sync::atomic::AtomicBool,
    model: Mutex<model::Shortcut>,
    snapshot: Mutex<Value>,
    opened: Mutex<Option<Value>>,
    proof: Option<(String, PathBuf)>,
    holding: Arc<std::sync::atomic::AtomicUsize>,
    pending: Arc<std::sync::atomic::AtomicUsize>,
    visibility: std::sync::atomic::AtomicU64,
    #[cfg(target_os = "macos")]
    screens: Mutex<capture::Choices>,
}
struct Pending(Arc<std::sync::atomic::AtomicUsize>);
impl Pending {
    fn new(counter: Arc<std::sync::atomic::AtomicUsize>) -> Result<Self, String> {
        let mut current = counter.load(std::sync::atomic::Ordering::Acquire);
        loop {
            if current >= 8 {
                return Err("Too many Quick ask requests".into());
            }
            match counter.compare_exchange_weak(
                current,
                current + 1,
                std::sync::atomic::Ordering::AcqRel,
                std::sync::atomic::Ordering::Acquire,
            ) {
                Ok(_) => break,
                Err(value) => current = value,
            }
        }
        Ok(Self(counter))
    }
    fn take(window: &WebviewWindow) -> Result<Self, String> {
        let state = window
            .app_handle()
            .try_state::<Service>()
            .ok_or("Quick ask is unavailable")?;
        Self::new(state.pending.clone())
    }
}
impl Drop for Pending {
    fn drop(&mut self) {
        self.0.fetch_sub(1, std::sync::atomic::Ordering::AcqRel);
    }
}

fn capture_request_count() -> u64 {
    #[cfg(target_os = "macos")]
    {
        capture::os_requests()
    }
    #[cfg(not(target_os = "macos"))]
    {
        0
    }
}

fn own_quick(window: &WebviewWindow, origin: &str) -> bool {
    window.label() == "hydor-quick"
        && window.url().is_ok_and(|url| {
            url.origin().ascii_serialization() == origin
                && url.username().is_empty()
                && url.password().is_none()
                && matches!(url.path(), "/quick" | "/quick/")
        })
}
pub fn authorized(window: &WebviewWindow) -> bool {
    window
        .app_handle()
        .try_state::<Service>()
        .is_some_and(|state| own_quick(window, &state.origin) && available(window.app_handle()))
}

struct NativeKeys<'a> {
    app: &'a tauri::AppHandle,
    fixture: bool,
    taken: Option<String>,
}
#[cfg(target_os = "macos")]
fn physical(value: &str) -> Option<tauri_plugin_global_shortcut::Shortcut> {
    let canonical = model::accelerator(value)?;
    let canonical = if canonical.ends_with("+Plus") && !canonical.split('+').any(|p| p == "Shift") {
        canonical.replace("+Plus", "+Shift+Plus")
    } else {
        canonical
    };
    let value = canonical
        .split('+')
        .map(|part| match part {
            "Return" => "Enter",
            "Plus" => "Equal",
            "AltGr" => "Alt",
            _ => part,
        })
        .collect::<Vec<_>>()
        .join("+");
    value.parse().ok()
}
impl model::Keys for NativeKeys<'_> {
    fn register(&mut self, value: &str) -> bool {
        if self.fixture {
            return self.taken.as_deref() != Some(value);
        }
        #[cfg(target_os = "macos")]
        {
            use tauri_plugin_global_shortcut::{GlobalShortcutExt, ShortcutState};
            let Some(key) = physical(value) else {
                return false;
            };
            if self.app.global_shortcut().is_registered(key) {
                return false;
            }
            self.app
                .global_shortcut()
                .on_shortcut(key, |app, _, event| {
                    if event.state() == ShortcutState::Pressed {
                        let native = app.clone();
                        let _ = app.run_on_main_thread(move || {
                            let _ = open(&native);
                        });
                    }
                })
                .is_ok()
        }
        #[cfg(not(target_os = "macos"))]
        {
            let _ = value;
            false
        }
    }
    fn release(&mut self, value: &str) -> bool {
        if self.fixture {
            return true;
        }
        #[cfg(target_os = "macos")]
        {
            use tauri_plugin_global_shortcut::GlobalShortcutExt;
            physical(value).is_some_and(|key| self.app.global_shortcut().unregister(key).is_ok())
        }
        #[cfg(not(target_os = "macos"))]
        {
            let _ = value;
            true
        }
    }
}
fn script(origin: &str) -> String {
    include_str!("bridge.js").replace("__OWNED_ORIGIN__", origin)
}
fn make(app: &tauri::AppHandle) -> Result<WebviewWindow, String> {
    if let Some(window) = app.get_webview_window("hydor-quick") {
        return Ok(window);
    }
    let state = app
        .try_state::<Service>()
        .ok_or("Quick ask is unavailable")?;
    let url: tauri::Url = format!("{}/quick", state.origin)
        .parse()
        .map_err(|_| "Quick ask origin is invalid")?;
    let origin = state.origin.clone();
    let popup = app.clone();
    let proof = state.proof.clone();
    let builder =
        tauri::WebviewWindowBuilder::new(app, "hydor-quick", tauri::WebviewUrl::External(url))
            .title("Hydor Quick Ask")
            .inner_size(680.0, 190.0)
            .decorations(false)
            .resizable(false)
            .minimizable(false)
            .maximizable(false)
            .always_on_top(true)
            .skip_taskbar(true)
            .visible(false)
            .initialization_script(script(&state.origin))
            .on_page_load(move |window, payload| {
                if payload.event() != tauri::webview::PageLoadEvent::Finished {
                    return;
                }
                if let Some((script, path)) = proof.clone() {
                    let window = window.clone();
                    std::thread::spawn(move || {
                        let _ = window.eval(&script);
                        for _ in 0..40 {
                            std::thread::sleep(std::time::Duration::from_millis(500));
                            let output = path.clone();
                            let app = window.app_handle().clone();
                            let _ = window.eval_with_callback(
                                "window.__hydorQuickProof || {done:false}",
                                move |result| {
                                    if let Ok(value) = serde_json::from_str::<Value>(&result) {
                                        let _ = std::fs::write(&output, &result);
                                        if value["done"] == true {
                                            app.exit(if value["ok"] == true { 0 } else { 1 });
                                        }
                                    }
                                },
                            );
                        }
                    });
                }
            })
            .on_navigation(move |url| {
                url.origin().ascii_serialization() == origin
                    && url.username().is_empty()
                    && url.password().is_none()
                    && matches!(url.path(), "/quick" | "/quick/")
            })
            .on_new_window(move |url, _| {
                if let Some(quick) = popup.get_webview_window("hydor-quick") {
                    let _ = crate::desktop_bridge::quick_external(&quick, &url);
                }
                tauri::webview::NewWindowResponse::Deny
            });
    #[cfg(target_os = "macos")]
    let builder = builder.with_webview_configuration(crate::webview_config::shared()?);
    builder
        .build()
        .map_err(|_| "Quick ask window could not be created".into())
}
fn available(app: &tauri::AppHandle) -> bool {
    app.get_webview_window("hydor")
        .is_some_and(|window| crate::desktop_bridge::owned_window(&window))
}
fn place(window: &WebviewWindow, height: f64) -> Result<(), String> {
    #[cfg(target_os = "macos")]
    if mac::place(window, height).is_ok() {
        return Ok(());
    }
    window
        .center()
        .map_err(|_| "Quick ask could not be placed".into())
}
fn again(app: &tauri::AppHandle) -> Result<bool, String> {
    let state = app
        .try_state::<Service>()
        .ok_or("Quick ask is unavailable")?;
    let Some(window) = app.get_webview_window("hydor-quick") else {
        return Ok(false);
    };
    if !state.fixture {
        place(
            &window,
            window
                .inner_size()
                .map(|s| f64::from(s.height) / window.scale_factor().unwrap_or(1.0))
                .unwrap_or(190.0),
        )?;
        window.show().map_err(|_| "Quick ask cannot be shown")?;
        window
            .set_focus()
            .map_err(|_| "Quick ask cannot be focused")?;
    }
    Ok(true)
}
fn notify_hidden(window: &WebviewWindow) {
    if let Some(state) = window.app_handle().try_state::<Service>() {
        if own_quick(window, &state.origin) {
            let _ = window.eval("window.dispatchEvent(new Event('__hydorQuickHide'))");
        }
    }
}

fn hide(app: &tauri::AppHandle) -> Result<bool, String> {
    if let Some(state) = app.try_state::<Service>() {
        state
            .visibility
            .fetch_add(1, std::sync::atomic::Ordering::AcqRel);
        #[cfg(target_os = "macos")]
        {
            capture::cancel_all();
            if let Ok(mut choices) = state.screens.lock() {
                choices.clear();
            }
        }
    }
    if let Some(window) = app.get_webview_window("hydor-quick") {
        notify_hidden(&window);
        window.hide().map_err(|_| "Quick ask cannot be hidden")?;
        return Ok(true);
    }
    Ok(false)
}
pub(crate) fn open(app: &tauri::AppHandle) -> Result<bool, String> {
    if !available(app) {
        return Err("The owned backend is not available".into());
    }
    let state = app
        .try_state::<Service>()
        .ok_or("Quick ask is unavailable")?;
    if state.holding.load(std::sync::atomic::Ordering::Acquire) > 0 {
        return Ok(false);
    }
    if let Some(window) = app.get_webview_window("hydor-quick") {
        if window.is_visible().unwrap_or(false) && window.is_focused().unwrap_or(false) {
            return hide(app);
        }
    }
    state
        .visibility
        .fetch_add(1, std::sync::atomic::Ordering::AcqRel);
    #[cfg(target_os = "macos")]
    if let Ok(mut choices) = state.screens.lock() {
        choices.clear();
    }
    let snapshot = if state.fixture {
        json!({"text":"Generated Quick ask clipboard","image":null})
    } else {
        #[cfg(target_os = "macos")]
        {
            mac::clipboard()?
        }
        #[cfg(not(target_os = "macos"))]
        {
            return Err("Native Quick ask clipboard is unavailable".into());
        }
    };
    let text = snapshot["text"].as_str().unwrap_or("");
    let brief: String = text.chars().take(400).collect();
    let shortcut = state
        .model
        .lock()
        .map_err(|_| "Quick ask shortcut is unavailable")?
        .state(state.restored)["shown"]
        .clone();
    let opened = json!({"clipboard":{"text":brief,"cut":snapshot["cut"].as_bool().unwrap_or(false),"image":snapshot["image"].is_string()},"platform":"mac","shortcut":shortcut,"at":std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|d|d.as_millis() as u64).unwrap_or(0)});
    *state
        .snapshot
        .lock()
        .map_err(|_| "Quick ask clipboard is unavailable")? = snapshot;
    *state
        .opened
        .lock()
        .map_err(|_| "Quick ask context is unavailable")? = Some(opened.clone());
    let window = make(app)?;
    if !state.fixture {
        place(&window, 190.0)?;
    }
    again(app)?;
    window
        .eval(&format!(
            "window.dispatchEvent(new CustomEvent('__hydorQuickShow',{{detail:{opened}}}))"
        ))
        .map_err(|_| "Quick ask could not receive its context")?;
    Ok(true)
}
async fn main_thread<T: Send + 'static>(
    window: WebviewWindow,
    operation: impl FnOnce(WebviewWindow) -> Result<T, String> + Send + 'static,
) -> Result<T, String> {
    let app = window.app_handle().clone();
    let (send, receive) = std::sync::mpsc::channel();
    let alive = Arc::new(std::sync::atomic::AtomicBool::new(true));
    let ticket = alive.clone();
    let expires = std::time::Instant::now() + std::time::Duration::from_secs(8);
    app.run_on_main_thread(move || {
        let answer = if ticket.load(std::sync::atomic::Ordering::Acquire)
            && std::time::Instant::now() < expires
        {
            operation(window)
        } else {
            Err("Quick ask request expired".into())
        };
        let _ = send.send(answer);
    })
    .map_err(|_| "Quick ask is unavailable")?;
    tauri::async_runtime::spawn_blocking(move || {
        let answer = receive
            .recv_timeout(std::time::Duration::from_secs(8))
            .unwrap_or_else(|_| Err("Quick ask did not answer".into()));
        alive.store(false, std::sync::atomic::Ordering::Release);
        answer
    })
    .await
    .map_err(|_| "Quick ask stopped".to_string())?
}
#[cfg(target_os = "macos")]
struct Holding(Arc<std::sync::atomic::AtomicUsize>);
#[cfg(target_os = "macos")]
impl Drop for Holding {
    fn drop(&mut self) {
        self.0.fetch_sub(1, std::sync::atomic::Ordering::AcqRel);
    }
}
#[cfg(target_os = "macos")]
async fn pick_files(window: WebviewWindow) -> Result<Value, String> {
    type Selection =
        std::pin::Pin<Box<dyn std::future::Future<Output = Option<Vec<rfd::FileHandle>>> + Send>>;
    let pending = main_thread(window.clone(), |window| {
        let state = window
            .app_handle()
            .try_state::<Service>()
            .ok_or("Quick ask is unavailable")?;
        if !own_quick(&window, &state.origin) || !available(window.app_handle()) {
            return Err("File selection belongs only to Quick ask".into());
        }
        if state.fixture {
            return Ok(None);
        }
        if state
            .holding
            .compare_exchange(
                0,
                1,
                std::sync::atomic::Ordering::AcqRel,
                std::sync::atomic::Ordering::Acquire,
            )
            .is_err()
        {
            return Err("Quick ask already has an open dialog".into());
        }
        let holding = Holding(state.holding.clone());
        let opened = state
            .opened
            .lock()
            .map_err(|_| "Quick ask context is unavailable")?
            .clone();
        // Construct on main with an explicit parent: RFD uses a nonblocking sheet while the app runs.
        let future: Selection = Box::pin(
            rfd::AsyncFileDialog::new()
                .set_parent(&window)
                .set_title("Choose a file")
                .pick_files(),
        );
        Ok(Some((future, holding, opened)))
    })
    .await?;
    let Some((selection, _holding, opened)) = pending else {
        return Ok(json!({"files":[]}));
    };
    // The human's answer has no machine-action timeout. Native event handling remains available.
    let result = selection.await.unwrap_or_default();
    let files = result
        .into_iter()
        .take(10)
        .filter(|f| f.path().is_file())
        .map(|f| json!({"path":f.path().to_string_lossy(),"name":f.file_name(),"dir":false}))
        .collect::<Vec<_>>();
    main_thread(window, move |window| {
        let state = window
            .app_handle()
            .try_state::<Service>()
            .ok_or("Quick ask is unavailable")?;
        if !own_quick(&window, &state.origin)
            || !available(window.app_handle())
            || *state
                .opened
                .lock()
                .map_err(|_| "Quick ask context is unavailable")?
                != opened
        {
            return Err("Quick ask changed during file selection".into());
        }
        again(window.app_handle())?;
        Ok(json!({"files":files}))
    })
    .await
}
#[cfg(target_os = "macos")]
async fn screenshot(
    window: WebviewWindow,
    op: String,
    value: Option<Value>,
) -> Result<Value, String> {
    let source_id = if op == "capture" {
        Some(
            value
                .and_then(|v| v.as_str().map(str::to_owned))
                .filter(|s| s.len() <= 80)
                .ok_or("Invalid screenshot choice")?,
        )
    } else {
        None
    };
    let ticket = main_thread(window.clone(), move |window| {
        let state = window.app_handle().try_state::<Service>().ok_or("Quick ask is unavailable")?;
        if !own_quick(&window, &state.origin) || !available(window.app_handle()) || (!state.fixture && !window.is_visible().unwrap_or(false)) {
            return Err("Screenshots belong to the visible Quick ask window".into());
        }
        let opened = state.opened.lock().map_err(|_|"Quick ask context is unavailable")?.clone().ok_or("Quick ask has not been opened")?;
        let source = if let Some(id) = source_id {
            match state.screens.lock().map_err(|_|"Screenshot choices unavailable")?.get(&id) {
                Some(source) => Some(source),
                None => return Ok(None),
            }
        } else {
            state.screens.lock().map_err(|_|"Screenshot choices unavailable")?.clear();
            None
        };
        state.holding.compare_exchange(0,1,std::sync::atomic::Ordering::AcqRel,std::sync::atomic::Ordering::Acquire).map_err(|_|"Quick ask already has a native request")?;
        let holding = Holding(state.holding.clone());
        let revision = state.visibility.load(std::sync::atomic::Ordering::Acquire);
        let visible = window.is_visible().unwrap_or(false);
        let exclude = if state.fixture { 0 } else { mac::window_number(&window)? };
        notify_hidden(&window);
        if window.hide().is_err() || window.is_visible().unwrap_or(true) {
            if visible { let _ = again(window.app_handle()); }
            return Err("Quick ask did not confirm capture concealment".into());
        }
        let request = json!({"op":if source.is_some(){"capture"}else{"list"},"exclude":exclude,"source":source});
        Ok(Some((holding,opened,revision,visible,state.fixture,request)))
    }).await?;
    let Some((_holding, opened, revision, visible, fixture, request)) = ticket else {
        return Ok(json!({"error":"gone"}));
    };
    let guard_context = opened.clone();
    let raw = async {
        tauri::async_runtime::spawn_blocking(|| {
            std::thread::sleep(std::time::Duration::from_millis(250))
        })
        .await
        .map_err(|_| "Capture concealment wait stopped")?;
        main_thread(window.clone(), move |window| {
            let state = window
                .app_handle()
                .try_state::<Service>()
                .ok_or("Quick ask is unavailable")?;
            if !own_quick(&window, &state.origin)
                || !available(window.app_handle())
                || state.visibility.load(std::sync::atomic::Ordering::Acquire) != revision
                || state
                    .opened
                    .lock()
                    .map_err(|_| "Quick ask context unavailable")?
                    .as_ref()
                    != Some(&guard_context)
                || window.is_visible().unwrap_or(true)
            {
                return Err("Quick ask changed before screenshot capture".into());
            }
            Ok(())
        })
        .await?;
        capture::request(request, fixture).await
    }
    .await;
    main_thread(window, move |window| {
        let state = window
            .app_handle()
            .try_state::<Service>()
            .ok_or("Quick ask is unavailable")?;
        if !own_quick(&window, &state.origin)
            || !available(window.app_handle())
            || state.visibility.load(std::sync::atomic::Ordering::Acquire) != revision
            || state
                .opened
                .lock()
                .map_err(|_| "Quick ask context unavailable")?
                .as_ref()
                != Some(&opened)
        {
            return Err("Quick ask changed during screenshot capture".into());
        }
        if visible {
            again(window.app_handle())?;
        }
        let raw = raw.unwrap_or_else(|_| json!({"error":"failed","choices":[]}));
        if op == "screens" {
            state
                .screens
                .lock()
                .map_err(|_| "Screenshot choices unavailable")?
                .publish(raw)
        } else {
            capture::captured(raw)
        }
    })
    .await
}

#[tauri::command]
pub async fn quick_settings(
    window: WebviewWindow,
    op: String,
    value: Option<String>,
) -> Result<Value, String> {
    if op.len() > 16 || value.as_ref().is_some_and(|v| v.len() > 60) {
        return Err("Invalid Quick ask setting".into());
    }
    let _pending = Pending::take(&window)?;
    main_thread(window, move |window| {
        if !crate::desktop_bridge::authorized(&window) {
            return Err("Quick ask settings belong to this Mac's own app pages".into());
        }
        let app = window.app_handle();
        let state = app
            .try_state::<Service>()
            .ok_or("Quick ask is unavailable")?;
        match op.as_str() {
            "state" => {
                let mut value = state
                    .model
                    .lock()
                    .map_err(|_| "Quick ask shortcut is unavailable")?
                    .state(state.restored);
                if state.fixture {
                    value["fixtureStartupSettled"] = state
                        .startup_settled
                        .load(std::sync::atomic::Ordering::Acquire)
                        .into();
                }
                Ok(value)
            }
            "set" => {
                let mut shortcut = state
                    .model
                    .lock()
                    .map_err(|_| "Quick ask shortcut is unavailable")?;
                shortcut.set(
                    value.as_deref().unwrap_or(""),
                    &mut NativeKeys {
                        app,
                        fixture: state.fixture,
                        taken: state.fixture_taken.clone(),
                    },
                );
                model::write_state(
                    &state.file,
                    &shortcut.value,
                    model::fingerprint(&shortcut.state(false)).as_deref(),
                )?;
                Ok(shortcut.state(false))
            }
            "open" => Ok(open(app)?.into()),
            _ => Err("Unknown Quick ask setting operation".into()),
        }
    })
    .await
}
#[tauri::command]
pub async fn quick_window(
    window: WebviewWindow,
    op: String,
    value: Option<Value>,
) -> Result<Value, String> {
    if op.len() > 16
        || value
            .as_ref()
            .is_some_and(|v| serde_json::to_vec(v).map_or(true, |b| b.len() > 4096))
    {
        return Err("Invalid Quick ask action".into());
    }
    let _pending = Pending::take(&window)?;
    if op == "signIn" {
        if value.is_some() {
            return Err("Native sign-in takes no arguments".into());
        }
        main_thread(window.clone(), |window| {
            if !authorized(&window) {
                return Err("Native sign-in belongs only to this Mac's Quick ask window".into());
            }
            Ok(())
        })
        .await?;
        let restored =
            crate::desktop_bridge::renew_owned_sign_in(window.app_handle().clone()).await?;
        return main_thread(window, move |window| {
            if !authorized(&window) {
                return Err("Quick ask context changed during sign-in".into());
            }
            Ok(Value::Bool(restored))
        })
        .await;
    }
    if op == "failed" {
        let body = value
            .as_ref()
            .and_then(Value::as_str)
            .ok_or("Invalid Quick ask failure")?
            .chars()
            .take(200)
            .collect::<String>();
        main_thread(window.clone(), |window| {
            if !authorized(&window) {
                return Err("Quick ask context changed".into());
            }
            again(window.app_handle())?;
            Ok(())
        })
        .await?;
        let queued = crate::notifications::quick_failure(window.app_handle().clone(), body).await?;
        return main_thread(window, move |window| {
            if !authorized(&window) {
                return Err("Quick ask context changed during notification".into());
            }
            Ok(Value::Bool(queued))
        })
        .await;
    }
    if op == "files" {
        let ticket=main_thread(window.clone(),|window|{let state=window.app_handle().try_state::<Service>().ok_or("Quick ask is unavailable")?;if !own_quick(&window,&state.origin)||!available(window.app_handle()){return Err("Finder selection belongs only to Quick ask".into());}Ok(json!({"fixture":state.fixture,"opened":state.opened.lock().map_err(|_|"Quick ask context is unavailable")?.clone()}))}).await?;
        if ticket["fixture"] == true {
            return Ok(json!({"files":[],"how":"finder"}));
        }
        #[cfg(target_os = "macos")]
        let result = tauri::async_runtime::spawn_blocking(mac::selected_files)
            .await
            .map_err(|_| "Finder selection stopped".to_string())??;
        #[cfg(not(target_os = "macos"))]
        return Err("Finder selection is unavailable".into());
        #[cfg(target_os = "macos")]
        return main_thread(window, move |window| {
            let state = window
                .app_handle()
                .try_state::<Service>()
                .ok_or("Quick ask is unavailable")?;
            if !own_quick(&window, &state.origin)
                || !available(window.app_handle())
                || state
                    .opened
                    .lock()
                    .map_err(|_| "Quick ask context is unavailable")?
                    .as_ref()
                    != Some(&ticket["opened"])
            {
                return Err("Quick ask context changed during Finder selection".into());
            }
            Ok(result)
        })
        .await;
    }
    if op == "screens" || op == "capture" {
        #[cfg(target_os = "macos")]
        return screenshot(window, op, value).await;
        #[cfg(not(target_os = "macos"))]
        return Ok(json!({"choices":[],"error":"failed"}));
    }
    if op == "chooseFile" {
        #[cfg(target_os = "macos")]
        return pick_files(window).await;
        #[cfg(not(target_os = "macos"))]
        return Err("Native file selection is unavailable".into());
    }
    main_thread(window, move |window| {
        let app = window.app_handle();
        let state = app
            .try_state::<Service>()
            .ok_or("Quick ask is unavailable")?;
        if !own_quick(&window, &state.origin) || !available(app) {
            return Err("This action belongs only to the owned Quick ask window".into());
        }
        match op.as_str() {
            "fixtureState" if state.fixture => Ok(json!({"holding":state.holding.load(std::sync::atomic::Ordering::Acquire),"revision":state.visibility.load(std::sync::atomic::Ordering::Acquire),"osCaptureRequests":capture_request_count(),"notices":crate::notifications::fixture_facts(app)})),
            "ready" => Ok(state
                .opened
                .lock()
                .map_err(|_| "Quick ask context is unavailable")?
                .clone()
                .unwrap_or(Value::Null)),
            "clipboard" => Ok(state
                .snapshot
                .lock()
                .map_err(|_| "Quick ask clipboard is unavailable")?
                .clone()),
            "drag" => {
                if state.fixture {
                    return Ok(false.into());
                }
                window
                    .start_dragging()
                    .map_err(|_| "Quick ask cannot be moved")?;
                Ok(true.into())
            }
            "hide" => Ok(hide(app)?.into()),
            "again" => Ok(again(app)?.into()),
            "resize" => {
                let h = value
                    .as_ref()
                    .and_then(Value::as_f64)
                    .ok_or("Invalid Quick ask height")?;
                let room = if state.fixture {
                    800.0
                } else {
                    window
                        .current_monitor()
                        .ok()
                        .flatten()
                        .map(|m| f64::from(m.size().height) / m.scale_factor())
                        .unwrap_or(800.0)
                };
                let h = model::height(h, room);
                let width = window
                    .inner_size()
                    .map(|s| f64::from(s.width) / window.scale_factor().unwrap_or(1.0))
                    .unwrap_or(680.0)
                    .min(680.0);
                window
                    .set_size(tauri::LogicalSize::new(width, h))
                    .map_err(|_| "Quick ask cannot be resized")?;
                Ok(true.into())
            }
            "openSession" => {
                let at = value
                    .as_ref()
                    .and_then(Value::as_str)
                    .ok_or("Invalid session destination")?;
                if !model::session(at) {
                    return Ok(false.into());
                }
                let root = app
                    .get_webview_window("hydor")
                    .ok_or("The main app is unavailable")?;
                let url = format!("{}{at}", state.origin)
                    .parse()
                    .map_err(|_| "Invalid session destination")?;
                root.navigate(url)
                    .map_err(|_| "The session cannot be opened")?;
                hide(app)?;
                if !state.fixture {
                    root.show().map_err(|_| "The app cannot be shown")?;
                    root.set_focus().map_err(|_| "The app cannot be focused")?;
                }
                Ok(true.into())
            }
            _ => Err("Unknown Quick ask window operation".into()),
        }
    })
    .await
}
pub fn install(
    app: &tauri::App,
    origin: String,
    data: PathBuf,
    fixture: bool,
    proof_config: Option<&Value>,
) -> Result<(), Box<dyn std::error::Error>> {
    let proof = if fixture {
        proof_config
            .map(|config| {
                let root = data
                    .canonicalize()
                    .map_err(|_| "Missing Quick ask proof data")?;
                let script = PathBuf::from(
                    config["script"]
                        .as_str()
                        .ok_or("Missing Quick ask proof script")?,
                )
                .canonicalize()
                .map_err(|_| "Missing Quick ask proof script")?;
                let output = PathBuf::from(
                    config["output"]
                        .as_str()
                        .ok_or("Missing Quick ask proof output")?,
                );
                let parent = output
                    .parent()
                    .ok_or("Missing proof parent")?
                    .canonicalize()
                    .map_err(|_| "Missing proof parent")?;
                if !script.starts_with(&root) || !parent.starts_with(&root) || output.exists() {
                    return Err("Quick ask proof must use new scratch data files");
                }
                Ok((
                    std::fs::read_to_string(script)
                        .map_err(|_| "Quick ask proof cannot be read")?,
                    output,
                ))
            })
            .transpose()?
    } else {
        None
    };
    #[cfg(target_os = "macos")]
    if fixture {
        capture::disable_os();
    }
    let file = data.join("quick.json");
    let kept = model::read(&file)?;
    let restored = kept.is_some();
    let fixture_taken = if fixture {
        proof_config
            .and_then(|c| c["taken"].as_str())
            .filter(|v| model::accelerator(v).is_some())
            .map(str::to_owned)
    } else {
        None
    };
    let mut shortcut = model::Shortcut::new();
    shortcut.set(
        kept.as_deref().unwrap_or(model::DEFAULT),
        &mut NativeKeys {
            app: app.handle(),
            fixture,
            taken: fixture_taken.clone(),
        },
    );
    app.add_capability(json!({"identifier":"owned-quick-settings","local":false,"webviews":["hydor"],"platforms":["macOS"],"remote":{"urls":crate::notifications::paths().iter().map(|p|format!("{origin}{p}")).collect::<Vec<_>>()},"permissions":["allow-quick-settings"]}).to_string())?;
    app.add_capability(json!({"identifier":"owned-quick-window","local":false,"webviews":["hydor-quick"],"platforms":["macOS"],"remote":{"urls":[format!("{origin}/quick"),format!("{origin}/quick/")]},"permissions":["allow-quick-window"]}).to_string())?;
    app.manage(Service {
        origin,
        file,
        fixture,
        restored,
        fixture_taken,
        startup_settled: std::sync::atomic::AtomicBool::new(false),
        model: Mutex::new(shortcut),
        snapshot: Mutex::new(json!({"text":"","image":null})),
        opened: Mutex::new(None),
        proof,
        holding: Arc::new(std::sync::atomic::AtomicUsize::new(0)),
        pending: Arc::new(std::sync::atomic::AtomicUsize::new(0)),
        visibility: std::sync::atomic::AtomicU64::new(0),
        #[cfg(target_os = "macos")]
        screens: Mutex::new(capture::Choices::default()),
    });
    #[cfg(target_os = "macos")]
    if !fixture {
        if let Some(menu) = app.menu() {
            if let Some(submenu) = menu.items()?.first().and_then(|item| item.as_submenu()) {
                let item = tauri::menu::MenuItem::with_id(
                    app,
                    "quick-open",
                    "Quick Ask",
                    true,
                    None::<&str>,
                )?;
                submenu.insert(&item, 1)?;
            }
        }
        app.on_menu_event(|app, event| {
            if event.id().as_ref() == "quick-open" {
                let _ = open(app);
            }
        });
    }
    let native = app.handle().clone();
    tauri::async_runtime::spawn(async move {
        let Some(state) = native.try_state::<Service>() else {
            return;
        };
        let warning = state.model.lock().ok().and_then(|shortcut| {
            let value = shortcut.state(false);
            let told = model::told(&state.file).ok().flatten();
            model::startup_warning(&value, told.as_deref()).map(|mark| {
                (
                    shortcut.value.clone(),
                    mark,
                    value["shown"].as_str().unwrap_or("").to_owned(),
                )
            })
        });
        drop(state);
        if let Some((setting, mark, shown)) = warning {
            if crate::notifications::quick_shortcut(native.clone(), shown)
                .await
                .unwrap_or(false)
            {
                let ui = native.clone();
                let _ = native.run_on_main_thread(move || {
                    if let Some(state) = ui.try_state::<Service>() {
                        if let Ok(shortcut) = state.model.lock() {
                            if shortcut.value == setting
                                && model::fingerprint(&shortcut.state(false)).as_deref()
                                    == Some(&mark)
                            {
                                let _ = model::write_state(&state.file, &setting, Some(&mark));
                            }
                        }
                        state
                            .startup_settled
                            .store(true, std::sync::atomic::Ordering::Release);
                    }
                });
                return;
            }
        }
        if let Some(state) = native.try_state::<Service>() {
            state
                .startup_settled
                .store(true, std::sync::atomic::Ordering::Release);
        }
    });
    Ok(())
}
pub fn event(window: &tauri::Window, event: &tauri::WindowEvent) {
    if window.label() != "hydor-quick" {
        return;
    }
    if let tauri::WindowEvent::CloseRequested { api, .. } = event {
        api.prevent_close();
        let _ = hide(window.app_handle());
    }
    if matches!(event, tauri::WindowEvent::Focused(false)) {
        let app = window.app_handle().clone();
        std::thread::spawn(move || {
            std::thread::sleep(std::time::Duration::from_millis(120));
            let native = app.clone();
            let _ = app.run_on_main_thread(move || {
                let Some(state) = native.try_state::<Service>() else {
                    return;
                };
                if state.fixture || state.holding.load(std::sync::atomic::Ordering::Acquire) > 0 {
                    return;
                }
                if let Some(window) = native.get_webview_window("hydor-quick") {
                    if !window.is_focused().unwrap_or(true) {
                        let _ = hide(window.app_handle());
                    }
                }
            });
        });
    }
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn requests_are_bounded_and_slots_release_on_drop() {
        let counter = Arc::new(std::sync::atomic::AtomicUsize::new(0));
        let guards = (0..8)
            .map(|_| Pending::new(counter.clone()).unwrap())
            .collect::<Vec<_>>();
        assert!(Pending::new(counter.clone()).is_err());
        drop(guards);
        assert!(Pending::new(counter).is_ok());
    }
    #[test]
    fn settings_and_attachment_capabilities_are_separate() {
        let origin = "http://127.0.0.1:12345";
        assert!(!crate::notifications::paths().iter().any(|p| p == "/quick"));
        assert!(script(origin).contains("quick_window"));
        assert!(!script(origin).contains("choose_folder"));
    }
    #[cfg(target_os = "macos")]
    #[test]
    fn native_parser_accepts_the_supported_default() {
        assert!(physical(model::DEFAULT).is_some());
        assert!(physical("Control+Plus").is_some());
    }
}
