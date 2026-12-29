import {followLimit} from './motionFrame.js'
import {clearFraction} from './clearance.js'

// 짧은 틈을 지나며 렌즈가 앞뒤로 펌프질하는 것을 막는다.
// 벽에 가까워질 때의 안전 거리는 시간 보간을 거치지 않는다.
export function cameraBudget35(){
 let hold=0,ground=null,cover=0,release=0
 let world,seat,lastX,lastZ,lastYaw,lastDist,lastHeight,limit,high,tx,tz,jam
 let px,pz,pan
 const cars=new Array(12)
 function reset(){
  hold=cover=release=0;ground=null;world=null;px=undefined
 }
 function follow(length,available,desired,dt){
  if(length==null){hold=0;release=0;return available}
  if(available<desired-.05&&available<=length+.012){hold=.095;release=0}
  else hold=Math.max(0,hold-dt)
  if(hold>0&&available>length)return length
  // 벽 쪽으로는 즉시 당기고 다시 멀어질 때에만 가속한다.
  if(available<=length)return available
  release=Math.min(1,release+dt/.125)
  return followLimit(length,available,dt*release)
 }
 // 모퉁이와 옆걸음에서 두 번만 미리 살핀다. 시점을 고정하면 비스듬히
 // 스쳐 가는 벽도 늦지 않게 감지하도록 150·390ms 앞까지 살핀다.
 // 실제 광선 검사보다 멀어질 수 없다. 다음 위치가 바뀌면 기존 복귀 곡선을 따른다.
 function anticipate(x,z,yaw,arm,room,dt,clear,stable=false){
  const ax=x-px,az=z-pz,angle=yaw-pan
  px=x;pz=z;pan=yaw
  if(arm==null||arm<.3||!(dt>0&&dt<.09)||!(ax*ax+az*az<.64))return room
  const spin=Math.atan2(Math.sin(angle),Math.cos(angle))
  const back=az*Math.cos(yaw)-ax*Math.sin(yaw)>.55*dt
  if(Math.abs(spin)>.55)return room
  const side=Math.abs(ax*Math.cos(yaw)+az*Math.sin(yaw))
  if(!back&&Math.abs(spin)<.15*dt&&side<(stable?.045:.55)*dt)return room
  const omega=Math.max(-6,Math.min(6,spin/dt)),end=Math.min(room,arm+.28)+.1
  let limit=room
  for(let j=0;j<2;j++){
   const lead=stable?(j?.39:.15):(j?.17:.075),a=yaw+Math.max(-.8,Math.min(.8,omega*lead))
   const sx=x+ax*lead/dt,sz=z+az*lead/dt,dx=Math.sin(a),dz=Math.cos(a)
   for(let k=.32;k<=end;k+=.3){
    if(clear(sx-dx*k,sz+dz*k))continue
    // 거친 탐색 간격이 그대로 카메라에 전달되지 않게 첫 충돌 구간만 좁힌다.
    // 먼 구역은 추가 검사하지 않는다. 실제 벽까지의 거리(room)가 항상 상한이다.
    let lo=k-.3,hi=k
    for(let n=0;n<5;n++){
     const mid=(lo+hi)*.5
     if(clear(sx-dx*mid,sz+dz*mid))lo=mid
     else hi=mid
    }
    const safe=Math.max(.25,lo-.14)
    if(safe<arm)limit=Math.min(limit,arm-Math.min((stable?12.4:13)*dt,(arm-safe)*Math.min(1,(stable?2.7:1.3)*dt/lead)))
    break
   }
  }
  return limit
 }
 function height(value,crouch,dt,steady){
  const target=crouch?.36:0
  if(ground===null||Math.abs(value-ground)>.65){ground=value;cover=target}
  const smooth=Math.exp(-(steady?11:18)*dt)
  // 경사면에서는 발과 지면이 따로 움직이지 않도록 지연을 6 cm 이내로 둔다.
  ground=value+Math.max(-.06,Math.min(.06,(ground-value)*smooth))
  cover=target+(cover-target)*Math.exp(-14*dt)
  return ground-cover
 }
 // 실제 거리에서 정지한 채 같은 곳을 바라보는 경우에만 기존 검사 결과를 쓴다.
 // 이동, 시선/줌, 차량 배치, 장애물 개방, 차체 위로 올라서는 순간에는 다시 검사한다.
 function trace(d,hill,x,z,yaw,dist,clear,beam=0){
  const p=d.high29
  if(hill){
   let same=world===d&&seat===d.seat&&lastX===x&&lastZ===z&&lastYaw===yaw&&lastDist===dist&&lastHeight===beam&&
    high===p?.id&&tx===p?.tx&&tz===p?.tz&&jam===d.road33.jam35
   for(let i=0;i<3;i++){
    const v=d.cars[i],j=i*4
    if(cars[j]!==v.x||cars[j+1]!==v.z||cars[j+2]!==v.yaw||cars[j+3]!==v.model34){
     cars[j]=v.x;cars[j+1]=v.z;cars[j+2]=v.yaw;cars[j+3]=v.model34;same=false
    }
   }
   if(same)return limit
   world=d;seat=d.seat;lastX=x;lastZ=z;lastYaw=yaw;lastDist=dist;lastHeight=beam
   high=p?.id;tx=p?.tx;tz=p?.tz;jam=d.road33.jam35
  }else world=null
  for(let k=.15;k<dist+.14;k+=.14){
   const end=Math.min(k,dist)
   if(clear(end))continue
   const start=k-.14
   const ratio=clearFraction(r=>clear(start+r*(end-start)),6)
   return limit=Math.max(.08,start+(end-start)*ratio-.05)
  }
  return limit=dist
 }
 return {reset,follow,anticipate,height,trace}
}
