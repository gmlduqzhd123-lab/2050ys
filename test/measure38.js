import {skeleton} from './strideRig.js'
import {cameraBudget35} from '../src/cameraBudget35.js'

// 1초간 속도를 안정시킨 뒤 20초를 측정한다. 잠금 플래그가 사라져도
// 보행 주기상 지지해야 하는 전체 시간 동안의 실제 발목 위치를 비교한다.
export function support38(hz,speed,seconds=20){
 const r=skeleton(hz),feet=[null,null]
 let drift=0,steps=0,frames=0,missing=0
 for(let i=0;i<(seconds+1)*hz;i++){
  const q=r.frame(0,-speed/hz)
  if(i<hz)continue
  for(let k=0;k<2;k++){
   if(!r.parts[k].foot37.support){feet[k]=null;continue}
   const a=q[k]
   if(!feet[k]){feet[k]=a.pos;steps++}
   frames++
   if(!a.plant)missing++
   drift=Math.max(drift,Math.hypot(a.pos.x-feet[k].x,a.pos.z-feet[k].z))
  }
 }
 return {speed,steps,frames,missing,drift}
}

// 마지막 이동 프레임과 첫 감속 프레임도 한 쌍으로 센다.
export function stops38(hz,speed,count=200){
 const r=skeleton(hz)
 let early=0,late=0,foot=0,rest=0,lock=0,locked=0,jerk=0
 for(let i=0;i<count;i++){
  let prev
  for(let j=0;j<10+(i*17)%47;j++)prev=r.tick(0,speed).at(-1)
  const z=r.root.position.z,velocity=[0,0]
  let n=0,delay=0
  for(let j=0;j<22;j++)for(const q of r.tick(0,0)){
   const t=++n/hz
   if(!q.every(a=>a.lock))delay=t
   for(let k=0;k<2;k++){
    const delta=(q[k].angle-prev[k].angle)*180/Math.PI
    if(t<.18)early=Math.max(early,Math.abs(delta))
    else if(t<=.6){
     late=Math.max(late,Math.abs(delta))
     foot=Math.max(foot,q[k].pos.distanceTo(prev[k].pos))
    }
    if(n>1)jerk=Math.max(jerk,Math.abs(delta-velocity[k]))
    velocity[k]=delta
   }
   prev=q
  }
  if(prev.every(a=>a.lock))locked++
  lock=Math.max(lock,delay)
  rest=Math.max(rest,Math.abs(z-r.root.position.z))
 }
 return {speed,early,late,foot,jerk,rest,lock,locked}
}

export function wall38(hz){
 const lens=cameraBudget35(),dt=1/hz,clear=(x,z)=>z<8
 let arm,last,sign=0,flips=0,n=0,peak=0,margin=Infinity
 for(let i=0;i<=Math.floor(7.6*hz/3.57);i++){
  const z=i*3.57/hz
  const safe=lens.trace({},false,0,z,0,3.55,k=>clear(0,z+k))
  const predicted=lens.anticipate(0,z,0,arm,safe,dt,clear)
  arm=lens.follow(arm,predicted,3.55,dt)
  margin=Math.min(margin,8-z-arm)
  const camera=z+arm,dx=camera-last
  if(arm<3.2&&arm>.68){
   n++;peak=Math.max(peak,Math.abs(dx))
   if(Math.abs(dx)>.005){
    if(sign&&Math.sign(dx)!==sign)flips++
    sign=Math.sign(dx)
   }
  }
  last=camera
 }
 return {hz,n,flips,peak,margin}
}
