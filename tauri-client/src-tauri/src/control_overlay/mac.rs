//! Public AppKit panels only: no WebView, scripting bridge, activation or input handling.
use super::{Step,Words};
use objc2::{define_class,msg_send,DefinedClass,MainThreadOnly};
use objc2::rc::Retained;
use objc2::runtime::AnyObject;
use objc2_app_kit::*;
use objc2_foundation::{MainThreadMarker,NSRect,NSPoint,NSSize,NSString,NSDictionary,NSObjectProtocol};
use objc2_quartz_core::CATransaction;
use std::cell::{RefCell,Cell};
#[derive(Clone,Copy)]enum Kind{Edge,Badge,Pointer}
struct Drawing{kind:Kind,text:RefCell<String>,ring:Cell<(f64,f64)>,held:Cell<bool>}
define_class!(
 #[unsafe(super(NSView))]
 #[ivars=Drawing]
 struct HydorControlOverlayView;
 unsafe impl NSObjectProtocol for HydorControlOverlayView{}
 impl HydorControlOverlayView{
  #[unsafe(method(drawRect:))]
  fn draw(&self,_dirty:NSRect){
   let rect=self.bounds();
   NSColor::clearColor().setFill();
   NSRectFillUsingOperation(rect,NSCompositingOperation::Copy);
   match self.ivars().kind{
    Kind::Edge=>{color(0.25,0.61,1.0,0.65).setFill();NSBezierPath::fillRect(rect);},
    Kind::Badge=>{
     color(0.025,0.045,0.08,0.94).setFill();let border=NSBezierPath::bezierPathWithRoundedRect_xRadius_yRadius(rect,10.0,10.0);border.fill();
     draw_text(&self.ivars().text.borrow(),rectangle(12.0,8.0,rect.size.width-24.0,rect.size.height-16.0),13.0);
    },
    Kind::Pointer=>{
     let (x,y)=self.ivars().ring.get();color(0.25,0.7,1.0,0.24).setFill();NSBezierPath::bezierPathWithOvalInRect(rectangle(x-21.0,y-21.0,42.0,42.0)).fill();
     color(0.3,0.8,1.0,0.98).setStroke();let radius=if self.ivars().held.get(){15.0}else{11.0};let circle=NSBezierPath::bezierPathWithOvalInRect(rectangle(x-radius,y-radius,radius*2.0,radius*2.0));circle.setLineWidth(3.0);circle.stroke();
     let text_x=if x+245.0<rect.size.width{x+25.0}else{8.0};draw_text(&self.ivars().text.borrow(),rectangle(text_x,48.0,240.0,36.0),12.0);
    },
   }
  }
 }
);
define_class!(
 #[unsafe(super(NSPanel))]
 #[ivars=()]
 struct HydorControlOverlayPanel;
 unsafe impl NSObjectProtocol for HydorControlOverlayPanel{}
 impl HydorControlOverlayPanel{
  #[unsafe(method(canBecomeKeyWindow))]fn key(&self)->bool{false}
  #[unsafe(method(canBecomeMainWindow))]fn main(&self)->bool{false}
 }
);
fn rectangle(x:f64,y:f64,w:f64,h:f64)->NSRect{NSRect::new(NSPoint::new(x,y),NSSize::new(w,h))}
fn color(r:f64,g:f64,b:f64,a:f64)->Retained<NSColor>{NSColor::colorWithSRGBRed_green_blue_alpha(r,g,b,a)}
fn draw_text(text:&str,rect:NSRect,size:f64){
 let font=NSFont::boldSystemFontOfSize(size);let foreground=color(0.94,0.97,1.0,1.0);
 let values:[&AnyObject;2]=[font.as_ref(),foreground.as_ref()];
 let attributes=NSDictionary::from_slices(&[unsafe{NSFontAttributeName},unsafe{NSForegroundColorAttributeName}],&values);
 // Both attribute values have the AppKit types required by the fixed attribute keys.
 unsafe{NSString::from_str(text).drawInRect_withAttributes(rect,Some(&attributes));}
}
struct Panel{window:Retained<HydorControlOverlayPanel>,view:Retained<HydorControlOverlayView>}
impl Panel{
 fn new(frame:NSRect,kind:Kind,text:String,mtm:MainThreadMarker)->Self{
  let allocated=HydorControlOverlayPanel::alloc(mtm).set_ivars(());
  let window:Retained<HydorControlOverlayPanel>=unsafe{msg_send![super(allocated),initWithContentRect:frame, styleMask:(NSWindowStyleMask::Borderless|NSWindowStyleMask::NonactivatingPanel), backing:NSBackingStoreType::Buffered, defer:false]};
  unsafe{window.setReleasedWhenClosed(false);}
  window.setOpaque(false);window.setBackgroundColor(Some(&NSColor::clearColor()));window.setHasShadow(false);window.setIgnoresMouseEvents(true);window.setHidesOnDeactivate(false);window.setFloatingPanel(true);
  window.setLevel(NSScreenSaverWindowLevel);window.setSharingType(NSWindowSharingType::None);window.setAnimationBehavior(NSWindowAnimationBehavior::None);
  window.setCollectionBehavior(NSWindowCollectionBehavior::CanJoinAllSpaces|NSWindowCollectionBehavior::FullScreenAuxiliary|NSWindowCollectionBehavior::IgnoresCycle|NSWindowCollectionBehavior::Stationary);
  let allocated=HydorControlOverlayView::alloc(mtm).set_ivars(Drawing{kind,text:RefCell::new(text),ring:Cell::new((22.0,22.0)),held:Cell::new(false)});
  let view:Retained<HydorControlOverlayView>=unsafe{msg_send![super(allocated),initWithFrame:rectangle(0.0,0.0,frame.size.width,frame.size.height)]};
  window.setContentView(Some(&view));Self{window,view}
 }
 fn show(&self){self.window.orderFrontRegardless();self.view.setNeedsDisplay(true);self.window.displayIfNeeded();}
 fn text(&self,text:String){self.view.ivars().text.replace(text);self.view.setNeedsDisplay(true);}
}
impl Drop for Panel{fn drop(&mut self){self.window.orderOut(None);self.window.close();}}
#[derive(Default)]struct Assets{screens:Vec<(NSRect,NSRect)>,panels:Vec<Panel>,pointer:Option<Panel>,pointer_wanted:bool,held:bool}
thread_local!{static ASSETS:RefCell<Assets>=RefCell::new(Assets::default());}
fn screens(mtm:MainThreadMarker)->Result<Vec<(NSRect,NSRect)>,String>{
 let screens=NSScreen::screens(mtm);if screens.is_empty()||screens.len()>16{return Err("Native overlay displays unavailable".into());}
 screens.iter().map(|screen|{let frame=screen.frame();let visible=screen.visibleFrame();
  if ![frame.origin.x,frame.origin.y,frame.size.width,frame.size.height,visible.origin.x,visible.origin.y,visible.size.width,visible.size.height].iter().all(|v|v.is_finite())||frame.size.width<1.0||frame.size.height<1.0||frame.size.width>32768.0||frame.size.height>32768.0{return Err("Invalid native overlay display".into());}Ok((frame,visible))
 }).collect()
}
pub fn activate(words:&Words)->Result<(),String>{
 let mtm=MainThreadMarker::new().ok_or("Native overlay requires the main thread")?;let displays=screens(mtm)?;
 ASSETS.with(|state|{let mut assets=state.borrow_mut();
  if assets.screens!=displays||assets.panels.len()!=displays.len()*5{
   *assets=Assets::default();
   for (frame,visible) in &displays{
    let (x,y,w,h)=(frame.origin.x,frame.origin.y,frame.size.width,frame.size.height);let edge=6.0_f64.min(w/2.0).min(h/2.0);
    for rect in [rectangle(x,y,w,edge),rectangle(x,y+h-edge,w,edge),rectangle(x,y,edge,h),rectangle(x+w-edge,y,edge,h)]{assets.panels.push(Panel::new(rect,Kind::Edge,String::new(),mtm));}
    let width=380.0_f64.min(visible.size.width-16.0).max(1.0);assets.panels.push(Panel::new(rectangle(visible.origin.x+(visible.size.width-width)/2.0,visible.origin.y+16.0,width,62.0),Kind::Badge,format!("{}\n{}",words.using,words.esc),mtm));
   }
   assets.pointer=Some(Panel::new(rectangle(0.0,0.0,320.0,90.0),Kind::Pointer,String::new(),mtm));assets.screens=displays;
  }
  for panel in &assets.panels{if matches!(panel.view.ivars().kind,Kind::Badge){panel.text(format!("{}\n{}",words.using,words.esc));}panel.show();}
  if assets.pointer_wanted{if let Some(pointer)=&assets.pointer{pointer.show();}}
 });
 CATransaction::flush();if ready(){Ok(())}else{clear();Err("Native overlay did not become visible".into())}
}
pub fn ready()->bool{
 let Some(mtm)=MainThreadMarker::new()else{return false;};let Ok(displays)=screens(mtm)else{return false;};
 ASSETS.with(|state|{let assets=state.borrow();!assets.panels.is_empty()&&assets.screens==displays&&assets.panels.iter().all(|panel|panel.window.isVisible())})
}
pub fn conceal()->Result<(),String>{
 if MainThreadMarker::new().is_none(){return Err("Native overlay requires the main thread".into());}
 ASSETS.with(|state|{let assets=state.borrow();for panel in assets.panels.iter().chain(assets.pointer.iter()){panel.window.orderOut(None);}});CATransaction::flush();
 if concealed(){Ok(())}else{Err("Native overlay did not hide".into())}
}
pub fn concealed()->bool{MainThreadMarker::new().is_some()&&ASSETS.with(|state|{let assets=state.borrow();!assets.panels.is_empty()&&assets.panels.iter().chain(assets.pointer.iter()).all(|panel|!panel.window.isVisible())})}
pub fn clear(){if MainThreadMarker::new().is_some(){ASSETS.with(|state|{*state.borrow_mut()=Assets::default();});CATransaction::flush();}}
pub fn point(step:&Step,words:&Words){
 let Some(_mtm)=MainThreadMarker::new()else{return;};ASSETS.with(|state|{let mut assets=state.borrow_mut();let Some((first,_))=assets.screens.first()else{return;};
  let cursor=match (step.x,step.y){(Some(x),Some(y))=>NSPoint::new(x,first.origin.y+first.size.height-y),_=>NSEvent::mouseLocation()};
  let Some((frame,_))=assets.screens.iter().find(|(r,_)|cursor.x>=r.origin.x&&cursor.x<r.origin.x+r.size.width&&cursor.y>=r.origin.y&&cursor.y<r.origin.y+r.size.height).copied()else{return;};
  if matches!(step.act.as_str(),"down"|"drag"){assets.held=true;}if step.act=="up"{assets.held=false;}
  let w=320.0_f64.min(frame.size.width);let h=90.0_f64.min(frame.size.height);let x=(cursor.x-22.0).clamp(frame.origin.x,frame.origin.x+frame.size.width-w);let y=(cursor.y-22.0).clamp(frame.origin.y,frame.origin.y+frame.size.height-h);
  if let Some(pointer)=&assets.pointer{pointer.window.setFrame_display(rectangle(x,y,w,h),false);pointer.view.ivars().ring.set((cursor.x-x,cursor.y-y));pointer.view.ivars().held.set(assets.held);pointer.text(if step.label.is_empty(){words.agent.clone()}else{format!("{} · {}",words.agent,step.label)});pointer.show();}
  assets.pointer_wanted=true;
 });
}
