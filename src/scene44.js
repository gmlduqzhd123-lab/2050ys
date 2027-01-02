import {rescueScene44} from './rescueScene44.js'
import {mount44,batch44} from './kits44.js'
import {shelterScene44} from './shelterScene44.js'
import {T} from './art.js'
import {wing35,level35,RISE,inFrame35} from './street35.js'
import {FLOOR35,SILL35,entry35} from './rooms35.js'
import {mission44} from './weather44.js'
import {crest44,channel44,filmIndex44} from './fourth44.js'

function reflected(root){
 const bars=batch44(root,box=>{
  for(const sign of [-1,1])for(let i=0;i<4;i++){
   const x=entry35.a+sign*1.823+(i-1.5)*.081
   box(i===3?0xffcb74:0x96ecfa,x,1.64,.292,.032,i===3?.32:.106,.009)
   box(i===3?0xf9b479:0x8fcce0,x,1.64,.059,.032,i===3?.32:.106,.009)
  }
 },true)
 const sheen=batch44(root,box=>{
  for(let i=0;i<4;i++)box(i===3?0xffb04f:0x80eaff,entry35.a+(i-1.5)*.187,.013,-.85,.048,.009,i===3?1.1:.43)
 },true)
 sheen.material.transparent=true;sheen.material.depthWrite=false;sheen.material.opacity=.46
 return (c,near,time)=>{
  bars.visible=sheen.visible=near&&c.step===0
  if(bars.visible)sheen.material.opacity=.28+.21*Math.sin(time*2.4)
 }
}
function record(root){
 const canvas=document.createElement('canvas');canvas.width=480;canvas.height=270
 const g=canvas.getContext('2d'),tex=new T.CanvasTexture(canvas)
 tex.colorSpace=T.SRGBColorSpace;tex.minFilter=T.LinearFilter;tex.generateMipmaps=false
 const screen=new T.Mesh(new T.PlaneGeometry(2.068,1.16),new T.MeshBasicMaterial({map:tex,toneMapped:false}))
 screen.position.set(-4.196,1.672,-3.58);screen.rotation.y=Math.PI/2;root.add(screen)
 let prev=''
 return (c,near)=>{
  screen.visible=near&&c.step===2
  if(!screen.visible)return
  const i=filmIndex44(c),key=c.seed+'-'+i
  if(key===prev)return
  prev=key
  const shape=crest44(c)[i],left=[55,132,185,80][i]
  const box=(color,x,y,w,h)=>{g.fillStyle=color;g.fillRect(x,y,w,h)}
  box('#8c9e95',0,0,480,270)
  box('#435652',0,171,480,99);box('#213f4a',left,0,227,160)
  g.fillStyle='#ffc372';g.beginPath()
  if(!shape){g.moveTo(left+22,139);g.lineTo(left+94,26);g.lineTo(left+164,139)}
  if(shape===1)g.arc(left+132,80,55,0,2*Math.PI)
  if(shape===2)g.rect(left+62,37,100,102)
  g.fill()
  box('#b48259',left,144,227,61);box('#e2be86',left-3,142,233,9)
  for(let j=0;j<3;j++){box('#4f4337',left+j*76,151,2,54);box('#ffe7b3',left+j*76+26,159,24,3)}
  box('#0b242d',0,222,480,48);box('#f2c283',0,221,120*(i+1),4)
  g.font='bold 20px sans-serif';g.fillStyle='#effded';g.fillText('복도   /   22:13:4'+i,21,255);g.fillText(i+1+'   /   4',394,255)
  for(let k=0;k<270;k+=4)box('#00181e23',0,k,480,1)
  tex.needsUpdate=true
 }
}
function library(root){
 const blind=batch44(root,box=>{
  for(let i=0;i<19;i++)box(i%2?0x885943:0x9b6247,0,-.067*i,0,3.504,.06,.028)
  box(0x5f392a,0,-1.26,0,3.54,.033,.05)
 })
 blind.position.set(42.275,FLOOR35+2.12,-.471)
 const marks=[0,1].map(i=>batch44(root,box=>{
  const bars=i?[1,1,0]:[0,1,1]
  for(const [j,k]of bars.entries()){
   box(0xffdd9d,41.78+j*.35,FLOOR35+1.48,-.405,k?.259:.077,.04,.014)
   box(0x95edec,43.396,FLOOR35+.72,-5.9+i*1.663+j*.167,.019,.04,k?.13:.052)
  }
 },true))
 const radio=batch44(root,box=>{
  for(const z of [-5.736,-4.073]){
   box(0x212b32,43.54,FLOOR35+.63,z,.25,.313,.57)
   box(0x050e14,43.41,FLOOR35+.713,z,.016,.113,.556)
   for(let k=0;k<7;k++)box(0x505c60,43.407,FLOOR35+.56,z+(k-3)*.06,.021,.08,.025)
   box(0x9aa4a8,43.54,FLOOR35+.96,z-.187,.014,.514,.017,-.08)
  }
 })
 let rise=null
 return (c,near,reduce)=>{
  radio.visible=near&&c.step===3&&c.part>0
  const open=c.part>1
  blind.visible=radio.visible
  if(!radio.visible||!open)rise=null
  if(radio.visible){
   if(open&&rise===null)rise=c.phase
   const f=open?reduce?1:Math.min(1,(c.phase-rise)/24):0
   blind.scale.y=1-.94*f*f*(3-2*f)
  }
  marks.forEach((o,i)=>{o.visible=radio.visible&&open&&i===channel44(c)})
 }
}
function interior44(scene,prime){
 const root=mount44(scene,wing35,level35+RISE+SILL35),entry=reflected(root),tv=record(root),window=library(root)
 const shelf=batch44(root,box=>{
  box(0xa77b57,-5.21,.18,-9.335,.491,.239,.123)
  box(0xe2cd97,-5.21,.275,-9.306,.404,.047,.116)
  box(0xffd077,-5.21,.193,-9.266,.166,.025,.022)
 })
 // 전자칠판에서 벤치로 넘어가는 첫 프레임 전에 수납장과 블라인드 재질도 준비한다.
 prime?.(root)
 return (c,v,reduced,clock)=>{
  root.visible=!!c&&c.step<4&&Math.abs(v.x-wing35.x)+Math.abs(v.z-wing35.z)<84
  if(!root.visible)return
  const [a,b]=inFrame35(wing35,v.x,v.z)
  entry(c,Math.abs(a+20)<13&&Math.abs(b)<18,reduced?0:clock/30)
  tv(c,Math.abs(a)<7&&b<0&&b>-10)
  window(c,a>32&&b<0,reduced)
  shelf.visible=c.step===3&&c.part===0&&Math.abs(a+5)<12&&b<-5
 }
}
export function scenes44(scene,prime){
 let indoor
 const shelter=shelterScene44(scene,prime),rescue=rescueScene44(scene)
 return (d,v,reduced)=>{
  const c=mission44(d.road33)
  if(c&&c.step<4&&!indoor)indoor=interior44(scene,prime)
  indoor?.(c,v,reduced,d.clock)
  shelter(d,v,reduced);rescue(d,c,v,reduced)
 }
}
