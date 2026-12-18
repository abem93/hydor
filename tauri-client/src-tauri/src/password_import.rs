//! Human-selected CSV snapshots and reversible cleanup of the exact original export.
use sha2::{Digest, Sha256};
use std::{
    fs::{self, OpenOptions},
    io::Read,
    path::{Path, PathBuf},
    time::SystemTime,
};
use zeroize::{Zeroize, Zeroizing};
pub const MAX_BYTES: usize = 20 * 1024 * 1024;
const CHANGED: &str = "The selected export changed. Choose it again; nothing was moved to Trash.";
#[derive(Clone, PartialEq, Eq)]
struct Identity {
    device: u64,
    inode: u64,
    size: u64,
    modified: SystemTime,
}
fn identity(metadata: &fs::Metadata) -> Result<Identity, String> {
    if !metadata.is_file() || metadata.len() > MAX_BYTES as u64 {
        return Err("Choose a regular passwords CSV file of at most 20 MB".into());
    }
    #[cfg(unix)]
    let (device, inode) = {
        use std::os::unix::fs::MetadataExt;
        if metadata.nlink() != 1 {
            return Err("Choose an export without hard links".into());
        }
        (metadata.dev(), metadata.ino())
    };
    #[cfg(not(unix))]
    let (device, inode) = (0, 0);
    Ok(Identity {
        device,
        inode,
        size: metadata.len(),
        modified: metadata
            .modified()
            .map_err(|_| "The export's modification time is unavailable")?,
    })
}
#[derive(Clone)]
pub struct Source {
    path: PathBuf,
    identity: Identity,
    digest: [u8; 32],
}
pub struct Snapshot {
    pub source: Source,
    pub text: Zeroizing<String>,
    pub name: String,
}
impl Snapshot {
    pub fn read(path: &Path) -> Result<Self, String> {
        if !path.is_absolute() {
            return Err("Choose a file on this computer".into());
        }
        let name = path
            .file_name()
            .and_then(|name| name.to_str())
            .filter(|name| {
                !name.is_empty() && name.len() <= 255 && !name.chars().any(char::is_control)
            })
            .ok_or("Choose an export with a regular UTF-8 file name")?
            .to_string();
        let parent = path
            .parent()
            .ok_or("Missing export folder")?
            .canonicalize()
            .map_err(|_| "The export folder is unavailable")?;
        let path = parent.join(&name);
        let mut options = OpenOptions::new();
        options.read(true);
        #[cfg(unix)]
        {
            use std::os::unix::fs::OpenOptionsExt;
            options.custom_flags(libc::O_NOFOLLOW | libc::O_NONBLOCK | libc::O_CLOEXEC);
        }
        let mut file = options
            .open(&path)
            .map_err(|_| "Choose a regular export without aliases")?;
        let before = identity(&file.metadata().map_err(|_| "The export is unavailable")?)?;
        let mut bytes = Zeroizing::new(Vec::new());
        (&mut file)
            .take(MAX_BYTES as u64 + 1)
            .read_to_end(&mut bytes)
            .map_err(|_| "The export could not be read")?;
        let after = identity(&file.metadata().map_err(|_| "The export is unavailable")?)?;
        if bytes.len() > MAX_BYTES || bytes.len() as u64 != before.size || before != after {
            return Err(CHANGED.into());
        }
        let digest = Sha256::digest(bytes.as_slice()).into();
        let text = match String::from_utf8(std::mem::take(&mut *bytes)) {
            Ok(text) => Zeroizing::new(text),
            Err(error) => {
                let mut bytes = error.into_bytes();
                bytes.zeroize();
                return Err("Choose a UTF-8 passwords CSV export".into());
            }
        };
        Ok(Self {
            source: Source {
                path,
                identity: before,
                digest,
            },
            text,
            name,
        })
    }
}
fn rename_new(from: &Path, to: &Path) -> Result<(), String> {
    let from = std::ffi::CString::new(from.as_os_str().as_encoded_bytes())
        .map_err(|_| "Invalid export path")?;
    let to = std::ffi::CString::new(to.as_os_str().as_encoded_bytes())
        .map_err(|_| "Invalid export destination")?;
    #[cfg(target_os = "macos")]
    let result = unsafe {
        libc::renameatx_np(
            libc::AT_FDCWD,
            from.as_ptr(),
            libc::AT_FDCWD,
            to.as_ptr(),
            libc::RENAME_EXCL,
        )
    };
    #[cfg(target_os = "linux")]
    let result = unsafe {
        libc::renameat2(
            libc::AT_FDCWD,
            from.as_ptr(),
            libc::AT_FDCWD,
            to.as_ptr(),
            libc::RENAME_NOREPLACE,
        )
    };
    #[cfg(not(any(target_os = "macos", target_os = "linux")))]
    return Err("Safe export cleanup is unavailable on this platform".into());
    #[cfg(any(target_os = "macos", target_os = "linux"))]
    if result == 0 {
        Ok(())
    } else {
        Err("The export could not be moved without replacing another file".into())
    }
}
fn private_dir(path: &Path) -> Result<(), String> {
    let mut builder = fs::DirBuilder::new();
    #[cfg(unix)]
    {
        use std::os::unix::fs::DirBuilderExt;
        builder.mode(0o700);
    }
    builder
        .create(path)
        .map_err(|_| "The private export folder could not be created".to_string())
}
struct Claim {
    original: PathBuf,
    folder: PathBuf,
    file: PathBuf,
    finished: bool,
}
impl Claim {
    fn restore(&mut self) -> Result<(), String> {
        rename_new(&self.file, &self.original).map_err(|_| {
            format!(
                "The export was preserved at {} because its original name is now occupied",
                self.file.display()
            )
        })?;
        self.finished = true;
        let _ = fs::remove_dir(&self.folder);
        Ok(())
    }
    fn commit(&mut self) {
        self.finished = true;
        let _ = fs::remove_dir(&self.folder);
    }
}
impl Drop for Claim {
    fn drop(&mut self) {
        if !self.finished && fs::symlink_metadata(&self.file).is_ok() {
            let _ = self.restore();
        }
        let _ = fs::remove_dir(&self.folder);
    }
}
impl Source {
    fn matches(&self, path: &Path) -> bool {
        Snapshot::read(path).is_ok_and(|snapshot| {
            snapshot.source.identity == self.identity && snapshot.source.digest == self.digest
        })
    }
    fn claim(&self, after_check: impl FnOnce()) -> Result<Claim, String> {
        if !self.matches(&self.path) {
            return Err(CHANGED.into());
        }
        after_check();
        let parent = self.path.parent().ok_or("Missing export folder")?;
        let folder = parent.join(format!(".hydor-password-trash-{}", uuid::Uuid::new_v4()));
        private_dir(&folder)?;
        let mut claim = Claim {
            original: self.path.clone(),
            file: folder.join(self.path.file_name().ok_or("Missing export name")?),
            folder,
            finished: false,
        };
        rename_new(&self.path, &claim.file)?;
        if !self.matches(&claim.file) {
            claim.restore()?;
            return Err(CHANGED.into());
        }
        Ok(claim)
    }
    fn trash_with(&self, move_it: impl FnOnce(&Path) -> Result<(), String>) -> Result<(), String> {
        let mut claim = self.claim(|| {})?;
        if let Err(error) = move_it(&claim.file) {
            claim.restore()?;
            return Err(error);
        }
        claim.commit();
        Ok(())
    }
    pub fn trash(&self, fixture: Option<&Path>) -> Result<(), String> {
        if let Some(root) = fixture {
            let root = root
                .canonicalize()
                .map_err(|_| "The private fixture folder is unavailable")?;
            if self.path.parent() != Some(root.as_path()) {
                return Err("Only the generated fixture export can be moved".into());
            }
            let target = root.join(format!("generated-trash-{}", uuid::Uuid::new_v4()));
            private_dir(&target)?;
            let result = self.trash_with(|path| {
                rename_new(
                    path,
                    &target.join(path.file_name().ok_or("Missing export name")?),
                )
            });
            if result.is_err() {
                let _ = fs::remove_dir(target);
            }
            return result;
        }
        #[cfg(target_os = "macos")]
        return self.trash_with(|path| {
            use objc2_foundation::{NSFileManager, NSString, NSURL};
            let path = path.to_str().ok_or("The export path is not UTF-8")?;
            let url = NSURL::fileURLWithPath(&NSString::from_str(path));
            NSFileManager::defaultManager()
                .trashItemAtURL_resultingItemURL_error(&url, None)
                .map_err(|_| {
                    "The export could not be moved to Trash; its original file was restored".into()
                })
        });
        #[cfg(not(target_os = "macos"))]
        Err("Native Trash is unavailable on this platform".into())
    }
    pub fn replace_fixture(&self, root: &Path) -> Result<(), String> {
        let root = root
            .canonicalize()
            .map_err(|_| "The private fixture folder is unavailable")?;
        if self.path.parent() != Some(root.as_path()) || !self.matches(&self.path) {
            return Err("Only the unchanged generated export can be replaced".into());
        }
        fs::write(&self.path,b"url,username,password\nhttps://changed.generated.example,generated,changed-generated-password\n").map_err(|_|"The generated export could not be changed".into())
    }
}
#[cfg(test)]
mod tests {
    use super::*;
    fn root() -> PathBuf {
        let root =
            std::env::temp_dir().join(format!("hydor-password-import-{}", uuid::Uuid::new_v4()));
        private_dir(&root).unwrap();
        root
    }
    #[test]
    fn snapshots_are_bounded_regular_utf8_and_reject_aliases() {
        let root = root();
        let file = root.join("generated.csv");
        fs::write(
            &file,
            b"url,username,password\nhttps://generated.example,u,generated\n",
        )
        .unwrap();
        let snapshot = Snapshot::read(&file).unwrap();
        assert!(snapshot.text.contains("generated"));
        assert!(Snapshot::read(Path::new("relative.csv")).is_err());
        assert!(Snapshot::read(&root).is_err());
        #[cfg(unix)]
        {
            std::os::unix::fs::symlink(&file, root.join("alias.csv")).unwrap();
            assert!(Snapshot::read(&root.join("alias.csv")).is_err());
        }
        let large = fs::File::create(root.join("large.csv")).unwrap();
        large.set_len(MAX_BYTES as u64 + 1).unwrap();
        assert!(Snapshot::read(&root.join("large.csv")).is_err());
        fs::write(root.join("invalid.csv"), [0xff, 0xfe]).unwrap();
        assert!(Snapshot::read(&root.join("invalid.csv")).is_err());
        fs::remove_dir_all(root).unwrap();
    }
    #[test]
    fn changed_replaced_and_racing_files_are_never_trashed() {
        let root = root();
        let file = root.join("generated.csv");
        fs::write(&file, b"first generated bytes").unwrap();
        let source = Snapshot::read(&file).unwrap().source;
        fs::write(&file, b"other generated bytes").unwrap();
        fs::OpenOptions::new()
            .write(true)
            .open(&file)
            .unwrap()
            .set_times(fs::FileTimes::new().set_modified(source.identity.modified))
            .unwrap();
        assert!(
            identity(&fs::metadata(&file).unwrap()).unwrap() == source.identity,
            "matching metadata still requires the content hash"
        );
        assert!(source.trash(Some(&root)).is_err());
        assert_eq!(fs::read(&file).unwrap(), b"other generated bytes");
        fs::write(&file, b"first generated bytes").unwrap();
        let source = Snapshot::read(&file).unwrap().source;
        assert!(source
            .claim(|| {
                fs::remove_file(&file).unwrap();
                fs::write(&file, b"replacement generated bytes").unwrap();
            })
            .is_err());
        assert_eq!(fs::read(&file).unwrap(), b"replacement generated bytes");
        fs::remove_dir_all(root).unwrap();
    }
    #[test]
    fn trash_failure_restores_original_and_never_overwrites_a_new_file() {
        let root = root();
        let file = root.join("generated.csv");
        fs::write(&file, b"generated private bytes").unwrap();
        let source = Snapshot::read(&file).unwrap().source;
        assert!(source
            .trash_with(|_| Err("generated failure".into()))
            .is_err());
        assert_eq!(fs::read(&file).unwrap(), b"generated private bytes");
        let mut claim = source.claim(|| {}).unwrap();
        fs::write(&file, b"later generated file").unwrap();
        assert!(claim.restore().is_err());
        assert_eq!(fs::read(&file).unwrap(), b"later generated file");
        assert_eq!(fs::read(&claim.file).unwrap(), b"generated private bytes");
        drop(claim);
        fs::remove_dir_all(root).unwrap();
    }
    #[test]
    fn fixture_cleanup_preserves_original_bytes_in_private_trash() {
        let root = root();
        let file = root.join("generated.csv");
        fs::write(&file, b"generated export bytes").unwrap();
        let source = Snapshot::read(&file).unwrap().source;
        source.trash(Some(&root)).unwrap();
        assert!(!file.exists());
        let dirs = fs::read_dir(&root)
            .unwrap()
            .map(|entry| entry.unwrap().path())
            .collect::<Vec<_>>();
        assert_eq!(dirs.len(), 1);
        assert_eq!(
            fs::read(dirs[0].join("generated.csv")).unwrap(),
            b"generated export bytes"
        );
        #[cfg(unix)]
        {
            use std::os::unix::fs::PermissionsExt;
            assert_eq!(
                fs::metadata(&dirs[0]).unwrap().permissions().mode() & 0o777,
                0o700
            );
        }
        fs::remove_dir_all(root).unwrap();
    }
}
