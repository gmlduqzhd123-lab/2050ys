// Joint offsets layered on top of the 22 captured locomotion channels. Radians, metres.
const unit=x=>Math.max(0,Math.min(1,x))
const wave=x=>{const a=unit(x);return a*a*(3-2*a)}
const mix=(a,b,t)=>a+(b-a)*t
const offsets=[
 // forward bend, side bend, head roll, arm asymmetry, stride skew, response time
 [.16,-.07,.18,.25,.3,1.1],[-.07,.025,-.11,.09,.06,2.1],
 [.14,.12,-.21,-.25,.18,.78],[.26,-.16,.2,.32,.27,.66],
 [.09,.14,-.29,-.19,.22,.45],[.08,.043,.12,.12,.19,1.25],
 [.08,-.024,.14,-.36,.34,.53],[.24,.21,-.39,.44,.45,1.86]
]
export const reactions=['rest','prowl','listen','pursue','reach','stumble','recover','collapse']
export function behaviour(e,now){
 if(e.fell!==undefined)return 'collapse'
 if(e.stun>now)return e.stun-now>10?'stumble':'recover'
 if(e.reach>0)return 'reach'
 if(e.ai==='chase')return 'pursue'
 if(e.ai==='search'||e.ai==='listen'||e.suspicion>.1)return 'listen'
 return e.pace>.08?'prowl':'rest'
}
export const motionProfiles=offsets.flatMap((v,i)=>reactions.map(action=>({kind:i,action,offset:v})))
export function applyActing(rig,state,t,phase,run,low,m,dt){
 const {body,head,waist,parts,dead,hero,style,jaw,faceData,bag,blend}=rig
 const damp=(key,x,k=10)=>blend[key]=mix(blend[key]||0,x,1-Math.exp(-Math.max(0,dt)*k))
 const damage=damp('damage',state.injury||0,4)
 const inhale=Math.sin(t*2.45+phase*.03)
 if(!dead){
  const gaze=damp('gaze',state.exchange||state.camera||0,6)
  const turn=damp('turn',state.twist||0,12)
  const brake=damp('brake',Math.min(1,Math.max(0,(blend.prev||0)-m)*10),10)
  blend.prev=m
  const lean=state.slide||0,kick=state.shove||0
  const reach=damp('arm',state.camera||state.exchange||0,14)
  const carry=damp('carry',state.carry||0,4)
  const breath=state.winded||0
  const limp=damage*m*Math.max(0,Math.sin(phase-.55))
  const stagger=state.flinch||0
  waist.position.y-=.018*limp+.035*brake+.08*lean
  waist.position.x+=.038*turn-.033*limp+.043*stagger
  waist.rotation.y+=turn*.24+kick*.19
  body.rotation.x+=.13*brake-.16*damage-.19*lean+.22*stagger-.052*carry
  body.rotation.z+=-.19*turn+.09*limp+.18*lean-.13*stagger
  body.rotation.y+=turn*.12-.22*kick
  head.rotation.x+=.24*gaze-.07*brake+.03*damage+.041*breath*inhale
  head.rotation.y+=.15*turn-.075*gaze
  jaw.position.y-=.0022*breath*(1+.56*inhale)+.0014*damage
  jaw.rotation.x=.028*breath+.018*stagger
  if(bag){bag.rotation.z-=.11*turn+.12*lean;bag.rotation.x-=.13*brake+.046*carry}
  for(const lid of faceData.lids)lid.rotation.x-=.09*damage+.088*stagger
  for(const eye of faceData.features){eye.position.y-=.0019*gaze;eye.position.x+=.001*turn}
  for(const {d,arm,elbow,wrist,hip,knee} of parts){
   arm.rotation.z+=d*(.28*brake+.38*lean+.07*carry)
   arm.rotation.x+=.18*brake*d-.12*damage+.147*lean*d
   if(d===-1){elbow.rotation.x+=.67*damage;arm.rotation.y+=.36*damage}
   hip.rotation.x+=d*.18*lean+.13*limp;knee.rotation.x-=.18*limp
   const weight=reach*(d>0?1:hero?.83:.4)
   arm.rotation.x=mix(arm.rotation.x,(state.camera?1.23:.86)+.04*d,weight)
   arm.rotation.z=mix(arm.rotation.z,d*.071,weight)
   arm.rotation.y=mix(arm.rotation.y,d*.26,weight)
   elbow.rotation.x=mix(elbow.rotation.x,(state.camera?1.46:1.03)+.075*d,weight)
   wrist.rotation.x-=.36*weight
   arm.rotation.x=mix(arm.rotation.x,1.33,kick);elbow.rotation.x=mix(elbow.rotation.x,.17,kick)
  }
  return
 }
 const [bend,bank,roll,spread,skew,hz]=offsets[style],act=state.action
 const t0=t*hz+(state.seed||0),stutter=Math.sin(t0*2.3)*Math.cos(t0*1.79)
 const reach=damp('reach',+(act==='reach'),17),listen=damp('listen',+(act==='listen'),7)
 const stumble=damp('trip',act==='stumble'?1:act==='recover'?.38:0,14)
 const prowl=damp('prowl',+(act==='prowl'),8),chase=damp('chase',+(act==='pursue'),6)
 const pushOff=chase-(blend.lastDrive||0)
 blend.lastDrive=chase
 const load=damp('load',Math.max(-1,Math.min(1,pushOff/Math.max(dt,.01)*.24)),10)
 body.rotation.x-=load*.21
 waist.position.z=-load*.052
 waist.position.y-=Math.abs(load)*.046
 head.rotation.x+=load*.12
 const down=state.drop||0,fall=wave(down),side=(style%2?1:-1)
 const weight=skew*(1-Math.cos(phase+style))*.5*m
 const turn=Math.sin(t0*3.1)*listen
 waist.position.x+=bank*.13+side*.054*weight
 waist.position.y-=.058*weight+.075*stumble
 body.rotation.x+=-bend*.64+.27*listen-.086*chase-.15*reach+.46*stumble-.16*prowl*weight
 body.rotation.z+=bank+.071*stutter+side*.27*stumble
 body.rotation.y+=.37*turn+side*.21*reach
 head.rotation.y+=.31*turn+stutter*.15
 head.rotation.x+=-.2*listen+.11*reach-.36*stumble+.086*stutter
 head.rotation.z+=roll*(.62+.29*Math.sin(t0))+side*.07*chase
 jaw.position.y-=.004*(reach+chase)+.003*stutter
 jaw.rotation.x=-.044*reach+.052*stumble
 if(style===3||style===4){waist.position.y-=.09*low;head.rotation.x+=.22*low;body.rotation.x-=.38*low}
 for(const {d,arm,elbow,wrist,hip,knee} of parts){
  const leading=side===d?1:.53
  arm.rotation.z+=spread*.36+d*(.12*listen+.42*stumble)
  arm.rotation.x+=d*spread+.37*reach*leading-.27*listen+.14*chase*stutter
  elbow.rotation.x+=leading*(.51*listen+.36*stumble-.31*reach)
  wrist.rotation.y+=side*stutter*.15
  if(d===side){hip.rotation.x+=weight*.24;knee.rotation.x-=weight*.35}
  if(fall){
   hip.rotation.x=mix(hip.rotation.x,(.38+hz*.16)*Math.sin(down*Math.PI)+.18*leading,fall)
   knee.rotation.x=mix(knee.rotation.x,-1.17*Math.sin(down*Math.PI)-.19,fall)
   arm.rotation.z=mix(arm.rotation.z,d*(.44+.35*leading),fall)
   arm.rotation.x=mix(arm.rotation.x,.17*side,fall)
   elbow.rotation.x=mix(elbow.rotation.x,.23,fall)
  }
 }
 if(fall){
  body.rotation.x=mix(body.rotation.x,-.085,fall)
  body.rotation.z*=1-fall;head.rotation.x*=1-fall
  waist.position.y=mix(waist.position.y,.9-(style===3||style===4?.55:.28)*Math.sin(down*Math.PI),fall)
 }
}
