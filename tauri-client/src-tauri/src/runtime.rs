use sha2::{Digest, Sha256};
use std::path::{Path, PathBuf};

/// Remove ambient code-loading controls before the trusted supervisor itself starts.
pub fn node_command(node: impl AsRef<std::ffi::OsStr>) -> std::process::Command {
    node_command_with_keys(node, std::env::vars_os().map(|(key,_)|key))
}
fn node_command_with_keys(node: impl AsRef<std::ffi::OsStr>, keys: impl IntoIterator<Item=std::ffi::OsString>) -> std::process::Command {
    let mut command=std::process::Command::new(node);
    for key in keys {
        let name=key.to_string_lossy();
        if name.starts_with("ELECTRON_") || name.starts_with("DYLD_") || name.starts_with("NODE_CHANNEL_") ||
            ["NODE_OPTIONS","NODE_PATH","NODE_UNIQUE_ID","LD_PRELOAD","LD_AUDIT","OPENSSL_CONF","OPENSSL_MODULES","OPENSSL_ENGINES"].contains(&name.as_ref()) {
            command.env_remove(key);
        }
    }
    command
}

pub struct Runtime {
    pub node: PathBuf,
    pub server: PathBuf,
}

/// Runtime checksums detect corruption; the app's signed resource envelope authenticates them.
pub fn verify_bundle(executable: &Path) -> Result<PathBuf, Box<dyn std::error::Error>> {
    let executable=executable.canonicalize()?;
    let bundle=executable.parent().and_then(|p|p.parent()).and_then(|p|p.parent()).ok_or("Missing application bundle")?;
    if bundle.extension().and_then(|s|s.to_str())!=Some("app") || !bundle.is_dir() { return Err("A verified application bundle is required".into()); }
    #[cfg(target_os="macos")] {
        let status=std::process::Command::new("/usr/bin/codesign").args(["--verify","--deep","--strict"]).arg(bundle)
            .stdin(std::process::Stdio::null()).stdout(std::process::Stdio::null()).stderr(std::process::Stdio::null()).status()?;
        if !status.success() { return Err("The application's signed resources changed; rebuild or reinstall before opening protected data".into()); }
    }
    #[cfg(not(target_os="macos"))] { return Err("Native bundle validation is not implemented for this platform".into()); }
    #[cfg(target_os="macos")] { Ok(bundle.to_path_buf()) }
}

impl Runtime {
    pub fn open(root: &Path) -> Result<Self, Box<dyn std::error::Error>> {
        let root = root.canonicalize()?;
        let manifest: serde_json::Value = serde_json::from_slice(&std::fs::read(root.join("runtime.json"))?)?;
        if manifest["version"] != env!("CARGO_PKG_VERSION") { return Err("Bundled backend release does not match Tauri".into()); }
        let files = manifest["critical"].as_object().ok_or("Missing runtime checksums")?;
        for required in ["server/desktop/filter-helper/manifest.json", "server/desktop/filter-helper/helper.html", "server/desktop/filter-helper/frame.js", "server/desktop/filter-helper/worker.js", "server/desktop/passwords.cjs", "server/server/browser/crx-format.cjs", "server/desktop/adblock-build.cjs", "server/desktop/adblock-cosmetics.cjs", "server/desktop/adblock-frame-runtime.cjs", "server/node_modules/@ghostery/adblocker-extended-selectors/dist/adblocker.umd.min.js", "server/desktop/grab.cjs", "server/desktop/grab-page.cjs", "node/bin/node", "bin/tmux", "server/package.json", "server/dist/server/index.js", "server/dist/server/terminal-socket.js", "server/dist/web/index.html", "server/desktop/notices.cjs", "server/desktop/tauri-notices.cjs", "server/desktop/tauri-vault-ui.cjs", "server/desktop/tauri-password-requests.cjs", "server/desktop/tauri-print-requests.cjs", "server/desktop/tauri-filter-requests.cjs", "server/desktop/passwords-preload.cjs"] {
            let expected = files.get(required).and_then(|v| v.as_str()).ok_or("Missing runtime checksum")?;
            let file = root.join(required).canonicalize()?;
            if !file.starts_with(&root) { return Err("Runtime resource escapes the bundle".into()); }
            let actual = format!("{:x}", Sha256::digest(std::fs::read(file)?));
            if actual != expected { return Err("Bundled runtime checksum does not match; rebuild the candidate".into()); }
        }
        Ok(Self { node: root.join("node/bin/node"), server: root.join("server") })
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn node_launcher_removes_ambient_hooks_without_executing_them() {
        let removed=["NODE_OPTIONS","NODE_PATH","NODE_CHANNEL_FD","NODE_CHANNEL_SERIALIZATION_MODE","NODE_UNIQUE_ID","ELECTRON_RUN_AS_NODE","DYLD_INSERT_LIBRARIES","LD_PRELOAD","LD_AUDIT","OPENSSL_CONF","OPENSSL_MODULES","OPENSSL_ENGINES"];
        let keys=removed.into_iter().chain(["PATH","HTTPS_PROXY","CLAUDE_CONFIG_DIR"]).map(std::ffi::OsString::from);
        let command=node_command_with_keys("fixture-node-never-executed",keys);
        let edits:std::collections::BTreeMap<_,_>=command.get_envs().collect();
        for key in removed { assert_eq!(edits.get(std::ffi::OsStr::new(key)),Some(&None)); }
        for key in ["PATH","HTTPS_PROXY","CLAUDE_CONFIG_DIR"] {assert!(!edits.contains_key(std::ffi::OsStr::new(key)));}
        assert_eq!(command.get_args().count(),0);
    }
    #[test]
    fn refuses_unsigned_or_non_bundle_native_hosts() {
        let root=std::env::temp_dir().join(format!("hydor-signature-fixture-{}",uuid::Uuid::new_v4()));
        let executable=root.join("Unsigned.app/Contents/MacOS/hydor-tauri");std::fs::create_dir_all(executable.parent().unwrap()).unwrap();std::fs::write(&executable,b"fixture").unwrap();
        assert!(verify_bundle(&executable).is_err());
        let plain=root.join("plain");std::fs::write(&plain,b"fixture").unwrap();assert!(verify_bundle(&plain).is_err());std::fs::remove_dir_all(root).unwrap();
    }
    #[test]
    fn checks_release_integrity_and_resource_confinement() {
        let dir = std::env::temp_dir().join(format!("hydor-runtime-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir(&dir).unwrap();
        struct Cleanup(PathBuf);
        impl Drop for Cleanup { fn drop(&mut self) { let _ = std::fs::remove_dir_all(&self.0); } }
        let _cleanup = Cleanup(dir.clone());
        let root = dir.join("runtime");
        let mut critical = serde_json::Map::new();
        for name in ["server/desktop/filter-helper/manifest.json", "server/desktop/filter-helper/helper.html", "server/desktop/filter-helper/frame.js", "server/desktop/filter-helper/worker.js", "server/desktop/passwords.cjs", "server/server/browser/crx-format.cjs", "server/desktop/adblock-build.cjs", "server/desktop/adblock-cosmetics.cjs", "server/desktop/adblock-frame-runtime.cjs", "server/node_modules/@ghostery/adblocker-extended-selectors/dist/adblocker.umd.min.js", "server/desktop/grab.cjs", "server/desktop/grab-page.cjs", "node/bin/node", "bin/tmux", "server/package.json", "server/dist/server/index.js", "server/dist/server/terminal-socket.js", "server/dist/web/index.html", "server/desktop/notices.cjs", "server/desktop/tauri-notices.cjs", "server/desktop/tauri-vault-ui.cjs", "server/desktop/tauri-password-requests.cjs", "server/desktop/tauri-print-requests.cjs", "server/desktop/tauri-filter-requests.cjs", "server/desktop/passwords-preload.cjs"] {
            let file = root.join(name);
            std::fs::create_dir_all(file.parent().unwrap()).unwrap();
            std::fs::write(&file, b"fixture").unwrap();
            critical.insert(name.into(), format!("{:x}", Sha256::digest(b"fixture")).into());
        }
        let manifest = root.join("runtime.json");
        let mut data = serde_json::json!({"version":env!("CARGO_PKG_VERSION"),"critical":critical});
        std::fs::write(&manifest, serde_json::to_vec(&data).unwrap()).unwrap();
        assert!(Runtime::open(&root).is_ok());
        for key in ["server/desktop/filter-helper/manifest.json", "server/desktop/filter-helper/helper.html", "server/desktop/filter-helper/frame.js", "server/desktop/filter-helper/worker.js", "server/desktop/passwords.cjs", "server/server/browser/crx-format.cjs", "server/desktop/adblock-build.cjs", "server/desktop/adblock-cosmetics.cjs", "server/desktop/adblock-frame-runtime.cjs", "server/node_modules/@ghostery/adblocker-extended-selectors/dist/adblocker.umd.min.js", "server/desktop/grab.cjs", "server/desktop/grab-page.cjs"] {
            let checksum = data["critical"].as_object_mut().unwrap().remove(key).unwrap();
            std::fs::write(&manifest, serde_json::to_vec(&data).unwrap()).unwrap();
            assert!(Runtime::open(&root).is_err(), "Executable helpers require authenticated runtime resources");
            data["critical"][key] = checksum;
            std::fs::write(&manifest, serde_json::to_vec(&data).unwrap()).unwrap();
            std::fs::write(root.join(key), b"changed").unwrap();
            assert!(Runtime::open(&root).is_err(), "Changed executable helpers must be refused");
            std::fs::write(root.join(key), b"fixture").unwrap();
            assert!(Runtime::open(&root).is_ok());
        }
        let socket_key = "server/dist/server/terminal-socket.js";
        let socket_checksum = data["critical"].as_object_mut().unwrap().remove(socket_key).unwrap();
        std::fs::write(&manifest, serde_json::to_vec(&data).unwrap()).unwrap();
        assert!(Runtime::open(&root).is_err(), "Scratch terminal cleanup requires an authenticated resolver");
        data["critical"][socket_key] = socket_checksum;
        std::fs::write(&manifest, serde_json::to_vec(&data).unwrap()).unwrap();
        std::fs::write(root.join(socket_key), b"changed").unwrap();
        assert!(Runtime::open(&root).is_err(), "Changed terminal cleanup code must be refused");
        std::fs::write(root.join(socket_key), b"fixture").unwrap();
        let preload_checksum = data["critical"].as_object_mut().unwrap().remove("server/desktop/passwords-preload.cjs").unwrap();
        std::fs::write(&manifest, serde_json::to_vec(&data).unwrap()).unwrap();
        assert!(Runtime::open(&root).is_err(), "The personal password preload must be authenticated before startup");
        data["critical"]["server/desktop/passwords-preload.cjs"] = preload_checksum;
        std::fs::write(&manifest, serde_json::to_vec(&data).unwrap()).unwrap();
        std::fs::write(root.join("node/bin/node"), b"changed").unwrap();
        assert!(Runtime::open(&root).is_err());
        std::fs::write(root.join("node/bin/node"), b"fixture").unwrap();
        data["version"] = "different-release".into();
        std::fs::write(&manifest, serde_json::to_vec(&data).unwrap()).unwrap();
        assert!(Runtime::open(&root).is_err());
        data["version"] = env!("CARGO_PKG_VERSION").into();
        std::fs::write(&manifest, serde_json::to_vec(&data).unwrap()).unwrap();
        #[cfg(unix)] {
            let outside = dir.join("outside");
            std::fs::write(&outside, b"fixture").unwrap();
            std::fs::remove_file(root.join("node/bin/node")).unwrap();
            std::os::unix::fs::symlink(&outside, root.join("node/bin/node")).unwrap();
            assert!(Runtime::open(&root).is_err(), "matching bytes outside the resource root are refused");
        }
    }
}
