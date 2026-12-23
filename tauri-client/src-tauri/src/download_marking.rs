//! Fixed-purpose protection for one inherited download descriptor; no window, vault or file-path argument.
use std::fs::File;
use std::io::{Read, Write};
const ERROR: &str = "The download could not be protected.";
const LIMIT: u64 = 8192;
fn source(raw: &str) -> Result<String, String> {
    if raw.len() > 4000 { return Err(ERROR.into()); }
    let mut url = tauri::Url::parse(raw).map_err(|_| ERROR)?;
    if !matches!(url.scheme(), "http" | "https") || url.host_str().is_none() ||
        !url.username().is_empty() || url.password().is_some() { return Err(ERROR.into()); }
    // Source metadata must not persist signed query strings or fragment tokens.
    url.set_query(None); url.set_fragment(None);
    Ok(url.to_string())
}
fn part_name(raw: &str) -> bool {
    let Some(body) = raw.strip_prefix(".hydor-").and_then(|s| s.strip_suffix(".part")) else { return false; };
    let fields: Vec<_> = body.split('-').collect();
    fields.len() == 3 && fields[..2].iter().all(|s| !s.is_empty() && s.bytes().all(|c| c.is_ascii_digit())) &&
        fields[2].len() == 10 && fields[2].bytes().all(|c| c.is_ascii_digit() || (b'a'..=b'f').contains(&c))
}
#[cfg(target_os = "macos")]
fn protect(file: &File, origin: &str) -> Result<(), String> {
    use std::os::fd::AsRawFd;
    use std::os::unix::fs::MetadataExt;
    use objc2::runtime::AnyObject;
    use objc2_foundation::{NSDictionary, NSString, NSURL, NSURLQuarantinePropertiesKey};
    use core_foundation::{array::CFArray, string::CFString, base::TCFType, propertylist::{create_data, kCFPropertyListBinaryFormat_v1_0}};
    let fd = file.as_raw_fd();
    let expected = file.metadata().map_err(|_| ERROR)?;
    let owned = |m: &std::fs::Metadata| m.is_file() && m.nlink() == 1 && m.uid() == unsafe {libc::getuid()} && m.mode() & 0o022 == 0;
    if !owned(&expected) || unsafe {libc::geteuid()} != unsafe {libc::getuid()} { return Err(ERROR.into()); }
    let flags = unsafe {libc::fcntl(fd, libc::F_GETFL)};
    if flags < 0 || flags & libc::O_ACCMODE != libc::O_RDWR { return Err(ERROR.into()); }
    let mut raw = [0_i8; libc::PATH_MAX as usize];
    if unsafe {libc::fcntl(fd, libc::F_GETPATH, raw.as_mut_ptr())} != 0 { return Err(ERROR.into()); }
    let text = unsafe {std::ffi::CStr::from_ptr(raw.as_ptr())}.to_str().map_err(|_| ERROR)?;
    let path = std::path::Path::new(text);
    if !path.file_name().and_then(|s| s.to_str()).is_some_and(part_name) { return Err(ERROR.into()); }
    let directory = path.parent().ok_or(ERROR)?;
    let parent = std::fs::symlink_metadata(directory).map_err(|_| ERROR)?;
    if !parent.is_dir() || parent.uid() != unsafe {libc::getuid()} || parent.mode() & 0o022 != 0 ||
        directory.canonicalize().map_err(|_| ERROR)? != directory { return Err(ERROR.into()); }
    let check = || -> Result<(), String> {
        let target = std::fs::symlink_metadata(path).map_err(|_| ERROR)?;
        let current = file.metadata().map_err(|_| ERROR)?;
        let now = std::fs::symlink_metadata(directory).map_err(|_| ERROR)?;
        if !owned(&target) || !owned(&current) || target.dev() != expected.dev() || target.ino() != expected.ino() ||
            current.dev() != expected.dev() || current.ino() != expected.ino() || !now.is_dir() ||
            now.dev() != parent.dev() || now.ino() != parent.ino() || now.mode() & 0o022 != 0 ||
            directory.canonicalize().map_err(|_| ERROR)? != directory { return Err(ERROR.into()); }
        Ok(())
    };
    check()?;
    let kind_key = NSString::from_str("LSQuarantineType");
    let data_key = NSString::from_str("LSQuarantineDataURL");
    let kind = NSString::from_str("LSQuarantineTypeWebDownload");
    let data_url = NSURL::URLWithString(&NSString::from_str(origin)).ok_or(ERROR)?;
    let properties = NSDictionary::<NSString, AnyObject>::from_slices(&[&*kind_key, &*data_key], &[&*kind as &AnyObject, &*data_url as &AnyObject]);
    let target = NSURL::fileURLWithPath(&NSString::from_str(text));
    // The documented resource type is a dictionary. Application identity is supplied by macOS.
    unsafe {target.setResourceValue_forKey_error(Some(&properties), NSURLQuarantinePropertiesKey).map_err(|_| ERROR)?;}
    check()?;
    let origins = CFArray::from_CFTypes(&[CFString::new(origin)]);
    let plist = create_data(origins.as_CFTypeRef(), kCFPropertyListBinaryFormat_v1_0).map_err(|_| ERROR)?;
    let metadata = std::ffi::CString::new("com.apple.metadata:kMDItemWhereFroms").map_err(|_| ERROR)?;
    if unsafe {libc::fsetxattr(fd, metadata.as_ptr(), plist.bytes().as_ptr().cast(), plist.len() as usize, 0, 0)} != 0 { return Err(ERROR.into()); }
    let quarantine = std::ffi::CString::new("com.apple.quarantine").map_err(|_| ERROR)?;
    let mut bytes = [0_u8; 2048];
    let count = unsafe {libc::fgetxattr(fd, quarantine.as_ptr(), bytes.as_mut_ptr().cast(), bytes.len(), 0, 0)};
    if count <= 0 { return Err(ERROR.into()); }
    let value = std::str::from_utf8(&bytes[..count as usize]).map_err(|_| ERROR)?;
    let status = u32::from_str_radix(value.split(';').next().ok_or(ERROR)?, 16).map_err(|_| ERROR)?;
    if status & 0x0081 != 0x0081 { return Err(ERROR.into()); }
    check()?;
    file.sync_all().map_err(|_| ERROR.to_string())
}
#[cfg(not(target_os = "macos"))]
fn protect(_file: &File, _origin: &str) -> Result<(), String> { Err("Native download protection is unavailable on this platform.".into()) }

pub fn run() -> Result<(), String> {
    let mut bytes = Vec::new();
    std::io::stdin().lock().take(LIMIT + 1).read_to_end(&mut bytes).map_err(|_| ERROR)?;
    if bytes.len() as u64 > LIMIT { return Err(ERROR.into()); }
    let value: serde_json::Value = serde_json::from_slice(&bytes).map_err(|_| ERROR)?;
    let fields = value.as_object().ok_or(ERROR)?;
    if fields.len() != 2 || !fields.contains_key("id") || !fields.contains_key("url") { return Err(ERROR.into()); }
    let id = value["id"].as_str().ok_or(ERROR)?;
    if uuid::Uuid::parse_str(id).map_err(|_| ERROR)?.get_version_num() != 4 { return Err(ERROR.into()); }
    let origin = source(value["url"].as_str().ok_or(ERROR)?)?;
    #[cfg(unix)] {
        use std::os::fd::FromRawFd;
        // FD 3 is an inherited copy of the caller's exact open part; no path can be selected by this protocol.
        if unsafe {libc::fcntl(3, libc::F_GETFD)} < 0 {return Err(ERROR.into());}
        let file = unsafe {File::from_raw_fd(3)};
        protect(&file, &origin)?;
    }
    #[cfg(not(unix))] {let _ = origin; return Err(ERROR.into());}
    let reply = serde_json::json!({"type":"download-mark-reply", "id":id, "marked":true});
    let mut output = std::io::stdout().lock();
    serde_json::to_writer(&mut output, &reply).map_err(|_| ERROR)?;
    output.write_all(b"\n").and_then(|_| output.flush()).map_err(|_| ERROR.to_string())
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test] fn metadata_addresses_drop_tokens_and_refuse_credentials() {
        assert_eq!(source("https://generated.example/file?signature=generated#fragment").unwrap(), "https://generated.example/file");
        for raw in ["file:///tmp/file", "data:text/plain,generated", "https://user:password@generated.example/file"] {assert!(source(raw).is_err());}
    }
    #[test] fn only_exact_part_names_are_eligible() {
        assert!(part_name(".hydor-1-0-0123456789.part"));
        for raw in ["generated.txt", ".hydor-1-0-0123456789.part.keep", ".hydor-1-0-012345678G.part", "../.hydor-1-0-0123456789.part"] {assert!(!part_name(raw));}
    }
    #[cfg(target_os = "macos")]
    #[test] fn read_only_and_linked_files_are_refused_without_marking() {
        use std::os::unix::fs::{DirBuilderExt, OpenOptionsExt};
        let root = std::env::temp_dir().join(format!("hydor-native-download-refuse-{}", uuid::Uuid::new_v4()));
        std::fs::DirBuilder::new().mode(0o700).create(&root).unwrap();
        let path = root.join(".hydor-1-0-0123456789.part");
        let file = std::fs::OpenOptions::new().create_new(true).read(true).write(true).mode(0o600).open(&path).unwrap();
        let read = File::open(&path).unwrap(); assert!(protect(&read, "https://generated.example/file").is_err()); drop(read);
        std::fs::hard_link(&path, root.join("other")).unwrap(); assert!(protect(&file, "https://generated.example/file").is_err());
        drop(file); std::fs::remove_dir_all(root).unwrap();
    }
    #[cfg(target_os = "macos")]
    #[test] fn ordinary_names_and_shared_writable_directories_are_refused() {
        use std::os::unix::fs::{DirBuilderExt, OpenOptionsExt, PermissionsExt};
        let root = std::env::temp_dir().join(format!("hydor-native-download-path-{}", uuid::Uuid::new_v4()));
        std::fs::DirBuilder::new().mode(0o700).create(&root).unwrap();
        let path = root.join("ordinary.txt");
        let file = std::fs::OpenOptions::new().create_new(true).read(true).write(true).mode(0o600).open(&path).unwrap();
        assert!(protect(&file, "https://generated.example/file").is_err()); drop(file);
        std::fs::rename(&path, root.join(".hydor-1-0-0123456789.part")).unwrap();
        let file = std::fs::OpenOptions::new().read(true).write(true).open(root.join(".hydor-1-0-0123456789.part")).unwrap();
        std::fs::set_permissions(&root, std::fs::Permissions::from_mode(0o777)).unwrap(); assert!(protect(&file, "https://generated.example/file").is_err());
        std::fs::set_permissions(&root, std::fs::Permissions::from_mode(0o700)).unwrap(); drop(file); std::fs::remove_dir_all(root).unwrap();
    }
    #[cfg(target_os = "macos")]
    #[test] fn generated_file_gets_quarantine_and_preserves_bytes() {
        use std::os::unix::fs::{DirBuilderExt, OpenOptionsExt};
        let root = std::env::temp_dir().join(format!("hydor-native-download-{}", uuid::Uuid::new_v4()));
        std::fs::DirBuilder::new().mode(0o700).create(&root).unwrap();
        let path = root.join(".hydor-1-0-0123456789.part");
        let mut file = std::fs::OpenOptions::new().create_new(true).read(true).write(true).mode(0o600).open(&path).unwrap();
        file.write_all(b"Generated native download only\n").unwrap();
        protect(&file, "https://generated.example/file").unwrap();
        assert_eq!(std::fs::read(&path).unwrap(), b"Generated native download only\n");
        drop(file); std::fs::remove_dir_all(root).unwrap();
    }
}
