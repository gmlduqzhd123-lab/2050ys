import {registerScenery} from './clearance.js'
import {counter} from './blocks12.js'
import {detours} from './sideways.js'
import {storeroom,roofLink} from './streets11.js'
import {fieldLanes,furnishings} from './lanes.js'
import {fieldScenery} from './quayside.js'
import {beacons} from './beacons.js'
import {outlying,roof,enrich} from './renewal.js'
import {detailRoom,swingDoor,facade} from './interiors.js'
import {station} from './port.js'
import {pierMarket} from './harbor.js'
import {T,group,box,mesh,beam,ball,cyl,label,batch,prune,shadow,pi,flare,rand} from './art.js'
import {packScenery} from './batching.js'
import {places,journalSpot,findBox,doorAt,safeField} from './journey.js'
import {sites} from './rules.js'
const pole=0x39464a,white='wall:dfdace',wood='wood:9d7555',light='lit:ffcc83',metal='rust:737877'
const local=(p,k)=>[p.x-sites[k][0],0,p.z-sites[k][1]]
export function outpost(g,k){
 enrich(g,k)
 let a=group(g,...local(doorAt(k),k))
 // Shallow entrance in the plaza, preserving the existing pedestrian lanes.
 for(let d of [-1,1]){
 box(a,metal,d*1.03,1.3,-.35,.16,2.6,.84)
 box(a,wood,.8*d,.41,-.36,.34,.82,.16)
 }
 box(a,wood,0,2.5,-.35,2.6,.15,1.36)
 facade(a,k)
 box(a,light,0,2.38,.23,.89,.046,.065)
 for(let d of [-1,1]){
 box(a,'brick:9d8d7e',d*1.69,1.51,-1.18,1.36,3.02,2.47,0,2.32)
 box(a,'metal:544940',d*.51,1.06,-.36,.95,2.13,.112)
 box(a,0x152b34,d*.49,1.47,-.24,.72,.81,.061)
 box(a,metal,d*.131,1,-.13,.052,.35,.072)
 }
 box(a,'roof:766855',0,3.01,-1.01,5.22,.21,3.11,0,1.55)
 let b=group(g,...local(findBox(k),k))
 box(b,'rust:556048',0,.36,0,1.27,.71,.74,.027)
 box(b,'wood:927445',0,.72,0,1.34,.13,.79,.025)
 label(b,'보급품',0,.41,.379,.86,.259,'#405b54')
 for(let d of [-1,1])box(b,pole,d*.48,.41,0,.069,.78,.784)
 shadow(b,0,.041,0,2.3,1.75)
 let h=group(g,...local(safeField(k),k))
 for(let i=0;i<4;i++)box(h,i%2?wood:metal,(i%2-.5)*1.22,.44+Math.floor(i/2)*.79,0,1.2,.78,.76,0,1.55)
 for(let x of [-1.08,-.19,.19,1.08])box(h,pole,x,.81,.39,.067,1.64,.064)
 for(let y of [.15,.78,1.49])box(h,wood,0,y,.41,2.52,.097,.077)
 label(h,'은신처',0,1.03,.46,1.15,.34,'#2b383a')
 for(let i=0;i<9;i++){
 let q=journalSpot(i)
 if(q.k!==k)continue
 let p=group(g,...local(q,k));box(p,wood,0,.36,0,.43,.72,.43)
 box(p,'lit:ffd488',0,.84,0,.22,.23,.22);label(p,'필 름',0,.51,.222,.39,.164)
 }
}
function room(g,u){
 box(g,detours[u]?({G3:'stone:697876',K3:'stone:716e68',P3:'stone:ced0bb',H3:'stone:8e949b',L3:'stone:dae0d9'}[u]||'wood:a07a53'):'AMD'.includes(u)?'stone:9c988e':'wood:ab8a71',0,-.1,0,10,.2,10,0,2)
 box(g,'wood:6c6b69',0,3.64,0,10,.21,10,0,3)
 for(let d of [-1,1]){
 if(d<0)box(g,'wall:897968',0,1.8,d*4.84,10,3.6,.2,0,2)
 else{
 for(let sign of [-1,1])box(g,'wall:897968',sign*2.895,1.8,4.84,4.21,3.6,.2,0,2)
 box(g,'wall:897968',0,3.02,4.84,1.59,1.16,.21)
 box(g,'quay:ffffff',0,1.64,7,10,6,.11)
 }
 if(d===-1)box(g,'brick:85715c',-4.83,1.8,0,.23,3.6,10,0,2)
 else{
 for(let z of [-3.42,3.42])box(g,white,4.83,1.8,z,.23,3.6,3.2)
 box(g,wood,4.83,.48,0,.25,.96,4);box(g,wood,4.83,3.2,0,.25,1.1,4)
 box(g,'BE'.includes(u)?'plaza:ffffff':'quay:ffffff',7.6,1.85,0,.033,5.7,12.3)
 for(let i=-2;i<=2;i++)box(g,metal,4.87,1.89,i*.91,.11,1.95,.054)
 }
 }
 detailRoom(g,u)
 if(u.length===1&&u!=='M'){
  const gate=group(g,-4.48,0,0);gate.rotation.y=pi/2
  box(gate,0x343b37,0,1.15,0,1.35,2.3,.086)
  for(let j=0;j<3;j++)box(gate,metal,0,.073+j*.124,.58-j*.17,1.3,.143,.196)
  label(gate,'계단  ↗  2층',0,1.87,.06,1.27,.392,'#1d5048')
 }
 if(u==='C0'){
  for(let j=-2;j<=2;j++)box(g,j%2?'quay:ffffff':'dolsan:ffffff',j*.594,1.92,-2.97,.53,.348,.023).rotation.z=j*.104
  beam(g,metal,[-2,2.13,-2.97],[2,2.13,-2.97],.011)
 }
 if(counter(g,u))return
 for(let d of [-1,1])for(let z of [-1,1])box(g,metal,d*1.09,.42,z*.4,.093,.84,.093)
 box(g,wood,0,.86,0,2.45,.13,1.12,0,1.9)
 for(let i=0;i<18;i++)box(g,0xb1a788,(rand()-.5)*1.59,.932+i*.003,(rand()-.5)*.4,.392,.003,.25).rotation.y=rand()
 cyl(g,pole,-.84,1.22,0,.025,.035,.65)
 cyl(g,light,-.84,1.53,0,.079,.26,.23);flare(g,-.84,1.36,.18,1.6)

}
function island(g,id,tree){
 let beach=id===2||id===5
 if(id===1){
  for(let i=0;i<20;i++){
   const x=-88+9*i,z=-64-11*Math.sin(i*.72),h=3.6+Math.cos(i*71)*2.6
   box(g,'wall:'+(i%3===1?'ada797':'99a29e'),x,h*.5-1.2,z,7.2,h,6.2)
   for(let j=-2;j<=2;j++)box(g,(i+j)%5===0?'lit:e2c995':0x374653,x+j*1.25,h-1.94,z+3.12,.85,.67,.06)
   if(i%2)box(g,'metal:605d52',x,h-1,z,7.74,.37,6.54)
  }
  for(let d of [-1,1]){
   box(g,0x555b5a,d*10,0,-5.62,10,.33,.27)
   for(let j=-2;j<=2;j++)cyl(g,0x41535a,d*10+j*1.96,.5,-5.62,.033,.045,.96)
   box(g,0x949ea3,d*10,.99,-5.62,10,.069,.081)
  }
 }
 box(g,beach?'sand:b3a993':'stone:aab0aa',0,-.21,5,31,.42,21,0,4)
 label(g,places[id],0,1.21,.2,2.42,.59,'#23454c')
 for(let d of [-1,1])cyl(g,pole,d*.95,.68,0,.043,.062,1.33)
 cyl(g,light,0,1.71,0,.07,.118,.36);flare(g,0,1.79,.13,2.6)
 if(id===3){station(g);return}
 if(id===6||id===7){pierMarket(g,id);return}
 for(let j=-3;j<=3;j++){
 let x=j*4
 if(id===0){
 box(g,pole,x,3.93,-13,4.09,.45,3)
 for(let d of [-1,1]){
 beam(g,0xbd3d2d,[d*9,-3,-13],[d*9,14,-13],.33)
 beam(g,0xb89b89,[d*9,14,-13],[x,4,-12],.055)
 box(g,light,x,4.23,-11.72,.144,.138,.12)
 }}
 if(id===1){
 if(Math.abs(j)>2)cyl(g,pole,x,4,-10,.18,.47,14)
 beam(g,metal,[-20,9,-11],[20,10,-11],.045)
 if(j%2===0){
 let cab=group(g,x,7.7+x*.025,-11)
 box(cab,j===0?0xb43823:0x255e70,0,0,0,2.37,1.98,1.8,.25)
 box(cab,0x203037,0,.17,.085,2.28,1.12,1.85,.2)
 cyl(cab,metal,0,1.17,0,.07,.07,1.32)}
 }
 if(beach)for(let m=0;m<16;m++){
 let h=rand()*(id===2?3.7:1.22)
 ball(g,'rock:777572',x+rand()*3,-.55,-5.8-rand()*7,1.06+rand(),h,1.7,7)
 if(id===2&&m%6===0)tree(g,x+.65*rand(),-7-rand()*5,4.8+rand()*3)
 }
 if(id===8){
 cyl(g,metal,x,3,-12,.45,.76,12+(j%2)*3)
 for(let y=2;y<9;y+=1.17)cyl(g,0xaa4228,x,y,-12,.69,.69,.29)
 box(g,metal,x,2,-8,3.95,3.87,4)
 for(let i=0;i<6;i++)box(g,light,x+i*.62-1.5,3.4,-5.97,.31,.33,.1)
 }
 }
 if(id===4){
 mesh(g,new T.TorusGeometry(7.5,.74,10,48),white,0,6,-18)
 for(let j=0;j<36;j++)ball(g,light,7.51*Math.cos(j*pi/18),6+7.51*Math.sin(j*pi/18),-17.25,.1,.1,.09,6)
 }

}
export function makeAnnex(scene,tree){
 const rooms=new Map()
 let lamp=new T.PointLight(0xffc888,0,9,1.55)
 scene.add(lamp)
 let active=null,enter=0
 return (r,t,s)=>{
 for(let g of rooms.values())g.visible=false
 lamp.visible=!!r
 if(!r){active=null;return}
 let id=r.field||(r.trip<0?r.unit||'A':r.trip),top=r.trip<0&&id?.endsWith('2')&&'ABCDEF'.includes(id[0])
 if(active!==r){active=r;enter=t}
 if(!rooms.has(id)){
 let g=group(scene,517,0,-95);if(top){roof(g,id);if(id==='C2')roofLink(g)}else if(r.trip<0){room(g,id);furnishings(g,id);storeroom(g,id)}else{island(g,r.trip,tree);if(r.field){outlying(g,r.field);fieldScenery(g,r.field,tree);fieldLanes(g,r.field,tree)}}
 registerScenery(g,id)
 batch(g);packScenery(g);prune(g);rooms.set(id,g)
 if(r.trip<0&&!top)g.door=swingDoor(g)
 if(r.field)g.signal=beacons(g,r.field)
 if(id==='G'){
  const shutter=group(g,0,2.71,-3.16),prior=g.signal
  for(let j=0;j<21;j++)box(shutter,j%3?'metal:42545c':'metal:506468',0,.09+j*.135,0,4.22,.129,.085)
  box(shutter,0xcf923a,0,.115,0,4.28,.13,.119)
  batch(shutter);packScenery(shutter)
  g.signal=s=>{prior?.(s);shutter.position.y=s.room.lock>0?0:2.75}
 }
 if(id==='D0'){
  const exit=group(g,.14,1.6,-4.71)
  label(exit,'비상문　→　잔교',0,0,.19,1.78,.44,'#15614d','#ffecb1')
  for(let j=0;j<7;j++)box(exit,'lit:8ae8ca',j<2?j*.88:1.84,-1.535,1.84+j*.81,.19,.012,.37)
  g.signal=s=>exit.visible=!!s.room.secret
 }
 }
 const g=rooms.get(id);g.visible=true;g.signal?.(s)
 if(g.door)g.door.rotation.y=-1.12*(1-T.MathUtils.smoothstep(t-enter,0,.72))
 lamp.position.set(516.3,1.44,-94.7);lamp.color.set(id==='C0'?0xff4c32:0xffc888);lamp.intensity=r.trip<0&&!top?19:4
 lamp.position.y=r.trip<0?2.66:1.44
 }
}
