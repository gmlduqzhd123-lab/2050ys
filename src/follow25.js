import {clamp,delta} from './rules.js'
import {fixedStep} from './motionFrame.js'
import {reverseStride} from './gait.js'

// Prior profile remains available to explicit classic-mode callers.
export const cameraDefaults={
 autoFollow:true,turnSpeed:100,lookDelay:1.5,combatHold:true,turnBack:true,
 followVehicle:true,steadyView:true,mouseLook:false,sens:1
}
// 후진 시 시점 유지를 끄면 이전 추적 방식을 그대로 쓸 수 있다.
export const retreatScale36=(camera,x,z)=>camera.retreat?.7/Math.max(1,Math.hypot(x,z)):1
export const walkingDefaults30={...cameraDefaults,controls30:'fixed',autoFollow:false,turnBack:false}
export function setMode30(o,mode){
 o.controls30=mode==='classic'||mode==='soft'||mode==='travel'?mode:'fixed'
 o.autoFollow=o.controls30!=='fixed'
 o.turnBack=o.controls30==='classic'
}
// Old versions saved a default fixed flag indistinguishable from a user
// choice. Keep it for old journeys and offer the new view on the new route.
export function initialCamera33(o,hasPrefs){
 walkingPrefs30(o)
 if(!hasPrefs&&!o.reduced)setMode30(o,'travel')
 return o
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
 let manualInput,turnSign,airborne
 const camera={reset,plan,advance,manual,heading:0,backing:false,active:false}
 function reset(){
  owner=null;axis=null;age=delay=blend=frames=0;camera.basis=null
  manualInput=airborne=false;turnSign=1
  locked=strafe=camera.face39=camera.retreat=false;camera.active=camera.backing=camera.looking=camera.reverse=false;camera.side=0
 }
 function manual(){
  manualInput=true
  delay=Math.round(opts.lookDelay/fixedStep)
  blend=frames=0
 }
 // Use the camera angle *at the beginning* of a gesture. Feeding a later
 // yaw back into a held direction would walk a circle. Ignore stick noise
 // near the south pole and coalesce staggered keys into one diagonal.
 function travel33(eye,x,z,lock,freeze,stick){
  const yaw=eye.yaw,n=Math.hypot(x,z)
  let angle=Math.atan2(x,z)
  if(stick&&Math.abs(angle)>pi-.105)angle=pi
  const change=axis==null||Math.abs(delta(angle,axis))>(stick?.066:.0001)
  const moving=n>.11
  const look=manualInput||freeze
  const aim=lock||freeze
  if(delay>0)delay--
  if(!moving){
   age=blend=frames=0;axis=null;reference=yaw
  }else{
   if(axis==null||look||aim||strafe||change&&!stick&&age>=4)reference=yaw
   if(axis==null||change&&!stick||aim||strafe)age=0
   if(change||aim||look)axis=angle
   age++
  }
  camera.heading=reference+(moving?axis:0)
  camera.basis=reference
  camera.active=moving&&!aim
  camera.looking=!!(look||delay)
  camera.backing=!!aim
  camera.reverse=!!(moving&&aim&&reverseStride(Math.cos(angle),camera.reverse))
  camera.side=moving&&aim?Math.sin(angle)*(camera.reverse?-1:1):0
  locked=!moving||aim||look||delay>0||age<3
  if(locked)frames=blend=0
  manualInput=false;strafe=aim
  return camera.heading
 }
 function plan(s,x,z,lock=false,freeze=false,stick=false){
  const d=s.harbor23,place=d||s.room,eye=d||s
  if(owner!==s||place!==origin||seat!==d?.seat){
   reset();owner=s;origin=place;seat=d?.seat
  }
  camera.face39=false
  // 조준이나 전투 잠금이 풀려도 뒤로 누른 동안에는 회전 곡선을 다시 시작하지 않는다.
  // 옆으로 돌던 도중에도 최초 후진 방향은 현재 화면에 상대적이다.
  if(opts.backstep36&&!eye.air29&&!eye.jump25){
   const n=Math.hypot(x,z)
   const retreat=n>.11&&z< -n*(stick?(camera.retreat?.10:.23):.001)
   if(retreat){
    axis=null;age=blend=frames=0;locked=true;airborne=false
    camera.retreat=camera.backing=camera.reverse=true
    camera.active=false;camera.looking=!!(manualInput||freeze||delay)
    camera.basis=reference=eye.yaw
    camera.side=-x/n
    camera.heading=eye.yaw+Math.atan2(x,z)
    if(delay>0)delay--
    manualInput=strafe=false
    return camera.heading
   }
   camera.retreat=false
  }
  if(opts.controls30==='travel'){
   if(eye.air29||eye.jump25){
    if(!airborne){
     airborne=true;locked=true;frames=blend=0
     if(axis==null&&!camera.retreat){
      camera.basis=eye.yaw
      camera.heading=eye.yaw+Math.atan2(x,z)
      camera.active=Math.hypot(x,z)>.11&&!lock
     }
    }
    return camera.heading
   }
   airborne=false
   return travel33(eye,x,z,lock,freeze,stick)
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
  // 화면 안정형은 시점과 이동 기준을 유지하고, 몸만 이동 방향을 향한다.
  camera.face39=!!(opts.stable39&&moving&&!lock&&!freeze&&!camera.reverse&&!eye.air29&&!eye.jump25)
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
  const travel=opts.controls30==='travel'
  let angle=delta(camera.heading,eye.yaw)
  // South can be represented as either -π or +π. Commit to one shoulder.
  if(travel&&Math.abs(angle)>pi-.04)angle=turnSign*Math.abs(angle)
  if(Math.abs(angle)<.00001){frames=blend=0;return}
  if(!frames||Math.abs(delta(camera.heading,from+arc))>.20){
   from=eye.yaw;arc=angle;blend=0
   turnSign=Math.sign(angle)||turnSign
   const time=travel?.06+.773*Math.abs(arc)/pi:duration(Math.abs(arc))
   frames=Math.max(4,Math.round(time*100/opts.turnSpeed/fixedStep))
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
export function chaseYaw(current,v,dt,sea,assist,fast=0){
 const lead=assist?clamp(v.v/(sea?8:10),0,1)*v.steer*(sea?.13:.23):0
 const gap=delta(v.yaw+lead*.62*(1-fast),current)
 const cap=(sea?1.54:2.22)*(1-.23*fast)*dt
 return current+clamp(gap*(1-Math.exp(-(sea?6:8)*(1-.24*fast)*dt)),-cap,cap)
}
