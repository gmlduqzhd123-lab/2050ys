// Edge events from a second mouse button may arrive as pointermove.
// One left-button gesture can either fire or turn, never both.
export function mouseGesture29(){
 let press=null
 function start(e){
  if(!press&&e.button===0)press={x:e.clientX,y:e.clientY,at:e.timeStamp,turned:false}
 }
 function move(e){
  if(!press||!(e.buttons&1))return
  const dx=e.clientX-press.x,dy=e.clientY-press.y
  if(!press.turned&&dx*dx+dy*dy<36)return
  press.turned=true
  press.x=e.clientX;press.y=e.clientY
  return {dx,dy}
 }
 function release(e){
  if(!press||e.button!==0)return false
  const p=press
  press=null
  return !p.turned&&e.timeStamp-p.at<470&&Math.hypot(e.clientX-p.x,e.clientY-p.y)<6
 }
 return {start,move,release,held:()=>!!press,cancel:()=>{press=null}}
}
export function mousePrefs29(o){
 // v28 wrote mouseLook=true for every user, including untouched defaults.
 if(!o.input29){o.mouseLook=false;o.input29=true}
 return o
}
