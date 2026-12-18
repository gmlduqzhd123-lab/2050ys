// Use the same phases as surfaceVS in art.js. Boat contacts sample four points.
export function swell24(x,z,t,wet){
 return (.066*Math.sin(.12*x+.27*z+1.76*t)+.044*Math.sin(-.41*x+.13*z+2.05*t))*(wet?1.68:1)
}
export function trim24(v,t,wet,h){
 const x=Math.sin(v.yaw),z=-Math.cos(v.yaw)
 const sample=(a,b)=>swell24(v.x+a*x-b*z,v.z+a*z+b*x,t,wet)
 const fore=sample(h,0),aft=sample(-h,0),port=sample(0,-1),star=sample(0,1)
 return {y:(fore+aft+port+star)*.25,pitch:Math.atan2(fore-aft,h*2),roll:Math.atan2(star-port,2)}
}
export function trail24(history,v,t){
 if(history.length&&(t<history[0].t||Math.hypot(v.x-history[0].x,v.z-history[0].z)>5))history.length=0
 if(!history.length||t-history[0].t>=.05){
  history.unshift({x:v.x,z:v.z,yaw:v.yaw,t})
  if(history.length>36)history.pop()
 }
 return history
}
