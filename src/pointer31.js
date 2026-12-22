// Only an explicit play gesture can capture the mouse. A late browser reply
// must never put the cursor back into gameplay over a menu or a hidden tab.
export function createPointer31(element,enabled,playing,leave,notice,doc=document,clock=()=>performance.now()){
 let pending=false,captured=false,wanted=false,manual=false,first=true,reported=false,closing=false
 const recent=[]
 let deferred=null
 const locked=()=>doc.pointerLockElement===element
 const valid=()=>enabled()&&playing()&&!doc.hidden
 function failure(){
  if(!pending)return
  pending=false
  if(!valid()||!wanted)return
  wanted=false
  if(!reported)notice('마우스 고정이 제한됩니다. 화면 안에서 움직이거나 설정에서 기존형을 선택하세요.')
  reported=true
 }
 function capture(){
  if(!valid())return
  manual=false;wanted=true
  if(pending||locked()||deferred!==null)return
  // Avoid flooding browsers with repeated locks while switching panels.
  // Relative mouse input and firing still work inside the canvas while waiting.
  const now=clock()
  while(recent.length&&now-recent[0]>=6000)recent.shift()
  const delay=recent.length>=3?recent.at(-1)+1550-now:0
  if(delay>0){
   deferred=setTimeout(()=>{deferred=null;if(wanted)capture()},Math.ceil(delay))
   return
  }
  recent.push(now)
  pending=true
  if(typeof element.requestPointerLock!=='function'){failure();return}
  try{element.requestPointerLock()?.catch(failure)}catch{failure()}
 }
 function release(free=false){
  if(deferred!==null){clearTimeout(deferred);deferred=null}
  wanted=false;captured=false;manual=free
  if(locked()){
   // The DOM element can be set a frame before its acquisition event.
   // Invalidate that request immediately when the menu takes over.
   pending=false;closing=true
   doc.exitPointerLock()
  }
 }
 function change(){
  if(locked()){
   pending=closing=false
   if(!wanted||!valid()){release();return}
   captured=true;manual=false;first=true
   return
  }
  if(closing){
   closing=false
   if(wanted&&!pending)capture()
   return
  }
  // A late unlock event must not erase a newer request.
  if(pending)return
  const escaped=captured&&wanted&&valid()
  captured=false
  if(escaped){
   wanted=false;manual=true
   if(doc.hasFocus())leave()
  }
 }
 doc.addEventListener('pointerlockchange',change)
 doc.addEventListener('pointerlockerror',failure)
 // Some drivers send the distance from the menu cursor to the viewport
 // center as the first relative sample. Discard only an implausible warp.
 function accept(dx,dy){
  if(!dx&&!dy)return false
  const warp=first&&Math.hypot(dx,dy)>100
  first=false
  return !warp
 }
 return {locked,capture,release,accept,free:()=>manual,pending:()=>pending}
}
export function pointerDelta31(dx,dy,o,aim){
 const scale=.0047*o.sens*(aim?o.aim31:1)
 return [dx*scale,dy*scale*o.vertical31*(o.invert?-1:1)]
}
