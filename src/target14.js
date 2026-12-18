import {regionsAt,snap22,aimDirection,covered22} from './hits22.js'
import {across22} from './crowd22.js'
import {ranged} from './gear19.js'
import {line18} from './district18.js'
import {impactPoint} from './combat17.js'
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
 const shape=live&&regionsAt(s,e)
 const pose=shape&&snap22(eye,aimDirection(s),shape,d+1)
 const {zone,at,side}=pose||impactPoint(s,p,e,d)
 if(s.room?.front&&!across22(s.expedition18,eye,at))return null
 if(pose&&covered22(s,e,eye,at))return null
 let marker
 if(live){
  marker=cam.project(at.x+(s.room?517:0),at.y,at.z-(s.room?95:0))
  if(!marker.inside)return null
 }else if(offset>1.19||Math.abs(Math.atan2(at.y-eye.y,d+(s.bodyCam?0:1.7))-(s.pitch||0))>(s.bodyCam?.64:.49))return null
 if(segmentLimit(s.room,eye,at,.08)<1)return null
 if(live&&cam.hand&&segmentLimit(s.room,cam.hand,at,.067)<1)return null
 let cover=1
 if(ranged(s.loadout?.selected)){
  const yaw=s.yaw,origin=live&&cam.hand||eye
  const muzzle={x:origin.x+.39*Math.sin(yaw),y:origin.y+.036,z:origin.z-.39*Math.cos(yaw)}
  const clear=(a,b)=>segmentLimit(s.room,a,b,.04)>=1&&(!s.room?.front||line18(s.room.field,a,b,.04))
  if(!clear(origin,muzzle)||!clear(muzzle,at)||s.room?.front&&!across22(s.expedition18,origin,at)||pose&&covered22(s,e,muzzle,at))return null
  if(s.loadout.selected===9){
   let samples=1
   const spread=Math.min(.48,.08+.054*d)
   for(let i=0;i<8;i++){
    const x=spread*Math.cos(i*Math.PI/4)
    const pellet={x:at.x+x*Math.cos(yaw),y:at.y+spread*Math.sin(i*Math.PI/4),z:at.z+x*Math.sin(yaw)}
    if(clear(muzzle,pellet)&&(!s.room?.front||across22(s.expedition18,muzzle,pellet))&&!(pose&&covered22(s,e,muzzle,pellet)))samples++
   }
   cover=samples/9
  }
 }
 return {at,marker,offset,zone,cover,side}
}
export function muzzleBlocked(s,p){
 const cam=cameras.get(s)
 if(!cam?.hand||cam.room!==s.room||cam.body!==s.bodyCam||dist(cam,p)>.75||Math.abs(delta(cam.yaw,s.yaw))>.12)return false
 const eye={x:p.x,y:p.y+(s.crouch?1.16:1.52),z:p.z},hand=cam.hand
 const tip={x:hand.x+.39*Math.sin(s.yaw),y:hand.y+.036,z:hand.z-.39*Math.cos(s.yaw)}
 return segmentLimit(s.room,eye,hand,.04)<1||segmentLimit(s.room,hand,tip,.04)<1||
   !!s.room?.front&&(!line18(s.room.field,hand,tip,.04)||!across22(s.expedition18,eye,tip))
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
