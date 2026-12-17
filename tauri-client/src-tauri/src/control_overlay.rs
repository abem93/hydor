//! Human-visible native controls. Scratch mode never calls AppKit or reads the screen/pointer.
#[cfg(target_os="macos")]mod mac;
use serde_json::Value;
#[derive(Clone,Debug,PartialEq)]pub struct Words{pub using:String,pub esc:String,pub agent:String}
fn text(value:&Value,field:&str,default:&str,max:usize)->String{value[field].as_str().unwrap_or(default).chars().filter(|c|!c.is_control()).take(max).collect()}
impl Words{pub fn read(value:&Value)->Self{Self{using:text(value,"using","An agent is using your Mac",120),esc:text(value,"esc","Press Esc to stop",80),agent:text(value,"agent","Agent",32)}}}
#[derive(Clone,Debug)]pub struct Step{pub at:u64,pub act:String,pub x:Option<f64>,pub y:Option<f64>,pub ms:u64,pub label:String}
pub fn steps(value:&Value)->Option<Vec<Step>>{
 let list=value.as_array()?;if list.len()>40{return None;}
 list.iter().map(|value|{
  let at=value["at"].as_u64().filter(|at|*at<=120000)?;let act=value["act"].as_str()?;
  if !["move","click","double","triple","right","middle","down","up","drag","scroll","type","key"].contains(&act){return None;}
  let point=|field:&str|->Option<Option<f64>>{if value.get(field).is_none(){return Some(None);}Some(Some(value[field].as_f64().filter(|n|n.is_finite()&&n.abs()<=1000000.0)?))};
  let (x,y)=(point("x")?,point("y")?);if x.is_some()!=y.is_some(){return None;}
  let ms=match value.get("ms"){None=>0,Some(v)=>v.as_u64().filter(|ms|*ms<=10000)?};
  let label=match act{"type"=>text(value,"text","",80),"key"=>text(value,"keys","",80),"scroll"=>format!("Scroll {}",text(value,"dir","",8)),_=>String::new()};
  Some(Step{at,act:act.into(),x,y,ms,label})
 }).collect()
}
pub struct Overlay{fixture:bool,active:bool,veiled:bool,words:Words}
impl Overlay{
 pub fn new(fixture:bool)->Self{Self{fixture,active:false,veiled:false,words:Words::read(&Value::Null)}}
 pub fn activate(&mut self,words:Words)->Result<(),String>{
  if !self.fixture{
   #[cfg(target_os="macos")]mac::activate(&words)?;
   #[cfg(not(target_os="macos"))]return Err("Native overlay unavailable".into());
  }
  self.words=words;self.active=true;self.veiled=false;Ok(())
 }
 pub fn refresh(&mut self)->Result<(),String>{if !self.active||self.veiled{return Err("Native overlay is not visible".into());}self.activate(self.words.clone())}
 pub fn ready(&self)->bool{self.active&&!self.veiled&&(self.fixture||{
  #[cfg(target_os="macos")]{mac::ready()}
  #[cfg(not(target_os="macos"))]{false}
 })}
 pub fn conceal(&mut self)->Result<(),String>{
  if !self.active{return Err("No active native overlay".into());}
  if !self.fixture{
   #[cfg(target_os="macos")]mac::conceal()?;
   #[cfg(not(target_os="macos"))]return Err("Native overlay unavailable".into());
  }
  self.veiled=true;Ok(())
 }
 pub fn concealed(&self)->bool{self.active&&self.veiled&&(self.fixture||{
  #[cfg(target_os="macos")]{mac::concealed()}
  #[cfg(not(target_os="macos"))]{false}
 })}
 pub fn restore(&mut self)->Result<(),String>{if !self.active{return Err("No active native overlay".into());}self.activate(self.words.clone())}
 pub fn point(&mut self,step:&Step){if !self.ready(){return;}if !self.fixture{
  #[cfg(target_os="macos")]mac::point(step,&self.words);
 }}
 pub fn clear(&mut self){if !self.fixture{
  #[cfg(target_os="macos")]mac::clear();
 }self.active=false;self.veiled=false;}
}
#[cfg(test)]mod tests{
 use super::*;use serde_json::json;
 #[test]fn fixture_lifecycle_has_no_native_surface_or_input_side_effect(){let mut overlay=Overlay::new(true);assert!(!overlay.ready());assert!(overlay.conceal().is_err());overlay.activate(Words::read(&Value::Null)).unwrap();assert!(overlay.ready());overlay.conceal().unwrap();assert!(overlay.concealed()&&!overlay.ready());overlay.restore().unwrap();assert!(overlay.ready());overlay.clear();assert!(!overlay.ready()&&!overlay.concealed());assert!(overlay.restore().is_err());}
 #[test]fn private_timeline_and_words_are_bounded(){assert!(steps(&json!([{"at":0,"act":"click","x":2,"y":3}])).is_some());for value in [json!([{"at":120001,"act":"click"}]),json!([{"at":0,"act":"shell"}]),json!([{"at":0,"act":"click","x":2}]),json!([{"at":0,"act":"move","ms":10001}])]{assert!(steps(&value).is_none());}assert_eq!(Words::read(&json!({"agent":"a".repeat(1000)})).agent.len(),32);}
}
