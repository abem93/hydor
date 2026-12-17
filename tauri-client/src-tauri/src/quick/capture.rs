//! Private screenshot callbacks and opaque, short-lived source choices. Never a frontend FFI.
use base64::Engine;
use serde_json::{json, Value};
use std::collections::HashMap;
use std::sync::{
    atomic::{AtomicU64, Ordering},
    mpsc, Mutex, OnceLock,
};
use std::time::{Duration, Instant};
const LIMIT: usize = 24 * 1024 * 1024;
type Reply = mpsc::Sender<Result<Value, String>>;
struct Pending {
    reply: Reply,
    native: bool,
}
static PENDING: OnceLock<Mutex<HashMap<u64, Pending>>> = OnceLock::new();
static NEXT: AtomicU64 = AtomicU64::new(1);
fn pending() -> &'static Mutex<HashMap<u64, Pending>> {
    PENDING.get_or_init(|| Mutex::new(HashMap::new()))
}
unsafe extern "C" {
    fn hydor_capture_disable_os();
    fn hydor_capture_os_requests() -> u64;
    fn hydor_capture_start(
        id: u64,
        bytes: *const u8,
        len: usize,
        reply: extern "C" fn(u64, *const u8, usize),
    );
    fn hydor_capture_cancel(id: u64);
    fn hydor_capture_bitmap_test(id: u64, reply: extern "C" fn(u64, *const u8, usize));
}
extern "C" fn answer(id: u64, bytes: *const u8, len: usize) {
    let sender = { pending().lock().ok().and_then(|mut map| map.remove(&id)) };
    let Some(sender) = sender else {
        return;
    };
    let value = if bytes.is_null() || len == 0 || len > LIMIT {
        Err("Invalid native screenshot reply".into())
    } else {
        // The callback's bytes belong to native NSData and are valid only for this call.
        serde_json::from_slice(unsafe { std::slice::from_raw_parts(bytes, len) })
            .map_err(|_| "Invalid native screenshot JSON".into())
    };
    let _ = sender.reply.send(value);
}
struct Request(u64);
impl Drop for Request {
    fn drop(&mut self) {
        let native = pending()
            .lock()
            .ok()
            .and_then(|mut map| map.remove(&self.0))
            .is_some_and(|entry| entry.native);
        if native {
            unsafe {
                hydor_capture_cancel(self.0);
            }
        }
    }
}
pub fn cancel_all() {
    let entries = pending()
        .lock()
        .ok()
        .map(|mut map| map.drain().collect::<Vec<_>>())
        .unwrap_or_default();
    for (id, entry) in entries {
        drop(entry.reply);
        if entry.native {
            unsafe {
                hydor_capture_cancel(id);
            }
        }
    }
}
pub fn disable_os() {
    unsafe {
        hydor_capture_disable_os();
    }
}
pub fn os_requests() -> u64 {
    unsafe { hydor_capture_os_requests() }
}

async fn raw(request: Value, bitmap: bool) -> Result<Value, String> {
    if cfg!(test) {
        disable_os();
    }
    let bytes = serde_json::to_vec(&request).map_err(|_| "Invalid screenshot request")?;
    if bytes.len() > 8192 {
        return Err("Screenshot request is too large".into());
    }
    let id = NEXT.fetch_add(1, Ordering::Relaxed);
    if id == 0 {
        return Err("Screenshot request sequence exhausted".into());
    }
    let (send, receive) = mpsc::channel();
    {
        let mut map = pending()
            .lock()
            .map_err(|_| "Screenshot requests are unavailable")?;
        if map.len() >= 4 {
            return Err("Too many screenshot requests".into());
        }
        map.insert(
            id,
            Pending {
                reply: send,
                native: !bitmap,
            },
        );
    }
    let _request = Request(id);
    if bitmap {
        unsafe {
            hydor_capture_bitmap_test(id, answer);
        }
    } else {
        unsafe {
            hydor_capture_start(id, bytes.as_ptr(), bytes.len(), answer);
        }
    }
    tauri::async_runtime::spawn_blocking(move || {
        receive
            .recv_timeout(Duration::from_secs(45))
            .unwrap_or_else(|_| Err("Screenshot request did not finish".into()))
    })
    .await
    .map_err(|_| "Screenshot request stopped".to_string())?
}
pub async fn request(request: Value, fixture: bool) -> Result<Value, String> {
    if fixture {
        disable_os();
    }
    if !fixture {
        return raw(request, false).await;
    }
    let image = raw(json!({}), true).await?;
    if request["op"] == "list" {
        let thumb = format!(
            "data:image/png;base64,{}",
            image["data"].as_str().ok_or("Generated bitmap missing")?
        );
        Ok(
            json!({"choices":[{"source":{"kind":"screen","key":111,"uuid":"generated-display","width":32,"height":16},"name":"Generated screen","kind":"screen","thumb":thumb},{"source":{"kind":"window","key":222,"pid":444,"title":"Generated QA window","width":32,"height":16},"name":"Generated QA window","kind":"window","thumb":thumb}]}),
        )
    } else {
        let mut image = image;
        image["name"] = "Generated screenshot.png".into();
        Ok(image)
    }
}
fn error(value: &Value) -> Option<Value> {
    let code = value["error"].as_str()?;
    Some(
        json!({"error":if ["permission","gone","failed"].contains(&code){code}else{"failed"},"choices":[]}),
    )
}
fn image(value: &Value, max: u32) -> Result<(String, u32, u32), String> {
    let data = value["data"]
        .as_str()
        .filter(|s| s.len() <= 22 * 1024 * 1024)
        .ok_or("Missing screenshot image")?;
    let width = value["width"]
        .as_u64()
        .filter(|n| *n > 0 && *n <= u64::from(max))
        .ok_or("Invalid screenshot width")? as u32;
    let height = value["height"]
        .as_u64()
        .filter(|n| *n > 0 && *n <= u64::from(max))
        .ok_or("Invalid screenshot height")? as u32;
    let bytes = base64::engine::general_purpose::STANDARD
        .decode(data)
        .map_err(|_| "Invalid screenshot encoding")?;
    if bytes.len() < 24
        || bytes.len() > 16 * 1024 * 1024
        || bytes[..8] != *b"\x89PNG\r\n\x1a\n"
        || &bytes[12..16] != b"IHDR"
        || u32::from_be_bytes(bytes[16..20].try_into().unwrap()) != width
        || u32::from_be_bytes(bytes[20..24].try_into().unwrap()) != height
    {
        return Err("Screenshot dimensions do not match its PNG".into());
    }
    Ok((data.into(), width, height))
}
pub fn captured(value: Value) -> Result<Value, String> {
    if let Some(error) = error(&value) {
        return Ok(error);
    }
    let (data, width, height) = image(&value, 2000)?;
    let name: String = value["name"]
        .as_str()
        .unwrap_or("Screenshot.png")
        .chars()
        .filter(|c| {
            !c.is_control()
                && !matches!(*c,'\u{202a}'..='\u{202e}' | '\u{2066}'..='\u{2069}')
                && !"\\/:*?\"<>|".contains(*c)
        })
        .take(180)
        .collect();
    Ok(
        json!({"data":data,"width":width,"height":height,"name":if name.is_empty(){"Screenshot.png"}else{&name}}),
    )
}
struct Source {
    value: Value,
    at: Instant,
}
#[derive(Default)]
pub struct Choices {
    sources: HashMap<String, Source>,
}
impl Choices {
    pub fn clear(&mut self) {
        self.sources.clear();
    }
    pub fn publish(&mut self, value: Value) -> Result<Value, String> {
        self.clear();
        if let Some(error) = error(&value) {
            return Ok(error);
        }
        let list = value["choices"]
            .as_array()
            .filter(|a| a.len() <= 12)
            .ok_or("Invalid screenshot choices")?;
        let mut choices = Vec::new();
        for choice in list {
            let source = &choice["source"];
            let kind = source["kind"]
                .as_str()
                .filter(|s| ["screen", "window"].contains(s))
                .ok_or("Invalid screenshot source kind")?;
            source["key"]
                .as_u64()
                .filter(|n| *n > 0 && *n <= u64::from(u32::MAX))
                .ok_or("Invalid screenshot source identifier")?;
            for field in ["width", "height"] {
                source[field]
                    .as_f64()
                    .filter(|n| n.is_finite() && *n >= 1.0 && *n <= 32768.0)
                    .ok_or("Invalid screenshot source size")?;
            }
            if serde_json::to_vec(source)
                .map_err(|_| "Invalid screenshot source")?
                .len()
                > 4096
            {
                return Err("Screenshot source is too large".into());
            }
            if kind == "screen" {
                source["uuid"]
                    .as_str()
                    .filter(|s| !s.is_empty() && s.len() <= 128)
                    .ok_or("Invalid display identity")?;
            } else {
                source["pid"]
                    .as_u64()
                    .filter(|n| *n > 0 && *n <= i32::MAX as u64)
                    .ok_or("Invalid window owner")?;
                source["title"]
                    .as_str()
                    .filter(|s| s.len() <= 1024)
                    .ok_or("Invalid window identity")?;
            }
            let thumb = choice["thumb"]
                .as_str()
                .and_then(|s| s.strip_prefix("data:image/png;base64,"))
                .ok_or("Invalid screenshot preview")?;
            // Read the PNG size before admitting its bounded preview bytes.
            if thumb.len() > 512 * 1024 {
                return Err("Screenshot preview is too large".into());
            }
            let decoded = base64::engine::general_purpose::STANDARD
                .decode(thumb)
                .map_err(|_| "Invalid screenshot preview")?;
            if decoded.len() < 24 {
                return Err("Missing screenshot preview size".into());
            }
            let w = u32::from_be_bytes(decoded[16..20].try_into().unwrap());
            let h = u32::from_be_bytes(decoded[20..24].try_into().unwrap());
            image(&json!({"data":thumb,"width":w,"height":h}), 320)?;
            let id = format!("{kind}:{}", uuid::Uuid::new_v4());
            let name: String = choice["name"]
                .as_str()
                .unwrap_or("Screen")
                .chars()
                .filter(|c| {
                    !c.is_control()
                        && !matches!(*c,'\u{202a}'..='\u{202e}' | '\u{2066}'..='\u{2069}')
                })
                .take(160)
                .collect();
            choices.push(json!({"id":id,"name":name,"kind":kind,"thumb":format!("data:image/png;base64,{thumb}")}));
            self.sources.insert(
                id,
                Source {
                    value: source.clone(),
                    at: Instant::now(),
                },
            );
        }
        Ok(json!({"choices":choices}))
    }
    pub fn get(&self, id: &str) -> Option<Value> {
        if id.len() > 80 {
            return None;
        }
        let source = self.sources.get(id)?;
        (source.at.elapsed() < Duration::from_secs(60)).then(|| source.value.clone())
    }
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn generated_bitmap_uses_the_native_cpu_encoder_without_screen_access() {
        let result = tauri::async_runtime::block_on(raw(json!({}), true)).unwrap();
        let result = captured(result).unwrap();
        assert_eq!(result["width"], 32);
        assert_eq!(result["height"], 16);
    }
    #[test]
    fn choices_are_opaque_bounded_and_expire_without_exposing_raw_identifiers() {
        let raw = tauri::async_runtime::block_on(request(json!({"op":"list"}), true)).unwrap();
        let mut choices = Choices::default();
        let public = choices.publish(raw).unwrap();
        let id = public["choices"][0]["id"].as_str().unwrap();
        assert_ne!(id, "screen:111");
        assert!(public["choices"][0].get("source").is_none());
        assert!(choices.get("screen:111").is_none());
        assert_eq!(choices.get(id).unwrap()["key"], 111);
        choices.sources.get_mut(id).unwrap().at = Instant::now() - Duration::from_secs(61);
        assert!(choices.get(id).is_none());
        choices.clear();
        assert!(choices.sources.is_empty());
    }
    #[test]
    fn late_or_duplicate_native_callbacks_cannot_settle_another_request() {
        let id = NEXT.fetch_add(1, Ordering::Relaxed);
        let (send, receive) = mpsc::channel();
        pending().lock().unwrap().insert(
            id,
            Pending {
                reply: send,
                native: false,
            },
        );
        let bytes = br#"{"error":"gone"}"#;
        answer(id + 100000, bytes.as_ptr(), bytes.len());
        assert!(receive.try_recv().is_err());
        answer(id, bytes.as_ptr(), bytes.len());
        assert_eq!(receive.recv().unwrap().unwrap()["error"], "gone");
        answer(id, bytes.as_ptr(), bytes.len());
        assert!(receive.try_recv().is_err());
        let id = NEXT.fetch_add(1, Ordering::Relaxed);
        let (send, receive) = mpsc::channel();
        pending().lock().unwrap().insert(
            id,
            Pending {
                reply: send,
                native: false,
            },
        );
        drop(Request(id));
        answer(id, bytes.as_ptr(), bytes.len());
        assert!(receive.try_recv().is_err());
    }
    #[test]
    fn fixture_native_guard_refuses_real_capture_before_any_os_query() {
        disable_os();
        let value =
            tauri::async_runtime::block_on(raw(json!({"op":"list","exclude":1}), false)).unwrap();
        assert_eq!(value["error"], "failed");
        assert_eq!(os_requests(), 0);
    }
    #[test]
    fn malformed_and_mismatched_media_are_refused() {
        for v in [
            json!({"data":"invalid","width":1,"height":1}),
            json!({"data":"","width":2001,"height":1}),
        ] {
            assert!(captured(v).is_err());
        }
        let mut choices = Choices::default();
        assert!(choices
            .publish(json!({"choices":[{"source":{"kind":"file","key":1}}]}))
            .is_err());
        assert_eq!(
            captured(json!({"error":"permission"})).unwrap()["error"],
            "permission"
        );
    }
}
