#[cfg_attr(feature = "vault-fixture", allow(dead_code))]
mod vault;
mod vault_helper;
mod headless;
#[cfg(not(feature = "vault-fixture"))]
mod host_shutdown;
mod runtime;
mod launch;
#[cfg(not(feature = "vault-fixture"))]
mod power;
#[cfg(not(feature = "vault-fixture"))]
mod desktop_bridge;
#[cfg(not(feature = "vault-fixture"))]
mod native_links;
#[cfg(not(feature = "vault-fixture"))]
mod vault_ui;
#[cfg(not(feature = "vault-fixture"))]
mod password_ui;
#[cfg(not(feature = "vault-fixture"))]
mod password_import;
#[cfg(not(feature = "vault-fixture"))]
mod print_ui;
#[cfg(not(feature = "vault-fixture"))]
mod filter_ui;
#[cfg_attr(feature = "vault-fixture", allow(dead_code))]
mod ownership;
#[cfg(feature = "vault-fixture")]
mod native_lease;
#[cfg(not(feature = "vault-fixture"))]
mod computer_control;
#[cfg(not(feature = "vault-fixture"))]
mod control_overlay;
#[cfg(not(feature = "vault-fixture"))]
mod permissions;
#[cfg(not(feature = "vault-fixture"))]
mod notifications;
#[cfg(not(feature = "vault-fixture"))]
mod webview_config;
#[cfg(not(feature = "vault-fixture"))]
mod media_permission;
#[cfg(not(feature = "vault-fixture"))]
#[cfg(target_os = "macos")]
mod tray;
mod downloads;
#[cfg(not(feature = "vault-fixture"))]
mod download_marking;
#[cfg(not(feature = "vault-fixture"))]
mod quick;
#[cfg(not(feature = "vault-fixture"))]
use std::io::{BufRead, BufReader, Write};
#[cfg(not(feature = "vault-fixture"))]
use std::process::{Child, ChildStdin, Stdio};
#[cfg(not(feature = "vault-fixture"))]
use std::sync::{Arc, Mutex};
#[cfg(not(feature = "vault-fixture"))]
use tauri::Manager;

#[cfg(not(feature = "vault-fixture"))]
struct ManagedHost {
    child: Child,
    input: Arc<Mutex<ChildStdin>>,
    scratch_data: Option<std::path::PathBuf>,
    stopped: bool,
    available: Arc<std::sync::atomic::AtomicBool>,
    _ownership: ownership::Ownership,
}
#[cfg(not(feature = "vault-fixture"))]
impl ManagedHost {
    fn shutdown(&mut self) {
        if self.stopped { return; }
        self.stopped = true;
        self.available.store(false, std::sync::atomic::Ordering::Release);
        if let Ok(mut input) = self.input.lock() { let _ = input.write_all(b"{\"type\":\"shutdown\"}\n"); }
        host_shutdown::wait_for_exit(&mut self.child, std::time::Duration::from_secs(20));
        if let Some(data) = &self.scratch_data { vault::cleanup_scratch(data); }
    }
}
#[cfg(not(feature = "vault-fixture"))]
impl Drop for ManagedHost {
    fn drop(&mut self) { self.shutdown(); }
}

#[cfg(not(feature = "vault-fixture"))]
fn write_reply(input: &Arc<Mutex<ChildStdin>>, value: &serde_json::Value) -> Result<(), Box<dyn std::error::Error>> {
    let mut input = input.lock().map_err(|_| "Host pipe is unavailable")?;
    serde_json::to_writer(&mut *input, value)?;
    input.write_all(b"\n")?;
    input.flush()?;
    Ok(())
}

#[cfg(all(target_os = "macos", not(feature = "vault-fixture")))]
fn vault_menu(app: &mut tauri::App) -> tauri::Result<()> {
    use tauri::menu::{Menu, SubmenuBuilder};
    let menu = Menu::default(app.handle())?;
    let vault = SubmenuBuilder::new(app, "Vault").text("vault-import", "Import recovery key for Tauri…").build()?;
    menu.append(&vault)?;
    app.set_menu(menu)?;
    app.on_menu_event(|app, event| {
        if event.id().as_ref() != "vault-import" { return; }
        let Some(file) = rfd::FileDialog::new().set_title("Choose the recovery key you saved; it stays on this Mac").pick_file() else { return; };
        let result = app.path().home_dir().map_err(|_| "Could not locate the Hydor data folder".to_string()).and_then(|home| vault::import_recovery(&file, &home.join(".hydor")));
        let message = match result { Ok(()) => "Tauri's separate Keychain seal is prepared. The Electron vault and running server were left unchanged.".to_string(), Err(error) => error };
        rfd::MessageDialog::new().set_title("Hydor Tauri vault").set_description(message).show();
    });
    Ok(())
}

#[cfg(feature = "vault-fixture")]
fn main() {
    let args: Vec<String> = std::env::args().collect();
    if args.len() == 3 && args[1] == "--scratch-headless-backend" {
        if let Err(error)=headless::run(std::path::Path::new(&args[2]),true){eprintln!("{error}");std::process::exit(1);}return;
    }
    if args.len() != 3 || !["--scratch-vault-helper", "--scratch-backend-lease"].contains(&args[1].as_str()) {
        eprintln!("Fixture-only binary: separate scratch vault helper required"); std::process::exit(2);
    }
    let data=std::path::Path::new(&args[2]);
    let result=if args[1]=="--scratch-backend-lease" { native_lease::run(data,true) } else { vault_helper::run(Some(data)) };
    if let Err(error) = result {
        eprintln!("{error}"); std::process::exit(1);
    }
}

#[cfg(not(feature = "vault-fixture"))]
fn scratch_dimensions(value:&serde_json::Value)->Result<Option<(f64,f64)>,String>{
 let Some(size)=value.get("proofWindowSize")else{return Ok(None);};
 let width=size["width"].as_u64().filter(|width|(300..=4096).contains(width)).ok_or("Invalid scratch proof width")?;
 let height=size["height"].as_u64().filter(|height|(480..=2160).contains(height)).ok_or("Invalid scratch proof height")?;
 Ok(Some((width as f64,height as f64)))
}
#[cfg(not(feature = "vault-fixture"))]
fn scratch_resize_dimensions(value: &serde_json::Value, enabled: bool) -> Option<(f64, f64)> {
    if !enabled || value["done"] != false { return None; }
    let size = value.get("resizeWindow")?;
    scratch_dimensions(&serde_json::json!({"proofWindowSize": size})).ok().flatten()
}

#[cfg(all(test,not(feature = "vault-fixture")))]
mod proof_dimensions_tests{
 #[test]fn resize_requires_opt_in_and_an_unfinished_proof(){
  use serde_json::json;
  let pending=json!({"done":false,"resizeWindow":{"width":768,"height":800}});
  assert_eq!(super::scratch_resize_dimensions(&pending,false),None);
  assert_eq!(super::scratch_resize_dimensions(&pending,true),Some((768.0,800.0)));
  assert_eq!(super::scratch_resize_dimensions(&json!({"done":true,"resizeWindow":{"width":768,"height":800}}),true),None);
  for done in [serde_json::Value::Null,json!("false"),json!(true),json!(0)] {
   assert_eq!(super::scratch_resize_dimensions(&json!({"done":done,"resizeWindow":{"width":768,"height":800}}),true),None);
  }
  assert_eq!(super::scratch_resize_dimensions(&json!({"resizeWindow":{"width":768,"height":800}}),true),None);
  for size in [json!(null),json!({}),json!({"width":299,"height":800}),json!({"width":4097,"height":800}),json!({"width":768,"height":479}),json!({"width":768,"height":2161}),json!({"width":768.5,"height":800}),json!({"width":"768","height":800}),json!({"width":-1,"height":800})] {
   assert_eq!(super::scratch_resize_dimensions(&json!({"done":false,"resizeWindow":size}),true),None);
  }
  for (width,height) in [(300,480),(4096,2160)] {
   assert_eq!(super::scratch_resize_dimensions(&json!({"done":false,"resizeWindow":{"width":width,"height":height}}),true),Some((width as f64,height as f64)));
  }
 }
 #[test]fn proof_sizes_are_bounded_integer_layouts(){
  use serde_json::json;
  assert_eq!(super::scratch_dimensions(&json!({})).unwrap(),None);
  assert_eq!(super::scratch_dimensions(&json!({"proofWindowSize":{"width":390,"height":820}})).unwrap(),Some((390.0,820.0)));
  for size in [json!({"width":0,"height":820}),json!({"width":390,"height":99999}),json!({"width":390.5,"height":820}),json!({"width":390})]{assert!(super::scratch_dimensions(&json!({"proofWindowSize":size})).is_err());}
 }
}

#[cfg(not(feature = "vault-fixture"))]
fn main() {
    let args: Vec<String> = std::env::args().collect();
    if args.get(1).map(String::as_str) == Some("--mark-owned-download") {
        if args.len() != 2 {eprintln!("Invalid download protection arguments"); std::process::exit(2);}
        if let Err(error) = download_marking::run() {eprintln!("{error}"); std::process::exit(1);}
        return;
    }
    if matches!(args.get(1).map(String::as_str),Some("--headless-backend" | "--scratch-headless-backend")) {
        if args.len()!=3{eprintln!("A native host configuration is required");std::process::exit(2);}
        if let Err(error)=headless::run(std::path::Path::new(&args[2]),args[1]=="--scratch-headless-backend"){eprintln!("{error}");std::process::exit(1);}return;
    }
    if vault_helper::public_helper_forbidden(args.get(1).map(String::as_str)) {
        eprintln!("Public native vault helpers are disabled; use the verified native backend host"); std::process::exit(2);
    }
    let helper = match args.get(1).map(String::as_str) {
        Some("--scratch-vault-helper") if args.len() == 3 => Some(Some(std::path::Path::new(&args[2]))),
        Some("--vault-helper" | "--scratch-vault-helper") => { eprintln!("Invalid native vault helper arguments"); std::process::exit(2); }
        _ => None,
    };
    if let Some(scratch) = helper {
        if let Err(error) = vault_helper::run(scratch) { eprintln!("{error}"); std::process::exit(1); }
        return;
    }
    tauri::Builder::default()
        .on_permission_request(media_permission::request)
        .invoke_handler(tauri::generate_handler![desktop_bridge::choose_folder, desktop_bridge::full_disk_access, native_links::browser_defaults, native_links::take_open_links, desktop_bridge::reveal_file, desktop_bridge::refresh_sign_in, vault_ui::vault_action, password_ui::password_action, print_ui::print_browser, filter_ui::filtering_action, desktop_bridge::open_external, desktop_bridge::stop_computer, notifications::listen_notices, notifications::notices_state, notifications::test_notice, notifications::notice_settings, quick::quick_settings, quick::quick_window])
        .setup(|app| {
            app.manage(vault_ui::VaultUi::default());
            app.manage(password_ui::PasswordUi::default());
            let args: Vec<String> = std::env::args().collect();
            let mut token = None;
            let mut target: Option<tauri::Url> = None;
            let mut bridge_fixture = None;
            let mut proof_dimensions = None;
            let mut managed_data = None;
            let mut quick_proof = None;
            let scratch_file = args.iter().position(|a| a == "--scratch-backend").map(|i| args.get(i + 1).ok_or("Missing scratch configuration")).transpose()?;
            let handoff = app.path().app_config_dir()?.join("managed-backend.json");
            let managed = if scratch_file.is_none() { launch::load(&handoff, &app.path().home_dir()?)? } else { None };
            let scratch = scratch_file.is_some();
            media_permission::install(app, scratch);
            if scratch || managed.is_some() {
                let mut config_value: serde_json::Value = if let Some(config) = scratch_file {
                    let value: serde_json::Value = serde_json::from_slice(&std::fs::read(config)?)?;
                    if value["mode"] != "scratch" { return Err("Scratch launch requires scratch mode".into()); }
                    value
                } else { managed.unwrap() };
                if scratch && args.iter().any(|arg| arg == "--scratch-proof") {
                    proof_dimensions = scratch_dimensions(&config_value)?;
                    quick_proof = config_value.get("quickProof").cloned();
                    if let Some(folder) = config_value["bridgeFixtureFolder"].as_str() {
                        let folder = std::path::Path::new(folder).canonicalize()?;
                        let home = std::path::Path::new(config_value["home"].as_str().ok_or("Missing scratch home")?).canonicalize()?;
                        if !folder.starts_with(&home) || !home.starts_with(std::path::Path::new("/tmp").canonicalize()?) || !folder.is_dir() { return Err("Native bridge fixture must be inside the scratch home".into()); }
                        bridge_fixture = Some(folder);
                    }
                }
                let bundled = app.path().resource_dir()?.join("runtime");
                let runtime_root = if scratch { config_value["runtimeRoot"].as_str().map(std::path::PathBuf::from).unwrap_or(bundled) } else { bundled };
                let runtime = runtime::Runtime::open(&runtime_root)?;
                managed_data=Some(std::path::PathBuf::from(config_value["dataDir"].as_str().ok_or("Missing managed data directory")?));
                let ownership = ownership::acquire(std::path::Path::new(config_value["dataDir"].as_str().ok_or("Missing managed data directory")?))?;
                if !scratch {
                    runtime::verify_bundle(&std::env::current_exe()?)?;
                    vault::verify_prepared(std::path::Path::new(config_value["dataDir"].as_str().ok_or("Missing data directory")?))?;
                    config_value["serverRoot"] = runtime.server.to_string_lossy().to_string().into();
                    let executable = std::env::current_exe()?;
                    let bundle = executable.parent().and_then(|p| p.parent()).and_then(|p| p.parent()).ok_or("Missing app bundle")?;
                    config_value["appPath"] = bundle.to_string_lossy().to_string().into();
                }
                if runtime.server.canonicalize()? != std::path::Path::new(config_value["serverRoot"].as_str().ok_or("Missing server root")?).canonicalize()? {
                    return Err("Scratch backend must use the bundled server".into());
                }
                config_value["nativeDesktop"] = true.into();
                config_value["nativeDownloadProtection"] = cfg!(target_os = "macos").into();
                config_value["nativeDownloadExecutable"] = std::env::current_exe()?.canonicalize()?.to_string_lossy().to_string().into();
                config_value["headless"] = false.into();
                let mut child = runtime::node_command(runtime.node)
                    .arg("-e").arg(include_str!("backend-host.cjs")).arg(config_value.to_string())
                    .stdin(Stdio::piped()).stdout(Stdio::piped()).stderr(Stdio::null()).spawn()?;
                let stdout = child.stdout.take().ok_or("Missing private host pipe")?;
                let input = Arc::new(Mutex::new(child.stdin.take().ok_or("Missing private host input")?));
                computer_control::install(app, input.clone(), scratch)?;
                notifications::install(app, input.clone(), format!("http://127.0.0.1:{}",config_value["port"].as_u64().ok_or("Missing native port")?), scratch, config_value.get("noticeFixture"))?;
                let scratch_data = if scratch { Some(std::path::PathBuf::from(config_value["dataDir"].as_str().ok_or("Missing scratch data directory")?)) } else { None };
                let available = Arc::new(std::sync::atomic::AtomicBool::new(false));
                print_ui::install(app, input.clone(), format!("http://127.0.0.1:{}",config_value["port"].as_u64().ok_or("Missing native port")?), std::path::Path::new(config_value["dataDir"].as_str().ok_or("Missing managed data directory")?), scratch)?;
                filter_ui::install(app,input.clone(),format!("http://127.0.0.1:{}",config_value["port"].as_u64().ok_or("Missing native port")?))?;
                let host = ManagedHost { child, input: input.clone(), scratch_data, stopped: false, available: available.clone(), _ownership: ownership };
                let mut reader = BufReader::new(stdout);
                let mut power = power::Power::new();
                let ready = loop {
                    let mut line = zeroize::Zeroizing::new(String::new());
                    if reader.read_line(&mut line)? == 0 { return Err("Managed backend stopped before readiness".into()); }
                    let mut message: serde_json::Value = serde_json::from_str(&line)?;
                    if password_ui::event(app.handle(), &mut message) { continue; }
                    if print_ui::event(app.handle(), &message) { continue; }
                    if filter_ui::event(app.handle(), &message) { continue; }
                    vault_ui::event(app.handle(), &message);
                    if notifications::frame(app.handle(), &message) { continue; }
                    if message["type"] == "vault-request" { write_reply(&input, &vault::answer(&message, scratch))?; }
                    else if message["type"] == "awake" { power.update(message["on"] == true, message["pid"].as_u64().and_then(|id| u32::try_from(id).ok()).unwrap_or(0)); }
                    else if message["type"] == "computer-generation" { computer_control::begin_generation(app.handle(), &message); }
                    else if message["type"] == "computer-request" { computer_control::request(app.handle(), &message); }
                    else if message["type"] == "mac-permission-request" { permissions::request(app.handle(), input.clone(), &message, scratch); }
                    else if message["type"] == "computer-event" { computer_control::event(app.handle(), &message); }
                    else if message["type"] == "computer-stop-reply" { computer_control::reply(app.handle(), &message); }
                    else if message["type"] == "ready" { break message; }
                };
                available.store(true, std::sync::atomic::Ordering::Release);
                let native = app.handle().clone();
                std::thread::spawn(move || {
                    loop {
                        let mut line = zeroize::Zeroizing::new(String::new());
                        if reader.read_line(&mut line).unwrap_or(0) == 0 { break; }
                        if let Ok(mut message) = serde_json::from_str::<serde_json::Value>(&line) {
                            if password_ui::event(&native, &mut message) { continue; }
                            if print_ui::event(&native, &message) { continue; }
                            if filter_ui::event(&native, &message) { continue; }
                            vault_ui::event(&native, &message);
                            if notifications::frame(&native, &message) { continue; }
                            if message["type"] == "vault-request" { let _ = write_reply(&input, &vault::answer(&message, scratch)); }
                            else if message["type"] == "computer-generation" { computer_control::begin_generation(&native, &message); }
                            else if message["type"] == "computer-request" { computer_control::request(&native, &message); }
                            else if message["type"] == "mac-permission-request" { permissions::request(&native, input.clone(), &message, scratch); }
                            else if message["type"] == "computer-event" { computer_control::event(&native, &message); }
                            else if message["type"] == "computer-stop-reply" { computer_control::reply(&native, &message); }
                            else if message["type"] == "backend-stopped" { computer_control::backend_gone(&native); available.store(false, std::sync::atomic::Ordering::Release); desktop_bridge::signed_in(&native, false); }
                            else if message["type"] == "awake" { power.update(message["on"] == true, message["pid"].as_u64().and_then(|id| u32::try_from(id).ok()).unwrap_or(0)); }
                            else if message["type"] == "ready" {
                                if let (Some(window), Some(token)) = (native.get_webview_window("hydor"), message["token"].as_str()) {
                                    let ready = window.set_cookie(tauri::webview::Cookie::build(("wa_session", token.to_string())).domain("127.0.0.1").path("/").http_only(true).same_site(cookie::SameSite::Strict).build()).is_ok();
                                    available.store(ready, std::sync::atomic::Ordering::Release);
                                    let requested = desktop_bridge::signed_in(&native, ready);
                                    if ready && !requested && message["renewed"] == true { let _ = window.eval("location.reload()"); }
                                }
                            }
                        }
                    }
                    available.store(false, std::sync::atomic::Ordering::Release);
                    computer_control::backend_gone(&native);
                    vault_ui::disconnected(&native);
                    password_ui::disconnected(&native);
                    print_ui::disconnected(&native);
                    filter_ui::disconnected(&native);
                    // Do not leave the owned server running blind if the private event channel is lost.
                    let _ = write_reply(&input, &serde_json::json!({"type":"shutdown"}));
                    desktop_bridge::signed_in(&native, false);
                });
                let url: tauri::Url = ready["url"].as_str().ok_or("Host is not ready")?.parse()?;
                if url.scheme() != "http" || url.host_str() != Some("127.0.0.1") || (scratch && url.port() == Some(8790)) || (!scratch && url.port() != Some(8790)) {
                    return Err("Invalid managed host origin".into());
                }
                target = Some(url);
                token = Some(ready["token"].as_str().ok_or("No private sign-in")?.to_string());
                tauri::Manager::manage(app, std::sync::Mutex::new(host));
            }
            let proof = if scratch {
                args.iter().position(|a| a == "--scratch-proof").and_then(|i| args.get(i + 1)).map(std::path::PathBuf::from)
            } else { None };
            if let Some(ref path) = proof {
                let parent = path.parent().ok_or("Invalid proof path")?.canonicalize()?;
                let tmp = std::path::Path::new("/tmp").canonicalize()?;
                if !parent.starts_with(tmp) { return Err("Proof output must be in scratch storage".into()); }
            }
            // Test scripts have no native bridge and may run only against an owned scratch backend.
            let script = if scratch && proof.is_some() {
                if let Some(i) = args.iter().position(|a| a == "--scratch-script") {
                    let file = std::path::Path::new(args.get(i + 1).ok_or("Missing scratch script")?).canonicalize()?;
                    if !file.starts_with(std::path::Path::new("/tmp").canonicalize()?) { return Err("Scratch script must be in temporary storage".into()); }
                    Some(std::fs::read_to_string(file)?)
                } else { None }
            } else { None };
            let proof_resize = scratch && script.is_some() && args.iter().any(|arg| arg == "--scratch-resize");
            let proof_visible = scratch && proof.is_some() && args.iter().any(|arg| arg == "--scratch-visible");
            #[cfg(target_os = "macos")]
            if !scratch { vault_menu(app)?; computer_control::menu(app)?; }
            let mut initialization = String::new();
            if let Some(url) = &target {
                let origin = url.origin().ascii_serialization();
                desktop_bridge::install(app, origin.clone(), bridge_fixture.clone(), scratch)?;
                native_links::install(app, &origin, scratch, bridge_fixture)?;
                quick::install(app, origin.clone(), managed_data.ok_or("Missing Quick ask data directory")?, scratch, quick_proof.as_ref())?;
                #[cfg(target_os = "macos")]
                initialization.push_str(&include_str!("desktop-bridge.js").replace("__OWNED_ORIGIN__", &origin).replace("__OWNED_PAGES__", &serde_json::to_string(notifications::paths())?));
            }
            downloads::install(app,scratch)?;
            let expected_origin = target.as_ref().map(|url| url.origin());
            let popup_app = app.handle().clone();
            let popup_origin = expected_origin.clone();
            let window = tauri::WebviewWindowBuilder::new(
                app,
                "hydor",
                target.clone().map(tauri::WebviewUrl::External).unwrap_or_else(|| tauri::WebviewUrl::App("index.html".into())),
            );
            #[cfg(target_os = "macos")]
            let window = window.with_webview_configuration(webview_config::root(scratch)?);
            let window = window
            .disable_drag_drop_handler()
            .title("Hydor Tauri")
            .inner_size(proof_dimensions.map_or(1200.0,|size|size.0), proof_dimensions.map_or(820.0,|size|size.1))
            .initialization_script(initialization)
            .on_navigation(move |url| match &expected_origin {
                Some(origin) => &url.origin() == origin,
                None => (url.scheme() == "tauri" && url.host_str() == Some("localhost")) || (url.scheme() == "http" && url.host_str() == Some("tauri.localhost")),
            })
            .on_new_window(move |url, features| {
                let Some(window) = popup_app.get_webview_window("hydor") else { return tauri::webview::NewWindowResponse::Deny; };
                if !desktop_bridge::authorized(&window) { return tauri::webview::NewWindowResponse::Deny; }
                if popup_origin.as_ref() == Some(&url.origin()) && url.username().is_empty() && url.password().is_none() {
                    if !desktop_bridge::owned_destination(&window, &url) || popup_app.webview_windows().len() >= 9 { return tauri::webview::NewWindowResponse::Deny; }
                    let origin = url.origin();
                    #[cfg(target_os = "macos")] {
                        let Some(thread) = objc2::MainThreadMarker::new() else { return tauri::webview::NewWindowResponse::Deny; };
                        // Keep WebKit's cookie store, but never inherit the opener's scripts or IPC handler.
                        unsafe {
                            let controller = objc2_web_kit::WKUserContentController::new(thread);
                            features.opener().target_configuration.setUserContentController(&controller);
                        }
                    }
                    // Each auxiliary view gets a distinct IPC identity with no app command capability.
                    if let Ok(child) = tauri::WebviewWindowBuilder::new(&popup_app, format!("app-link-{}", uuid::Uuid::new_v4()), tauri::WebviewUrl::External(url))
                        .window_features(features).disable_drag_drop_handler().title("Hydor Tauri").inner_size(1100.0, 800.0)
                        .initialization_script("window.opener = null;")
                        .on_navigation(move |next| next.origin() == origin && next.username().is_empty() && next.password().is_none())
                        .on_new_window(|_, _| tauri::webview::NewWindowResponse::Deny)
                        .visible(!scratch).build() {
                        return tauri::webview::NewWindowResponse::Create { window: child };
                    }
                } else { desktop_bridge::requested_external(&window, &url); }
                tauri::webview::NewWindowResponse::Deny
            })
            .on_download(downloads::event)
            .incognito(scratch)
            .on_page_load(move |window, payload| {
                if payload.event() != tauri::webview::PageLoadEvent::Finished { notifications::page_loading(window.app_handle()); return; }
                if let Some(host) = window.app_handle().try_state::<Mutex<ManagedHost>>() {
                    if let Ok(host) = host.lock() { let _ = write_reply(&host.input, &serde_json::json!({"type":"sign-in"})); }
                }
                if let Some(path) = proof.clone() {
                    if let Some(script) = script.clone() {
                        std::thread::spawn(move || {
                            let _ = window.eval(&script);
                            for _ in 0..90 {
                                std::thread::sleep(std::time::Duration::from_secs(1));
                                let output = path.clone();
                                let handle = window.app_handle().clone();
                                let print = print_ui::fixture_proof(&handle).unwrap_or(serde_json::Value::Null);
                                let expression = format!("window.__hydorScratchNativePrint = {}; JSON.parse(JSON.stringify(window.__hydorScratchProof || {{done:false,stage:sessionStorage.getItem('qa-stage'),path:location.pathname}}))", print);
                                let resize_window = window.clone();
                                let _ = window.eval_with_callback(&expression, move |result| {
                                    if let Ok(mut value) = serde_json::from_str::<serde_json::Value>(&result) {
                                        if let Some((width, height)) = scratch_resize_dimensions(&value, proof_resize) {
                                            if let Err(error) = resize_window.set_size(tauri::LogicalSize::new(width, height)) {
                                                value["nativeResizeError"] = serde_json::Value::String(error.to_string());
                                            }
                                        }
                                        if let (Some(media), Some(object)) = (media_permission::fixture_proof(&handle), value.as_object_mut()) { object.insert("nativeMediaPolicy".into(), media); }
                                        #[cfg(target_os = "macos")]
                                        if let (Some(tray), Some(object)) = (tray::fixture_proof(&handle), value.as_object_mut()) { object.insert("nativeTray".into(), tray); }
                                        if let (Some(print), Some(object)) = (print_ui::fixture_proof(&handle), value.as_object_mut()) { object.insert("nativePrint".into(), print); }
                                        if let (Some(settings), Some(object)) = (desktop_bridge::fixture_proof(&handle), value.as_object_mut()) { object.insert("nativeDesktopSettings".into(), settings); }
                                        if let (Some(links), Some(object)) = (native_links::fixture_proof(&handle), value.as_object_mut()) { object.insert("nativeLinks".into(), links); }
                                        if let Ok(bytes) = serde_json::to_vec(&value) { let _ = std::fs::write(&output, bytes); }
                                        if value["done"] == true {
                                            handle.exit(if value["ok"] == true { 0 } else { 1 });
                                        }
                                    }
                                });
                            }
                        });
                        return;
                    }
                    std::thread::spawn(move || {
                        let _ = window.eval(r#"fetch('/api/browser/browsing/passwords/vault').then(r=>r.json()).then(v=>{document.documentElement.dataset.tauriScratchVault=v.mode;document.documentElement.dataset.tauriScratchVaultWhy=v.why||'';document.documentElement.dataset.tauriScratchVaultError=v.error||'';});
                        fetch('/api/sessions').then(r=>{
                            document.documentElement.dataset.tauriScratchAuth=String(r.status);
                            if(r.status!==200)return;
                            if(location.pathname==='/') {
                                let tries=0;
                                const click=setInterval(()=>{
                                    const link=document.querySelector('[data-tour=nav-scheduled]');
                                    if(link){clearInterval(click);link.click();}
                                    else if(++tries===50)clearInterval(click);
                                },100);
                            } else if(location.pathname==='/settings' && !sessionStorage.getItem('tauriScratchReloaded')) {
                                sessionStorage.setItem('tauriScratchReloaded','yes');location.reload();
                            }
                        })"#);
                        std::thread::sleep(std::time::Duration::from_secs(2));
                        let handle = window.app_handle().clone();
                        let _ = window.eval_with_callback("({auth:document.documentElement.dataset.tauriScratchAuth,shortcut:!!document.querySelector('[data-tour=nav-scheduled]'),path:location.pathname,query:location.search,reloaded:sessionStorage.getItem('tauriScratchReloaded')==='yes',vault:document.documentElement.dataset.tauriScratchVault,vaultWhy:document.documentElement.dataset.tauriScratchVaultWhy,vaultError:document.documentElement.dataset.tauriScratchVaultError,cookieExposed:document.cookie.split(';').some(c=>c.trim().startsWith('wa_session='))})", move |result| {
                            let _ = std::fs::write(&path, &result);
                            if let Ok(value) = serde_json::from_str::<serde_json::Value>(&result) {
                                if value["auth"] == "200" && value["path"] == "/settings" && value["query"] == "?s=tasks" && value["reloaded"] == true && value["shortcut"] == true && value["vault"] == "sealed" && value["cookieExposed"] == false {
                                    handle.exit(0);
                                }
                            }
                        });
                    });
                }
            })
            .visible(false)
            .build()?;
            if let (Some(value), Some(target)) = (token, target) {
                window.set_cookie(tauri::webview::Cookie::build(("wa_session", value))
                    .domain("127.0.0.1").path("/").http_only(true).same_site(cookie::SameSite::Strict)
                    .build())?;
                window.navigate(target)?;
            }
            #[cfg(target_os = "macos")]
            tray::install(app, scratch)?;
            if scratch && args.iter().any(|arg| arg == "--scratch-proof") && args.iter().any(|arg| arg == "--scratch-script") {
                let pages=args.windows(2).filter(|pair|pair[0]=="--scratch-open-url").map(|pair|pair[1].clone()).collect::<Vec<_>>();
                native_links::seed_fixture(app.handle(), &pages)?;
            } else if !scratch { native_links::initial(app.handle(), &args); }
            if !args.iter().any(|arg| arg == "--hidden") && (!scratch || proof_visible) { window.show()?; }
            Ok(())
        })
        .on_window_event(|window, event| {
            quick::event(window,event);
            if window.label()=="hydor" && matches!(event,tauri::WindowEvent::Focused(true)){notifications::in_view(window.app_handle());native_links::refresh_choice(window.app_handle());}
            if let tauri::WindowEvent::CloseRequested { api, .. } = event {
                if window.label() == "hydor" && window.app_handle().try_state::<Mutex<ManagedHost>>().is_some() {
                    api.prevent_close();
                    let _ = window.hide();
                }
            }
        })
        .build(tauri::generate_context!())
        .expect("Could not start Hydor Tauri")
        .run(|app, event| {
            #[cfg(target_os = "macos")]
            if let tauri::RunEvent::Opened { urls } = &event { native_links::opened(app, urls); }
            #[cfg(target_os = "macos")]
            if let tauri::RunEvent::Reopen { has_visible_windows: false, .. } = event {
                if let Some(window) = app.get_webview_window("hydor") {
                    let _ = window.show();
                    let _ = window.set_focus();
                }
            }
            if let tauri::RunEvent::Exit = event {
                password_ui::shutdown(app);
                print_ui::disconnected(app);
                filter_ui::disconnected(app);
                if let Some(host) = app.try_state::<Mutex<ManagedHost>>() {
                    if let Ok(mut host) = host.lock() { host.shutdown(); }
                }
            }
        });
}
