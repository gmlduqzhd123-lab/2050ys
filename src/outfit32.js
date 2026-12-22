import {T,group,beam,box,cyl,ball,mesh} from './art.js'
import {support} from './gait.js'

// Cut the rain cape on the bias. Hem vertices hang from two moving scapulae
// and follow the shoulders rather than intersecting a solid shoulder pad.
export function rescueGear32(body,bag,parts,curve){
 for(const p of parts){
  const {ankle,elbow,d,hip}=p
  const flap=p.cape32=group(body,d*.105,.442,.045)
  const cloth=new T.PlaneGeometry(.18,.19,9,9),v=cloth.attributes.position
  for(let i=0;i<v.count;i++){
   const a=v.getX(i)/.18+.5,h=.5-v.getY(i)/.19
   const f=Math.sin(a*11+h*3)*Math.sin(h*2.3)
   v.setXYZ(i,d*(a*.171-.028+.015*h),-.027*a-.145*h+.015*f,
    .089-.122*a*a+.031*h+.008*f)
  }
  if(d===1)for(let i=0;i<cloth.index.count;i+=3){
   const x=cloth.index.getX(i);cloth.index.setX(i,cloth.index.getX(i+1));cloth.index.setX(i+1,x)
  }
  cloth.computeVertexNormals()
  mesh(flap,cloth,'cloth:b97b40')
  for(const y of [8,9]){
   const pts=[]
   for(let i=y*10;i<y*10+10;i++)pts.push([v.getX(i),v.getY(i),v.getZ(i)+.002])
   curve(flap,y===8?0xd1b88d:0x523f32,pts,.0021)
  }
  // Reinforced elbow dart, taped back seam and worn cuffs.
  for(let i=0;i<4;i++){
   const h=-.042-.041*i
   curve(elbow,i===3?0x63513d:'cloth:b47a44',[[-.067,h,.044],[-.028,h-.013,.078],[.023,h-.006,.081],[.067,h+.008,.042]],.0034)
  }
  curve(hip,0x736348,[[d*.077,-.06,.041],[d*.099,-.141,.067],[d*.103,-.239,.07],[d*.081,-.315,.04]],.003)
  box(ankle,'leather:48372d',0,.002,.067,.099,.084,.015,.008)
  box(ankle,0xc59c61,0,.013,.077,.067,.012,.006)
  for(let n=0;n<5;n++)box(ankle,0x1e1e1b,d*.034,-.095,.069-.054*n,.062,.009,.028).rotation.y=d*.21
 }
 // A coiled rescue line and locking clip are recognisable in the chase view.
 for(let j=0;j<5;j++){
  const pts=[]
  for(let n=0;n<=18;n++){
   const a=n*Math.PI/9
   pts.push([-.152+.045*Math.sin(a)+j*.004,-.035+.086*Math.cos(a)+.004*Math.sin(j),.205+.012*Math.cos(a)+.007*j])
  }
  curve(bag,j%2?'cloth:c37130':'cloth:f1ac45',pts,.005)
 }
 for(let i=0;i<3;i++)beam(bag,'leather:352b20',[-.206,-.029-.008*i,.244],[-.177,-.029-.008*i,.241],.005)
 const hook=bag.userData.clip32=group(bag,-.138,.077,.234)
 curve(hook,'metal:aaaca1',[[0,0,0],[.014,-.011,0],[.01,-.061,0],[-.014,-.071,0],[-.028,-.059,0],[-.022,-.009,0],[0,0,0]],.0036)
 cyl(hook,0x9f5922,.013,-.039,.001,.006,.006,.021,7)
 ball(hook,0xc1b38a,0,0,0,.009,.009,.007,7)
}

export function balance32(p,s,m,run,phase,turn,dt){
 const {body,head,bag,waist,parts,blend}=p
 const landing=s.air29?.land||0,free=s.air29||s.air26||s.talk!=null||s.grip||s.reach24
 const shift=free?0:m*(support(phase,1,run,0).weight-support(phase,-1,run,0).weight)
 const lean=blend.support32=T.MathUtils.damp(blend.support32||0,shift,24,dt)
 const weight=s.carry27?1:.45
 const impact=blend.impact32=T.MathUtils.damp(blend.impact32||0,landing,13,dt)
 const swing=Math.sin(phase-.43)*m
 if(!free){
  waist.position.x+=lean*(.018-.009*run)
  waist.rotation.z-=lean*.022
  body.rotation.z+=lean*.039
  body.rotation.y+=swing*(s.aimReady?.015:.043)
  head.rotation.z-=lean*.014
 }
 if(s.talk!=null){
  const a=T.MathUtils.smoothstep(s.talk,.38,.84)*(1-T.MathUtils.smoothstep(s.talk,1.92,2.58))
  for(const eye of p.faceData.features)eye.position.y-=.0017*a
  head.rotation.x-=.074*a
 }
 for(const {d,cape32,arm} of parts){
  cape32.rotation.x=.086*arm.rotation.x+.09*impact
  cape32.rotation.z=d*(.05+.043*swing*d+.042*weight)
 }
 const clip=bag.userData.clip32
 clip.rotation.z=T.MathUtils.damp(clip.rotation.z,turn*.36+.19*swing,9,dt)
 clip.rotation.x=-.09-.17*impact-.063*m*Math.cos(phase*2-.9)
}
