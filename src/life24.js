import {T,V,box} from './art.js'
import {advance,reverseStride} from './gait.js'
import {steps37} from './locomotion37.js'
const {clamp,damp,smoothstep}=T.MathUtils

// Derive cadence from distance actually covered, including collision and reversal.
export function gait24(p,v,dt){
 const dx=v.x-p.x,dz=v.z-p.z,distance=Math.hypot(dx,dz)
 const turn=Math.atan2(Math.sin(v.yaw-p.yaw),Math.cos(v.yaw-p.yaw))
 Object.assign(p,{x:v.x,z:v.z,yaw:v.yaw})
 steps37(p.ground??={},dx,dz,v.yaw,dt,!Number.isFinite(p.stride))
 if(!(distance<1.2)||!Number.isFinite(p.stride)){
  p.stride=p.twist=p.speed=0;p.reverse=false;return {turn:0,pace:0}
 }
 if(!dt)return {turn:p.twist,pace:p.speed}
 const speed=Math.min(5.1,distance/dt)
 p.speed=damp(p.speed,speed,16,dt)
 if(distance>.0001)p.reverse=reverseStride((dx*Math.sin(v.yaw)-dz*Math.cos(v.yaw))/distance,p.reverse)
 else if(p.speed<.1)p.reverse=false
 p.stride+=advance(distance,clamp((p.speed-2.3)/2,0,1),0)*(p.reverse?-1:1)
 // 갑자기 멈추거나 방향을 바꿔도 머리와 어깨가 한 프레임에 꺾이지 않는다.
 p.twist=damp(p.twist||0,clamp(turn/dt*.18,-1,1),17,dt)
 return {turn:p.twist,pace:p.speed}
}

export function portrait24(base,infected,style){
 const {position:p,color:c}=base.attributes
 if(!c)return
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  if(z>-.024)continue
  const freckles=Math.sin(x*1331+y*804)*Math.cos(z*710-y*631)
  const cheek=Math.exp(-(((Math.abs(x)-.045)/.028)**2+((y-.084)/.024)**2))
  const nose=Math.exp(-((x/.014)**2+((y-.072)/.018)**2))
  const blush=cheek*.55+nose*.42
  const bruised=infected?Math.exp(-(((x-(style%2?.035:-.035))/.027)**2+((y-.093)/.032)**2)):0
  const tone=1+(infected?.105:.04)*freckles
  c.setXYZ(i,c.getX(i)*tone*(1+.12*blush-.21*bruised),c.getY(i)*tone*(1-.056*blush-.46*bruised),c.getZ(i)*tone*(1-.07*blush-.16*bruised))
  p.setZ(i,z+.0032*bruised-.00038*blush*freckles)
 }
}
export function fieldKit(body,head,parts,curve){
 for(const {arm,d} of parts){
  const x=d*.082
  for(let j=0;j<5;j++){
   const i=j*.0025
   curve(head,j%2?0x452b21:0x291b19,[[x*.7,.181,.022],[x,.133,.013+i],[x*1.05,.078,.006+i],[x*.96,.038-i,-.014+i*2],[x*.8,.011-i,-.022+i]],.00072)
  }
  curve(head,0xb07458,[[d*.076,.092,-.007],[d*.087,.099,.002],[d*.087,.071,.004],[d*.079,.061,-.003]],.002)
  // Worn seam edges, compressed fabric underneath the harness and wrist fasteners.
  for(let j=0;j<4;j++){
   const y=.44-j*.008
   curve(body,j%2?0x935e39:0xdfaa69,[[d*.178,y-.036,.095],[d*.134,y,.124],[d*.074,y-.021,.169]],.0025)
  }
  for(let j=0;j<3;j++)curve(arm,j===1?0x8a592e:0xe2ab67,[[d*.052,-.197+j*.019,.058],[d*.095,-.214+j*.018,.018],[d*.071,-.236+j*.017,-.056]],.0035)
  box(arm,0x332d27,d*.102,-.119,.014,.014,.067,.098)
  for(let j=0;j<2;j++)box(arm,0xebe1bd,d*.111,-.098-j*.018,.014,.004,.008,.076)
 }
}

// Solve a two-link reach in world space. The elbow pole stays on the outside.
export function rotateTo(bone,end,target,mix){
 const origin=bone.getWorldPosition(new V())
 const from=end.getWorldPosition(new V()).sub(origin).normalize()
 const to=target.clone().sub(origin).normalize()
 const parent=bone.parent.getWorldQuaternion(new T.Quaternion())
 const q=new T.Quaternion().setFromUnitVectors(from,to)
 q.premultiply(parent.clone().invert()).multiply(parent).multiply(bone.quaternion)
 bone.quaternion.slerp(q,mix)
}
export function takeHold(part,target,mix){
 if(!(mix>0))return
 const {arm,elbow,wrist,d}=part
 const a=arm.getWorldPosition(new V()),b=elbow.getWorldPosition(new V()),c=wrist.getWorldPosition(new V())
 const len=a.distanceTo(b),fore=b.distanceTo(c)
 const axis=target.clone().sub(a),l=clamp(axis.length(),Math.abs(len-fore)+.001,len+fore-.001)
 axis.normalize()
 const along=(l*l+len*len-fore*fore)/(2*l)
 const pole=new V(d*.46,-1,.31).applyQuaternion(arm.parent.getWorldQuaternion(new T.Quaternion()))
 pole.addScaledVector(axis,-pole.dot(axis)).normalize()
 const aim=a.clone().addScaledVector(axis,along).addScaledVector(pole,Math.sqrt(Math.max(0,len*len-along*along)))
 rotateTo(arm,elbow,aim,mix)
 rotateTo(elbow,wrist,target,mix)
 wrist.rotation.x-=.34*mix
 for(const finger of wrist.userData.bend?.digits||[])finger.rotation.z=-d*.61*mix
}

export function weight24(p,state,speed,t,dt){
 if(!p.hero||state.camera||state.talk!=null||state.slide||state.shove)return
 const b=p.blend
 const change=clamp(((b.last24??speed)-speed)/Math.max(.018,dt)*.035,-.48,1)
 b.last24=speed
 const force=b.force24=damp(b.force24||0,change,change>0?21:6,dt)
 const wet=b.damp24=damp(b.damp24||0,state.wet24?1:0,2,dt)
 const look=b.look24=damp(b.look24||0,state.twist||0,9,dt)
 p.waist.position.y-=Math.max(0,force)*.043
 p.body.rotation.x-=.118*force+.054*wet
 p.head.rotation.y-=((state.twist||0)-look)*.26
 p.head.rotation.x+=force*.09-.057*wet
 for(const {arm,d} of p.parts)arm.rotation.z+=d*wet*.042
 if(p.bag){
  p.bag.rotation.x+=force*.18
  p.bag.position.x+=.013*look
 }
 if(state.hurt25){
  p.body.rotation.z+=.08+.06*Math.sin(t*4.8)
  p.body.rotation.x-=.11+.033*Math.cos(t*5)
  p.waist.position.y-=.043*Math.max(0,Math.sin(t*6))
 }
 if(state.stair25>0)for(const {knee,d,ankle} of p.parts){
  const lift=Math.max(0,d*Math.cos(t*7))*Math.min(1,speed*.72)
  knee.rotation.x-=.34*lift;ankle.rotation.x+=.13*lift
 }
 const pick=state.grip
 const reach=state.reach24||(pick?.loot&&pick.distance<1.2&&Number.isFinite(pick.y)?{progress:pick.age/18,target:new V(pick.x+(state.indoor24?517:0),pick.y,pick.z-(state.indoor24?95:0))}:null)
 if(reach){
  const {progress:u,target}=reach
  const w=smoothstep(u,.03,.49)*(1-smoothstep(u,.64,.99))
  p.head.rotation.x-=.28*Math.sin(Math.PI*clamp(u*1.24,0,1))
  p.body.rotation.x-=.32*w
  p.waist.position.y-=.115*w
  takeHold(p.parts[1],target,w)
 }
}
