use std::process::{Child, Command, Stdio};

/// Only the native supervisor's owned backend PID is accepted, never a web-content request.
pub struct Power {
    child: Option<Child>,
    backend: u32,
    command: std::path::PathBuf,
}
impl Power {
    pub fn new() -> Self { Self { child: None, backend: 0, command: "/usr/bin/caffeinate".into() } }
    pub fn update(&mut self, on: bool, backend: u32) {
        if on && backend > 1 && self.backend == backend && self.child.as_mut().is_some_and(|child| child.try_wait().ok() == Some(None)) { return; }
        self.release();
        if !on || backend <= 1 { return; }
        #[cfg(target_os = "macos")]
        if let Ok(child) = Command::new(&self.command).args(["-i", "-w", &backend.to_string()]).stdin(Stdio::null()).stdout(Stdio::null()).stderr(Stdio::null()).spawn() {
            self.backend = backend;
            self.child = Some(child);
        }
    }
    fn release(&mut self) {
        if let Some(mut child) = self.child.take() { let _ = child.kill(); let _ = child.wait(); }
        self.backend = 0;
    }
}
impl Drop for Power { fn drop(&mut self) { self.release(); } }

#[cfg(all(test, target_os = "macos"))]
mod tests {
    use super::*;
    #[test]
    fn awake_requests_reuse_then_release_only_the_owned_inhibitor() {
        let dir = std::env::temp_dir().join(format!("hydor-power-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir(&dir).unwrap();
        let script = dir.join("inhibitor");
        // A single owned process, no descendant shell or real power-setting changes.
        std::fs::write(&script, "#!/bin/sh\nexec /bin/sleep 60\n").unwrap();
        use std::os::unix::fs::PermissionsExt;
        std::fs::set_permissions(&script, std::fs::Permissions::from_mode(0o700)).unwrap();
        let mut power = Power::new(); power.command = script;
        power.update(true, 123);
        let first = power.child.as_ref().unwrap().id();
        power.update(true, 123);
        assert_eq!(power.child.as_ref().unwrap().id(), first);
        power.update(true, 456);
        assert_ne!(power.child.as_ref().unwrap().id(), first);
        assert_eq!(power.backend, 456);
        power.update(false, 456);
        assert!(power.child.is_none());
        assert_eq!(power.backend, 0);
        power.update(true, 0);
        assert!(power.child.is_none());
        std::fs::remove_dir_all(dir).unwrap();
    }
}
