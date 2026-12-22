import {clamp,delta} from './rules.js'
import {fixedStep} from './motionFrame.js'
import {reverseStride} from './gait.js'

// Prior profile remains available to explicit classic-mode callers.
export const cameraDefaults={
 autoFollow:true,turnSpeed:100,lookDelay:1.5,combatHold:true,turnBack:true,
 followVehicle:true,steadyView:true,mouseLook:false,sens:1
}
export const walkingDefaults30={...cameraDefaults,controls30:'fixed',autoFollow:false,turnBack:false}
export function setMode30(o,mode){
 o.controls30=mode==='classic'||mode==='soft'?mode:'fixed'
 o.autoFollow=o.controls30!=='fixed'
 o.turnBack=o.controls30==='classic'
}
export function walkingPrefs30(o){
 // v29 saved autoFollow, turnBack and radioStop even when nobody chose them.
 if(!o.controls30){
  setMode30(o,'fixed')
  o.radioStop=false
 }else{
  o.autoFollow=o.controls30!=='fixed'
  if(o.controls30!=='classic')o.turnBack=false
 }
 return o
}
const pi=Math.PI
const duration=a=>a<=pi/2?.1+.3*a/(pi/2):.4+.25*(a-pi/2)/(pi/2)

// Navigation owns a world-space heading for each held direction. Updating
// the camera must never rotate that heading again on the next simulation tick.
export function travelCamera(opts){
 let owner,origin,seat,axis,reference,age,delay,blend,from,arc,frames,locked,strafe
 const camera={reset,plan,advance,manual,heading:0,backing:false,active:false}
 function reset(){
  owner=null;axis=null;age=delay=blend=frames=0;camera.basis=null
  locked=strafe=false;camera.active=camera.backing=camera.looking=camera.reverse=false;camera.side=0
 }
 function manual(){
  delay=Math.round(opts.lookDelay/fixedStep)
  blend=frames=0
 }
 function plan(s,x,z,lock=false,freeze=false,stick=false){
  const d=s.harbor23,place=d||s.room,eye=d||s
  if(owner!==s||place!==origin||seat!==d?.seat){
   reset();owner=s;origin=place;seat=d?.seat
  }
  const yaw=eye.yaw,offset=Math.atan2(x,z)
  const fixed=opts.controls30==='fixed',soft=opts.controls30==='soft'
  const enabled=opts.autoFollow&&!fixed&&!lock
  const moving=Math.hypot(x,z)>.11
  const changed=axis==null||Math.abs(delta(offset,axis))>(stick?.046:.0001)
  if(!moving||fixed||!opts.autoFollow){
   axis=null;age=blend=frames=0
   camera.heading=yaw+offset
  }else{
   if(changed){
    // Coalesce staggered key presses into one diagonal. Keep a continuous
    // thumbstick gesture in its original frame even as the camera turns.
    // A shot must not apply an already held turn a second time.
    // A fresh direction while aiming is relative to the sight.
    strafe=lock
    if(lock||axis==null||(!stick&&age>=4))reference=yaw
    if(axis==null||!stick||Math.abs(delta(offset,axis))>.29)age=0
    axis=offset
   }
   if(!lock)strafe=false
   if(strafe)reference=yaw
   age=lock?0:age+1
   camera.heading=reference+axis
  }
  if(moving||camera.basis==null)camera.basis=axis==null?yaw:reference
  const retreat=enabled&&moving&&Math.abs(axis)>pi*.91&&(!opts.turnBack||age<12)
  camera.backing=!!(fixed||soft||lock||retreat)
  const relative=camera.heading-yaw
  const forward=Math.cos(relative)
  camera.reverse=moving&&camera.backing&&(stick?reverseStride(forward,camera.reverse):forward<-.28)
  camera.side=moving&&camera.backing?Math.sin(relative)*(camera.reverse?-1:1):0
  camera.looking=delay>0||freeze
  // Soft follow keeps a straight path in world space. Never turn to
  // follow a retreat, or turn a stationary player against an obstruction.
  locked=freeze||!enabled||!moving||retreat||delay>0||
   (soft?age<=36||Math.abs(axis)>pi*.501:age<4)
  if(delay>0)delay--
  if(locked)blend=frames=0
  camera.active=!!(moving&&enabled)
  return camera.heading
 }
 // Resolve an intentional turn even when a wall blocks translation.
 // Releasing the direction or suspending control still stops it immediately.
 function advance(eye,canTurn=true){
  if(locked||!canTurn){blend=frames=0;return}
  if(opts.controls30==='soft'){
   const target=reference+clamp(axis*.5,-pi/6,pi/6)
   const limit=.60*fixedStep*opts.turnSpeed/100
   const gap=delta(target,eye.yaw)
   if(Math.abs(gap)>.00001)eye.yaw+=clamp(gap*.092,-limit,limit)
   return
  }
  const angle=delta(camera.heading,eye.yaw)
  if(Math.abs(angle)<.00001){frames=blend=0;return}
  if(!frames||Math.abs(delta(camera.heading,from+arc))>.20){
   from=eye.yaw;arc=angle;blend=0
   frames=Math.max(4,Math.round(duration(Math.abs(arc))*100/opts.turnSpeed/fixedStep))
  }
  const u=Math.min(1,++blend/frames)
  const goal=from+(arc+delta(camera.heading,from+arc))*u*u*(3-2*u)
  eye.yaw+=clamp(delta(goal,eye.yaw),-.36,.36)
  if(u===1)frames=blend=0
 }
 reset()
 return camera
}

// The stick stays at rest until it clears the inner circle. A smaller
// release threshold prevents a thumb wobble from starting a second turn.
export function stickVector(x,z,held){
 const n=Math.hypot(x,z)
 if(n<(held?.12:.18))return {x:0,z:0}
 const scale=clamp((n-.08)/.92,0,1)/n
 return {x:x*scale,z:z*scale}
}

// Follow the physical hull, never feed this visual lead into steering.
export function chaseYaw(current,v,dt,sea,assist){
 const lead=assist?clamp(v.v/(sea?8:10),0,1)*v.steer*(sea?.13:.23):0
 const gap=delta(v.yaw+lead*.62,current)
 const cap=(sea?1.54:2.22)*dt
 return current+clamp(gap*(1-Math.exp(-(sea?6:8)*dt)),-cap,cap)
}
