//! Use WebKit's native user agent, appending the marker expected by the shared UI.
#[cfg(target_os = "macos")]
thread_local! {static STORE:std::cell::RefCell<Option<objc2::rc::Retained<objc2_web_kit::WKWebsiteDataStore>>>=const{std::cell::RefCell::new(None)};}
#[cfg(target_os = "macos")]
pub fn shared() -> Result<objc2::rc::Retained<objc2_web_kit::WKWebViewConfiguration>, String> {
    use objc2_foundation::NSString;
    let thread =
        objc2::MainThreadMarker::new().ok_or("WebKit configuration requires the main thread")?;
    let store = STORE
        .with(|store| store.borrow().clone())
        .ok_or("The owned WebKit store is unavailable")?;
    unsafe {
        let config = objc2_web_kit::WKWebViewConfiguration::new(thread);
        config.setWebsiteDataStore(&store);
        config.setApplicationNameForUserAgent(Some(&NSString::from_str(&format!(
            "HydorMac/{0} HydorTauri/{0}",
            env!("CARGO_PKG_VERSION")
        ))));
        Ok(config)
    }
}
#[cfg(target_os = "macos")]
pub fn root(
    scratch: bool,
) -> Result<objc2::rc::Retained<objc2_web_kit::WKWebViewConfiguration>, String> {
    use objc2_foundation::NSString;
    use objc2_web_kit::{WKWebViewConfiguration, WKWebsiteDataStore};
    let thread =
        objc2::MainThreadMarker::new().ok_or("WebKit configuration requires the main thread")?;
    unsafe {
        let config = WKWebViewConfiguration::new(thread);
        let name = NSString::from_str(&format!(
            "HydorMac/{0} HydorTauri/{0}",
            env!("CARGO_PKG_VERSION")
        ));
        config.setApplicationNameForUserAgent(Some(&name));
        // Supplying a configuration bypasses Wry's incognito store selection. Keep scratch
        // cookies/storage in memory explicitly rather than touching the app's normal profile.
        if scratch {
            let store = WKWebsiteDataStore::nonPersistentDataStore(thread);
            if store.isPersistent() {
                return Err("Scratch WebKit storage must be nonpersistent".into());
            }
            config.setWebsiteDataStore(&store);
        }
        STORE.with(|store| *store.borrow_mut() = Some(config.websiteDataStore()));
        Ok(config)
    }
}
