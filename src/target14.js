import {dist,angle,delta} from './rules.js'
import {segmentLimit} from './clearance.js'

// Keep camera references out of checkpoints. A camera may only be used in its own scene.
const cameras=new WeakMap()
export function rememberCamera(s,project,hand){
 const p=s.room||s
 cameras.set(s,{room:s.room,project,hand,x:p.x,z:p.z,yaw:s.yaw,pitch:s.pitch,body:s.bodyCam})
}
export function targetPoint(s,p,e){
 const d=dist(p,e),offset=Math.abs(delta(angle(e.x-p.x,e.z-p.z),s.yaw))
 if(offset>1.53)return null
 const h=s.crouch?1.16:1.52
 const eye={x:p.x,y:p.y+h,z:p.z}
 const cam=cameras.get(s),live=cam&&cam.room===s.room&&cam.body===s.bodyCam&&dist(p,cam)<.75&&Math.abs(delta(s.yaw,cam.yaw))<.12&&Math.abs(s.pitch-cam.pitch)<.12
 const aim=e.awake===false&&(e.kind===3||e.kind===4)?.65:1.14
 const at={x:e.x,y:e.y+aim,z:e.z}
 let marker
 if(live){
  marker=cam.project(at.x+(s.room?517:0),at.y,at.z-(s.room?95:0))
  if(!marker.inside)return null
 }else if(offset>1.19||Math.abs(Math.atan2(at.y-eye.y,d+(s.bodyCam?0:1.7))-(s.pitch||0))>(s.bodyCam?.64:.49))return null
 if(segmentLimit(s.room,eye,at,.08)<1)return null
 if(live&&cam.hand&&segmentLimit(s.room,cam.hand,at,.067)<1)return null
 return {at,marker,offset}
}
export function rearThreat(s,p,foes){
 let found=3.5,side=0
 for(const e of foes){
  const d=dist(p,e)
  if(e.life===0||d>found||Math.abs(e.y-p.y)>2.6)continue
  const off=delta(angle(e.x-p.x,e.z-p.z),s.yaw)
  if(Math.abs(off)>1.64){found=d;side=off<0?-1:1}
 }
 return side
}
