use tauri::webview::{PermissionKind, PermissionResponse};
use tauri::{Manager, Webview};

struct Policy {
    fixture: bool,
}

pub fn install(app: &tauri::App, fixture: bool) {
    app.manage(Policy { fixture });
}

fn response(fixture: bool, authorized: bool, kind: PermissionKind) -> PermissionResponse {
    if !fixture && authorized && matches!(kind, PermissionKind::Microphone | PermissionKind::Camera)
    {
        PermissionResponse::Default
    } else {
        PermissionResponse::Deny
    }
}

pub fn request(view: Webview, kind: PermissionKind) -> PermissionResponse {
    let Some(policy) = view.app_handle().try_state::<Policy>() else {
        return PermissionResponse::Deny;
    };
    if policy.fixture {
        return PermissionResponse::Deny;
    }
    let Some(window) = view.app_handle().get_webview_window(view.label()) else {
        return PermissionResponse::Deny;
    };
    let authorized =
        crate::desktop_bridge::authorized(&window) || crate::quick::authorized(&window);
    response(false, authorized, kind)
}

pub fn fixture_proof(app: &tauri::AppHandle) -> Option<serde_json::Value> {
    if !app.try_state::<Policy>()?.fixture {
        return None;
    }
    let window = app.get_webview_window("hydor")?;
    let view: &Webview = window.as_ref();
    Some(serde_json::json!({
        "fixture": true,
        "microphoneDenied": request(view.clone(), PermissionKind::Microphone) == PermissionResponse::Deny,
        "cameraDenied": request(view.clone(), PermissionKind::Camera) == PermissionResponse::Deny,
    }))
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn owned_capture_requests_use_the_browser_prompt() {
        for kind in [PermissionKind::Microphone, PermissionKind::Camera] {
            assert_eq!(response(false, true, kind), PermissionResponse::Default);
            assert_eq!(response(false, false, kind), PermissionResponse::Deny);
        }
    }
    #[test]
    fn scratch_capture_is_denied_even_in_an_authorized_view() {
        for kind in [
            PermissionKind::Microphone,
            PermissionKind::Camera,
            PermissionKind::Other,
        ] {
            for authorized in [false, true] {
                assert_eq!(response(true, authorized, kind), PermissionResponse::Deny);
            }
        }
    }
    #[test]
    fn other_capabilities_are_not_implicitly_granted() {
        for kind in [
            PermissionKind::Geolocation,
            PermissionKind::Notifications,
            PermissionKind::ClipboardRead,
            PermissionKind::DisplayCapture,
            PermissionKind::Other,
        ] {
            assert_eq!(response(false, true, kind), PermissionResponse::Deny);
        }
    }
}
