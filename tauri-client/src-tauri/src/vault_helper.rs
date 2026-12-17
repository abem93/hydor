//! One fixed-purpose request on private stdin/stdout. This mode never initializes Tauri or a window.
use std::io::{BufRead, Read, Write};
use std::path::Path;
use zeroize::Zeroizing;
const LIMIT: u64 = 64 * 1024;

fn answer(bytes: &[u8], scratch: Option<&Path>) -> serde_json::Value {
    let request: serde_json::Value = match serde_json::from_slice(bytes) {
        Ok(value) => value,
        Err(_) => return serde_json::json!({"type":"vault-reply","ok":false,"error":"Invalid native vault request"}),
    };
    let id = request["id"].as_str().unwrap_or("");
    if uuid::Uuid::parse_str(id).is_err() { return serde_json::json!({"type":"vault-reply","ok":false,"error":"Invalid native vault request"}); }
    if scratch.is_some() && request["what"] == "vault-test-cleanup" {
        crate::vault::cleanup_scratch(scratch.unwrap());
        return serde_json::json!({"type":"vault-reply","id":id,"ok":true,"answer":{"cleaned":true}});
    }
    crate::vault::answer(&request, scratch.is_some())
}

pub(crate) fn public_helper_forbidden(flag: Option<&str>) -> bool {
    matches!(flag, Some("--vault-helper" | "--backend-lease"))
}

pub(crate) fn validate_scratch(data: &Path) -> Result<(), String> {
    {
        let root = std::fs::canonicalize(std::env::temp_dir()).map_err(|_|"Missing scratch folder")?;
        let tmp = std::fs::canonicalize("/tmp").map_err(|_|"Missing scratch folder")?;
        let data = data.canonicalize().map_err(|_|"Missing scratch data")?;
        if data == root || data == tmp || !(data.starts_with(root) || data.starts_with(tmp)) || data.join("vault.key.sealed").exists() || !data.is_dir() {
            return Err("Native vault fixtures require separate temporary data".into());
        }
    }
    Ok(())
}

pub(crate) fn watch_caller() -> Result<(), String> {
    // A parent which crashes cannot leave an unattended Keychain prompt/helper running.
    #[cfg(unix)] {
        let parent = unsafe { libc::getppid() };
        if parent <= 1 { return Err("Native vault helper requires a live caller".into()); }
        std::thread::spawn(move || loop {
            std::thread::sleep(std::time::Duration::from_millis(250));
            if unsafe { libc::getppid() } != parent { std::process::exit(1); }
        });
    }
    Ok(())
}

pub fn run(scratch: Option<&Path>) -> Result<(), String> {
    if let Some(data) = scratch { validate_scratch(data)?; }
    watch_caller()?;
    let mut input = Zeroizing::new(Vec::new());
    std::io::stdin().lock().take(LIMIT + 1).read_until(b'\n', &mut input).map_err(|_|"Could not read native vault request")?;
    if input.len() as u64 > LIMIT { return Err("Native vault request is too large".into()); }
    let reply = answer(&input, scratch);
    let output = Zeroizing::new(serde_json::to_vec(&reply).map_err(|_|"Could not encode native vault response")?);
    if output.len() as u64 > LIMIT { return Err("Native vault response is too large".into()); }
    let mut stdout = std::io::stdout().lock();
    stdout.write_all(&output).and_then(|_|stdout.write_all(b"\n")).and_then(|_|stdout.flush()).map_err(|_|"Could not deliver native vault response".to_string())
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn public_flags_cannot_authorize_a_production_vault_or_data_owner() {
        assert!(public_helper_forbidden(Some("--vault-helper")));
        assert!(public_helper_forbidden(Some("--backend-lease")));
        assert!(!public_helper_forbidden(Some("--scratch-vault-helper")));
        assert!(!public_helper_forbidden(None));
    }
    #[test]
    fn invalid_requests_never_echo_their_input_or_select_another_native_capability() {
        let marker="fixture-private-text";
        let broken=answer(format!("{{{marker}").as_bytes(),None).to_string();assert!(!broken.contains(marker));
        let bad_id=answer(serde_json::json!({"id":marker,"what":"vault-store"}).to_string().as_bytes(),None).to_string();assert!(!bad_id.contains(marker));
        let unknown=answer(serde_json::json!({"id":uuid::Uuid::new_v4().to_string(),"what":"permissions"}).to_string().as_bytes(),None);
        assert_eq!(unknown["ok"],false);
        let cleanup=answer(serde_json::json!({"id":uuid::Uuid::new_v4().to_string(),"what":"vault-test-cleanup"}).to_string().as_bytes(),None);
        assert_eq!(cleanup["ok"],false);
    }
}
