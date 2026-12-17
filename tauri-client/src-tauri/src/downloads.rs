//! Downloads made by the app UI. Browser tabs keep the backend's existing CDP download pipeline.
use std::path::{Path,PathBuf};
use tauri::{Manager,Webview};
use tauri::webview::DownloadEvent;
struct Downloads{scratch:bool,directory:Option<PathBuf>}
pub fn install(app:&mut tauri::App,scratch:bool)->Result<(),String>{
 let directory=if scratch{
  let state=app.try_state::<std::sync::Mutex<crate::ManagedHost>>().ok_or("No scratch host for downloads")?;
  let host=state.lock().map_err(|_|"Scratch host unavailable")?;
  let data=host.scratch_data.as_ref().ok_or("No scratch data for downloads")?.canonicalize().map_err(|_|"Invalid scratch download data")?;
  let temporary=Path::new("/tmp").canonicalize().map_err(|_|"Temporary storage unavailable")?;
  if !data.starts_with(&temporary){return Err("Scratch downloads require temporary storage".into());}
  let directory=data.join("native-downloads");
  // A fixture never follows an existing symlink or uses the real Downloads folder.
  let mut builder=std::fs::DirBuilder::new();
  #[cfg(unix)] {use std::os::unix::fs::DirBuilderExt;builder.mode(0o700);}
  if let Err(error)=builder.create(&directory){if error.kind()!=std::io::ErrorKind::AlreadyExists{return Err("Scratch download directory unavailable".into());}}
  let metadata=std::fs::symlink_metadata(&directory).map_err(|_|"Scratch download directory unavailable")?;
  if !metadata.is_dir()||metadata.file_type().is_symlink()||directory.canonicalize().ok().as_ref()!=Some(&directory){return Err("Scratch download directory must be an owned directory".into());}
  Some(directory)
 }else{None};
 app.manage(Downloads{scratch,directory});Ok(())
}
fn suggested_name(path:&Path)->String{
 let text=path.file_name().and_then(|name|name.to_str()).unwrap_or("download");
 let text:String=text.chars().filter(|c|!c.is_control()&&!matches!(c,'/'|'\\'|':'|'\u{202a}'..='\u{202e}'|'\u{2066}'..='\u{2069}')).take(160).collect();
 if text.trim().is_empty()||text.starts_with('.') {"download".into()}else{text}
}
fn same_source(url:&tauri::Url,origin:&str)->bool{
 matches!(url.scheme(),"http"|"https"|"blob")&&url.origin().ascii_serialization()==origin&&url.username().is_empty()&&url.password().is_none()
}
// WebKit requires a new destination. Never delete an existing file to make room.
fn new_destination(selected:&Path)->Option<PathBuf>{
 if !selected.is_absolute()||std::fs::symlink_metadata(selected).is_ok(){return None;}
 let parent=selected.parent()?.canonicalize().ok()?;
 if !parent.is_dir(){return None;}
 Some(parent.join(selected.file_name()?))
}
pub fn event(webview:Webview,event:DownloadEvent<'_>)->bool{
 let DownloadEvent::Requested{url,destination}=event else{return true;};
 let app=webview.app_handle();
 let Some(window)=app.get_webview_window("hydor")else{return false;};
 if webview.label()!="hydor"||!crate::desktop_bridge::authorized(&window){return false;}
 let Ok(page)=window.url()else{return false;};
 if !same_source(&url,&page.origin().ascii_serialization()){return false;}
 let Some(state)=app.try_state::<Downloads>()else{return false;};
 let name=suggested_name(destination);
 if state.scratch{
  let Some(directory)=state.directory.as_ref()else{return false;};
  let Ok(metadata)=std::fs::symlink_metadata(directory)else{return false;};
  if !metadata.is_dir()||metadata.file_type().is_symlink(){return false;}
  *destination=directory.join(format!("{}-{name}",uuid::Uuid::new_v4()));
  return !destination.exists();
 }
 #[cfg(target_os="macos")]{
  let Some(selected)=rfd::FileDialog::new().set_parent(&window).set_title("Save download").set_file_name(&name).save_file()else{return false;};
  let Some(selected)=new_destination(&selected)else{return false;};
  *destination=selected;true
 }
 #[cfg(not(target_os="macos"))]{let _=name;false}
}
#[cfg(test)]mod tests{
 use super::*;
 #[test]fn names_are_suggestions_not_paths_or_hidden_configuration_files(){
  assert_eq!(suggested_name(Path::new("/remote/example.txt")),"example.txt");
  assert_eq!(suggested_name(Path::new(".bashrc")),"download");
  assert_eq!(suggested_name(Path::new("evil\\name\n.txt")),"evilname.txt");
  assert_eq!(suggested_name(Path::new("file\u{202e}txt.exe")),"filetxt.exe");
  assert_eq!(suggested_name(Path::new(&"a".repeat(1000))).len(),160);
 }
 #[test]fn save_targets_must_be_new_absolute_files_in_an_existing_directory(){
  let directory=std::env::temp_dir().join(format!("hydor-download-target-{}",uuid::Uuid::new_v4()));std::fs::create_dir(&directory).unwrap();
  let target=directory.join("generated.txt");assert_eq!(new_destination(&target),Some(directory.canonicalize().unwrap().join("generated.txt")));
  std::fs::write(&target,b"Keep this generated file").unwrap();assert!(new_destination(&target).is_none());assert_eq!(std::fs::read(&target).unwrap(),b"Keep this generated file");
  assert!(new_destination(Path::new("relative.txt")).is_none());assert!(new_destination(&directory.join("missing/child.txt")).is_none());
  #[cfg(unix)]{let link=directory.join("link.txt");std::os::unix::fs::symlink(&target,&link).unwrap();assert!(new_destination(&link).is_none());}
  std::fs::remove_dir_all(directory).unwrap();
 }
 #[test]fn only_owned_web_or_blob_download_sources_are_eligible(){
  let origin="http://127.0.0.1:12345";
  for url in ["http://127.0.0.1:12345/api/export","blob:http://127.0.0.1:12345/123"]{assert!(same_source(&tauri::Url::parse(url).unwrap(),origin));}
  for url in ["http://127.0.0.1:54321/file","https://foreign.invalid/file","file:///tmp/file","data:text/plain,generated","http://user@127.0.0.1:12345/file"]{assert!(!same_source(&tauri::Url::parse(url).unwrap(),origin));}
 }
}
