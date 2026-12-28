import {line18} from './district18.js'
import {segmentLimit} from './clearance.js'
import {clearAcross} from './fieldSense.js'
import {MathUtils as M,Vector3,Quaternion} from 'three'
import {surface,sight,clamp} from './rules.js'
import {solveLeg,supportArm,support,settleHips36} from './gait.js'

const step=M.smoothstep,mix=M.lerp
const up=new Vector3(0,1,0),ankleLocal=new Vector3()
export function transfer(time){
 const offer=step(time,.27,1.75),take=step(time,2.05,3.62)
 const tilt=.08*(1-offer)-.22*take,roll=.054*(1-offer)-.102*take
 return {x:-.31*(1-offer)+.32*take,y:1.138+.064*offer-.124*take,z:.17-.031*take,
  tilt,roll,curl:.0015+.0021*offer-.0016*take,
  hero:step(time,.12,.6)*(1-step(time,2.05,2.69)),
  friend:step(time,1.03,1.89)*(1-step(time,3.64,4.31))}
}
// Solve the wrist from the two edges of one print in the common dialogue frame.
export function passPrint(puppet,root,time){
 const {hero,parts,body,head,waist}=puppet
 const card=transfer(time),w=hero?card.hero:card.friend,sign=hero?1:-1
 if(w===0)return
 const {arm,elbow,wrist,d}=parts.find(p=>p.d===sign)
 const end=new Vector3(-sign*.059,0,0)
 end.applyAxisAngle(new Vector3(0,0,1),card.roll)
 end.applyAxisAngle(up,card.tilt)
 end.add(new Vector3(card.x,card.y,card.z))
 end.x+=sign*.59
 end.applyAxisAngle(up,-root.rotation.y).divide(root.scale)
 end.sub(waist.position).applyQuaternion(waist.quaternion.clone().invert())
 end.sub(body.position).applyQuaternion(body.quaternion.clone().invert()).sub(arm.position)
 const r=Math.hypot(end.z,end.x),yaw=Math.atan2(-end.x,-end.z)
 // Aim the palm along the card, then solve back from its finger contact.
 const handPitch=1.41+.17*card.tilt
 const forward=r-.111*Math.sin(handPitch),drop=-end.y-.111*Math.cos(handPitch)
 const joint=supportArm(forward,drop)
 const goal=new Quaternion().setFromAxisAngle(up,yaw).multiply(new Quaternion().setFromAxisAngle(new Vector3(1,0,0),joint.shoulder))
 arm.quaternion.slerp(goal,w)
 // Compensate for the narrower sleeve mesh without distorting the forearm length.
 const width=arm.scale.z,elbowBend=Math.atan2(Math.sin(joint.elbow)/width,Math.cos(joint.elbow))
 elbow.rotation.set(mix(elbow.rotation.x,elbowBend,w),0,elbow.rotation.z*(1-w))
 elbow.scale.y=mix(1,Math.hypot(Math.sin(joint.elbow)/width,Math.cos(joint.elbow)),w)
 wrist.rotation.set(mix(wrist.rotation.x,handPitch-joint.shoulder-elbowBend,w),-d*.08*w,d*.06*w)
 const grasp=hero?1-step(time,1.97,2.2):step(time,1.53,1.85)
 wrist.userData.bend.target.rotation.z=-d*(.06+.32*grasp)*w
 head.rotation.y=mix(head.rotation.y,hero?.17:-.17,w*.3)
}
export function expression(p,state,t,dt,run){
 const {hero,dead,faceData,head,jaw,blend,style}=p
 const {features,lids,brows}=faceData
 const talking=state.talk!=null
 const down=state.down||0
 const time=state.talk||0
 const regard=talking?step(time,.32,.77)*(1-step(time,2.39,2.78)):0
 const relief=talking?step(time,1.65,2.47)*(1-step(time,3.45,4.1)):0
 const stress=clamp((state.injury||0)*.65+(state.winded||0)*.42+run*.31,0,1)
 const tension=dead?state.action==='reach'?.93:.5:stress
 const speaking=talking&&!hero?step(state.talk,.05,.44)*(1-step(state.talk,2.75,3.82)):0
 const opening=speaking*(.42+.32*Math.sin(16*t)+.24*Math.sin(26*t))
 const purse=talking?.5+.5*Math.cos(12*t):0
 for(const [i,lip] of (jaw.userData.lips||[]).entries()){
  const asym=i?1:-1
  lip.position.set(asym*(.0021*opening-.0016*purse),.0011*speaking+.0029*relief*(1+asym*.21)-.0031*tension-.002*opening+(dead?.003*asym*Math.sin(style+1):0),-.0017*purse)
 }
 if(!talking)jaw.rotation.x=dead?-.045*tension:-.018*stress
 const follow=M.damp(blend.notice||0,down,13,dt)
 blend.notice=follow
 if(talking){
  head.rotation.x=mix(head.rotation.x,-.4*follow+.045+.023*Math.sin(5*t),.88)
  jaw.position.y=-.001-.009*opening
  jaw.rotation.x=-.061*opening
 }
 // Gaze shifts from the partner's eyes to the print. The collar follows last.
 const target=talking?(hero?1:-1)*(.12*Math.sin(time*2.45)+.26*regard):dead?(state.corner||0)*.44:0
 const lead=blend.regard=M.damp(blend.regard||0,target,16,dt)
 blend.neck=M.damp(blend.neck||0,lead,7,dt)
 blend.upper=M.damp(blend.upper||0,blend.neck,3.6,dt)
 if(!dead){head.rotation.y-=blend.neck*.61;p.body.rotation.y-=blend.upper*.27}
 if(state.camera)head.rotation.x-=.17
 if(!dead)head.rotation.z+=.018*Math.sin(1.13*t)+.053*stress*Math.cos(3*t)
 for(let i=0;i<2;i++){
  let sign=i?1:-1,eye=features[i],brow=brows[i],lid=lids[i]
  const shift=talking?-.0035*regard+.0004*speaking:dead?-.0007:.0003*stress
  eye.position.y+=shift
  eye.position.x+=clamp((lead-blend.neck*.55)*.009,-.003,.003)+sign*.00067*down+.0015*Math.tanh(6*Math.sin(t*2.3))*speaking
  lid.rotation.x+=shift*24-.058*tension
  brow.position.y=-.0027*tension+.0019*speaking+.0013*opening+.0006*Math.sin(t*1.45+sign)
  brow.rotation.z=sign*(.095*tension-.046*speaking)
  brow.position.x=brow.rotation.z*.142
  const startle=dead?state.reach||0:state.listen?1:0
  brow.position.y+=.0024*startle+.0015*regard*sign-.0013*relief
  lid.rotation.x+=.066*startle-.08*relief-.057*Math.abs(lead)
   jaw.userData.lips[i].position.y+=.0018*relief+.00094*sign*lead-.0014*startle
  const cheek=jaw.userData.cheeks[i],forehead=jaw.userData.forehead[i]
  cheek.position.set(sign*.0009*opening,.0037*relief+.0013*speaking-.0025*startle,-.0018*relief+.0011*tension)
  forehead.position.set(-sign*.0018*tension,brow.position.y*.94,-.0011*startle)
  if(talking)eye.position.x+=sign*.00068*regard
 }
 if(dead){
  const d=style%2?1:-1,warning=state.reach||0
  jaw.position.y-=warning*.007
  head.rotation.x-=.145*warning
  head.rotation.y+=.066*d*warning
 }
}
// Both wrists track the same camera. A shared elevation keeps the viewfinder
// at eye level regardless of the phase of the gait.
export function frameCamera(p,state){
 const lift=step(state.aimAge||0,0,.29)
 const y=.342+.23*lift,z=-.34+.085*lift
 const pitch=state.pitch||0
 for(const {d,arm,elbow,wrist} of p.parts){
  const dz=z+.045,dx=.068*d-arm.position.x,dy=y-.019-arm.position.y
  const forward=Math.hypot(dx,dz)
  const joint=supportArm(forward-.024,-dy+.092)
  const yaw=Math.atan2(-dx,-dz)
  arm.quaternion.setFromAxisAngle(up,yaw).multiply(new Quaternion().setFromAxisAngle(new Vector3(1,0,0),joint.shoulder))
  const a=Math.sin(joint.elbow)/arm.scale.z,b=Math.cos(joint.elbow)
  elbow.rotation.set(Math.atan2(a,b),0,0);elbow.scale.y=Math.hypot(a,b)
  wrist.rotation.set(2.85-joint.shoulder-elbow.rotation.x,0,.06*d)
  wrist.userData.bend.target.rotation.z=-d*.69
 }
 p.head.rotation.x+=.31*pitch
 return {y,z,tilt:pitch*.6-p.body.rotation.x}
}
// Retain a world-space heel through a stop or pivot. Release the old foot
// when the next step takes weight, after a vault, or on changing floors.
export function footwork(p,root,state,m,run,low,phase,dt,ground){
 const {parts,waist,blend,bag}=p
 const floor19=ground||surface
 const y=root.position.y
 const turn=state.twist||0
 const effort=Math.abs(turn)
 const lateral=blend.side25||0,along=Math.sqrt(Math.max(0,1-lateral*lateral))
 const lag=M.damp(blend.lag||0,turn,6,dt)
 blend.lag=lag
 if(bag){
  bag.rotation.z+=(lag-turn)*.15
  bag.rotation.y+=.092*lag
  bag.position.x=.017*lag
 }
 if(!state.world||state.air26||state.slide||state.shove||state.waiting){
  blend.hip36=undefined
  for(let leg of parts){leg.lock=null;leg.stance=null;leg.replant=0;leg.flex36=undefined}
  return
 }
 for(const leg of parts){
  const {hip,knee,d,ankle}=leg
  const stepNow=support(phase,d,run,low)
  // Hold the stance ankle in world space. Swing resumes from the captured
  // cycle when the weight shifts. Two feet never share a target.
  // On a tight hairpin lift the free foot before choosing a fresh contact.
  // Moving an existing support point across the stair causes a visible skid.
  if(leg.replant>0)leg.replant=Math.max(0,leg.replant-dt)
  if(m>.48&&stepNow.weight>.26&&(effort<.82||turn*d>0)&&!leg.replant){
   // Turn the supporting foot path sideways while the torso stays on target.
   const side=d*clamp(d*lateral*stepNow.forward,-.04,.155)
   const anchor=new Vector3(d*.103+side,0,-stepNow.forward*along).applyQuaternion(root.quaternion).add(root.position)
   if(leg.stance&&Math.hypot(leg.stance.x-anchor.x,leg.stance.z-anchor.z)>.17){
    leg.stance=null;leg.replant=.15
   }else if(!leg.stance){
    leg.stance=anchor
    const sample=floor19(anchor.x,anchor.z)
    if(sample&&Math.abs(sample.y-root.position.y)<.47)leg.stance.y=sample.y+.014
   }
  }else leg.stance=null
  const plant=m<.23&&low<.15&&(effort<.15||turn*d>0)
  const local=new Vector3(hip.position.x,0,0).applyQuaternion(waist.quaternion).add(waist.position)
  const home=new Vector3(d*.103,0,0).applyQuaternion(root.quaternion).add(root.position)
  if(plant&&leg.lock&&leg.lock.distanceTo(home)>.157)leg.replant=.14
  if(plant&&!leg.replant){
   if(!leg.lock){
    leg.lock=home.clone()
    const floor=floor19(home.x,home.z)
    if(floor&&Math.abs(floor.y-y)<.47)leg.lock.y=floor.y+.014
   }
   const contact=leg.lock.clone().sub(root.position).applyQuaternion(root.quaternion.clone().invert()).sub(local)
   const f=-contact.z,side=contact.x
   const goal=solveLeg(f,Math.min(.827,local.y-.095))
   hip.rotation.x=goal.hip;hip.rotation.z=Math.atan2(side,local.y-.095)-waist.rotation.z
   knee.rotation.x=goal.knee;ankle.rotation.x=-goal.hip-goal.knee
   ankle.rotation.z=-hip.rotation.z-waist.rotation.z
  }else{
   leg.lock=null
   if(leg.replant>0||effort>.25&&m<.5){
    const lift=.31*effort*(1-m)+.23*Math.sin(Math.PI*(leg.replant||0)/.15)
    knee.rotation.x-=lift*2;hip.rotation.x+=lift
    ankle.rotation.x+=lift*.86
   }
  }
  const f=.435*Math.sin(hip.rotation.x)+.394*Math.sin(hip.rotation.x+knee.rotation.x)
  const probe=new Vector3(d*.103,0,-f).applyQuaternion(root.quaternion).add(root.position)
  const terrain=floor19(probe.x,probe.z)
  const raw=terrain?terrain.y-y+.014:0
  const dh=leg.slope=M.damp(leg.slope||0,Math.abs(raw)<.47?raw:0,32,dt)
  if(Math.abs(dh)>.056&&Math.abs(dh)<.47){
   const liftHip=Math.min(0,Math.hypot(.827,0)+.095+dh-local.y)
   if(liftHip<0)waist.position.y+=Math.max(-.095,liftHip)*.68
   const target=solveLeg(f,local.y-.095-dh+Math.max(-.095,liftHip)*.68)
   const lead=floor19(probe.x-.14*Math.sin(root.rotation.y),probe.z-.14*Math.cos(root.rotation.y))
   const stepUp=clamp((lead?.y??terrain?.y??y)-(terrain?.y??y),0,.23)
   const lift=Math.max(0,Math.sin(phase)*d)*(.135+stepUp*.71)*m
   hip.rotation.x=target.hip+lift;knee.rotation.x=target.knee-2*lift
   ankle.rotation.x=-hip.rotation.x-knee.rotation.x
  }
 }
 // Limit hip height to the reachable sphere of the planted ankle.
 // A stair can raise the root by a full riser while the trailing foot is still loaded.
 let lower=0
 for(const leg of parts){
  const target=leg.lock||leg.stance
  if(!target)continue
  const hip=leg.hip.position.clone().applyQuaternion(waist.quaternion).add(waist.position).applyQuaternion(root.quaternion).add(root.position)
  const span=Math.hypot(hip.x-target.x,hip.z-target.z)
  const rise=Math.sqrt(Math.max(.24,.824*.824-span*span))
  const load=leg.lock?1:step(support(phase,leg.d,run,low).weight,.29,.74)
  lower=Math.max(lower,load*Math.max(0,hip.y-target.y-.095-rise))
 }
 blend.riser19=Math.max(Math.min(.27,lower),M.damp(blend.riser19||0,0,16,dt))
 waist.position.y-=blend.riser19
 if(p.hero&&state.field19){
  const smooth=settleHips36(blend,waist.position.y,dt,m>.18&&!state.reach24&&!state.air29)
  waist.position.y=mix(waist.position.y,smooth,step(m,.18,.76))
 }
 // Correct both legs after the stair probe has settled the pelvis.
 for(const leg of parts){
  if(!leg.stance&&!leg.lock)continue
  const {hip,knee,ankle,d}=leg
  const w=leg.lock?1:step(support(phase,d,run,low).weight,.25,.75)*step(m,.48,.84)
  const reach=(leg.lock||leg.stance).clone().sub(root.position).applyQuaternion(root.quaternion.clone().invert())
  reach.y+=.095
  const delta=reach.sub(waist.position).applyQuaternion(waist.quaternion.clone().invert()).sub(hip.position)
  const f=-delta.z
  const length=Math.sqrt(Math.max(.01,.827*.827-f*f))
  const legPose=solveLeg(f,Math.min(length,Math.hypot(delta.x,delta.y)))
  hip.rotation.order='ZXY'
  hip.rotation.x=mix(hip.rotation.x,legPose.hip,w)
  hip.rotation.z=mix(hip.rotation.z,Math.atan2(delta.x,Math.max(.25,-delta.y)),w)
  knee.rotation.x=mix(knee.rotation.x,legPose.knee,w)
  ankle.rotation.x=mix(ankle.rotation.x,-legPose.hip-legPose.knee,w)
  ankle.rotation.z=mix(ankle.rotation.z,-hip.rotation.z-waist.rotation.z,w)
  const anchor=leg.lock||leg.stance
  const toe=floor19(anchor.x-.165*Math.sin(root.rotation.y),anchor.z-.165*Math.cos(root.rotation.y))
  const heel=floor19(anchor.x+.088*Math.sin(root.rotation.y),anchor.z+.088*Math.cos(root.rotation.y))
  const tilt=toe&&heel&&Math.abs(toe.y-heel.y)<.115?clamp(Math.atan2(toe.y-heel.y,.253),-.34,.34):0
  leg.tilt=M.damp(leg.tilt||0,tilt,20,dt)
  ankle.rotation.x+=leg.tilt*w
 }
 // 지지발 교대 때 무릎이 한 프레임만 펴지는 현상을 완화한다. 허벅지와 발목에
 // 반씩 나눠 발바닥의 각도와 엉덩이에서 발까지의 방향은 유지한다.
 if(p.hero&&state.field19)for(const leg of parts){
  const {knee,hip,ankle}=leg,angle=knee.rotation.x
  const amount=m>.28&&dt>0&&dt<.1&&!leg.lock&&!state.reach24&&!state.evade34
    ?clamp(((leg.flex36??angle)-angle)*Math.exp(-40*dt),-.19,.19):0
  leg.flex36=knee.rotation.x=angle+amount
  hip.rotation.x-=amount*.5;ankle.rotation.x-=amount*.5
 }
 // Keep each boot on its side of the pelvis after blending swing and contact.
 // Project just the two leg segments, without a scene-wide matrix update.
 if(p.hero&&Math.abs(lateral)>.02){
  for(const {d,hip,knee,ankle} of parts){
   ankleLocal.copy(ankle.position).applyQuaternion(knee.quaternion).add(knee.position)
    .applyQuaternion(hip.quaternion).add(hip.position).applyQuaternion(waist.quaternion)
   const shortfall=.065-d*ankleLocal.x
   if(shortfall>0){
    const spread=d*Math.min(.36,shortfall/Math.max(.38,-ankleLocal.y))
    hip.rotation.z+=spread;ankle.rotation.z-=spread
   }
  }
 }
}
export function landing(e,room){
 const test=a=>{
  let tip={x:e.x+Math.sin(a)*1.64,z:e.z-Math.cos(a)*1.64,y:e.y}
  if(segmentLimit(room,{x:e.x,y:e.y+.48,z:e.z},{...tip,y:e.y+.38},.23)<1)return null
  if(room?.front)return line18(room.field,e,tip,.24)?0:null
  if(room)return room.field&&clearAcross(room.field,e,tip,false,true)&&Math.abs(tip.x)<10.6&&tip.z>-2.25&&tip.z<11.7&&!(Math.abs(tip.x)>6.6&&tip.z>1&&tip.z<3.7)?0:null
  const ground=surface(tip.x,tip.z)
  if(!ground||Math.abs(ground.y-e.y)>.52||!sight(e,tip,.4,.3,.21))return null
  return Math.atan2(ground.y-e.y,1.64)
 }
 for(const turn of [0,.58,-.58,1.44,-1.44,Math.PI]){
  const incline=test(e.face+turn)
  if(incline!=null)return {turn,incline}
 }
 return {turn:0,incline:0}
}
export function infectedWeight(p,state,low,t){
 const {parts,waist,body,head,style}=p
 const trip=state.drop||0,grab=state.reach||0
 const side=style%2?-1:1
 const knee=Math.sin(trip*Math.PI),heavy=style===6
 if(state.braced){
  body.rotation.x+=.39*state.braced;head.rotation.z-=side*.34*state.braced
 }
 if(low>0&&(style===3||style===4)){
  const crawl=style===3
  body.rotation.x=mix(body.rotation.x,crawl?-1.21:-.51,low)
  waist.position.y=mix(waist.position.y,crawl?.405:.565,low)
  head.rotation.x+=low*(crawl?.27:-.14)
 }
 waist.position.y-=.102*knee+.052*grab
 body.rotation.x-=.32*knee+.13*grab
 head.rotation.x+=.24*knee
 body.rotation.z+=side*(heavy?.14:.31)*knee
 for(const {d,arm,elbow,knee:shin,hip,wrist} of parts){
  const leading=d===side
  if(low>0){
   const crawl=style===3
   arm.rotation.x=mix(arm.rotation.x,crawl?1.34+(leading?.18:-.15):.51,low)
   elbow.rotation.x=mix(elbow.rotation.x,crawl?.32:.95,low)
   shin.rotation.x=mix(shin.rotation.x,-2.12,low)
   hip.rotation.x=mix(hip.rotation.x,(leading?1.61:.41)+(crawl?-.29:0),low)
  }
  arm.rotation.x+=grab*(leading?.27:-.19)
  wrist.rotation.z+=d*(.14*grab+.17*knee)
  if(trip>0){
   const catchFall=step(trip,.1,.46)*(1-step(trip,.58,.97))
   arm.rotation.x=mix(arm.rotation.x,leading?1.97:1.45,catchFall)
   elbow.rotation.x=mix(elbow.rotation.x,.29+.95*step(trip,.47,.75),catchFall)
   shin.rotation.x-=knee*(leading?.57:.29)
   wrist.rotation.x-=.78*catchFall
  }
 }
}
