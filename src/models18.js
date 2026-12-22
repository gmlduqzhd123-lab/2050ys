import {machine23} from './finish23.js'
import {melee,ranged,contactTick} from './gear19.js'
import {T,group,box,cyl,mesh,beam} from './art.js'
const steel='metal:828b89',rubber='leather:25282c',ash='metal:3e474a',copper='metal:c58449',oak='wood:98623f'
export function prop18(parent,i,scale=1,detailed=false){
 const g=group(parent)
 g.scale.setScalar(scale)
 if(i===11){
  box(g,rubber,0,0,0,.037,.232,.046,.009)
  for(let y of [-.068,.036,.092])cyl(g,copper,0,y,0,.009,.009,.049,8).rotation.z=1.57
  const blade=new T.Shape()
  blade.moveTo(-.023,.109);blade.lineTo(.042,.109);blade.quadraticCurveTo(.049,.326,-.022,.431);blade.closePath()
  mesh(g,new T.ExtrudeGeometry(blade,{depth:.006,bevelSize:.002,bevelThickness:.002,bevelSegments:1}),steel,0,0,-.003)
 }else if(i===12){
  const bend=new T.CatmullRomCurve3([[.064,-.21],[0,-.18],[0,.499],[.039,.602],[.131,.573]].map(([x,y])=>new T.Vector3(x,y,0)))
  mesh(g,new T.TubeGeometry(bend,28,.019,8,false),'metal:a84632')
  box(g,steel,.139,.566,0,.053,.022,.045).rotation.z=-.42
 }else if(melee(i)){
  const wood=i===6||i===5||i===13
  cyl(g,wood?oak:steel,0,.22,0,i===6?.042:.024,.019,.74,14)
  cyl(g,rubber,0,-.024,0,.025,.028,.233,12)
  for(let j=0;j<7;j++)cyl(g,j===6?copper:ash,0,j*.033-.124,0,.027,.028,.009,12)
  cyl(g,ash,0,-.159,0,.031,.031,.025)
  if(i===4){
   cyl(g,steel,0,.57,0,.035,.034,.09)
   for(let n=0;n<3;n++)cyl(g,ash,0,.535+.016*n,0,.036,.036,.006)
   cyl(g,0x192129,0,.616,0,.024,.024,.003)
  }
  if(i===13){
   cyl(g,0xc9a865,0,.315,0,.029,.029,.55)
   box(g,'metal:a24227',0,.577,0,.231,.127,.072,.012)
   box(g,steel,.117,.582,0,.045,.189,.054,.01)
   cyl(g,ash,-.151,.577,0,.005,.057,.159,5).rotation.z=1.57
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
  const long=i!==8&&i!==14,bolt=i===10
  box(g,rubber,0,-.028,0,.05,.161,.078,.012).rotation.x=.31
  box(g,ash,0,.061,long?-.083:-.042,.064,.081,long?.296:.226,.011)
  for(let d of [-1,1]){
   for(let j=0;j<6;j++)box(g,steel,d*.033,.074,.03-j*.012,.003,.036,.004)
   box(g,steel,d*.027,.031,-.086,.006,.01,.089)
  }
  const barrel=i===16?.757:i===14?.242:i===15?.329:long?.51:.128
  if(i===14){
   beam(g,steel,[0,.052,-.129],[0,.052,-.043],.066,14)
   box(g,oak,0,-.038,.027,.069,.128,.081,.016).rotation.x=-.17
  }
  if(i===16){
   for(let z of [-.192,.01])box(g,steel,0,.137,z,.02,.055,.018)
   beam(g,ash,[0,.171,-.247],[0,.171,.066],.038,12)
   beam(g,steel,[0,.171,-.255],[0,.171,-.196],.049,12)
  }
  if(i===17){
   beam(g,0xc59b44,[0,.144,-.137],[0,.144,-.811],.009)
   for(const d of [-1,1]){
    beam(g,steel,[0,.144,-.807],[d*.052,.144,-.72],.008)
    beam(g,0x589b8b,[d*.025,.144,-.108],[d*.075,.144,-.54],.013)
   }
  }
  if([8,15,16].includes(i)){
   const mag=box(g,ash,0,i===15?-.084:-.037,i===8?.004:-.131,.054,i===15?.231:.13,.069,.005)
   mag.name='magazine19';mag.rotation.x=i===15?-.23:0
   mag.userData.high=mag.position.y
   if(i===15)box(g,rubber,0,.014,-.292,.048,.18,.062)
  }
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
 if(detailed)g.mechanism=machine23(g,i)
 return g
}
// Only build held accessories when actually selected.
export function worn18(p,first=false){
 const collection=new Map();let held,id
 return (s,on,reduced=false)=>{
  const k=s.loadout?.selected||0
  if(held)held.visible=false
  if(!on||k<4)return
  if(k!==id){
   if(!collection.has(k))collection.set(k,prop18(p,k,first?(melee(k)?.85:k===8||k===14?1.08:.91):1,true))
   held=collection.get(k);id=k
  }
  held.visible=true
  const n=s.loading18,pulse=s.pulse?.age??30
  const reset=n?Math.sin(Math.PI*n.left/n.span):0
  held.mechanism.update(s.pulse?.blocked?99:pulse,reset,s.wear34??s.stock?.[k]?.wear??100,['rain','storm'].includes(s.weather),reduced)
  const span=melee(k)?Math.max(2,(s.pulse?.rebound||contactTick(k))*2):8
  const jolt=(reduced?.26:1)*(pulse<span?Math.sin(Math.PI*pulse/span):0)
  held.position.set(first?.098:.013,first?.011-.053*reset:-.112,first?-.043+.028*jolt:-.025)
  held.rotation.set(ranged(k)?(first?.095:1.12)+.17*jolt-.53*reset:first?-.79-.92*jolt:1.9,ranged(k)?.1:0,ranged(k)?-.45*reset:-.32+.68*jolt)
  if(!reduced&&k===13&&pulse<22){
   held.rotation.z+=.36*Math.sin(Math.PI*pulse/22)
   held.rotation.x+=.37*Math.sin(Math.PI*Math.min(1,pulse/4))
  }
  if(s.blocked27&&ranged(k)&&!first){held.rotation.x-=.54;held.position.y-=.037}
  return held.mechanism.tip
 }
}
