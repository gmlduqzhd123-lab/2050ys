import {box,ball,cyl,beam,T} from './art.js'

// Small raised seams are batched with the garment before skin binding.
export function details(body,bag,kind,i,curve){
 const dead=kind==='dead'
 if(dead){
  const d=i%2?-1:1
  const color=[0x544239,0xbe623a,0xc8ad76,0x234f4c,0x867052,0x57584e,0xb68429,0x45332b][i]
  for(let j=0;j<2;j++){
   const side=j?1:-1
   const line=[[side*.09,.443,-.082],[side*.154,.388,-.108],[side*.169,.298,-.085],[side*.159,.142,-.061],[side*.176,.044,-.055]]
   curve(body,color,line,.0061)
   curve(body,0x302b28,line.map(([x,y,z])=>[x,y-.007,z-.002]),.0034)
  }
  // Split oilskin lapel, frayed hem and a torn shoulder on alternating sides.
  for(let j=0;j<5;j++){
   const x=d*(.117+j*.009),z=-.149+j*.009
   curve(body,j%2?color:0x473d32,[[x,.40,z+.042],[x*.99,.357,z],[x*.86,.288+.019*Math.sin(i+j),z-.023],[x*.84,.25+.042*Math.sin(i+j),z-.015]],.0041)
  }
  if(i===2||i===5||i===6){
   box(body,0x272e32,-d*.091,.299,-.17,.084,.093,.016,.008)
   for(let j=0;j<4;j++)box(body,color,-d*.091,.327-j*.014,-.181,.069,.005,.004)
  }
  if(i===0||i===1||i===4){
   curve(body,0x40372d,[[-.073,.467,-.055],[.014,.31,-.177],[.102,.469,-.054]],.004)
   box(body,0x7d7866,.016,.275,-.181,.045,.061,.006,.004).rotation.z=.27
  }
  return
 }
 for(const d of [-1,1]){
  const seam=[[d*.092,.453,-.07],[d*.135,.474,-.027],[d*.18,.45,.056],[d*.207,.396,.072]]
  curve(body,kind==='hero'?0x87542e:0x303a39,seam,.006)
  curve(body,0xbfa37e,seam.map(([x,y,z])=>[x,y+.004,z+.004]),.0016)
  if(kind==='hero')for(let n=0;n<7;n++){
   const u=n/7
   beam(body,0xc1b595,[d*(.14+.013*u),.383-.065*u,-.144-.01*u],[d*(.141+.013*u),.379-.065*u,-.146-.01*u],.0012,4)
  }
 }
}
export function cargo(p,curve){
 // Coil and clips hang on the pack, not the shoulder joint.
 const rope=0xb9a270
 for(let n=0;n<4;n++){
  const ring=[]
  for(let j=0;j<=14;j++){
   const a=j*Math.PI/7
   ring.push([-.175+.041*Math.cos(a)+.003*n,-.043+(.105-.004*n)*Math.sin(a),.205+.006*n+.012*Math.cos(a)])
  }
  curve(p,n%2?0x938063:rope,ring,.0055)
 }
 box(p,0x3b433c,-.171,.034,.222,.071,.035,.038,.009)
 for(let d of [-1,1]){
  cyl(p,0x8c8975,-.171+d*.019,.034,.244,.005,.005,.005,7).rotation.x=1.57
  for(let j=0;j<5;j++){
   const x=d*(.021+j*.018)
   curve(p,j%2?0x544438:0x77644d,[[x,.183,.199],[x+.015,.178,.221],[x+.038,.144,.224]],.0018)
  }
 }
}
export function ageFace(g,sick,i){
 const p=g.attributes.position,c=g.attributes.color
 const side=i%2?-1:1
 for(let j=0;j<p.count;j++){
  let x=p.getX(j),y=p.getY(j),z=p.getZ(j)
  const front=1-T.MathUtils.smoothstep(z,-.069,-.018)
  if(!front)continue
  const bell=(v,w)=>Math.exp(-(v*v)/(w*w))
  const a=Math.abs(x)
  const socket=bell(a-.031,.023)*bell(y-.103,.014)*front
  const mouth=bell(y-.053,.011)*bell(x,.029)*front
  const ridge=bell(a-.039,.021)*bell(y-.079,.013)*front
  const stubble=bell(y-.04,.037)*front
  const mottled=.5+.28*Math.sin(254*x+198*y+i)+.22*Math.cos(386*y-x*217)
  if(sick){
   const dent=front*bell(x-side*.038,.034)*bell(y-.071,.057)
   p.setXYZ(j,x+.006*stubble*side,y-.01*dent,z+.012*dent-.005*ridge)
   const shade=1-.36*dent-.34*socket-.14*stubble-.3*mottled*front
   c.setXYZ(j,c.getX(j)*shade+.067*mouth,c.getY(j)*shade*.93,c.getZ(j)*shade*.89)
  }else{
   const tone=1-.23*socket-.047*stubble
   c.setXYZ(j,c.getX(j)*tone+.04*ridge,c.getY(j)*tone*(1-.16*mouth),c.getZ(j)*tone*(1-.16*mouth))
  }
 }
}
