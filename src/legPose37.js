import {Vector3,Quaternion,MathUtils as M} from 'three'
import {solveLeg} from './gait.js'

// 정지 직전에는 발목과 무릎을 같은 비율로 옮긴다. 급정지 때 한 프레임에
// 다리가 펴지지 않도록 발목의 이동 거리와 구부린 각도를 함께 제한한다.
export function finishStep37(leg,m,dt,brake=0){
 const h=leg.hip.rotation,k=leg.knee.rotation,a=leg.ankle.rotation
 const prev=leg.finish37??={}
 if(prev.k!=null&&dt>=0&&dt<.11){
  const end=h.x+k.x,old=prev.h+prev.k
  const dx=.435*(Math.sin(h.x)-Math.sin(prev.h))+.394*(Math.sin(end)-Math.sin(old))
  const dy=.435*(Math.cos(h.x)-Math.cos(prev.h))+.394*(Math.cos(end)-Math.cos(old))
  const length=Math.hypot(dx,dy,.82*(h.z-prev.z))
  const moving=M.smoothstep(m,.15,.95)
  const angular=brake?6+2*(1-M.smoothstep(brake,.06,.17)):4.6+moving*9
  const travel=brake?.198+5*(1-M.smoothstep(brake,.115,.162)):.49+moving*12
  // 긴 프레임 뒤에도 한 화면에서 관절이 이동할 수 있는 양은 30Hz 한 장 이내다.
  const span=Math.min(dt,1/30)
  const u=Math.min(1,angular*span/Math.max(1e-6,Math.abs(k.x-prev.k)),travel*span/Math.max(1e-6,length))
  h.x=prev.h+(h.x-prev.h)*u;h.z=prev.z+(h.z-prev.z)*u
  k.x=prev.k+(k.x-prev.k)*u
  a.x=prev.a+(a.x-prev.a)*u;a.z=prev.b+(a.z-prev.b)*u
 }
 prev.h=h.x;prev.z=h.z;prev.k=k.x;prev.a=a.x;prev.b=a.z
}

const tau=2*Math.PI

// 48칸짜리 원본 보행·달리기에서 반대쪽 팔이 앞으로 오는 시점을 맞춘다.
// 방향이 바뀔 때는 두 반주기를 섞고, 조준과 양손 무기 자세는 이후에 적용한다.
export function upper37(g,clip,frame,run){
 const out=g.upper??=new Float32Array(clip.walk[0].length)
 const i=Math.floor(frame),t=frame-i,back=M.clamp((1-g.forward)*.5,0,1)
 const walk=(i+9)%48,fast=(i+15)%48
 const w=clip.walk,r=clip.run
 const a=w[walk],b=w[(walk+1)%48],c=w[(walk+24)%48],d=w[(walk+25)%48]
 const e=r[fast],f=r[(fast+1)%48],h=r[(fast+24)%48],j=r[(fast+25)%48]
 for(let k=0;k<out.length;k++){
  const slow=M.lerp(M.lerp(a[k],b[k],t),M.lerp(c[k],d[k],t),back)
  const quick=M.lerp(M.lerp(e[k],f[k],t),M.lerp(h[k],j[k],t),back)
  out[k]=M.lerp(slow,quick,run)
 }
 return out
}

// 부드럽게 이어지는 지지 구간과 발을 드는 구간. 양 끝의 속도는 지면 속도와 같다.
export function path37(phase,d,g,out){
 const slow=g.slow||0
 const half=(M.lerp(.19,.084,g.run)+.075*slow-.031*g.back*(1-slow))*(1-.46*Math.abs(g.side))
 let u=phase/tau+(d>0?.5:0)
 u-=Math.floor(u)
 const flight=M.clamp((u-half)/(1-2*half),0,1)
 const arc=Math.sin(flight*Math.PI)
 const f=(flight*flight*(3-2*flight)-u)*g.length
 // 발이 멀리 들린 구간에서만 뻗는 길이를 제한해 무릎이 거꾸로 펴지지 않게 한다.
 const excess=Math.max(0,Math.abs(f)-.26)
 const reach=g.strideScale??g.weight
 out.forward=(f-Math.sign(f)*excess*excess/(excess+.15))*reach
 out.lift=arc*arc*(.085+.114*g.run-.035*g.back)*(1+.45*Math.cos(flight*Math.PI)*(1-1.7*g.back))*Math.max(g.weight,.36*reach)
 out.tilt=arc*(flight-.56)*(.85+.72*g.run)*(1-1.6*g.back)*g.weight
 out.support=flight===0||flight===1
}

export const activeStep37=(s,low)=>s.walk37&&(!s.air26||s.air29)&&!s.evade34&&!s.reach24&&
 !s.slide&&!s.shove&&!s.waiting&&low<.15?s.walk37:null

const inv=new Quaternion(),baseInv=new Quaternion(),local=new Vector3(),joint=new Vector3(),toe=new Vector3(),right=new Vector3()
const sample=(ground,x,z,y)=>{
 const q=ground(x,z)
 return q&&Math.abs(q.y+.014-y)<.46?q.y+.014:y
}
export function groundStep37(p,root,state,dt,ground){
 const {waist,blend,parts}=p,g=state.walk37
 const {weight:w,side,forward,back,run,phase}=g
 const air=state.air29,flight=M.smoothstep(air?.arc||0,.01,.98),up=air?.arc>0
 const {position:r,quaternion:rot}=root
 const reset=g.reset||dt>=.11||!blend.grounded37
 blend.grounded37=true
 const brake=!reset&&!air&&g.brake||0
 const moving=g.speed>.06
 right.set(1,0,0).applyQuaternion(rot)
 const sway=Math.cos(phase)
 waist.position.x=M.lerp(waist.position.x*.65,-sway*(.024-.012*run),w)
 waist.position.z=M.lerp(waist.position.z,-.012*forward,w)
 waist.rotation.z*=.55
 waist.rotation.y*=.73
 // 골반 높이를 먼저 잡아 무릎이 완전히 펴지는 특이점을 피한다.
 const breathe=M.clamp(waist.position.y-.918,-.004,.004)*(1-w)
 const bend=air?air.load*.034+air.land*.051:0
 // 30 Hz에서 발을 다시 딛는 경계도 한 프레임에 꺼지지 않게 한다.
 const sink=brake?.021*Math.sin(Math.PI*Math.min(1,brake/.22)):0
 const compression=blend.sink42=reset||up?0:M.damp(blend.sink42||0,sink,29,dt)
 const base=.899+breathe-(.019+.037*run+.01*back)*w-bend-compression
 let height=base-(.009+.009*run)*Math.cos(phase*2)*w
 for(const leg of parts){
  const d=leg.d,foot=leg.foot37??={world:new Vector3(),anchor:new Vector3(),last:new Vector3(),slope:0}
  if(reset){leg.finish37=leg.flex36=undefined;leg.lock=leg.stance=null;foot.slope=foot.release=0}
  if(brake&&!foot.braking){
   foot.last.copy(foot.world)
   foot.release=0
   foot.down=!!leg.stance&&Math.hypot(foot.last.x-r.x-d*.109*right.x,foot.last.z-r.z-d*.109*right.z)<.063
  }
  if(foot.braking&&foot.braking<.18&&!brake&&!reset&&!air){
   // 급반전 중 감속이 끝나도 직전 발의 위치에서 새 보폭으로 이어간다.
   foot.last.copy(foot.world)
   foot.transfer=.09
  }
  if(reset||air||brake)foot.transfer=0
  if(foot.transfer)foot.transfer=Math.max(0,foot.transfer-dt)
  foot.braking=brake
  leg.replant=0
  path37(phase,d,g,foot)
  const width=.109+(.018*back+.048*Math.abs(side))*w
  const x=d*M.clamp(width+d*foot.forward*side,.069,.322)
  const z=-foot.forward*forward
  const target=foot.world.set(x,0,z).applyQuaternion(rot).add(r)
  const still=!up&&(!moving||brake>=.18)&&Math.abs(state.twist||0)<.2
  const hold=leg.lock||leg.stance
  // 감속할 때는 다음 디딤을 멀리 예약하지 않고 마지막 발을 몸 아래로 가져온다.
  const step=!up&&!brake&&!foot.transfer&&moving&&foot.support
  // 반전하며 지지발이 너무 멀어지면 뒤꿈치를 들고, 짧게 체중을 넘긴다.
  // 지면에 닿은 발이 새 위치까지 한 번에 미끄러지는 것을 막는다.
  if(still||up)foot.release=0
  if(step&&leg.stance){
   const dx=hold.x-r.x,dz=hold.z-r.z
   if(dx*dx+dz*dz>.345**2||d*(dx*right.x+dz*right.z)<.068)foot.release=.105
  }
  const plant=still||step&&!foot.release
  if(brake&&brake<.25){
   // 감속 직전의 발 위치에서 시작한다. 지지발은 닿은 곳에 두고
   // 다른 발은 짧은 호를 그리며 골반 아래에 내려놓는다.
   const from=foot.last
   const t=foot.down?0:M.smoothstep(brake,0,.158)
   target.x=M.lerp(from.x,r.x+d*.109*right.x,t)
   target.z=M.lerp(from.z,r.z+d*.109*right.z,t)
   target.y=sample(ground,target.x,target.z,r.y)
   foot.lift=(1-t)*Math.max(0,from.y-.095-target.y)+.024*Math.sin(Math.PI*t)
   foot.tilt*=1-t
  }else if(plant&&hold&&(!still||Math.hypot(hold.x-target.x,hold.z-target.z)<.168)){
   target.copy(hold)
  }else{
   if(foot.release){
    foot.release=Math.max(0,foot.release-dt)
    const u=foot.release/.105
    target.lerp(foot.anchor,u*u*(3-2*u))
    foot.lift=Math.max(foot.lift,.056*Math.sin(Math.PI*u)*w)
   }
   target.y=up?r.y:sample(ground,target.x,target.z,r.y)
  }
  // 가로로 빠르게 이동하면 이전 지지점이 반대발 쪽에 남을 수 있다.
  // 몸의 오른쪽 축에 투영해 신발 폭을 확보하고 그 자리에서 다시 디딘다.
  const room=d*((target.x-r.x)*right.x+(target.z-r.z)*right.z)
  if(room<.068){
   target.addScaledVector(right,d*(.068-room))
   target.y=up?r.y:sample(ground,target.x,target.z,r.y)
  }
  if(plant)foot.anchor.copy(target)
  leg.lock=still?foot.anchor:null
  leg.stance=plant&&!still?foot.anchor:null
  const slope=toe.set(0,0,-.17).applyQuaternion(rot).add(target)
  const ahead=up?0:sample(ground,slope.x,slope.z,target.y)-target.y
  // 발뒤꿈치를 디디고 발끝으로 밀어 낸다. 뒷걸음에서는 순서를 반대로 한다.
  const roll=foot.support?Math.sin(phase+(d>0?Math.PI:0))*(.11-.055*run)*w*forward:0
  foot.slope=M.damp(foot.slope,M.clamp(Math.atan2(ahead,.17),-.3,.3)+roll,22,dt)
  target.y+=.095+foot.lift+Math.max(0,ahead)*Math.min(1,foot.lift*14)
  if(foot.transfer){
   target.lerp(foot.last,M.smoothstep(foot.transfer,0,.09))
   const across=d*((target.x-r.x)*right.x+(target.z-r.z)*right.z)
   if(across<.068)target.addScaledVector(right,d*(.068-across))
  }
  joint.copy(leg.hip.position).applyQuaternion(waist.quaternion)
  joint.x+=waist.position.x;joint.z+=waist.position.z
  joint.applyQuaternion(rot).add(r)
  const span=(joint.x-target.x)**2+(joint.z-target.z)**2
  height=Math.min(height,target.y-joint.y+Math.sqrt(Math.max(.30,.815**2-span)))
 }
 const old=blend.height37
 blend.height37=waist.position.y=reset?height:M.clamp(M.damp(old,height,34,dt),height-.018,height+.005)
 inv.copy(waist.quaternion).invert();baseInv.copy(rot).invert()
 for(const leg of parts){
  const {world,slope,tilt}=leg.foot37
  local.copy(world).sub(r).applyQuaternion(baseInv)
  const sole=leg.sole42
  if(sole)sole.set(local.x,local.z-.024,1-M.smoothstep(leg.foot37.lift,.008,.134))
  local.sub(waist.position).applyQuaternion(inv).sub(leg.hip.position)
  const legPose=solveLeg(-local.z,Math.hypot(local.x,local.y))
  const lateral=Math.atan2(local.x,Math.max(.25,-local.y))
  leg.hip.rotation.set(legPose.hip,0,lateral,'ZXY')
  leg.knee.rotation.x=legPose.knee
  leg.ankle.rotation.set(-legPose.hip-legPose.knee+slope+tilt,-.08*side*w,-lateral-waist.rotation.z)
  // 공중 동작은 같은 발걸음 위에 섞는다. 착지하면 실제 발밑을 다시 읽는다.
  if(flight){
   const lead=leg.d<0
   leg.hip.rotation.x=M.lerp(leg.hip.rotation.x,lead?1.44-.54*air.u:.23+.26*air.u,flight)
   leg.hip.rotation.z+=leg.d*.16*flight
   leg.knee.rotation.x=M.lerp(leg.knee.rotation.x,lead?-1.17:-1.57,flight)
   leg.ankle.rotation.x=M.lerp(leg.ankle.rotation.x,lead?.11:.5,flight)
  }
  finishStep37(leg,air?Math.max(w,.72):w,dt,brake)
 }
}
