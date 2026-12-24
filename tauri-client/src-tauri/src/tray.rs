//! Native menu-bar actions. No frontend IPC or agent approval is added here.
use std::sync::Mutex;
use tauri::{Manager, menu::{Menu, MenuBuilder, MenuItem}, tray::{TrayIcon, TrayIconBuilder}};

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
enum Action { Open, Quick, Browser, Settings, Updates, Stop, Quit }
fn action(id: &str) -> Option<Action> {
    Some(match id {
        "tray-open" => Action::Open, "tray-quick" => Action::Quick, "tray-browser" => Action::Browser,
        "tray-settings" => Action::Settings, "tray-updates" => Action::Updates,
        "tray-stop" => Action::Stop, "tray-quit" => Action::Quit, _ => return None,
    })
}
struct Service {
    fixture: bool,
    icon: Option<TrayIcon>,
    stop: Option<MenuItem<tauri::Wry>>,
    backend_items: Vec<MenuItem<tauri::Wry>>,
    observed: Mutex<Vec<Action>>,
    menu: Option<Menu<tauri::Wry>>,
    browser: Option<MenuItem<tauri::Wry>>,
    browser_hidden: Mutex<bool>,
}
fn show(app: &tauri::AppHandle, route: Option<&str>) {
    let Some(window) = app.get_webview_window("hydor") else { return; };
    if let Some(route) = route {
        // The bridge's owned origin is not taken from the current document or an arbitrary menu argument.
        if let Some(origin) = crate::desktop_bridge::owned_origin(app) {
            if let Ok(url) = tauri::Url::parse(&origin).and_then(|base| base.join(route)) { let _ = window.navigate(url); }
        }
    }
    let _ = window.show(); let _ = window.set_focus();
}
fn dispatch(app: &tauri::AppHandle, id: &str) {
    let Some(next) = action(id) else { return; };
    let Some(state) = app.try_state::<Service>() else { return; };
    if next==Action::Browser && crate::native_links::refresh_now(app) { return; }
    if state.fixture { if let Ok(mut seen) = state.observed.lock() { seen.push(next); } return; }
    match next {
        Action::Open => show(app, None),
        Action::Quick => { let _ = crate::quick::open(app); }
        Action::Browser => {
            if let (Some(window), Some(origin)) = (app.get_webview_window("hydor"), crate::desktop_bridge::owned_origin(app)) {
                if let Ok(url) = tauri::Url::parse(&origin) { crate::desktop_bridge::requested_external(&window, &url); }
            }
        }
        Action::Settings => show(app, Some("/settings")),
        Action::Updates => show(app, Some("/settings?s=general&find=Check%20now")),
        Action::Stop => { let app = app.clone(); tauri::async_runtime::spawn(async move { let _ = crate::computer_control::request_stop(app).await; }); }
        Action::Quit => app.exit(0),
    }
}
pub fn install(app: &mut tauri::App, fixture: bool) -> tauri::Result<()> {
    if fixture {
        app.manage(Service { fixture, icon: None, stop: None, backend_items: Vec::new(), observed: Mutex::new(Vec::new()), menu: None, browser: None, browser_hidden: Mutex::new(false) });
        return Ok(());
    }
    let ready = crate::desktop_bridge::owned_origin(app.handle()).is_some();
    let stop = MenuItem::with_id(app, "tray-stop", "Stop", false, None::<&str>)?;
    let menu = MenuBuilder::new(app).item(&stop).separator()
        .text("tray-open", "Open Hydor").text("tray-quick", "Quick Ask")
        .text("tray-browser", "Open in Browser").separator()
        .text("tray-settings", "Settings…").text("tray-updates", "Check for Updates…")
        .separator().text("tray-quit", "Quit Hydor").build()?;
    // Unavailable backend actions stay disabled during vault/setup-only startup.
    let mut backend_items = Vec::new();
    for id in ["tray-quick", "tray-browser", "tray-settings", "tray-updates"] {
        if let Some(item) = menu.get(id).and_then(|item| item.as_menuitem().cloned()) { item.set_enabled(ready)?; backend_items.push(item); }
    }
    let icon = TrayIconBuilder::with_id("hydor-menu-bar")
        .icon_templated(tauri::include_image!("../../desktop/resources/trayTemplate.png")).tooltip("Hydor").menu(&menu).show_menu_on_left_click(true)
        .on_menu_event(|app, event| dispatch(app, event.id().as_ref())).build(app)?;
    let browser=menu.get("tray-browser").and_then(|item|item.as_menuitem().cloned());
    app.manage(Service { fixture, icon: Some(icon), stop: Some(stop), backend_items, observed: Mutex::new(Vec::new()), menu:Some(menu), browser, browser_hidden:Mutex::new(false) });
    crate::native_links::refresh_now(app.handle());
    Ok(())
}
pub fn default_browser(app:&tauri::AppHandle,on:bool){
    let Some(state)=app.try_state::<Service>()else{return;};if state.fixture{return;}
    let (Some(menu),Some(browser))=(&state.menu,&state.browser)else{return;};
    let Ok(mut hidden)=state.browser_hidden.lock()else{return;};if *hidden==on{return;}
    let result=if on{menu.remove(browser)}else{menu.insert(browser,4)};if result.is_ok(){*hidden=on;}
}
pub fn backend(app: &tauri::AppHandle, ready: bool) {
    if let Some(state) = app.try_state::<Service>() {
        for item in &state.backend_items { let _ = item.set_enabled(ready); }
    }
}
/// Called only after the computer-control backend generation has been checked on the main thread.
pub fn controls(app: &tauri::AppHandle, active: bool, using: &str) {
    let Some(state) = app.try_state::<Service>() else { return; };
    if let Some(stop) = &state.stop { let _ = stop.set_enabled(active); }
    if let Some(icon) = &state.icon {
        let _ = icon.set_title(Some(if active { "Agent using your Mac" } else { "" }));
        let detail: String = using.chars().filter(|c| !c.is_control()).take(120).collect();
        let _ = icon.set_tooltip(Some(if active { format!("Hydor: {detail}") } else { "Hydor".into() }));
    }
}
pub fn fixture_proof(app: &tauri::AppHandle) -> Option<serde_json::Value> {
    let state = app.try_state::<Service>()?;
    if !state.fixture { return None; }
    if let Ok(mut seen) = state.observed.lock() { seen.clear(); }
    for id in ["tray-open", "tray-quick", "tray-browser", "tray-settings", "tray-updates", "tray-stop", "tray-quit"] { dispatch(app, id); }
    let observed = state.observed.lock().ok()?;
    Some(serde_json::json!({"fixture":true,"iconInstalled":state.icon.is_some(),"actionsWithoutSideEffects":observed.len()==if crate::native_links::is_default(app){6}else{7}}))
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test] fn only_fixed_native_menu_actions_exist() {
        assert_eq!(action("tray-stop"),Some(Action::Stop));
        assert_eq!(action("tray-quit"),Some(Action::Quit));
        for bad in ["open", "tray-open /file", "tray-settings?path=/tmp", "http://example.invalid", ""] { assert_eq!(action(bad),None); }
    }
}
