import {T,ball,box,cyl} from './art.js'
import {ranged,melee,contactTick} from './gear19.js'

export function seams19(parts,body,kind,i,curve){
 if(kind==='hero'){
  for(const {wrist,d} of parts){
   for(let k=0;k<4;k++)ball(wrist,'leather:675648',d*.027,-.079,(k-1.5)*.018,.008,.012,.009,6)
   curve(wrist,0x9f8261,[[d*.032,-.034,-.029],[d*.039,-.052,-.003],[d*.031,-.035,.035]],.0016)
  }
 }
 if(kind!=='dead')return
 const cloth=['544337','6b342a','844d2d','384d48','815e35','9e6737','4b4135','334849'][i]
 for(const {arm,d,ankle} of parts){
  const loose=d===(i%2?1:-1)
  if(loose)for(let n=0;n<5;n++){
   let x=d*.087*Math.cos(.58*n-1.2),z=.101*Math.sin(.58*n-1.2)
   curve(arm,'cloth:'+cloth,[[x,-.12,z],[x*1.08,-.15,z],[x*1.05,-.183-.045*Math.sin(n*2+i),z+.006]],.004+.001*n)
  }
  for(let j=0;j<3;j++)box(ankle,'leather:443934',d*.059,-.033,-.041*j,.012,.016,.032,.004).rotation.x=j*.16
 }
 const side=(i%2?1:-1)
 for(let n=0;n<9;n++){
  const u=Math.sin(n*14+i)
  const y=.137+.067*Math.cos(i+n*1.3)
  const x=side*(.047+.042*u)
  ball(body,n%2?0x493529:0x594233,x,y-(i===0?.16:0),-.163+.016*u,.008+.007*Math.abs(u),.015+.008*u,.004,6).rotation.z=u*.38
 }
 if(i===0||i===2)cyl(parts[1].arm,'leather:78553d',0,-.196,0,.095,.093,.05,12)
}
export function balance19(p,s,t,m,dt){
 const {dead,hero,body,head,parts,waist,faceData,jaw,blend,style:k}=p
 const damp=(key,v,rate)=>blend[key]=T.MathUtils.damp(blend[key]||0,v,rate,dt)
 if(dead){
  const u=s.tell19||0,d=k%2?1:-1
  const draw=Math.sin(u*Math.PI),release=T.MathUtils.smoothstep(u,.62,1),reset=s.recover19||0
  const low=[.13,.39,.18,.23,.31,.08,.46,.27][k]
  body.rotation.x+=low*draw-.22*release-.21*reset
  body.rotation.z+=d*(.039+.15*draw-.13*reset)*(1-(s.drop||0))
  waist.rotation.y+=d*(.22*draw-.18*release)
  head.rotation.z-=d*.12*draw
  const brace=damp('post19',s.brace19&&!u&&!s.drop?1:0,12)
  if(brace>.01){
   const arm=parts[1]
   arm.arm.rotation.z+=brace*.97
   arm.elbow.rotation.x+=brace*.34
   arm.wrist.rotation.z+=brace*.58
   body.rotation.z+=brace*.13
  }
  jaw.position.y-=.005*draw
  for(const a of parts){
   const lead=a.d===d||k===2||k===6
   a.arm.rotation.z+=a.d*(lead?.27:-.11)*draw
   a.arm.rotation.x+=lead?.42*release-.32*draw:-.09*reset
   a.elbow.rotation.x+=lead?.61*draw-.22*release:.11*draw
   a.knee.rotation.x+=reset*(lead?.23:-.13)
  }
  return
 }
 if(!hero||s.talk!=null)return
 const id=s.tool19||0,load=s.reload18||0,fire=s.flash
 const brake=Math.max(0,damp('brake19',m,7)-m)
 const pivot=damp('pivot19',T.MathUtils.clamp(s.twist||0,-1,1),10)
 const effort=Math.min(1,(s.winded||0)*.6+brake*.55+(s.injury||0)*.48)
 const suck=.5+.5*Math.sin(3.58*t)
 const heavy=id===13||id===5
 const lift=fire&&melee(id)?Math.sin(Math.min(1,fire.age/(contactTick(id)+2))*Math.PI):0
 const kick=fire&&ranged(id)?Math.exp(-fire.age*.32)*(id===9||id===16?.2:.088):0
 body.rotation.x+=brake*.114+kick*.45
 body.rotation.z-=pivot*m*.095
 waist.rotation.y+=pivot*m*.09
 head.rotation.y-=pivot*.089
 head.rotation.x-=brake*.089
 jaw.position.y-=effort*(.002+.003*suck)
 for(const [n,w] of parts.entries()){
  const d=w.d
  faceData.lids[n].rotation.x-=.091*effort+.74*kick
  jaw.userData.lips[n].position.y-=effort*(.0019+.0008*d*suck)
  jaw.userData.cheeks[n].position.x+=.0012*effort*d
  const hold=damp('palm19'+n,id>=4&&!s.camera?(n===1?1:load||id!==11&&id!==14&&id!==8?.85:.04):0,14)
  w.wrist.rotation.x+=.12*hold-.21*load+kick
  w.wrist.rotation.y-=d*(.18*hold+.25*load)
  w.elbow.rotation.z-=d*.2*load
  w.arm.rotation.x+=(heavy?.27:.105)*lift+kick
  for(const [i,b] of (w.wrist.userData.bend?.digits||[]).entries()){
   if(hold>.02)b.rotation.z=-d*hold*(i===0&&ranged(id)?.19+.85*kick:.42+.036*i)
  }
 }
}
