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
 function move(id,x,z,steady=false){
  if(id!==owner)return
  const prev=goal,last=Math.hypot(goal.x,goal.z)
  goal=stickVector(x,z,!!last)
  let strength=Math.hypot(goal.x,goal.z)
  // 안정형의 전진·후진 축만 보호한다. 반경(속도)은 유지하고, 작은 보정과
  // 의도한 대각선 사이를 연속적으로 연결해 경계에서 방향이 튀지 않게 한다.
  if(steady&&strength&&Math.abs(goal.x)<strength*.26){
   const t=Math.max(0,(Math.abs(goal.x)/strength-.13)/.13)
   goal.x*=t*t*(3-2*t)
   goal.z=Math.sign(goal.z)*Math.sqrt(strength*strength-goal.x*goal.x)
  }
  // Ignore roughly two pixels of radial wobble, but keep changes of direction.
  const margin=steady&&last>.66&&last<.92?.074:.06
  if(last&&strength&&strength<1&&Math.abs(strength-last)<margin){
   goal.x*=last/strength;goal.z*=last/strength;strength=last
  }
  // 저속에서만 손끝의 작은 각도 변화를 더 걸러 낸다. 직전 채택 방향을
  // 기준으로 하므로 천천히 돌리는 입력은 누적된다.
  const alignment=strength<.3?.995:.99955
  if(last&&strength&&prev.x*goal.x+prev.z*goal.z>alignment*last*strength){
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
  const fine=goal.x*goal.x+goal.z*goal.z<.09&&pad.x*pad.x+pad.z*pad.z<.09
  const dot=goal.x*pad.x+goal.z*pad.z
  const gain=dot<0?1:fine?.42:dot>.44&&dot<.87?.52:.62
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
