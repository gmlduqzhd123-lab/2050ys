import {T,group,box,mesh,ball,cyl} from './art.js'
import {weapons,pickups} from './armory.js'
import {actionPlace} from './exposure.js'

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
  if(i===1)mesh(core,new T.OctahedronGeometry(.105),m)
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
 const up=new T.Vector3(0,1,0)
 return (s,t,on,first,reduced)=>{
  for(let item of relics)if(item)item.plinth.visible=false
  for(let {root} of arcs)root.visible=false
  cuff.visible=!!on&&!!s.loadout&&!first&&s.mode!=='free'
  if(!on||!s.loadout)return
  cuff.children[1].material=cuff.children[2].material=tones[s.loadout.selected]
  for(let p of pickups(s)){
   const {plinth,core,b}=relics[p.id]
   plinth.visible=true;plinth.position.set(p.x,p.y,p.z)
   core.position.y=.91+(reduced?0:Math.sin(t*2.68)*.053)
   core.rotation.set(.18,reduced?0:t*1.35,.25)
   if(p.id===1)b.rotation.x=t
  }
  const a=s.pulse
  if(!a||a.place!==actionPlace(s))return
  if(first)emitter.set(.16,-.136,-.52).applyMatrix4(cam.matrixWorld)
  else hand.getWorldPosition(emitter)
  const m=tones[a.id],u=a.age/16
  for(let [i,p] of a.points.entries()){
   const {root,line,ripple,burst}=arcs[i]
   root.visible=true;root.position.set(p.x+(s.room?517:0),p.y,p.z-(s.room?95:0))
   const len=v.subVectors(emitter,root.position).length()
   line.position.copy(v).multiplyScalar(.5);line.quaternion.setFromUnitVectors(up,v.normalize())
   line.scale.set(1-u,len,1-u);line.visible=u<.47
   ripple.quaternion.copy(cam.quaternion)
   ripple.scale.setScalar((.18+u*(reduced?.43:1.02))*(a.hit?1:.5))
   ripple.visible=u<.75;ripple.material=line.material=m
   burst.forEach((bit,j)=>{
    bit.material=m;bit.visible=!reduced&&a.hit
    const angle=j*2.4,r=(.15+u*.7)*(.63+(j%3)*.2)
    bit.position.set(r*Math.sin(angle),r*Math.cos(angle)-u*u*.62,r*.6*Math.sin(j*4))
    bit.scale.setScalar(.036*(1-u))
   })
  }
 }
}
