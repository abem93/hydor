//! Windowless native ownership/provider. No public vault operation is exposed.
use std::io::{BufRead, Read, Write};
use std::path::{Path,PathBuf};
use std::process::{Child,ChildStdin,Stdio};
use std::sync::{Arc,Mutex,mpsc,atomic::{AtomicBool,Ordering}};
use std::time::{Duration,Instant};
static STOP:AtomicBool=AtomicBool::new(false);
#[cfg(unix)]
extern "C" fn stop_signal(_:libc::c_int){STOP.store(true,Ordering::Release);}

fn system_home()->Result<PathBuf,String>{
    #[cfg(unix)] unsafe {
        let account=libc::getpwuid(libc::getuid());
        if account.is_null() || (*account).pw_dir.is_null(){return Err("Could not locate the account home".into());}
        let bytes=std::ffi::CStr::from_ptr((*account).pw_dir).to_bytes();
        use std::os::unix::ffi::OsStrExt;
        return PathBuf::from(std::ffi::OsStr::from_bytes(bytes)).canonicalize().map_err(|_|"Could not locate the account home".into());
    }
    #[cfg(not(unix))] { Err("Native headless startup is not implemented on this platform".into()) }
}

fn configuration(file:&Path,scratch:bool)->Result<(serde_json::Value,PathBuf),Box<dyn std::error::Error>>{
    if scratch {
        let meta=std::fs::symlink_metadata(file)?;
        if !meta.is_file()||meta.len()>8192{return Err("Invalid scratch host configuration".into());}
        let value:serde_json::Value=serde_json::from_slice(&std::fs::read(file)?)?;
        if value["mode"]!="scratch"{return Err("Scratch host requires scratch mode".into());}
        let data=Path::new(value["dataDir"].as_str().ok_or("Missing scratch data")?);
        crate::vault_helper::validate_scratch(data)?;
        let home=Path::new(value["home"].as_str().ok_or("Missing scratch home")?).canonicalize()?;
        let tmp=Path::new("/tmp").canonicalize()?;
        if home==tmp||!home.starts_with(&tmp)||!home.is_dir(){return Err("Scratch home must be a separate temporary directory".into());}
        let runtime=PathBuf::from(value["runtimeRoot"].as_str().ok_or("Missing scratch runtime")?);
        return Ok((value,runtime));
    }
    let bundle=crate::runtime::verify_bundle(&std::env::current_exe()?)?;
    let value=crate::launch::load(file,&system_home()?)?.ok_or("A verified private handoff marker is required")?;
    Ok((value,bundle.join("Contents/Resources/runtime")))
}

enum Event{Frame(serde_json::Value),Reply(serde_json::Value),Preflight(Result<(),String>),Ended}
enum VaultJob{Ask(serde_json::Value),Preflight(PathBuf)}
fn write(input:&Arc<Mutex<ChildStdin>>,value:&serde_json::Value)->std::io::Result<()>{
    let mut input=input.lock().map_err(|_|std::io::Error::other("Native host channel unavailable"))?;
    serde_json::to_writer(&mut *input,value)?;input.write_all(b"\n")?;input.flush()
}
struct Host{child:Child,input:Arc<Mutex<ChildStdin>>,_owner:crate::ownership::Ownership}
impl Drop for Host{
    fn drop(&mut self){
        let _=write(&self.input,&serde_json::json!({"type":"shutdown"}));
        let until=Instant::now()+Duration::from_secs(20);
        while self.child.try_wait().ok().flatten().is_none(){
            if Instant::now()>=until{let _=self.child.kill();let _=self.child.wait();break;}
            std::thread::sleep(Duration::from_millis(50));
        }
    }
}

pub fn run(file:&Path,scratch:bool)->Result<(),Box<dyn std::error::Error>>{
    if cfg!(feature="vault-fixture")&&!scratch{return Err("Fixture-only native host requires scratch mode".into());}
    STOP.store(false,Ordering::Release);
    #[cfg(unix)] unsafe {
        libc::signal(libc::SIGTERM,stop_signal as *const () as libc::sighandler_t);
        libc::signal(libc::SIGINT,stop_signal as *const () as libc::sighandler_t);
    }
    let (mut config,root)=configuration(file,scratch)?;
    let runtime=crate::runtime::Runtime::open(&root)?;
    config["port"].as_u64().filter(|port|*port>=1024&&*port<=65535&&(!scratch||*port!=8790)).ok_or("Invalid native host port")?;
    let data=Path::new(config["dataDir"].as_str().ok_or("Missing data directory")?).to_path_buf();
    let owner=crate::ownership::acquire(&data)?;
    config["serverRoot"]=runtime.server.to_string_lossy().to_string().into();
    config["nativePreflight"]=true.into();
    config["headless"]=true.into();config["nativeVault"]=true.into();config["nativeDesktop"]=false.into();
    if !scratch{
        let exe=std::env::current_exe()?;
        config["appPath"]=exe.parent().and_then(|p|p.parent()).and_then(|p|p.parent()).ok_or("Missing app bundle")?.to_string_lossy().to_string().into();
    }
    let mut command=crate::runtime::node_command(runtime.node);
    if scratch {
        command.env_clear();
        for name in ["PATH","LANG","TZ","TERM"]{if let Some(value)=std::env::var_os(name){command.env(name,value);}}
    }
    let mut child=command.arg("-e").arg(include_str!("backend-host.cjs")).arg(config.to_string())
        .stdin(Stdio::piped()).stdout(Stdio::piped()).stderr(Stdio::inherit()).spawn()?;
    let input=Arc::new(Mutex::new(child.stdin.take().ok_or("Missing private host input")?));
    let stdout=child.stdout.take().ok_or("Missing private host output")?;
    let (events,receive)=mpsc::sync_channel::<Event>(32);
    // Keep the receiver alive while Host::drop waits for the supervisor's final frames.
    let mut host=Host{child,input:input.clone(),_owner:owner};
    let reader_events=events.clone();
    std::thread::spawn(move||{
        let mut reader=std::io::BufReader::new(stdout);
        loop{
            let mut line=Vec::new();
            let read=(&mut reader).take(65537).read_until(b'\n',&mut line);
            if !matches!(read,Ok(1..))||line.len()>65536{break;}
            let Ok(message)=serde_json::from_slice(&line) else{break;};
            if reader_events.send(Event::Frame(message)).is_err(){return;}
        }
        let _=reader_events.send(Event::Ended);
    });
    // Keep the lifecycle thread responsive if Keychain waits for its human owner.
    let (vault,requests)=mpsc::sync_channel::<VaultJob>(8);
    std::thread::spawn(move||while let Ok(job)=requests.recv(){
        let event=match job{
            VaultJob::Ask(request)=>Event::Reply(crate::vault::answer(&request,scratch)),
            VaultJob::Preflight(data)=>Event::Preflight(if scratch{crate::vault::verify_scratch_prepared(&data)}else{crate::vault::verify_prepared(&data)}),
        };
        if events.send(event).is_err(){break;}
    });
    let mut generation=0;let mut preflight_requested=false;let mut preflight_done=false;
    while !STOP.load(Ordering::Acquire){
        match receive.recv_timeout(Duration::from_millis(50)){
            Ok(Event::Frame(message))=>match message["type"].as_str(){
                Some("native-preflight")=>{
                    if preflight_requested{return Err("Native preflight was requested twice".into());}preflight_requested=true;
                    vault.try_send(VaultJob::Preflight(data.clone())).map_err(|_|"Native preflight is unavailable")?;
                }
                Some("vault-request")=>{
                    if !preflight_done{return Err("Vault request preceded native ownership preflight".into());}
                    if vault.try_send(VaultJob::Ask(message.clone())).is_err(){write(&input,&serde_json::json!({"type":"vault-reply","id":message["id"],"ok":false,"error":"Native vault requests are busy"}))?;}
                }
                Some("ready")=>{
                    if message["headless"]!=true||message["token"].is_string(){return Err("Unexpected desktop identity in native headless host".into());}
                    let next=message["generation"].as_u64().ok_or("Invalid native host readiness")?;
                    if next<=generation{continue;}generation=next;
                    // No vault material or sign-in token is ever written to the caller's output.
                    println!("{}",serde_json::json!({"type":"ready","headless":true,"url":message["url"],"pid":message["pid"],"supervisorPid":message["supervisorPid"],"generation":generation}));
                    std::io::stdout().flush()?;
                }
                Some("backend-stopped")=>{println!("{}",serde_json::json!({"type":"backend-stopped","generation":message["generation"]}));}
                _=>{}
            },
            Ok(Event::Reply(answer))=>{write(&input,&answer)?;}
            Ok(Event::Preflight(result))=>{result?;preflight_done=true;write(&input,&serde_json::json!({"type":"native-preflight-ready"}))?;}
            Ok(Event::Ended)=>{
                if STOP.load(Ordering::Acquire){break;}
                let status=host.child.try_wait()?;
                return Err(if status.is_some_and(|s|s.success()){"The native backend host ended"}else{"The native backend host failed"}.into());
            }
            Err(mpsc::RecvTimeoutError::Timeout)=>{},
            Err(mpsc::RecvTimeoutError::Disconnected)=>return Err("The native backend channel closed".into()),
        }
    }
    Ok(())
}

#[cfg(test)]
mod tests{
    use super::*;
    #[test]
    fn missing_private_marker_never_starts_a_native_host(){
        let dir=std::env::temp_dir().join(format!("hydor-headless-config-{}",uuid::Uuid::new_v4()));std::fs::create_dir(&dir).unwrap();
        assert!(configuration(&dir.join("missing.json"),true).is_err());
        let file=dir.join("config.json");std::fs::write(&file,r#"{"mode":"managed"}"#).unwrap();assert!(configuration(&file,true).is_err());std::fs::remove_dir_all(dir).unwrap();
    }
}
