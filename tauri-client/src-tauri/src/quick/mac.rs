use base64::Engine;
use objc2_app_kit::{
    NSBitmapImageFileType, NSBitmapImageRep, NSEvent, NSFloatingWindowLevel, NSPasteboard,
    NSPasteboardTypePNG, NSPasteboardTypeString, NSPasteboardTypeTIFF, NSScreen, NSWindow,
    NSWindowCollectionBehavior,
};
use objc2_foundation::{MainThreadMarker, NSDictionary, NSPoint, NSRect, NSSize};
use serde_json::{json, Value};
pub fn clipboard() -> Result<Value, String> {
    let _main = MainThreadMarker::new().ok_or("Clipboard reads require the main thread")?;
    let board = NSPasteboard::generalPasteboard();
    let text = board.stringForType(unsafe { NSPasteboardTypeString });
    let cut = text.as_ref().is_some_and(|s| s.length() > 200000);
    let text = text
        .map(|s| {
            let mut end = s.length().min(200000);
            if end < s.length()
                && end > 0
                && (0xD800..=0xDBFF).contains(&s.characterAtIndex(end - 1))
            {
                end -= 1;
            }
            s.substringToIndex(end).to_string()
        })
        .unwrap_or_default();
    let mut image = None;
    if let Some(data) = board.dataForType(unsafe { NSPasteboardTypePNG }) {
        if data.len() <= 8 * 1024 * 1024 {
            image = Some(base64::engine::general_purpose::STANDARD.encode(data.to_vec()));
        }
    }
    if image.is_none() {
        if let Some(data) = board.dataForType(unsafe { NSPasteboardTypeTIFF }) {
            if data.len() <= 8 * 1024 * 1024 {
                if let Some(rep) = NSBitmapImageRep::imageRepWithData(&data) {
                    let (w, h) = (rep.pixelsWide(), rep.pixelsHigh());
                    if w > 0
                        && h > 0
                        && w <= 8192
                        && h <= 8192
                        && w.checked_mul(h).is_some_and(|n| n <= 16000000)
                    {
                        if let Some(png) = unsafe {
                            rep.representationUsingType_properties(
                                NSBitmapImageFileType::PNG,
                                &NSDictionary::new(),
                            )
                        } {
                            if png.len() <= 8 * 1024 * 1024 {
                                image = Some(
                                    base64::engine::general_purpose::STANDARD.encode(png.to_vec()),
                                );
                            }
                        }
                    }
                }
            }
        }
    }
    Ok(json!({"text":text,"image":image,"cut":cut}))
}
pub fn place(window: &tauri::WebviewWindow, height: f64) -> Result<(), String> {
    let mtm = MainThreadMarker::new().ok_or("Quick ask placement requires the main thread")?;
    let cursor = NSEvent::mouseLocation();
    let screens = NSScreen::screens(mtm);
    let screen = screens
        .iter()
        .find(|s| {
            let r = s.frame();
            cursor.x >= r.origin.x
                && cursor.x < r.origin.x + r.size.width
                && cursor.y >= r.origin.y
                && cursor.y < r.origin.y + r.size.height
        })
        .or_else(|| screens.iter().next())
        .ok_or("No screen for Quick ask")?;
    let area = screen.visibleFrame();
    let w = 680.0_f64.min(area.size.width);
    let h = height
        .clamp(120.0, (area.size.height * 0.8).max(160.0))
        .min(area.size.height.max(1.0));
    let top = (area.size.height * 0.18).min(area.size.height - h).max(0.0);
    let pointer = window
        .ns_window()
        .map_err(|_| "Native Quick ask window is unavailable")?;
    let native = unsafe { &*(pointer as *const NSWindow) };
    native.setCollectionBehavior(
        NSWindowCollectionBehavior::CanJoinAllSpaces
            | NSWindowCollectionBehavior::FullScreenAuxiliary,
    );
    native.setLevel(NSFloatingWindowLevel);
    native.setFrame_display(
        NSRect::new(
            NSPoint::new(
                area.origin.x + (area.size.width - w) / 2.0,
                area.origin.y + area.size.height - top - h,
            ),
            NSSize::new(w, h),
        ),
        true,
    );
    Ok(())
}
/// Fixed read-only Finder selection. No script text, program or path is supplied by the page.
pub fn selected_files() -> Result<Value, String> {
    use std::io::Read;
    use std::process::{Command, Stdio};
    let script =
        "JSON.stringify(Application('Finder').selection().slice(0, 11).map(item => item.url()))";
    let mut child = Command::new("/usr/bin/osascript")
        .args(["-l", "JavaScript", "-e", script])
        .stdin(Stdio::null())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
        .map_err(|_| "Finder selection could not start")?;
    let stdout = child.stdout.take();
    let output = std::thread::spawn(move || {
        let mut bytes = Vec::new();
        if let Some(stdout) = stdout {
            let _ = stdout.take(65537).read_to_end(&mut bytes);
        }
        bytes
    });
    let stderr = child.stderr.take();
    let errors = std::thread::spawn(move || {
        let mut bytes = Vec::new();
        if let Some(stderr) = stderr {
            let _ = stderr.take(4096).read_to_end(&mut bytes);
        }
        String::from_utf8_lossy(&bytes).into_owned()
    });
    let until = std::time::Instant::now() + std::time::Duration::from_secs(5);
    let status = loop {
        match child.try_wait() {
            Ok(Some(status)) => break status,
            Ok(None) => {
                if std::time::Instant::now() >= until {
                    let _ = child.kill();
                    let _ = child.wait();
                    return Ok(json!({"files":[],"how":"finder","error":"failed"}));
                }
                std::thread::sleep(std::time::Duration::from_millis(20));
            }
            Err(_) => {
                let _ = child.kill();
                let _ = child.wait();
                return Err("Finder selection stopped".into());
            }
        }
    };
    let output = output
        .join()
        .map_err(|_| "Finder selection output stopped")?;
    let error = errors
        .join()
        .map_err(|_| "Finder selection errors stopped")?;
    if !status.success() {
        return Ok(
            json!({"files":[],"how":"finder","error":if error.contains("-1743")||error.to_lowercase().contains("not authorized"){"permission"}else{"failed"}}),
        );
    }
    if output.len() > 65536 {
        return Err("Finder selection is too large".into());
    }
    let urls: Vec<String> =
        serde_json::from_slice(&output).map_err(|_| "Finder returned an invalid selection")?;
    if urls.len() > 11 {
        return Err("Finder selection is too large".into());
    }
    let mut paths = std::collections::BTreeSet::new();
    let all:Vec<_>=urls.iter().filter_map(|s|{let url=tauri::Url::parse(s).ok()?;if url.scheme()!="file"||url.host_str().is_some_and(|host|host!="localhost"){return None;}let path=url.to_file_path().ok()?;let meta=std::fs::metadata(&path).ok()?;if !paths.insert(path.clone()){return None;}Some(json!({"path":path.to_string_lossy(),"name":path.file_name().unwrap_or(path.as_os_str()).to_string_lossy(),"dir":meta.is_dir()}))}).collect();
    Ok(
        json!({"files":all.iter().take(10).collect::<Vec<_>>(),"more":all.len().saturating_sub(10),"how":"finder"}),
    )
}

pub fn window_number(window: &tauri::WebviewWindow) -> Result<u32, String> {
    let _main = MainThreadMarker::new().ok_or("Window identity requires the main thread")?;
    let pointer = window
        .ns_window()
        .map_err(|_| "Quick window identity unavailable")?;
    let native = unsafe { &*(pointer as *const NSWindow) };
    u32::try_from(native.windowNumber()).map_err(|_| "Invalid Quick window identity".into())
}
