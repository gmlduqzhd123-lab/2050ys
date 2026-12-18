import {T,mesh,group,box,beam,cyl,ball,label,batch,shadow} from './art.js'
import {stores25,rubble25} from './blocks25.js'
import {curve24} from './shore24.js'
const steel=0x364449,cream=0xccc5af,lamp='lit:ffdaa1',rust='rust:995538',ochre=0xd29943
export function facade25(g,x,h,id){
 const n=id%5,side=id%2?1:-1
 const u=x+4.46*side
 cyl(g,steel,u,h*.49,-11.63,.064,.064,h*.98,6)
 for(let y=3.99;y<h;y+=2.75){
  box(g,0x424543,u,y,-11.65,.19,.105,.175)
  if((id+Math.floor(y))%3===1){
   box(g,steel,x,y+1.1,-11.77,2.11,1.56,.067)
   for(const k of [-1,1])box(g,0x896e4d,x,y+1,-11.68+k*.017,2.49,.17,.09).rotation.z=k*.36
  }
  if(n===2||n===3){
   box(g,cream,x,y+.51,-11.28,5.42,.14,1.5)
   for(const k of [0,.44,.88])box(g,steel,x,y+.53+k,-10.57,5.4,.052,.052)
   for(let i=-3;i<=3;i++)box(g,steel,x+i*.88,y+1,-10.57,.038,.95,.04)
  }
 }
 if(n===1||n===4){
  box(g,steel,x,h+1.28,-15,.072,2.75,.07)
  for(let j=0;j<4;j++)box(g,steel,x,h+2.4-j*.24,-15,1+j*.25,.046,.046)
  cyl(g,n===1?0x427f91:cream,x+1.78,h+1.52,-13.9,.79,.85,1.48,12)
 }
 if(id%4===0)label(g,['민박','수리','회관'][id%3],u,5.9,-10.88,1.9,.88,'#6e3431','#ffdea0',side*1.2)
 for(let k=0;k<9;k++){
  const z=-11.92+Math.abs(Math.cos(id*3+k))*1.76
  const bit=box(g,[0x706a58,0x9f865f,cream,0x463d39][k%4],x+4.8*Math.sin(id+k*27),.047,z,.09+k*.017,.055,.125)
  bit.rotation.y=k
 }
}
export function shop25(g,p,x,h,wall){
 const room=group(g,x),roof=p.kind==='roof'
 const color=({drug:'#086451',police:'#264162',aid:'#a14133',mart:'#257373',fuel:'#aa4c2c',shop:'#244961'})[p.kind]||'#684c34'
 if(!roof)box(room,wall,0,h/2+1.85,-16.12,9.89,h-3.7,8.12,0,3)
 box(room,'brick:71635a',0,2.4,-20.03,10,4.8,.56,0,2)
 box(room,roof?'stone:656055':'stone:938e7d',0,-.12,-16,9.8,.24,8.2,0,3)
 for(const d of [-1,1]){
  box(room,wall,d*4.45,1.85,-16,.96,3.7,8.1)
  box(room,steel,d*3.37,1.86,-12,3.15,3.73,.22)
  box(room,roof?0x543b31:0x325058,d*3.4,1.51,-11.88,2.78,2.44,.066)
  for(let i=0;i<4;i++)box(room,cream,d*3.41,.55+i*.43,-11.807,2.69,.049,.05)
  if(!roof)for(let y=5.3;y<h-.6;y+=2.74){
   box(room,steel,d*2.26,y,-12.016,3.26,1.95,.14)
   for(let j=-1;j<=1;j++)box(room,(Math.floor(y)+p.id+j)%5===1?lamp:0x46616a,d*2.26+j*1.04,y,-11.91,.97,1.67,.08)
  }
  for(let j=0;j<3;j++){
   const z=-13.6-j*2.32
   box(room,steel,d*3.56,1.05,z,.89,2.08,2.14)
   for(let k=0;k<3;k++){
    box(room,cream,d*3.48,.55+k*.6,z,.88,.055,2.05)
    for(let n=0;n<4;n++)box(room,[0xac8755,0xa99872,0x758a86,0x63392d][(j+n+k)%4],d*3.31,.73+k*.6,z-.73+n*.47,.46,.36,.35)
   }
  }
 }
 if(roof){
  for(let j=0;j<12;j++)box(room,'stone:79776e',0,.135*j,-17.02-j*.236,4.2,.22,.24)
  box(room,0x713c2b,0,3.21,-19.64,2,2.86,.11)
  label(room,'옥상 ↑',0,3.38,-19.53,1.6,.54,'#275644')
 }else{
  box(room,'metal:475959',0,3.65,-16,8,.1,8)
  for(const z of [-13.4,-16.9])box(room,lamp,0,3.53,z,2.15,.07,.22)
  label(room,p.label,0,2.12,-19.723,2.61,.61,color)
  box(room,'wood:7e503a',0,.61,-18.98,4.73,1.18,1.1)
  // Distinct silhouettes at the sales counter also serve as supply cues.
  if(['drug','aid'].includes(p.kind)){
   box(room,cream,0,1.46,-18.84,.79,.52,.32,.04)
   for(const [w,h] of [[.31,.091],[.09,.32]])box(room,0xb53b32,0,1.46,-18.667,w,h,.014)
   for(let i=0;i<6;i++){
    const x=i*.195-1.74
    cyl(room,i%2?0x9a5128:cream,x,1.34,-18.76,.07,.07,.264,9)
    cyl(room,0x466364,x,1.5,-18.76,.075,.075,.061,9)
   }
  }else if(['shop','fuel'].includes(p.kind)){
   for(const x of [-1,.7]){
    box(room,0xbf5935,x,1.54,-18.93,.48,.67,.31,.05)
    box(room,steel,x,1.94,-18.93,.33,.084,.104)
    for(const d of [-1,1])box(room,ochre,x,1.55,-18.77,.47,.03,.024).rotation.z=.88*d
   }
   for(let i=0;i<3;i++)mesh(room,new T.TorusGeometry(.39,.127,6,20),0x25272a,1.64,1.33+i*.228,-19.01).rotation.x=1.57
  }else if(p.kind==='mart'){
   for(let i=-5;i<=5;i++)cyl(room,[0xb8503b,0x51856f,ochre][(i+5)%3],i*.24,1.39,-18.86,.089,.089,.35,10)
  }else if(p.kind==='tackle'){
   for(const x of [-1,.94])mesh(room,new T.TorusGeometry(.33,.08,6,22),0xed6a34,x,1.63,-18.91)
  }else{
   box(room,0x454b3c,0,1.47,-18.94,1.25,.51,.69,.045)
   for(const x of [-.4,.4])box(room,0xb0a972,x,1.49,-18.94,.068,.539,.735)
  }
 }
 label(room,p.name,0,3.56,-11.8,8.48,1.35,color)
 for(const d of [-1,1])box(room,lamp,d*1.79,1.37,-11.844,.054,2.77,.069)
}
export function debris25(scene){
 for(const [i,[x,z,w,h]] of rubble25.entries()){
  const g=group(scene,x,.01,z+curve24(x))
  if([1,4,6].includes(i)){
   // Stripped, abandoned vehicles at the edge of the street.
   box(g,rust,0,.65,0,w*2,.76,h*2,.12)
   box(g,0x263334,-.16,1.23,0,w*1.22,.62,h*1.84,.13)
   box(g,0x817969,-.16,1.59,0,w*1.14,.115,h*1.78,.039).rotation.z=-.095
   for(const a of [-1,1])for(const b of [-1,1]){
    cyl(g,0x202122,w*.68*a,.37,h*.94*b,.365,.38,.22,12).rotation.x=1.571
    box(g,steel,a*.96,1.22,b*h*.91,.109,.69,.071).rotation.z=a*.28
    box(g,cream,a*w,.8,h*.69*b,.05,.15,.37)
   }
  }else if(i===3){
   for(const a of [-1,1]){
    const ring=new T.Mesh(new T.TorusGeometry(.39,.042,6,24),new T.MeshStandardMaterial({color:steel}))
    ring.rotation.x=1.38;ring.position.set(a*.62,.14,0);g.add(ring)
    beam(g,ochre,[a*.62,.15,0],[0,.17,.32],.047);beam(g,steel,[a*.62,.15,0],[0,.17,-.32],.056)
   }
   beam(g,ochre,[0,.17,.32],[0,.17,-.32],.05)
  }else{
   for(let k=-1;k<2;k++){
    const y=.3+(k+1)%2*.4
    box(g,k===0?0x8c5633:0x54605c,k*.81,y*.5,0,.78,y,.78,.04)
    for(const d of [-1,1])box(g,steel,k*.81+d*.219,y*.5,0,.058,y+.034,.81)
   }
   if(i===0||i===7){
    for(const d of [-1,1])cyl(g,steel,d*1.29,1.1,0,.033,.044,2.22,6)
    label(g,i?'의료진 대기':'임시 구호소',0,1.96,.02,2.72,.58,'#904132')
    label(g,i?'의료진 대기':'임시 구호소',0,1.96,-.02,2.72,.58,'#904132','#ffffff',Math.PI)
   }
  }
  batch(g);shadow(g,0,.024,0,w*2.46,h*2.66)
 }
}
