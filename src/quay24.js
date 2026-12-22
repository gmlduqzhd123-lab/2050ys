import {catch29,paving29} from './harbor29.js'
import {T,group,box,beam,cyl,mesh,ball,label,batch,flare,shadow} from './art.js'
import {portal28} from './marketScene28.js'
import {turtle} from './world.js'
import {plaza,exhibition} from './landmarks.js'
import {palm} from './coast.js'
import {curve24} from './shore24.js'
const ivory=0xe9e5ce,steel='metal:637479',lamp='lit:ffd6a0',red='metal:c53220'
import {roof32,rail32} from './coast32.js'
import {tent27} from './pier27.js'
export const signs24=['여수여객','좌수영 사진관','동백다방','남도식당','돌산 갓김치','삼치골목','진남문구','여수건어물','갈치조림','바다횟집','해풍상회','금오여관','고소동 책방','종포낚시','여수약국','오동 정비소','밤바다 포차','종포수산','진남식품','해양공원길','여수 낭만카페','등대슈퍼','동문세탁','나루식당','동백상회','하멜길','전시관','자산민박','낭만창고','해오름 수리','동문방앗간','해양장비','오동다방','등대분식','구조본부','남해수협']
export function street24(g,j){
 paving29(g,j)
 // Drain covers, faded kerbs, linked surface cracks, tire marks and patchwork.
 for(let i=0;i<3;i++){
  const x=i*9-9,z=3.62
  box(g,steel,x,.017,z,.69,.017,.53)
  for(let k=0;k<8;k++)box(g,0x182227,x-.28+.08*k,.027,z,.036,.012,.46)
  const a=Math.sin(j*17+i)*4
  for(let n=0;n<6;n++){
   const crack=t=>[x+t*.62,.018,-3+a+.23*Math.sin(13.9*t+j)]
   beam(g,0x262a29,crack(n),crack(n+1),.016,4)
  }
  if(i!==j%3)ball(g,'metal:53605e:.24',x-1,.008,-2+a,1.9,.009,.48+i*.22,10)
 }
 if(j%3===1)for(let d of [-1,1])box(g,0x343939,-6,.014,1.7+d*.71,.214,.007,5.6).rotation.y=1.37
 // An irregular second row gives the old town a rising skyline.
 for(let i=0;i<6;i++){
  const x=-12+i*5,h=9+6*Math.sin(i*2.4+j)+9*Math.pow(Math.cos(j*.38),2)
  box(g,i%2?'stone:958c7c':'brick:7a6356',x,h*.5,-34-i%2*4,5.85,h,9)
  box(g,0x53686c,x,h,-34-i%2*4,6,.34,9.4)
  cyl(g,0x586971,x,h+.65,-34-i%2*4,.65,.67,1.4,8)
  for(let k=0;k<3;k++)box(g,k===j%5?lamp:0x38484d,x-1.65+k*1.66,h-1.63,-29.45-i%2*4,1.3,1.45,.13)
 }
 // Mesh vertices in a chunk share one affine transform, keeping joins watertight.
 const start=curve24(g.position.x-15),end=curve24(g.position.x+15)
 g.position.z=(start+end)*.5
 g.updateMatrix();g.matrix.elements[2]=(end-start)/30;g.matrixAutoUpdate=false
}

function market(g){
 roof32(g)
 box(g,'stone:72675e',0,-.13,-20,12,.25,19)
 for(const d of [-1,1])box(g,'metal:426276',d*4.63,5.98,-20,.74,.42,17)
 box(g,'stone:726a5a',0,3,-27.2,10,6,.28)
 for(let j=0;j<5;j++){
  const z=-13.25-j*2.96
  for(let d of [-1,1]){
   if(j===4&&d<0){label(g,'← 벽화 계단',-3.86,2.59,z,1.98,.49,'#126456','#fff',Math.PI/2);continue}
   box(g,'brick:754937',d*4.76,2.87,z,.67,5.83,3)
   box(g,j%2?0x325865:0x386678,3.64*d,.54,z,1.5,1.08,2.8)
   box(g,'metal:72a6a0:.16',3.64*d,.91,z+.04,1.59,.41,2.62)
   for(let k=0;k<7;k++)box(g,0xbadbd7,d*(3.15+.2*Math.sin(k*8)),1.135,z+Math.cos(k*4)*1.07,.11,.098,.13).rotation.y=k
   box(g,lamp,3.05*d,2.66,z,.059,.08,2.38)
   catch29(g,d,z,j)
   label(g,['활어','건어물','서대','게장','매운탕'][j],2.99*d,2.39,z,1.72,.54,'#244451','#fff',-d*1.57)
  }
  box(g,steel,0,4.92,z,9,.164,.15)
  if(j===2){const led=new T.PointLight(0xffca89,36,12,1.4);led.position.set(0,3.42,z);g.add(led)}
  box(g,lamp,0,4.82,z,1.9,.07,.16)
 }
 for(let n=0;n<=20;n++){
  const at=i=>[4*Math.cos(i*Math.PI/21),3.1+1.86*Math.sin(i*Math.PI/21),-11.91]
  beam(g,ivory,at(n),at(n+1),.22)
 }
 for(const d of [-1,1])box(g,ivory,4*d,1.57,-12,.38,3.18,.5)
 portal28(g)
 label(g,'공동 하역장　↓',0,3.08,-26.98,4,.92,'#733b2d')
 shadow(g,0,.02,-18,8,21)
}
function park(g){
 rail32(g)
 for(const x of [-24,-11,12,24]){
  const z=9.35
  tent27(g,x,z)
  for(let j=-3;j<=3;j++)box(g,j%2?0xbd3926:0x952f25,x+.42*j,2.947,z+.66,.427,.061,1.79).rotation.x=-.293
  for(let j=0;j<9;j++){
   const bend=t=>[x+1.43,3.54+.55*Math.sin(t*.175),z-2.46+t*.217]
   beam(g,'lit:ffd1a1',bend(j),bend(j+1),.032)
  }
  cyl(g,steel,x+1.43,1.78,z-2.46,.048,.075,3.5)
  for(let d of [-1,1]){
   cyl(g,steel,x+1.36*d,1.42,z,.049,.053,2.85,7)
   ball(g,lamp,x+.86*d,2.37,z-.94,.132,.226,.132,8)
  }
  box(g,'wood:7c4232',x,.96,z,2.74,.13,.87)
  box(g,0x974428,x,.459,z,2.6,.92,.79)
 }
 for(let i=-30;i<=30;i++){
  const x=i*.93,z=6.49+1.12*Math.cos(x*.289)
  for(const d of [-1,1])box(g,d>0?0xba6c43:0xd1b478,x,.014,z+d*.46,.965,.016,.36).rotation.y=Math.atan(.32*Math.sin(x*.289))
  if(Math.abs(i)<4)continue
  if(i%2===0)cyl(g,ivory,x,.5,8.96,.038,.048,1.06,7)
  for(const y of [.34,.96])box(g,ivory,x,y,8.96,.95,.06,.064)
 }
 for(let x of [-25,-14,-6,9,18,26]){
  palm(g,x,9.25,4.84+.69*Math.sin(x))
  box(g,0x807568,x,-.51,9.21,1.44,1.12,1.23)
 }
}
function lighthouse(g){
 const p=group(g,10,0,7.1)
 box(p,'rock:625d54',0,-1.1,0,13,2.46,3.6)
 for(let x=-6;x<=6;x++)cyl(p,ivory,x,.6,1.74,.042,.047,1)
 box(p,ivory,0,1.08,1.74,12.3,.065,.076)
 const paint=new T.MeshStandardMaterial({color:0xc42c14,roughness:.51,emissive:0x7c0a04})
 cyl(p,paint,0,5.26,0,1.06,1.68,10.3,36)
 for(let i=0;i<6;i++)box(p,'lit:a1dbea',-5+i*2,.24,1.75,.71,.056,.075)
 for(const y of [1.2,9.76,10.34,12.17])cyl(p,red,0,y,0,1.64,1.72,.154,28)
 for(let i=0;i<20;i++){
  let a=i*Math.PI/10
  cyl(p,ivory,1.55*Math.sin(a),10.74,1.55*Math.cos(a),.026,.026,.91,5)
 }
 mesh(p,new T.TorusGeometry(1.55,.033,5,28),ivory,0,11.19,0).rotation.x=1.57
 cyl(p,lamp,0,11.34,0,.818,.81,1.58,20)
 cyl(p,red,0,12.54,0,.07,1.48,.91,20)
 for(let d of [-1,1])for(const [i,c] of [...'하멜등대'].entries())label(p,c,0,8.48-i*.92,d*(1.23+i*.06),.77,.81,'#b93120','#fff',d<0?Math.PI:0)
 for(let i=0;i<10;i++){
  const a=i*Math.PI/5
  cyl(p,red,Math.sin(a)*.844,11.35,Math.cos(a)*.844,.048,.048,1.61,6)
 }
 for(let i=0;i<8;i++){
  const q=group(p,-5+i*1.48,-.71,2.52+.33*Math.sin(i*3))
  for(const yaw of [0,2.094,4.189])beam(q,'rock:868178',[0,0,0],[.94*Math.cos(yaw),.54,.94*Math.sin(yaw)],.33,7)
  q.rotation.z=Math.sin(i)*.74
 }
 for(let side of [-1,1]){
  for(const [j,c] of [...'하멜등대'].entries())label(p,c,side*(1.268+j*.055),8.48-j*.92,0,.72,.804,'#b93120','#fff',side*Math.PI/2)
  for(let j=0;j<48;j++){
   const rail=i=>[i*.25-6,.57+side*.158+.113*Math.sin(i*.726),1.74]
   beam(p,ivory,rail(j),rail(j+1),.032,6)
  }
  beam(p,red,[side*.23,1.2,-1.74],[side*.23,9.84,-1.31],.031)
  for(let j=0;j<4;j++)box(p,'wood:905836',side*3.73,.603,1.11+j*.13,2.07,.063,.118)
  for(let j=0;j<2;j++)box(p,steel,side*(3+j*1.42),.35,1.28,.106,.55,.47)
 }
 for(let j=0;j<12;j++){
  const ang=j*Math.PI/6
  beam(p,red,[1.05*Math.cos(ang),8.85,1.05*Math.sin(ang)],[1.63*Math.cos(ang),9.76,1.63*Math.sin(ang)],.057)
 }
 for(let j=0;j<28;j++)beam(p,red,[-.23,1.36+j*.303,-1.74+j*.015],[.23,1.36+j*.303,-1.74+j*.015],.021)
 flare(p,0,11.4,0,5.6,0xffdf95)
}
export function local24(scene){
 const build=(x,z,fn)=>{
  const g=group(scene,x,0,z+curve24(x));fn(g);batch(g);return g
 }
 const square=build(-132,-10,g=>{
  turtle(g);plaza(g)
  for(let i=0;i<12;i++){
   const a=-5.5+i
   const cable=j=>[a+j*.25,.89-.18*Math.sin(j*.785),1.56]
   for(let j=0;j<4;j++)beam(g,0x9a805c,cable(j),cable(j+1),.022)
   if(i%2===0){cyl(g,steel,a,.445,1.56,.05,.067,.91);cyl(g,lamp,a,.916,1.56,.078,.071,.074)}
  }
  for(let k=-3;k<=3;k++){
   cyl(g,steel,k*2.1,.145,1.54,.19,.216,.29,8)
   cyl(g,lamp,k*2.1,.298,1.54,.126,.133,.02,8)
   flare(g,k*2.1,.454,1.54,1.39,0xffb963)
  }
  for(let j=-10;j<=10;j++)for(let i=0;i<3;i++){
   box(g,(i+j)%3?0x976950:0xd0a868,j*1.172,.012,14.67+i*.94,1.151,.021,.918)
   if(!i)box(g,ivory,j*1.172,.028,14.27,.94,.007,.058)
  }
 })
 const passage=group(scene,-56,0,curve24(-56))
 market(passage);batch(passage);passage.updateMatrix();passage.matrix.elements[2]=curve24(-55)-curve24(-56);passage.matrixAutoUpdate=false
 build(32,0,park)
 build(110,-7.4,exhibition)
 build(202,0,lighthouse)
 // Dolsan to the west. The eastern bridge over the playable channel is Geobukseon.
 build(-131,208,g=>{
  box(g,0x465157,0,8,0,175,1.52,8)
  for(const d of [-1,1]){
   const x=d*41
   for(const a of [-1,1])beam(g,ivory,[x,-3,4.2*a],[x,33,3*a],.69)
   for(const y of [13,27,32])box(g,ivory,x,y,0,1.4,1.21,8.1)
   for(const a of [-1,1])for(let j=1;j<=12;j++)beam(g,0xd8bab1,[x,31-j*.53,3],[x+a*j*3.23,8,3],.067)
  }
 })
 return signal=>{
  const x=signal?-6:-132
  square.scale.setScalar(signal?.5:1)
  square.position.set(x,0,(signal?-6.7:-10)+curve24(x))
 }
}
