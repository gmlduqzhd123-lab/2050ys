import {attackTicks} from './gear19.js'
// Contact time feeds both attack poses and the HUD. World clocks count seconds,
// street encounters count simulation ticks.
const mix=(a,b,t)=>a+(b-a)*t
const bound=t=>Math.max(0,Math.min(1,t))
export const warning=(e,field)=>bound((e.reach||0)/(field?.front?attackTicks[e.kind]||20:field?17:.8))
export const tells=['팔을 뻗습니다','몸을 낮추고 뜁니다','소리를 따라 덮칩니다','몸을 일으킵니다','기습합니다','동시에 접근합니다','몸을 싣고 밀칩니다','옆으로 파고듭니다']
export function gesture(p,s,t,m,phase,turn,dt){
 const {body,head,waist,blend,parts,style:k,dead}=p
 if(!dead){
  const follow=blend.follow=(blend.follow||0)+(turn-(blend.follow||0))*(1-Math.exp(-6*dt))
  const swivel=turn-follow
  if(s.talk==null&&!s.camera&&!s.shove&&!s.slide){
   const breath=blend.breath=(blend.breath||0)+((s.injury||0)*.52+(s.winded||0)*.61-(blend.breath||0))*(1-Math.exp(-2*dt))
   const gasp=Math.sin(t*(2.9+breath*2))*.022*breath
   head.rotation.z-=.088*swivel+.022*breath
   head.rotation.x+=gasp
   body.rotation.y+=.26*follow
   body.rotation.z+=.087*swivel-.014*breath
   body.rotation.x+=gasp*.6
   if(p.bag){p.bag.rotation.y=-.29*swivel+.043*m*Math.cos(phase-.75);p.bag.position.x=swivel*.018}
   for(const {arm,d} of parts){
    arm.rotation.z+=d*.11*Math.abs(swivel)
    arm.rotation.x+=d*swivel*.14+.16*breath
   }
  }
  return
 }
 if(s.drop)return
 const v=s.seed||0,sign=k%2?1:-1
 const w=s.reach||0,load=Math.sin(Math.min(1,w/.84)*Math.PI),hit=bound((w-.61)/.39)
 const swing=Math.sin(phase+v),scan=Math.sin(t*2.2+v)
 const closing=s.action==='pursue'||w>0
 const asym=[.16,-.04,.11,-.16,.35,.05,-.01,-.24][k]
 const still=1-bound(3*m)
 head.rotation.z=mix(head.rotation.z,asym+.04*scan,closing?.72:.5)
 body.rotation.y+=sign*(.18*load-.32*hit)+.11*scan*still
 body.rotation.x+=.11*load-.26*hit
 if(k===1){
  waist.position.y-=.09*load
  body.rotation.x+=.12*m-.12*load
  head.rotation.x+=.14*load
 }else if(k===3){
  head.rotation.y+=.34*scan*still
  body.rotation.z-=.21*m*(.5+.5*swing)
  waist.position.y+=.07*hit
 }else if(k===6){
  body.rotation.x+=.24*m+.21*load
  body.rotation.z+=.25*load-.11*hit
  waist.position.y-=.094*load
 }else if(k===2)head.rotation.y+=.32*scan
 else if(k===4)head.rotation.x+=.18*still-.14*hit
 else if(k===7)body.rotation.y-=.26*hit+.27*swing
 for(const {arm,elbow,knee,hip,ankle,wrist,d} of parts){
  const lead=d===sign
  const extent=lead?1:.44
  arm.rotation.x+=extent*(.4*hit-.32*load)+.08*Math.sin(t*1.71+v+d)
  arm.rotation.z+=d*(.31*load-.14*hit)
  elbow.rotation.x+=extent*(.55*load-.3*hit)
  if(k===0)arm.rotation.x-=lead?.34:.16
  if(k===1&&!lead){hip.rotation.x-=.36*load;knee.rotation.x-=.35*load;ankle.rotation.x+=.32*load}
  if(k===2&&lead)arm.rotation.z+=.33*(1-w)
  if(k===3&&!lead){arm.rotation.z-=.39*m;wrist.rotation.x+=.25*load}
  if(k===5)arm.rotation.x+=.13*swing*d
  if(k===6){arm.rotation.z+=d*.23;knee.rotation.x-=.35*load;hip.rotation.x+=.17*load}
  if(k===7&&lead){arm.rotation.x+=.34*swing;elbow.rotation.x+=.17*load}
 }
}
