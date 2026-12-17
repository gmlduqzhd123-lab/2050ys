import {T,group,box,cyl,mesh,beam} from './art.js'
const steel='metal:828b89',rubber='leather:25282c',ash='metal:3e474a',copper='metal:c58449',oak='wood:98623f'
export function prop18(parent,i,scale=1){
 const g=group(parent)
 g.scale.setScalar(scale)
 if(i<8){
  const wood=i===6||i===5
  cyl(g,wood?oak:steel,0,.22,0,i===6?.042:.024,.019,.74,14)
  cyl(g,rubber,0,-.024,0,.025,.028,.233,12)
  for(let j=0;j<7;j++)cyl(g,j===6?copper:ash,0,j*.033-.124,0,.027,.028,.009,12)
  cyl(g,ash,0,-.159,0,.031,.031,.025)
  if(i===4){
   cyl(g,steel,0,.57,0,.035,.034,.09)
   for(let n=0;n<3;n++)cyl(g,ash,0,.535+.016*n,0,.036,.036,.006)
   cyl(g,0x192129,0,.616,0,.024,.024,.003)
  }
  if(i===5){
   const outline=new T.Shape()
   outline.moveTo(-.09,.5);outline.lineTo(.035,.5);outline.lineTo(.17,.437)
   outline.quadraticCurveTo(.204,.53,.179,.63);outline.lineTo(-.09,.589);outline.closePath()
   mesh(g,new T.ExtrudeGeometry(outline,{depth:.043,bevelSize:.004,bevelThickness:.004,bevelSegments:2}),'metal:ab4129',0,0,-.022)
   beam(g,steel,[.183,.445,0],[.19,.625,0],.012)
   cyl(g,rubber,0,.446,0,.031,.03,.08)
  }
  if(i===6){cyl(g,oak,0,.596,0,.029,.042,.032);for(let j=0;j<2;j++)cyl(g,'cloth:b49055',0,.393+j*.028,0,.04,.039,.014)}
  if(i===7){
   cyl(g,ash,0,.361,0,.041,.031,.402,12)
   for(let j=0;j<4;j++)cyl(g,j===3?'lit:87e7ed':rubber,0,.45+j*.029,0,.045,.045,.014)
   for(let d of [-1,1])cyl(g,steel,d*.022,.59,0,.006,.009,.063)
  }
 }else{
  const long=i!==8,bolt=i===10
  box(g,rubber,0,-.028,0,.05,.161,.078,.012).rotation.x=.31
  box(g,ash,0,.061,long?-.083:-.042,.064,.081,long?.296:.226,.011)
  for(let d of [-1,1]){
   for(let j=0;j<6;j++)box(g,steel,d*.033,.074,.03-j*.012,.003,.036,.004)
   box(g,steel,d*.027,.031,-.086,.006,.01,.089)
  }
  const barrel=long?.51:.128
  beam(g,steel,[0,.069,-.071],[0,.069,-.071-barrel],.021,14)
  box(g,copper,0,.108,-barrel-.045,.012,.012,.019)
  if(long){
   box(g,oak,0,.009,.175,.072,.11,.257,.019).rotation.x=.18
   box(g,rubber,0,-.009,.306,.08,.123,.023,.008)
   box(g,oak,0,.027,-.306,.07,.068,.205,.014)
   for(let j=0;j<7;j++)box(g,ash,0,.027,-.267-.019*j,.074,.071,.005)
  }
  if(i===9)beam(g,ash,[0,.038,-.27],[0,.038,-.557],.018,12)
  if(bolt){
   for(let d of [-1,1]){
    beam(g,ash,[0,.077,-.46],[d*.29,.077,-.381],.023)
    beam(g,steel,[d*.29,.077,-.381],[d*.383,.077,-.24],.014)
    beam(g,rubber,[d*.383,.077,-.24],[0,.1,-.135],.004)
   }
   beam(g,copper,[0,.11,.01],[0,.111,-.602],.006)
  }
 }
 return g
}
// Only build held accessories when actually selected.
export function worn18(p,first=false){
 const collection=new Map();let held,id
 return (s,on)=>{
  const k=s.loadout?.selected||0
  if(held)held.visible=false
  if(!on||k<4)return
  if(k!==id){
   if(!collection.has(k))collection.set(k,prop18(p,k,first?.61:1))
   held=collection.get(k);id=k
  }
  held.visible=true
  const n=s.loading18,pulse=s.pulse?.age??30
  const reset=n?Math.sin(Math.PI*n.left/n.span):0
  const jolt=pulse<8?Math.sin(Math.PI*pulse/8):0
  held.position.set(first?.121:.013,first?.038-.053*reset:-.112,first?-.105+.028*jolt:-.025)
  held.rotation.set(k>=8?(first?.03:1.12)+.17*jolt-.53*reset:first?-.37-.72*jolt:1.9,k>=8?.1:0,k>=8?-.45*reset:-.32+.68*jolt)
 }
}
