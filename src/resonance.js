import {device23} from './finish23.js'
import {melee,ranged} from './gear19.js'
import {prop18,worn18} from './models18.js'
import {post17} from './operation17.js'
import {T,group,box,mesh,ball,cyl} from './art.js'
import {weapons,pickups,nearby} from './armory.js'
import {signalAt} from './harbor14.js'
import {journalSpot,findBox} from './journey.js'
import {actionPlace} from './exposure.js'

export function boatHook(parent,size,m){
 const hook=group(parent)
 hook.scale.setScalar(size)
 const steel='metal:b6bfba',leather='leather:453d33'
 const curve=new T.CatmullRomCurve3([[0,-.6],[0,.39],[.06,.67],[.28,.76],[.47,.62],[.44,.39],[.34,.31]].map(([x,y])=>new T.Vector3(x-.16,y,0)))
 mesh(hook,new T.TubeGeometry(curve,30,.056,9,false),steel)
 cyl(hook,leather,-.16,-.33,0,.081,.09,.73,16)
 for(let j=0;j<7;j++)cyl(hook,j%3?steel:m,-.16,-.63+j*.1,0,.089,.092,.023,12)
 cyl(hook,m,-.16,.13,0,.072,.072,.052,14)
 return hook
}
const ring=(parent,mat,r,w)=>mesh(parent,new T.TorusGeometry(r,w,7,32),mat)
const color=w=>new T.MeshBasicMaterial({color:w.tint,toneMapped:false})
export function resonance(scene,cam,hand){
 const tones=weapons.map(color),v=new T.Vector3(),emitter=new T.Vector3()
 const relics=weapons.map((w,i)=>{
  const plinth=group(scene),m=tones[i],core=group(plinth,0,.94,0)
  if(!i){plinth.visible=false;return null}
  box(plinth,'metal:394d50',0,.157,0,.57,.315,.475,.04)
  for(let k of [-1,1]){
   box(plinth,'metal:6a7473',k*.19,.16,0,.067,.345,.49,.015)
   box(plinth,m,0,.19,.242*k,.16,.035,.016)
  }
  cyl(plinth,0x212932,0,.33,0,.206,.243,.055,18)
  ring(plinth,m,.161,.011).rotation.x=Math.PI/2
  ring(plinth,m,.407,.008).rotation.x=Math.PI/2;plinth.children.at(-1).position.y=.035
  const a=ring(core,m,.21,.013),b=ring(core,m,.14,.012)
  b.rotation.y=i===1?1.43:.22
  if(i>=4){
   a.visible=b.visible=false
   const p=prop18(core,i,i===8?1.8:1)
   if(melee(i))p.position.y=-.135
   else p.rotation.y=1.21
  }else if(i===1)mesh(core,new T.OctahedronGeometry(.105),m)
  else if(i===3){a.visible=b.visible=false;boatHook(core,.36,m)}
  else {a.scale.y=.71;b.scale.y=.64;ring(core,m,.078,.012)}
  return {plinth,core,b}
 })
 const cuff=group(hand,0,.04,0)
 cyl(cuff,0x213331,0,0,0,.061,.058,.07,16)
 for(let i of [-1,1]){const m=ring(cuff,tones[0],.061,.005);m.rotation.x=Math.PI/2;m.position.y=i*.026}
 const arcs=Array.from({length:4},()=>{
  let root=group(scene),line=mesh(root,new T.CylinderGeometry(.012,.024,1,8),tones[0])
  let ripple=ring(root,tones[0],1,.021)
  const burst=Array.from({length:9},()=>ball(root,tones[0],0,0,0,.024,.024,.024,5))
  return {root,line,ripple,burst}
 })
 const cap=group(cuff,0,.008,.057)
 box(cap,'metal:55595c',0,0,0,.084,.088,.024,.009)
 const socket=group(cap,0,0,.015)
 const discs=[0,1,2,3].map(i=>device23(socket,i,.041))
 const portable=worn18(cuff)
 const rescueHook=boatHook(cuff,.31,tones[3]);rescueHook.position.set(.062,-.12,.016);rescueHook.rotation.z=2.82
 const sphere=mesh(socket,new T.IcosahedronGeometry(.027,1),tones[1])
 const crest=ring(socket,tones[2],.03,.004)
 const rim=ring(socket,tones[2],.019,.002)
 const charge=box(socket,tones[0],0,0,0,.047,.009,.005)
 const ground=mesh(scene,new T.RingGeometry(.973,1,64),new T.MeshBasicMaterial({color:0xab9ae4,opacity:.45,transparent:true,depthWrite:false,side:T.DoubleSide}))
 ground.rotation.x=-Math.PI/2
 const beacon=group(scene)
 box(beacon,'metal:b44b29',0,.52,0,.55,1.04,.44,.031)
 box(beacon,'metal:343e41',0,.889,.216,.45,.32,.052)
 for(const side of [-1,1]){
  box(beacon,'lit:f5cc95',0,.69,.221*side,.5,.078,.021)
  box(beacon,'lit:95ffdb',0,.961,.25*side,.287,.089,.012)
 }
 const halo=ring(beacon,tones[1],.18,.012);halo.position.y=1.46
 const glints=Array.from({length:10},()=>mesh(scene,new T.OctahedronGeometry(.083),tones[1]))
 const up=new T.Vector3(0,1,0)
 return (s,t,on,first,reduced)=>{
  for(let item of relics)if(item)item.plinth.visible=false
  for(let {root} of arcs)root.visible=false
  const point=on&&(post17(s)||signalAt(s))
  beacon.visible=!!point
  if(point){
   beacon.position.set(point.x,point.y+.024,point.z)
   beacon.rotation.y=Math.atan2(s.x-point.x,s.z-point.z)
   halo.position.y=1.38+(reduced?0:.091*Math.sin(3*t))
  }
  for(let o of glints)o.visible=false
  if(on&&!s.room&&s.revealUntil>s.tick&&s.area.length===1){
   for(let i=0;i<glints.length;i++){
    const p=i===9?findBox(s.area):journalSpot(i)
    if(i<9?(p.k!==s.area||s.notes.includes(i)):s.loot.includes(s.area))continue
    const gem=glints[i];gem.visible=true;gem.position.set(p.x,(p.y||s.y)+1.39,p.z);gem.rotation.y=t
   }
  }
  ground.visible=false
  cuff.visible=!!on&&!!s.loadout&&!first&&s.mode!=='free'
  if(!on||!s.loadout)return
  cuff.children[1].material=cuff.children[2].material=tones[s.loadout.selected]
  const selected=s.loadout.selected
  const tip=portable(s,!s.exposure&&!first,reduced)
  discs.forEach((d,i)=>d.visible=selected===i)
  rescueHook.visible=selected===3
  sphere.visible=selected===1;crest.visible=rim.visible=selected===2;charge.visible=selected===0
  socket.rotation.z=reduced?0:t*.81
  const sites=pickups(s),pick=nearby(s)[0]?.id
  for(let p of sites){
   const {plinth,core,b}=relics[p.id]
   let q=s.room||s,near=Math.hypot(p.x-q.x,p.z-q.z)
   const scale=p.id===pick?1:near<6&&p.id>=4?.88:near<2.3?.46:s.revealUntil>s.tick?.76:s.started?.5:.74
   core.visible=p.id>=4&&near<6||p.id===pick||s.revealUntil>s.tick||(!s.started&&near<3&&s.aimedDrop===p.id)
   core.scale.setScalar(scale);plinth.visible=true;plinth.position.set(p.x+(s.room?517:0),p.y,p.z-(s.room?95:0))
   core.position.x=core.position.z=0;core.position.y=.91+(reduced?0:Math.sin(t*2.68)*.053)
   core.rotation.set(.18,reduced?0:t*1.35,.25)
   if(p.id===1)b.rotation.x=t
  }
   const grip=s.handPose
   if(grip?.loot&&grip.age<9&&(!s.room||s.room.front)){
    const {core,plinth}=relics[grip.id],u=T.MathUtils.smoothstep(grip.age,0,8)
    if(first)emitter.set(.19,-.2,-.44).applyMatrix4(cam.matrixWorld)
    else hand.getWorldPosition(emitter)
    core.visible=true;plinth.visible=true;plinth.position.set(grip.x+(s.room?517:0),grip.y-.91,grip.z-(s.room?95:0))
    core.position.set(0,.91,0).lerp(emitter.sub(plinth.position),u);core.position.y+=.106*Math.sin(u*Math.PI);core.scale.setScalar(.85-.68*u)
   }
   const a=s.pulse
  if(!a||a.windup||a.place!==actionPlace(s))return
  if(first)emitter.set(.16,-.136,-.52).applyMatrix4(cam.matrixWorld)
  else (tip||hand).getWorldPosition(emitter)
  const m=tones[a.id],u=Math.min(1,(a.age-(a.touched||0))/16)
  if(a.id===2&&!s.room&&u<.75){
   ground.visible=true;ground.position.set(s.x,s.y+.079,s.z);ground.rotation.z=s.yaw
   ground.scale.setScalar(.38+5.62*Math.min(1,u*1.8))
   ground.material.opacity=.52*(1-u)
  }
  for(let [i,p] of a.points.entries()){
   const {root,line,ripple,burst}=arcs[i]
   root.visible=true;root.position.set(p.x+(s.room?517:0),p.y,p.z-(s.room?95:0))
   const len=v.subVectors(emitter,root.position).length()
   if(len<.01){root.visible=false;continue}
   line.position.copy(v).multiplyScalar(.5);line.quaternion.setFromUnitVectors(up,v.normalize())
   const width=ranged(a.id)?.29:1
   line.scale.set(width*(1-u),len,width*(1-u));line.visible=(a.id<3||a.id===7||ranged(a.id))&&u<(a.id===1?.29:.145)
   ripple.quaternion.copy(cam.quaternion)
   ripple.scale.setScalar((.045+u*(reduced?.28:.65))*(a.hit?1:.5))
   ripple.visible=u<(ranged(a.id)?.14:.46);ripple.material=line.material=m
   burst.forEach((bit,j)=>{
    bit.material=m;bit.visible=!reduced&&a.hit
    const angle=j*2.4,r=(.15+u*.7)*(.63+(j%3)*.2)
    bit.position.set(r*Math.sin(angle),r*Math.cos(angle)-u*u*.62,r*.6*Math.sin(j*4))
    bit.scale.setScalar((ranged(a.id)?.016:.036)*(1-u))
   })
  }
  return tip
 }
}
