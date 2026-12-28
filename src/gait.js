// Distances in metres. Angles are measured from the downward axis, positive forward.
// The support foot travels backwards relative to the pelvis at ground speed.
const period=Math.PI*2,thigh=.435,shin=.394
const saturate=x=>Math.min(1,Math.max(0,x))
// Keep a nearly sideways step in one phase while the thumb crosses the
// boundary. Use a stronger backwards component to enter than to stay in it.
export function reverseStride(forward,previous){
 return forward<(previous?-.20:-.35)
}
// 발이 바뀌는 순간 두 다리의 지면 보정이 골반으로 한꺼번에 전해지지 않게 한다.
// 뼈대에만 적용한다. 계단이나 착지에서는 첫 표본으로 다시 시작한다.
export function settleHips36(blend,goal,dt,moving){
 if(!moving||!(dt>0&&dt<=.1)||!(Math.abs(goal-blend.hip36)<.13)){
  blend.hip36=blend.buffer36=goal
  return goal
 }
 const a=1-Math.exp(-34*dt)
 blend.buffer36+=(goal-blend.buffer36)*a
 blend.hip36+=(blend.buffer36-blend.hip36)*a
 return blend.hip36=Math.max(goal-.042,Math.min(goal+.027,blend.hip36))
}
export function strideLength(running,crouching){
 return (1.48+running*.94)*(1-.34*crouching)
}
export function advance(distance,running,crouching){
 return distance*period/strideLength(running,crouching)
}
export function support(phase,side,running,crouching){
 let center=.24+.21*running,half=.24-.107*running
 let u=phase/period+(side>0?.5:0)-center
 u-=Math.floor(u+.5)
 let w=saturate((half+.06-Math.abs(u))/.095)
 return {weight:w*w*(3-2*w),forward:-u*strideLength(running,crouching)}
}
// One odometer for rendered footsteps and audio, including slow ramps and reversals.
const strides=new WeakMap()
export const footPhase=s=>strides.get(s)?.phase
export function contactStep(s,speed){
 const run=s.crouch?0:saturate((speed-2.3)/2), room=s.room||null
 let sample=strides.get(s)
 if(!sample||sample.room!==room){sample={room,phase:0};strides.set(s,sample)}
 const prior=sample.phase
 sample.phase+=(s.backstep?-1:1)*advance(speed/30,run,+!!s.crouch)
 const contact=(.24+.21*run-(.24-.107*run))*period
 return Math.floor((prior-contact)/Math.PI)!==Math.floor((sample.phase-contact)/Math.PI)
}
export function solveLeg(forward,drop){
 let length=Math.max(.05,Math.min(Math.hypot(forward,drop),thigh+shin-.0005))
 let knee=-Math.acos((length*length-thigh*thigh-shin*shin)/(2*thigh*shin))
 let hip=Math.atan2(forward,drop)-Math.atan2(shin*Math.sin(knee),thigh+shin*Math.cos(knee))
 return {hip,knee}
}

// Solve in the sagittal plane for a fixed palm as the body passes the rail.
export function supportArm(forward,drop){
 const upper=.302,fore=.262
 const r=Math.max(.095,Math.min(.563,Math.hypot(forward,drop)))
 const elbow=Math.acos((r*r-upper*upper-fore*fore)/(2*upper*fore))
 const shoulder=Math.atan2(forward,drop)-Math.atan2(fore*Math.sin(elbow),upper+fore*Math.cos(elbow))
 return {shoulder,elbow,palm:Math.PI*.5-shoulder-elbow}
}
