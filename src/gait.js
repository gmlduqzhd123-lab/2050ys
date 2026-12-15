// Distances in metres. Angles are measured from the downward axis, positive forward.
// The support foot travels backwards relative to the pelvis at ground speed.
const period=Math.PI*2,thigh=.435,shin=.394
const saturate=x=>Math.min(1,Math.max(0,x))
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
