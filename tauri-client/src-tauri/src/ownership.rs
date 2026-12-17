use std::fs::{File, OpenOptions};
use std::path::{Path, PathBuf};

/// The descriptor stays open until the owned supervisor has stopped. Never unlink this lease.
pub struct Ownership { _file: File }
impl Drop for Ownership {
    fn drop(&mut self) {
        // A concurrent fork can briefly retain the descriptor until exec closes it.
        let _ = self._file.unlock();
    }
}


pub fn lease_path(data: &Path) -> std::io::Result<PathBuf> {
    let data = data.canonicalize()?;
    if !data.is_dir() { return Err(std::io::Error::other("Data location is not a directory")); }
    let mut name = data.into_os_string(); name.push(".tauri-lease");
    Ok(name.into())
}

pub fn acquire(data: &Path) -> Result<Ownership, Box<dyn std::error::Error>> {
    let path = lease_path(data)?;
    let mut options = OpenOptions::new(); options.read(true).write(true).create(true);
    #[cfg(unix)] {
        use std::os::unix::fs::OpenOptionsExt;
        options.mode(0o600).custom_flags(libc::O_NOFOLLOW | libc::O_NONBLOCK);
    }
    let file = options.open(&path)?;
    let metadata = file.metadata()?;
    if !metadata.is_file() { return Err("Ownership lease is not a regular file".into()); }
    #[cfg(unix)] {
        use std::os::unix::fs::{MetadataExt, PermissionsExt};
        if metadata.nlink() != 1 || metadata.uid() != data.metadata()?.uid() || metadata.permissions().mode() & 0o077 != 0 {
            return Err("Ownership lease must be a private file belonging to the data owner".into());
        }
    }
    file.try_lock().map_err(|_| "Another Tauri host owns this data directory")?;
    Ok(Ownership { _file: file })
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    #[ignore = "helper for the subprocess crash test; never uses user data"]
    fn crash_fixture() {
        let Some(data) = std::env::var_os("HYDOR_OWNERSHIP_CRASH_DATA") else { return; };
        let data = PathBuf::from(data).canonicalize().unwrap();
        assert!(data.starts_with(std::env::temp_dir().canonicalize().unwrap()));
        let _owner = acquire(&data).unwrap();
        println!("OWNERSHIP_HELD");
        loop { std::thread::park(); }
    }
    #[test]
    fn forced_process_exit_releases_the_kernel_lease_without_cleanup() {
        use std::io::{BufRead, BufReader};
        use std::process::{Command, Stdio};
        let root = std::env::temp_dir().join(format!("hydor-ownership-crash-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir(&root).unwrap();
        struct Fixture { child: std::process::Child, root: PathBuf }
        impl Drop for Fixture { fn drop(&mut self) { let _ = self.child.kill(); let _ = self.child.wait(); let _ = std::fs::remove_dir_all(&self.root); } }
        let child = Command::new(std::env::current_exe().unwrap()).args(["--ignored", "--exact", "ownership::tests::crash_fixture", "--nocapture"])
            .env("HYDOR_OWNERSHIP_CRASH_DATA", &root).stdout(Stdio::piped()).stderr(Stdio::null()).spawn().unwrap();
        let mut fixture = Fixture { child, root: root.clone() };
        let mut output = BufReader::new(fixture.child.stdout.take().unwrap());
        loop { let mut line = String::new(); assert_ne!(output.read_line(&mut line).unwrap(), 0, "Crash fixture never acquired ownership"); if line.contains("OWNERSHIP_HELD") { break; } }
        assert!(acquire(&root).is_err(), "The fixture holds the live kernel lease");
        fixture.child.kill().unwrap(); fixture.child.wait().unwrap();
        let recovered = acquire(&root).unwrap(); drop(recovered);
        assert!(lease_path(&root).unwrap().exists(), "A leftover lease file cannot prevent recovery");
    }
    #[test]
    fn owner_release_is_explicit_even_with_a_temporary_inherited_descriptor() {
        let data=std::env::temp_dir().join(format!("hydor-ownership-duplicate-{}",uuid::Uuid::new_v4()));
        std::fs::create_dir(&data).unwrap();
        let owner=acquire(&data).unwrap();let transient=owner._file.try_clone().unwrap();
        drop(owner);
        let replacement=acquire(&data).expect("The owner must release its lease before a fork's temporary descriptor closes");
        drop(transient);assert!(acquire(&data).is_err(),"Closing an old descriptor cannot release the replacement owner's lease");
        drop(replacement);let path=lease_path(&data).unwrap();std::fs::remove_file(path).unwrap();std::fs::remove_dir(data).unwrap();
    }
    #[test]
    fn lifetime_lease_is_exclusive_reusable_and_never_follows_links() {
        let root = std::env::temp_dir().join(format!("hydor-ownership-{}", uuid::Uuid::new_v4()));
        let data = root.join("data"); std::fs::create_dir_all(&data).unwrap();
        let first = acquire(&data).unwrap();
        assert!(acquire(&data).is_err());
        let path = lease_path(&data).unwrap(); assert!(path.exists());
        #[cfg(target_os = "macos")] {
            let blocked = std::process::Command::new("/usr/bin/lockf").args(["-kns", "-t", "0"]).arg(&path).arg("/usr/bin/true").status().unwrap();
            assert_eq!(blocked.code(), Some(75), "Node's native lease check must agree with Rust's kernel lock");
        }
        drop(first); assert!(path.exists(), "The stable inode is retained when unlocked");
        let second = acquire(&data).unwrap(); drop(second);
        #[cfg(unix)] {
            use std::os::unix::fs::{symlink, PermissionsExt};
            std::fs::remove_file(&path).unwrap();
            let other = root.join("other"); std::fs::write(&other, "do not change").unwrap();
            symlink(&other, &path).unwrap(); assert!(acquire(&data).is_err());
            assert_eq!(std::fs::read_to_string(&other).unwrap(), "do not change");
            std::fs::remove_file(&path).unwrap(); std::fs::write(&path, "").unwrap();
            std::fs::set_permissions(&path, std::fs::Permissions::from_mode(0o666)).unwrap(); assert!(acquire(&data).is_err());
        }
        std::fs::remove_dir_all(root).unwrap();
    }
}
