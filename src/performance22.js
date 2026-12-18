import {T,box,ball} from './art.js'
const {damp,clamp}=T.MathUtils

// Sewn to the existing bones before batching. No extra draws per thread.
export function tailoring(kind,k,head,body,parts,curve){
 if(kind==='hero'){
  for(const d of [-1,1]){
   for(let i=0;i<7;i++){
    const x=d*(.052+.003*i),y=.085+.003*i
    curve(head,i%3?0x2c1c17:0x563824,[[x*.78,y+.046,.073],[x,y,.072],[x*.98,.033,.067+i*.002],[x*.84,.002-i*.003,.053]],.00056)
   }
   for(let j=0;j<4;j++){
    const y=.395-j*.021
    curve(body,j%2?'cloth:8c572e':'cloth:f1c086',[[d*.142,y,.094],[d*.163,y+.009,.089],[d*.189,y-.009,.065],[d*.201,y-.024,.041]],.0028)
   }
   for(let j=0;j<5;j++)box(body,'cloth:d7b281',d*.158,.375-j*.011,-.127,.014,.002,.003)
  }
 }else if(kind==='dead'){
  const band=[0x537b7b,0x4a3329,0xc09d39,0x366d76,0xbba28a,0xad592f,0xe29b43,0x374b53][k]
  for(const {arm,d} of parts){
   const fish=k===0||k===3,hi=k===2||k===6
   if(fish||hi){
    curve(body,band,[[d*.115,.428,-.056],[d*.122,.366,-.116],[d*.114,.255,-.134],[d*.097,.114,-.142]],fish?.013:.019)
    if(hi)curve(body,0xcaccc1,[[d*.119,.405,-.102],[d*.126,.35,-.126],[d*.118,.26,-.146]],.006)
   }
   if(d===(k%2?1:-1)){
    box(arm,band,d*.109,-.071,.004,.012,.079,.105,.006)
    for(let j=0;j<=k%3;j++)box(arm,0xd4c89e,d*.116,-.05-.014*j,0,.004,.005,.061)
   }
   for(let i=0;i<4;i++){
    const x=d*(.041+i*.004),y=.079+.008*Math.cos(k+i)
    ball(head,0x5f4034,x,y,-.067+.004*i,.003,.002,.002,5)
   }
  }
 }
}

export function dynamics(p,s,t,speed,phase,dt){
 const {blend:b,waist,body,head,parts,bag,faceData:f}=p
 if(p.dead){
  const light=b.light22=damp(b.light22||0,s.lit22?1:0,10,dt)
  const brace=b.brace22=damp(b.brace22||0,s.brace22||0,15,dt)
  const side=(p.style%2?1:-1),tell=s.tell19||0
  head.rotation.y+=light*.27*(s.corner||side*.45)
  head.rotation.x+=.15*light
  for(const lid of f.lids)lid.rotation.x-=.28*light
  if(p.style===1||p.style===7){
   waist.position.y-=.096*tell
   body.rotation.x-=.17*tell
   for(const q of parts){q.knee.rotation.x-=.25*tell;q.ankle.rotation.x+=.16*tell}
  }else if(p.style===6||p.style===2)body.rotation.y+=side*tell*.29
  for(const q of parts){
   const injured=s.weakArm18&&q.d===(s.struck22||side)
   if(injured){
    q.arm.rotation.x*=.36;q.elbow.rotation.x*=.46;q.wrist.rotation.x-=.29
   }else if(brace*q.d>0){
    const w=Math.abs(brace)*(1-tell)
    q.arm.rotation.z+=q.d*.86*w;q.elbow.rotation.x+=.52*w;q.wrist.rotation.z-=q.d*.58*w
   }
  }
  const age=s.hitAge??99,kick=age<11?Math.sin((age+1)*Math.PI/12):0
  body.rotation.z+=(s.struck22||side)*kick*(s.zone==='arm'?.26:.09)
  head.rotation.x+=kick*(s.zone==='head'?.38:.095)
  return
 }
 if(!p.hero||s.talk!=null)return
 const brake=b.stop22=damp(b.stop22||0,clamp(((b.speed22??speed)-speed)*.49,0,1),16,dt)
 b.speed22=speed
 const turn=b.turn22=damp(b.turn22||0,s.twist||0,7,dt)
 const pivot=(s.twist||0)-turn,injury=s.injury||0
 const load=Math.max(0,Math.sin(phase))*injury*clamp(speed,0,1)
 const mass=clamp(.3+(s.kg22||0)*.16,.3,1)
 waist.rotation.y-=pivot*.2
 waist.position.x+=pivot*.021-.019*load
 waist.position.y-=brake*.064+.022*load
 body.rotation.x-=brake*.24+load*.052
 body.rotation.z+=pivot*.075-.068*load
 head.rotation.y-=pivot*.31
 if(bag){
  bag.rotation.z+=mass*(pivot*.24+turn*.04)
  bag.position.z+=mass*(.034*brake+.006*Math.sin(phase*2-.84)*clamp(speed,0,1))
  bag.rotation.x-=brake*.15
 }
 const pickup=s.grip?.loot?Math.sin(Math.PI*clamp((s.grip.age+3)/18,0,1)):0
 head.rotation.x-=.18*pickup
 for(const eye of f.features)eye.position.y-=.002*pickup
 for(const {wrist,d,elbow} of parts){
  const grip=(s.tool19||0)>=4
  const hold=grip&&!s.camera&&(d>0||mass>.52)?1:0
  const braced=hold*mass*(1-(s.reload18||0))
  elbow.rotation.x+=.093*braced
  wrist.rotation.y+=d*.055*braced
  for(const [j,finger] of (wrist.userData.bend?.digits||[]).entries()){
   finger.rotation.x=-d*(.06+j*.014)*braced
   if(!grip)finger.rotation.z=0
  }
 }
}
