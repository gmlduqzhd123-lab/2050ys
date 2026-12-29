import {Group,Vector3} from 'three'
import {gait24} from '../src/life24.js'
import {footwork} from '../src/animation.js'
import {velocity37} from '../src/locomotion37.js'

// 게임의 엉덩이·무릎·발목 길이와 같은 좌표계를 만든다. 틱 사이의 자세도 검사한다.
export function skeleton(hz,ground=()=>({y:.004})){
 const root=new Group(),waist=new Group(),parts=[],dt=1/hz
 const p={waist,parts,blend:{},hero:true},stride={},state={world:true,field19:true}
 root.add(waist)
 root.position.y=.018
 for(const d of [-1,1]){
  const hip=new Group(),knee=new Group(),ankle=new Group()
  waist.add(hip);hip.add(knee);knee.add(ankle)
  hip.position.x=d*.103;knee.position.y=-.435;ankle.position.y=-.394
  parts.push({d,hip,knee,ankle})
 }
 const v={moveX25:0,moveZ25:0}
 function frame(dx,dz){
  root.position.x+=dx;root.position.z+=dz
  const {x,z}=root.position
  const {pace}=gait24(stride,{x,z,yaw:0},dt)
  state.walk37=stride.ground
  waist.position.set(0,.919,0)
  footwork(p,root,state,pace,0,0,stride.ground.phase,dt,ground)
  return parts.map(o=>({
   pos:o.ankle.getWorldPosition(new Vector3()),angle:o.knee.rotation.x,
   plant:!!o.stance,lock:!!o.lock
  }))
 }
 frame(0,0)
 const tick=(x,z)=>{
  velocity37(v,x*.17,-z*.17)
  const n=hz/30,out=[]
  for(let i=0;i<n;i++)out.push(frame(v.moveX25/n,v.moveZ25/n))
  return out
 }
 return {tick,frame,stride,root,parts,state,v}
}
