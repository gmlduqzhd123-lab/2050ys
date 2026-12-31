// 클릭과 회전을 구분하고 다른 버튼을 함께 놓아도 한 번만 발사한다.
const slop=6
export function mouseGesture29(stopBurst=()=>{}){
 let press=null
 function cancel(){
  if(press?.burst)stopBurst()
  press=null
 }
 function beginBurst(now){
  if(!press||press.turned||press.burst||now-press.at<300)return false
  press.burst=true
  return true
 }
 function start(e){
  if(!press&&e.button===0)press={x:e.clientX,y:e.clientY,at:e.timeStamp,turned:false}
 }
 function move(e){
  if(!press||!(e.buttons&1))return
  const dx=e.clientX-press.x,dy=e.clientY-press.y
  if(!press.turned&&dx*dx+dy*dy<slop*slop)return
  if(press.burst){stopBurst();press.burst=false}
  press.turned=true
  press.x=e.clientX;press.y=e.clientY
  return {dx,dy}
 }
 function release(e){
  if(!press||e.button!==0)return false
  const p=press
  cancel()
  return !p.turned&&!p.burst&&e.timeStamp-p.at<470&&Math.hypot(e.clientX-p.x,e.clientY-p.y)<slop
 }
 return {start,move,release,cancel,beginBurst,held:()=>!!press,turning:()=>!!press?.turned}
}
export function mousePrefs29(o){
 // v28 wrote mouseLook=true for every user, including untouched defaults.
 if(!o.input29){o.mouseLook=false;o.input29=true}
 return o
}
