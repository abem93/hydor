//! Native vault storage. Only application-owned Keychain entries are read.
//! Electron's safeStorage entry and sealed file are never changed.
use base64::{engine::general_purpose::{STANDARD, URL_SAFE_NO_PAD}, Engine};
use sha2::{Digest, Sha256};
use std::path::Path;
use zeroize::Zeroizing;

#[cfg(not(any(test, feature = "vault-fixture")))]
const SERVICE: &str = "com.abraham.hydor-tauri.vault";
#[cfg(any(test, feature = "vault-fixture"))]
const SERVICE: &str = "com.abraham.hydor-tauri.vault.test";
const PREFIX: &str = "hydor-tauri-keychain-1:";
const TEST_SERVICE: &str = "com.abraham.hydor-tauri.vault.test";

fn key_id(key: &[u8]) -> String {
    format!("{:x}", Sha256::digest(key))[..8].to_string()
}

fn recovery(text: &str) -> Result<Zeroizing<Vec<u8>>, String> {
    let token = text.split_whitespace().find(|s| s.starts_with("hydor-vault-1-")).ok_or("Not a Hydor recovery file")?;
    let (id, encoded) = token.strip_prefix("hydor-vault-1-").unwrap().split_once('-').ok_or("Invalid recovery key")?;
    if id.len() != 8 || !id.bytes().all(|b| b.is_ascii_hexdigit() && !b.is_ascii_uppercase()) || encoded.len() != 43 {
        return Err("Invalid recovery key".into());
    }
    let key = Zeroizing::new(URL_SAFE_NO_PAD.decode(encoded).map_err(|_| "Invalid recovery key")?);
    if key.len() != 32 || key_id(&key) != id { return Err("Recovery key checksum does not match".into()); }
    Ok(key)
}

fn recovery_ring(text: &str, ids: &[serde_json::Value]) -> Result<Zeroizing<Vec<u8>>, String> {
    if ids.is_empty() || ids.len() > 32 { return Err("Original vault key list is invalid".into()); }
    let mut wanted = Vec::new();
    for id in ids {
        let id = id.as_str().ok_or("Original vault key list is invalid")?;
        if id.len()!=8 || !id.bytes().all(|b|b.is_ascii_hexdigit()&&!b.is_ascii_uppercase()) || wanted.contains(&id) {
            return Err("Original vault key list is invalid".into());
        }
        wanted.push(id);
    }
    let mut supplied = Vec::new();
    for token in text.split_whitespace().filter(|token| token.starts_with("hydor-vault-1-")) {
        if supplied.len()>=32 { return Err("Recovery file contains too many keys".into()); }
        let key = recovery(token)?;
        let id = key_id(&key);
        if !wanted.contains(&id.as_str()) || supplied.iter().any(|(before,_)|before==&id) {
            return Err("Recovery file contains duplicate or unrelated keys".into());
        }
        supplied.push((id,key));
    }
    if supplied.first().map(|(id,_)|id.as_str())!=wanted.first().copied() {
        return Err("Recovery key does not match the current vault key".into());
    }
    if supplied.len()!=wanted.len() { return Err("This vault also lists older keys. Save a complete recovery file from the original app before preparing Tauri; the original vault was left unchanged".into()); }
    let mut bytes=Zeroizing::new(Vec::with_capacity(wanted.len()*32));
    for id in wanted {
        let (_,key)=supplied.iter().find(|(found,_)|found==id).ok_or("Recovery file is incomplete")?;
        bytes.extend_from_slice(key);
    }
    Ok(bytes)
}

fn account(blob: &str) -> Result<String, String> {
    let decoded = STANDARD.decode(blob).map_err(|_| "Not a Tauri vault reference")?;
    let text = std::str::from_utf8(&decoded).map_err(|_| "Not a Tauri vault reference")?;
    let id = text.strip_prefix(PREFIX).ok_or("This vault needs native recovery-key import")?;
    let parsed = uuid::Uuid::parse_str(id).map_err(|_| "Invalid Tauri vault reference")?;
    if parsed.to_string() != id { return Err("Invalid Tauri vault reference".into()); }
    Ok(format!("ring-{id}"))
}

#[cfg(target_os = "macos")]
pub fn seal(text: &str) -> Result<String, String> { seal_in(SERVICE, text) }

#[cfg(target_os = "macos")]
fn seal_in(service: &str, text: &str) -> Result<String, String> {
    let parsed: serde_json::Value = serde_json::from_str(text).map_err(|_| "Invalid vault ring")?;
    let keys = parsed["keys"].as_array().ok_or("Invalid vault ring")?;
    if keys.is_empty() || keys.len() > 32 || keys.iter().any(|k| k.as_str().and_then(|k| STANDARD.decode(k).ok()).map(|k| k.len()) != Some(32)) {
        return Err("Invalid vault ring".into());
    }
    let id = uuid::Uuid::new_v4();
    let name = format!("ring-{id}");
    security_framework::passwords::set_generic_password(service, &name, text.as_bytes()).map_err(|_| "Keychain did not accept the Tauri vault key")?;
    let check = Zeroizing::new(security_framework::passwords::get_generic_password(service, &name).map_err(|_| "Keychain verification failed")?);
    if check.as_slice() != text.as_bytes() { return Err("Keychain verification failed".into()); }
    Ok(STANDARD.encode(format!("{PREFIX}{id}")))
}

#[cfg(target_os = "macos")]
pub fn unseal(blob: &str) -> Result<Zeroizing<String>, String> { unseal_in(SERVICE, blob) }

#[cfg(target_os = "macos")]
fn unseal_in(service: &str, blob: &str) -> Result<Zeroizing<String>, String> {
    let name = account(blob)?;
    let bytes = Zeroizing::new(security_framework::passwords::get_generic_password(service, &name).map_err(|_| "Tauri vault key is unavailable in Keychain")?);
    Ok(Zeroizing::new(std::str::from_utf8(&bytes).map_err(|_| "Invalid vault ring")?.to_string()))
}

#[cfg(not(target_os = "macos"))]
pub fn seal(_: &str) -> Result<String, String> { Err("This build has no native vault provider".into()) }
#[cfg(not(target_os = "macos"))]
pub fn unseal(_: &str) -> Result<Zeroizing<String>, String> { Err("This build has no native vault provider".into()) }

/// Read-only preflight before an owned backend can touch the database.
pub fn verify_prepared(data: &Path) -> Result<(), String> { verify_prepared_in(data,false) }

pub fn verify_scratch_prepared(data: &Path) -> Result<(), String> { verify_prepared_in(data,true) }

fn verify_prepared_in(data: &Path, scratch: bool) -> Result<(), String> {
    let native = data.join("vault.key.tauri.sealed");
    if !native.exists() {
        if data.join("vault.key.sealed").exists() || data.join("vault.key").exists() {
            return Err("Prepare and verify the native vault before the server handoff".into());
        }
        return Ok(());
    }
    let metadata: serde_json::Value = serde_json::from_slice(&std::fs::read(&native).map_err(|_| "Could not read native vault metadata")?).map_err(|_| "Invalid native vault metadata")?;
    let reference=metadata["blob"].as_str().ok_or("Missing native vault reference")?;
    #[cfg(target_os="macos")]
    let text=unseal_in(if scratch {TEST_SERVICE} else {SERVICE},reference)?;
    #[cfg(not(target_os="macos"))]
    let text={let _=scratch;unseal(reference)?};
    let ring: serde_json::Value = serde_json::from_str(&text).map_err(|_| "Invalid native vault ring")?;
    validate_prepared_ring(data, &metadata, &ring)
}

fn validate_prepared_ring(data: &Path, native: &serde_json::Value, ring: &serde_json::Value) -> Result<(), String> {
    let keys = ring["keys"].as_array().ok_or("Invalid native vault ring")?;
    if keys.is_empty() || keys.len() > 32 { return Err("Invalid native vault ring".into()); }
    let mut ids = Vec::new();
    for key in keys {
        let bytes = Zeroizing::new(STANDARD.decode(key.as_str().ok_or("Invalid native vault key")?).map_err(|_| "Invalid native vault key")?);
        if bytes.len() != 32 { return Err("Invalid native vault key".into()); }
        ids.push(key_id(&bytes));
    }
    if native["v"] != 1 || native["store"] != "keychain" || native["ids"] != serde_json::json!(ids) {
        return Err("Native vault metadata does not match its Keychain keys".into());
    }
    let original = data.join("vault.key.sealed");
    if original.exists() {
        let before: serde_json::Value = serde_json::from_slice(&std::fs::read(original).map_err(|_| "Could not read original vault metadata")?).map_err(|_| "Invalid original vault metadata")?;
        let previous = before["ids"].as_array().ok_or("Invalid original vault key list")?;
        if previous.is_empty() || previous.iter().any(|id| !ids.iter().any(|key| id.as_str() == Some(key.as_str()))) {
            return Err("Native vault does not contain every original vault key; keep the original app until recovery is complete".into());
        }
    }
    Ok(())
}

/// Called only after a person chooses a recovery file in a native file dialog.
/// This prepares a separate seal; it does not start a backend or change its database.
pub fn import_recovery(file: &Path, data: &Path) -> Result<(), String> {
    if std::fs::metadata(file).map_err(|_| "Could not read recovery file")?.len() > 65536 { return Err("Recovery file is too large".into()); }
    let text = Zeroizing::new(std::fs::read_to_string(file).map_err(|_| "Could not read recovery file")?);
    let original = data.join("vault.key.sealed");
    let metadata: serde_json::Value = serde_json::from_slice(&std::fs::read(original).map_err(|_| "Original sealed vault is missing")?).map_err(|_| "Original vault metadata is invalid")?;
    let ids = metadata["ids"].as_array().ok_or("Original vault key list is invalid")?;
    let keys = recovery_ring(&text, ids)?;
    let id = key_id(&keys[..32]);
    let output = data.join("vault.key.tauri.sealed");
    if output.exists() { return Err("Tauri vault is already prepared; it was left unchanged".into()); }
    let ring = Zeroizing::new(serde_json::json!({"keys":keys.chunks_exact(32).map(|key|STANDARD.encode(key)).collect::<Vec<_>>()}).to_string());
    let blob = seal(&ring)?;
    if unseal(&blob)?.as_str() != ring.as_str() { return Err("Native vault verification failed".into()); }
    let now = std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map_err(|_| "Clock error")?.as_millis() as u64;
    let record = serde_json::json!({"v":1,"store":"keychain","ids":ids,"blob":blob,"at":now,"recovery":{"id":id,"at":now}});
    use std::io::Write;
    let mut options = std::fs::OpenOptions::new();
    options.write(true).create_new(true);
    #[cfg(unix)] { use std::os::unix::fs::OpenOptionsExt; options.mode(0o600); }
    let temporary = data.join(format!(".vault.key.tauri.{}.tmp", uuid::Uuid::new_v4()));
    let result = (|| {
        let mut out = options.open(&temporary).map_err(|_| "Could not create the separate Tauri vault seal")?;
        out.write_all(record.to_string().as_bytes()).map_err(|_| "Could not save Tauri vault seal")?;
        out.sync_all().map_err(|_| "Could not flush Tauri vault seal")?;
        // Atomic publication without replacing an existing seal or following its symlink.
        std::fs::hard_link(&temporary, &output).map_err(|_| "Could not publish Tauri vault seal; existing data was left unchanged")?;
        Ok(())
    })();
    let _ = std::fs::remove_file(temporary);
    result
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn accepts_exported_recovery_format_and_rejects_corruption() {
        let bytes = [7u8; 32];
        let text = format!("Hydor vault recovery key\n\nhydor-vault-1-{}-{}\nSaved for recovery", key_id(&bytes), URL_SAFE_NO_PAD.encode(bytes));
        assert_eq!(recovery(&text).unwrap().as_slice(), bytes);
        assert!(recovery(&text.replace(&key_id(&bytes), "00000000")).is_err());
        assert!(recovery("not a recovery key").is_err());
    }
    #[test]
    fn complete_recovery_ring_preserves_order_and_rejects_incomplete_or_foreign_files() {
        let a=[21u8;32];let b=[22u8;32];let c=[23u8;32];
        let line=|key:&[u8]|format!("hydor-vault-1-{}-{}",key_id(key),URL_SAFE_NO_PAD.encode(key));
        let ids=vec![serde_json::json!(key_id(&a)),serde_json::json!(key_id(&b)),serde_json::json!(key_id(&c))];
        let text=format!("{}\n{}\n{}",line(&a),line(&c),line(&b));
        let ring=recovery_ring(&text,&ids).unwrap();
        assert_eq!(ring.as_slice(),[a,b,c].concat());
        assert!(recovery_ring(&line(&a),&ids).is_err());
        assert!(recovery_ring(&format!("{}\n{}",line(&b),line(&a)),&ids[..2]).is_err());
        assert!(recovery_ring(&format!("{}\n{}",line(&a),line(&a)),&ids[..2]).is_err());
        assert!(recovery_ring(&format!("{}\n{}",line(&a),line(&c)),&ids[..2]).is_err());
        assert!(recovery_ring(&text.replace(&key_id(&b),"00000000"),&ids).is_err());
        assert!(recovery_ring(&text,&[]).is_err());
    }
    #[test]
    #[cfg(target_os = "macos")]
    #[ignore = "uses a disposable fixture in the separate test Keychain service"]
    fn native_keychain_import_keeps_electron_rollback_intact() {
        let root = std::env::temp_dir().join(format!("hydor-vault-fixture-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir(&root).unwrap();
        struct Cleanup(std::path::PathBuf);
        impl Drop for Cleanup {
            fn drop(&mut self) {
                let file = self.0.join("vault.key.tauri.sealed");
                if let Ok(bytes) = std::fs::read(file) {
                    if let Ok(value) = serde_json::from_slice::<serde_json::Value>(&bytes) {
                        if let Some(blob) = value["blob"].as_str() {
                            if let Ok(name) = account(blob) {
                                let _ = security_framework::passwords::delete_generic_password(SERVICE, &name);
                            }
                        }
                    }
                }
                let _ = std::fs::remove_dir_all(&self.0);
            }
        }
        let _cleanup = Cleanup(root.clone());
        let bytes = [19u8; 32];
        let older = [20u8; 32];
        let id = key_id(&bytes);
        let original = serde_json::json!({"v":1,"store":"keychain","ids":[id,key_id(&older)],"blob":"generated-electron-fixture"}).to_string();
        std::fs::write(root.join("vault.key.sealed"), &original).unwrap();
        let recovery_file = root.join("generated-recovery.txt");
        std::fs::write(&recovery_file, format!("hydor-vault-1-{id}-{}\nhydor-vault-1-{}-{}", URL_SAFE_NO_PAD.encode(bytes),key_id(&older),URL_SAFE_NO_PAD.encode(older))).unwrap();
        import_recovery(&recovery_file, &root).unwrap();
        assert_eq!(std::fs::read_to_string(root.join("vault.key.sealed")).unwrap(), original);
        assert!(!root.join("vault.key").exists());
        let value: serde_json::Value = serde_json::from_slice(&std::fs::read(root.join("vault.key.tauri.sealed")).unwrap()).unwrap();
        let ring = unseal(value["blob"].as_str().unwrap()).unwrap();
        let ring: serde_json::Value = serde_json::from_str(&ring).unwrap();
        assert_eq!(ring["keys"][0].as_str().unwrap(), STANDARD.encode(bytes));
        assert_eq!(ring["keys"][1].as_str().unwrap(), STANDARD.encode(older));
        verify_prepared(&root).unwrap();
        assert!(import_recovery(&recovery_file, &root).is_err(), "an existing native seal must not be replaced");
        use std::os::unix::fs::PermissionsExt;
        assert_eq!(std::fs::metadata(root.join("vault.key.tauri.sealed")).unwrap().permissions().mode() & 0o777, 0o600);
    }

    #[test]
    fn incomplete_recovery_import_refuses_before_keychain_or_file_writes() {
        let data = std::env::temp_dir().join(format!("hydor-incomplete-import-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir(&data).unwrap();
        let current = [11u8; 32]; let old = [12u8; 32];
        let original = serde_json::json!({"v":1,"store":"keychain","ids":[key_id(&current),key_id(&old)],"blob":"generated-fixture"}).to_string();
        std::fs::write(data.join("vault.key.sealed"), &original).unwrap();
        let file = data.join("generated-recovery.txt");
        std::fs::write(&file, format!("hydor-vault-1-{}-{}", key_id(&current), URL_SAFE_NO_PAD.encode(current))).unwrap();
        let error = import_recovery(&file, &data).unwrap_err();
        assert!(error.contains("older keys"), "{error}");
        assert_eq!(std::fs::read_to_string(data.join("vault.key.sealed")).unwrap(), original);
        assert!(!data.join("vault.key.tauri.sealed").exists());
        assert_eq!(std::fs::read_dir(&data).unwrap().count(), 2);
        std::fs::remove_dir_all(data).unwrap();
    }

    #[test]
    fn preflight_refuses_missing_rotated_keys_without_changing_either_seal() {
        let data = std::env::temp_dir().join(format!("hydor-vault-preflight-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir(&data).unwrap();
        let a = [3u8; 32]; let b = [4u8; 32];
        let original = serde_json::json!({"ids":[key_id(&a), key_id(&b)]}).to_string();
        std::fs::write(data.join("vault.key.sealed"), &original).unwrap();
        assert!(verify_prepared(&data).is_err());
        let metadata = serde_json::json!({"v":1,"store":"keychain","ids":[key_id(&a)]});
        let ring = serde_json::json!({"keys":[STANDARD.encode(a)]});
        assert!(validate_prepared_ring(&data, &metadata, &ring).is_err());
        let metadata = serde_json::json!({"v":1,"store":"keychain","ids":[key_id(&a),key_id(&b)]});
        let ring = serde_json::json!({"keys":[STANDARD.encode(a),STANDARD.encode(b)]});
        assert!(validate_prepared_ring(&data, &metadata, &ring).is_ok());
        let wrong = serde_json::json!({"keys":[STANDARD.encode(b),STANDARD.encode(a)]});
        assert!(validate_prepared_ring(&data, &metadata, &wrong).is_err());
        assert_eq!(std::fs::read_to_string(data.join("vault.key.sealed")).unwrap(), original);
        assert!(!data.join("vault.key.tauri.sealed").exists());
        std::fs::remove_dir_all(data).unwrap();
    }

    #[test]
    fn refuses_other_keychain_services_and_invalid_references() {
        assert!(account(&STANDARD.encode("Hydor Safe Storage")).is_err());
        assert!(account(&STANDARD.encode(format!("{PREFIX}../../another-entry"))).is_err());
        let id = uuid::Uuid::new_v4();
        assert_eq!(account(&STANDARD.encode(format!("{PREFIX}{id}"))).unwrap(), format!("ring-{id}"));
    }
}

/// Handles only messages received from the owned backend's private pipe.
pub fn answer(request: &serde_json::Value, scratch: bool) -> serde_json::Value {
    let id = request["id"].as_str().unwrap_or("");
    let what = request["what"].as_str().unwrap_or("");
    let result: Result<serde_json::Value, String> = (|| {
        match what {
            "vault-store" => Ok(serde_json::json!({"store":"keychain","real":cfg!(target_os="macos")})),
            "vault-seal" => {
                let text = request["text"].as_str().ok_or("Missing vault ring")?;
                #[cfg(target_os = "macos")]
                let blob = seal_in(if scratch { TEST_SERVICE } else { SERVICE }, text)?;
                #[cfg(not(target_os = "macos"))]
                let blob = seal(text)?;
                Ok(serde_json::json!({"blob":blob}))
            }
            "vault-unseal" => {
                let blob = request["blob"].as_str().ok_or("Missing vault reference")?;
                #[cfg(target_os = "macos")]
                let text = unseal_in(if scratch { TEST_SERVICE } else { SERVICE }, blob)?;
                #[cfg(not(target_os = "macos"))]
                let text = unseal(blob)?;
                Ok(serde_json::json!({"text":text.as_str(),"again":false}))
            }
            _ => Err("Native capability is not implemented".into()),
        }
    })();
    match result {
        Ok(value) => serde_json::json!({"type":"vault-reply","id":id,"ok":true,"answer":value}),
        Err(error) => serde_json::json!({"type":"vault-reply","id":id,"ok":false,"error":error}),
    }
}

/// Only the separate test service can be cleaned by scratch-host shutdown.
pub fn cleanup_scratch(data: &Path) {
    #[cfg(target_os = "macos")]
    if let Ok(bytes) = std::fs::read(data.join("vault.key.tauri.sealed")) {
        if let Ok(value) = serde_json::from_slice::<serde_json::Value>(&bytes) {
            if let Some(blob) = value["blob"].as_str() {
                if let Ok(name) = account(blob) { let _ = security_framework::passwords::delete_generic_password(TEST_SERVICE, &name); }
            }
        }
    }
}
