//! No-window lifetime lease for an independent Node host. No Keychain request is made here.
use std::io::{Read, Write};
use std::path::Path;
pub fn run(data: &Path, scratch: bool) -> Result<(), String> {
    if scratch { crate::vault_helper::validate_scratch(data)?; }
    crate::vault_helper::watch_caller()?;
    let _owner=crate::ownership::acquire(data).map_err(|_|"Another host owns this data or the ownership lease is unsafe")?;
    let mut output=std::io::stdout().lock();
    output.write_all(b"{\"type\":\"backend-lease\",\"ok\":true}\n").and_then(|_|output.flush()).map_err(|_|"Could not confirm native ownership")?;
    let mut byte=[0u8;1];
    match std::io::stdin().read(&mut byte) {
        Ok(0)=>Ok(()),
        _=>Err("The native ownership channel ended unexpectedly".into()),
    }
}
