import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,Vector3} from 'three'
import {footwork} from '../src/animation.js'
import {support,advance} from '../src/gait.js'
import {surface} from '../src/rules.js'
function rig(){
 const root=new Group(),waist=new Group(),parts=[];root.add(waist)
 for(const d of [-1,1]){
  const hip=new Group(),knee=new Group(),ankle=new Group()
  hip.position.x=d*.103;knee.position.y=-.435;ankle.position.y=-.394
  waist.add(hip);hip.add(knee);knee.add(ankle);parts.push({d,hip,knee,ankle})
 }
 return {root,waist,parts,blend:{}}
}
for(const stairs of [true,false])test('9.1 '+(stairs?'고소동 계단':'급정지와 지지발 회전')+' 수평 지지 오차 95백분위 3cm 이내',()=>{
 const actor=rig(),{root,waist,parts}=actor,errors=[]
 for(let i=0;i<180;i++){
  let z=stairs?-84.84-i*.028:5
  root.position.set(stairs?41.91:106,surface(stairs?41.91:106,z).y+.014,z)
  root.rotation.y=stairs?0:Math.min(i,22)*.053
  waist.position.y=.908
  const phase=advance(i*.028,0,0)
  footwork(actor,root,{world:true,twist:stairs?0:.45},stairs?1:0,0,0,phase,1/60)
  for(let leg of parts){
   const ref=stairs?leg.stance:leg.lock
   if(!ref||stairs&&support(phase,leg.d,0,0).weight<.99)continue
   const p=leg.ankle.getWorldPosition(new Vector3())
   errors.push(Math.hypot(p.x-ref.x,p.z-ref.z))
  }
 }
 const p95=errors.sort((a,b)=>a-b)[Math.floor(errors.length*.95)]
 console.log(stairs?'stairs':'pivot',errors.length,'p95 cm',Math.round(p95*10000)/100)
 assert(errors.length>80);assert(p95<.03)
})
