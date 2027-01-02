import {T,shadow} from './art.js'
import {entrance44} from './shelter44.js'
import {present44} from './weather44.js'
import {target44} from './guide44.js'
import {halls35,level35} from './street35.js'
import {tables43,court43} from './court43.js'
import {chairRow43} from './hall43.js'
import {mount44,batch44} from './kits44.js'

const tube=0x606975,white=0xeee7d6,green=0x236956,brown=0xb0794e,navy=0x293c4d
function tent(box,x,width){
 for(const e of [-1,1]){
  const a=x+e*(width/2-.13)
  for(const side of [-1,1])box(tube,a,.42,.4*side,.047,.84,.048)
  box(tube,a,.26,0,.055,.042,.81)
 }
 box(0x553931,x,.837,0,width,.084,1)
 box(brown,x,.879,0,width,.036,1.04)
}
function cross(box,x,y,z,size){
 box(white,x,y,z,size,size,.012)
 box(green,x,y,z+.01,size*.73,size*.215,.014)
 box(green,x,y,z+.011,size*.215,size*.73,.014)
}
function beds(box){
 for(const x of [-1.04,1.04]){
  for(const a of [-.786,.786])for(const e of [-1,1])box(tube,x+a,.221,e*.346,.041,.465,.04)
  for(const e of [-1,1])box(tube,x,.437,e*.421,1.913,.057,.061)
  box(0xc9c5b9,x,.495,0,1.857,.072,.835);box(white,x+.71,.589,0,.347,.13,.663)
  box(0x527978,x-.36,.582,0,1.137,.115,.913)
  box(green,x-.35,.47,.452,1.149,.185,.042)
  for(let k=0;k<2;k++)box(0x82ab9c,x-.752+.141*k,.643,0,.047,.009,.918)
 }
 box(tube,.082,1.01,-.611,.03,2.02,.03)
 cross(box,.082,1.88,-.56,.512)
}
function console44(box){
 tent(box,0,3.8)
 for(const x of [-1.1,1.02]){
  box(navy,x,1.161,-.25,.805,.483,.343)
  box(0x13212a,x,1.166,-.069,.75,.447,.032)
  box(0x539987,x-.123,1.228,-.048,.408,.134,.021)
  for(let i=0;i<6;i++)box(0xacbdb7,x-.29+i*.064,1.071,-.045,.034,.04,.019)
  box(0x36454e,x+.242,1.158,-.04,.113,.16,.091)
  box(0x445467,x-.335,1.759,-.241,.012,.771,.013,0,0,.08)
 }
 box(0x756955,0,.972,.141,1.017,.147,.554)
 box(0xf2e0bb,0,1.055,.141,.934,.025,.51)
 for(let i=0;i<4;i++)box(0x648b87,.048,1.069,i*.097,.846,.003,.014)
 box(0x39434c,0,1.236,-.253,.074,.676,.035)
 box(0x20282f,0,1.509,-.286,.81,.443,.149)
 box(0x518d83,0,1.509,-.201,.743,.376,.022)
 for(const x of [-1.45,1.45])box(0x526562,x,.213,.023,.699,.43,.6)
}
function food(box){
 tent(box,0,3.93)
 box(green,0,.586,.51,3.984,.602,.033)
 for(let i=0;i<9;i++){
  const x=-1.704+i*.165
  box(0x86aeb4,x,1.067,.218,.133,.314,.137)
  box(0x477182,x,1.245,.218,.07,.05,.074)
  box(white,x,1.065,.218,.145,.078,.152)
 }
 for(const x of [.276,1.266]){
  box(0xb5b2a3,x,1.079,.02,.772,.36,.674)
  box(0xebe1c9,x,1.274,.02,.794,.044,.689)
  box(0x363e43,x,1.326,.02,.124,.075,.087)
 }
 for(let i=0;i<4;i++){
  box(0xb99056,-1.4+i*.84,.247,0,.755,.491,.686)
  box(0x997745,-1.4+i*.84,.248,0,.185,.51,.696)
 }
 cross(box,0,.614,.535,.416)
}
function row44(root,index){
 const [x,z]=tables43[index+2],holder=new T.Group()
 holder.position.set(x,0,z);root.add(holder)
 shadow(holder,0,.012,0,5.34,1.78)
 const chairs=batch44(holder,chairRow43)
 let ready,last,at=-1
 return (base,clock,reduced)=>{
  const on=base>index
  if(on&&!ready)ready=batch44(holder,[beds,console44,food][index])
  if(on!==last){at=last===undefined||reduced?clock-60:clock;last=on}
  const alpha=Math.max(0,Math.min(1,(clock-at)/22)),f=on?alpha:1-alpha
  chairs.visible=f<.47
  if(chairs.visible){
   chairs.scale.y=1-f*1.8;chairs.scale.z=1-f*1.54
   chairs.position.z=-f*.72
  }
  if(ready){ready.visible=f>=.47;ready.scale.y=Math.max(.037,1-(1-f)*(1-f)*3.39)}
 }
}
export function shelterScene44(scene,prime){
 const g=halls35.hall.box
 let root,rows,aim
 return (d,v,reduced)=>{
  const near=Math.hypot(v.x-g.x,v.z-g.z)<54
  if(!near){if(root)root.visible=false;return}
  if(!root){
   root=mount44(scene,g,level35+court43.level)
   rows=[0,1,2].map(i=>row44(root,i))
   aim=new T.Mesh(new T.RingGeometry(.104,.153,4),new T.MeshBasicMaterial({color:0xffd586,toneMapped:false,side:T.DoubleSide,depthWrite:false}))
   root.add(aim)
   prime?.(root)
  }
  root.visible=true
  const c=present44(d.road33),open=!!c
  for(const row of rows)row(open?c.base:0,d.clock,reduced)
  aim.visible=!!open&&c.step>=5&&(c.step<=6||c.step===9&&c.part===1)
  if(aim.visible){
   const t=target44(d.road33)
   if(t?.room!=='gym'){aim.visible=false;return}
   if(t.id.startsWith('crew')){
    const actor=entrance44(c,Number(t.id.at(-1)))
    aim.position.set(actor.x,2.23,actor.z)
   }else aim.position.set(t.a,1.85,t.b)
   aim.rotation.y=g.yaw-v.yaw-(d.look||0)
  }
 }
}
