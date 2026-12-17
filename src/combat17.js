// Durations are simulation ticks. Footsteps and ambient sounds retain their own falloff.
export function reportSound(s,radius,ticks){
 if(!s.started)return
 const until=s.tick+ticks
 s.pulseSound={radius,until}
 s.noise=ticks
}
export function heardRadius(s,base=13){
 const r=s.pulseSound
 return r&&r.until>s.tick&&s.noise<=r.until-s.tick?base*r.radius/13:base
}
export function strikeZone(s,p,e,d){
 if(e.awake===false)return 'body'
 const h=p.y-e.y+(s.crouch?1.16:1.52)+d*Math.tan(s.pitch||0)
 const gap=Math.abs((e.x-p.x)*Math.cos(s.yaw)+(e.z-p.z)*Math.sin(s.yaw))
 return h<.82?'leg':h>1.615?'head':gap>=.204&&gap<=.44&&h<1.48?'arm':h>1.45?'shoulder':'body'
}
export function nearMiss(e,now){
 if(e.missUntil>now)return
 e.missUntil=now+26;e.reach=0;e.openUntil=now+36
}
// Secondary recoil requires a clear, short contact between two neighbours.
export function transferForce(s,p,front,list,clear){
 const dx=front.x-p.x,dz=front.z-p.z,d=Math.max(.01,Math.hypot(dx,dz))
 let candidate,nearest=1.26
 for(const q of list){
  if(q===front||q.life<=0||q.elite||Math.abs(q.y-front.y)>.4)continue
  const a=q.x-front.x,b=q.z-front.z,r=Math.hypot(a,b)
  if(r>=nearest||a*dx+b*dz<.65*r*d||!clear(front,q))continue
  candidate=q;nearest=r
 }
 if(candidate){
  candidate.stun=Math.max(s.tick+14,candidate.stun||0)
  candidate.reach=0;candidate.offBalance=s.tick;candidate.openUntil=s.tick+31
 }
}
export const wind=(n)=>n<0?0:n<=2?.79+n*.105:n>=11?0:.46+.46*Math.cos(Math.PI*(n-2)/9)
export function warnPose(p,state,dt){
 const {body,waist,head,parts,style,blend:b}=p
 const reach=Math.min(1,state.reach||0)
 const charge=Math.sin(Math.min(1,reach*1.45)*Math.PI)
 const fall=1-(state.drop||0)
 const anticipate=Math.max(charge,(state.cue||0)*.76)*fall
 const side=style%2?1:-1,kick=state.recovery||0
 const r=parts[side>0?1:0],l=parts[side>0?0:1]
 const impact=state.hitAge<10?Math.sin(Math.PI*(state.hitAge+1)/11)*fall:0
 const stumble=state.stumble||0
 b.brace=(b.brace||0)+((state.blocked?1:0)-(b.brace||0))*(1-Math.exp(-dt*13))
 const relaxed=fall*(1-reach)*(1-kick)*(1-anticipate)
 r.arm.rotation.z*=1-.42*relaxed;l.arm.rotation.z*=1-.29*relaxed
 r.elbow.rotation.x+=relaxed*.16*Math.sin(style*8+1)
 l.arm.rotation.x-=relaxed*.15
 const lean=b.brace*fall*(.36+.6*kick)
 r.arm.rotation.x+=lean*.86-anticipate*.46+kick*.53
 r.elbow.rotation.x+=lean*.24
 r.wrist.rotation.x-=lean*.67
 body.rotation.y+=side*(anticipate*.29-kick*.41)
 body.rotation.x+=anticipate*(style===6?.33:.12)+kick*.24+stumble*.34
 head.rotation.z+=side*(kick*.16+stumble*.24)
 waist.position.y-=anticipate*(style===6?.091:.036)+stumble*.059
 if(style===1||style===7){r.hip.rotation.x-=anticipate*.39;l.knee.rotation.x-=anticipate*.32;body.rotation.x+=anticipate*.16}
 if(style===2){head.rotation.z+=anticipate*.32;l.arm.rotation.z+=anticipate*.46;l.elbow.rotation.x+=anticipate*.61}
 if(style===5)l.arm.rotation.z-=anticipate*.38
 if(state.zone==='leg'){l.knee.rotation.x-=.54*impact;waist.position.y-=.085*impact;body.rotation.z+=side*.21*impact}
 if(state.zone==='shoulder'){body.rotation.y+=(state.side||1)*impact*.33;r.arm.rotation.z+=.35*impact;head.rotation.x-=impact*.16}
}
export const zones={leg:'다리',arm:'팔',shoulder:'어깨',head:'머리',body:'몸통'}
export function impactPoint(s,p,e,d){
 const zone=strikeZone(s,p,e,d),side=(e.x-p.x)*Math.cos(s.yaw)+(e.z-p.z)*Math.sin(s.yaw)>0?-1:1
 const dx=zone==='arm'?.27:zone==='leg'?.105:zone==='shoulder'?.135:0
 const height=e.awake===false?.65:({head:1.645,shoulder:1.44,arm:1.19,body:1.1,leg:.51})[zone]
 return {zone,at:{x:e.x+dx*side*Math.cos(s.yaw),y:e.y+height*(e.elite?1.24:1),z:e.z+dx*side*Math.sin(s.yaw)}}
}
export const chaseRate=(e,t)=>(e.limpUntil>t?.63:1)*(e.missUntil>t?.09:1)
export function hitContact(s,e){
 s.contact=1;s.armGuard=e.numbUntil>s.tick
}
export function prepareWave(s){
 if(!s.live18||s.drill||s.mode==='free')return
 const list=s.room?.field?s.fields[s.room.field]:s.enemies
 for(const [i,e] of list.entries()){
  if(e.trained||e.elite||e.life===0)continue
  const hard=s.mode==='hard'||s.mode==='last',easy=s.mode==='story'
  const tough=e.kind===6
  e.life=tough?(easy?3:hard?8:6):easy?1:1+(hard?2:1)+Number((i+s.seed)%4===2)
  e.trained=true;e.maxLife=e.life
 }
}
