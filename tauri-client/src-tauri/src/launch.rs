use std::path::Path;

/// The installer publishes this private marker only after the idle, backed-up handoff.
/// Its absence leaves a setup window; merely launching a candidate cannot take over live data.
pub fn load(file: &Path, home: &Path) -> Result<Option<serde_json::Value>, Box<dyn std::error::Error>> {
    let meta = match std::fs::symlink_metadata(file) {
        Ok(meta) => meta,
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => return Ok(None),
        Err(error) => return Err(error.into()),
    };
    if !meta.is_file() || meta.len() > 4096 { return Err("Invalid managed startup marker".into()); }
    #[cfg(unix)] {
        use std::os::unix::fs::PermissionsExt;
        if meta.permissions().mode() & 0o077 != 0 { return Err("Managed startup marker must be private (0600)".into()); }
    }
    let record: serde_json::Value = serde_json::from_slice(&std::fs::read(file)?)?;
    if record["version"] != env!("CARGO_PKG_VERSION") || record["handoffComplete"] != true {
        return Err("This build needs a verified handoff before managed startup".into());
    }
    let home = home.canonicalize()?;
    #[cfg(unix)] {
        use std::os::unix::fs::MetadataExt;
        if meta.uid()!=home.metadata()?.uid() || meta.nlink()!=1 { return Err("Managed startup marker must belong to the selected account and have one link".into()); }
    }
    let data = home.join(".hydor").canonicalize()?;
    if data != home.join(".hydor") { return Err("Managed data folder must not redirect outside the selected home".into()); }
    Ok(Some(serde_json::json!({"mode":"managed","home":home,"dataDir":data,"port":8790,"nativeVault":true})))
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn normal_startup_requires_an_explicit_private_handoff() {
        let root = std::env::temp_dir().join(format!("hydor-launch-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir_all(root.join(".hydor")).unwrap();
        let root = root.canonicalize().unwrap();
        let file = root.join("managed-backend.json");
        assert!(load(&file, &root).unwrap().is_none());
        let record = serde_json::json!({"version":env!("CARGO_PKG_VERSION"),"handoffComplete":false});
        std::fs::write(&file, record.to_string()).unwrap();
        #[cfg(unix)] { use std::os::unix::fs::PermissionsExt; std::fs::set_permissions(&file, std::fs::Permissions::from_mode(0o600)).unwrap(); }
        assert!(load(&file, &root).is_err());
        let mut record = record; record["handoffComplete"] = true.into();
        std::fs::write(&file, record.to_string()).unwrap();
        let config = load(&file, &root).unwrap().unwrap();
        assert_eq!(config["port"], 8790);
        assert_eq!(config["nativeVault"], true);
        assert_eq!(config["mode"], "managed");
        record["version"] = "wrong-release".into();
        std::fs::write(&file, record.to_string()).unwrap();
        assert!(load(&file, &root).is_err());
        #[cfg(unix)] {
            use std::os::unix::fs::{PermissionsExt, symlink};
            record["version"] = env!("CARGO_PKG_VERSION").into();
            std::fs::write(&file, record.to_string()).unwrap();
            std::fs::set_permissions(&file, std::fs::Permissions::from_mode(0o644)).unwrap();
            assert!(load(&file, &root).is_err());
            std::fs::remove_file(&file).unwrap();
            let outside = root.join("other"); std::fs::write(&outside, record.to_string()).unwrap();
            symlink(&outside, &file).unwrap();
            assert!(load(&file, &root).is_err());
        }
        std::fs::remove_dir_all(root).unwrap();
    }
}
