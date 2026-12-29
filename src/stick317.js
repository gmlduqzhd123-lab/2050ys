import {stickVector} from './follow25.js'

// Only the finger that started the stick can steer or release it. Sample at
// the simulation rate, independent of how often the phone sends pointermove.
export function movementStick(){
 let owner=null,goal={x:0,z:0}
 const pad={x:0,z:0,running:false,begin,move,release,tick}
 function begin(id){
  if(owner!==null)return false
  owner=id
  return true
 }
 function move(id,x,z){
  if(id!==owner)return
  const prev=goal,last=Math.hypot(goal.x,goal.z)
  goal=stickVector(x,z,!!last)
  let strength=Math.hypot(goal.x,goal.z)
  // Ignore roughly two pixels of radial wobble, but keep changes of direction.
  if(last&&strength&&strength<1&&Math.abs(strength-last)<.06){
   goal.x*=last/strength;goal.z*=last/strength;strength=last
  }
  // 방향을 유지할 때 손끝 떨림은 직전에 채택한 방향에서만 잰다.
  // 여러 번 조금씩 돌린 입력은 누적되고, 반대쪽으로 꺾으면 즉시 바뀐다.
  if(last&&strength&&prev.x*goal.x+prev.z*goal.z>.99955*last*strength){
   goal.x=prev.x*strength/last;goal.z=prev.z*strength/last
  }
  pad.running=strength>(pad.running?.74:.84)
  if(!strength||!(pad.x||pad.z)){
   pad.x=goal.x;pad.z=goal.z
  }
  return goal
 }
 function tick(){
  if(owner===null)return
  // No drift at rest and no delay on the first input or a deliberate reversal.
  const gain=goal.x*pad.x+goal.z*pad.z<0?1:.62
  pad.x+=(goal.x-pad.x)*gain;pad.z+=(goal.z-pad.z)*gain
 }
 function release(id=owner){
  if(id!==owner)return false
  owner=null;pad.x=pad.z=goal.x=goal.z=0;pad.running=false
  return true
 }
 return pad
}

// A continuous speed curve avoids switching between two animations at the
// edge of the run zone. The label alone uses separate on/off thresholds.
export function strideSpeed(size,walking,running){
 const t=Math.max(0,Math.min(1,(size-.68)/.31))
 return (walking+(running-walking)*t*t*(3-2*t))*Math.min(1,size*1.35)
}

export function bindJump(button,press){
 // Browsers do not reliably emit click for a second finger. Retain zero-detail
 // clicks for keyboard and assistive technology, and never repeat on release.
 button.addEventListener('pointerdown',e=>{
  if(e.button!==0||button.disabled)return
  e.preventDefault()
  press()
 })
 button.addEventListener('click',e=>{if(e.detail)e.stopPropagation()})
}
