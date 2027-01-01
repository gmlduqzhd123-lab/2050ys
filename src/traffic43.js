// 시뮬레이션은 초당 30회. 속도 m/s, 제동 m/s². 배와 자동차의 후진 및 계류 한계는 별개다.
export const pavement43=Object.freeze({mini:30,suv:34,truck:26,bike:36,medic:30,moto:31,taxi:36,police:38,cycle:15.2,kick:14,bus:23})
export const reverse43=q=>q?.reverse??q.top*.16
export function torque43(power,speed,throttle){
 // 주차와 천천히 미는 스틱은 섬세하게, 직선에서 가속을 이어 가면 토크가 붙는다.
 if(throttle<=0)return power
 return power*(1+Math.min(.95,Math.max(0,(speed-4)*.14)))
}
export function braking43(decel,speed,wet){
 // 급제동은 고속일 때 강하게, 마지막 8m/s는 원래의 차종별 제동감을 유지한다.
 return decel+Math.max(0,speed*speed-64)*(wet?.053:.098)
}
export const steering43=speed=>1/(1+Math.max(0,Math.abs(speed)-12)*.013)
export function speedValid43(v,i,q){
 const n=v.v
 if(!Number.isFinite(n))return false
 // 구 버전에서 허용한 정차·복원 범위와 선박 상한은 유지한다.
 return n>=-10&&n<=(i<3&&q?Math.max(22,q.top):22)
}
export function sweep43(d,i,x,z,yaw,free,slide){
 const v=d.cars[i],dx=x-v.x,dz=z-v.z,da=yaw-v.yaw
 const steps=Math.max(1,Math.ceil((Math.hypot(dx,dz)+Math.abs(da)*2.8)/.36))
 for(let k=1;k<steps;k++){
  const t=k/steps,cx=v.x+t*dx,cz=v.z+t*dz,a=v.yaw+t*da
  if(!free(d,i,cx,cz,a)){
   // 접촉점 너머의 빈 칸을 목적지로 쓰지 않는다.
   const t0=(k-1)/steps
   v.x+=dx*t0;v.z+=dz*t0;v.yaw+=da*t0
   return slide?.(d,i,cx,cz,a)||null
  }
 }
 if(!free(d,i,x,z,yaw))return slide?.(d,i,x,z,yaw)||null
 return true
}

// 급제동을 눌렀고 진행선에 정차 차량이 있으면 차체 앞뒤 간격으로 필요한 감속을 보정한다.
export function brakeAssist43(d,i,q,resolve,normal){
 const v=d.cars[i],speed=Math.abs(v.v)
 if(speed<=1)return normal
 const sign=Math.sign(v.v),sx=Math.sin(v.yaw),sz=-Math.cos(v.yaw)
 let force=normal
 for(let j=0;j<3;j++){
  if(i===j)continue
  const target=d.cars[j],dx=target.x-v.x,dz=target.z-v.z
  const ahead=sign*(dx*sx+dz*sz)
  if(ahead<=0||ahead>Math.min(45,speed*1.35+7))continue
  const r=resolve(target,j),a=target.yaw-v.yaw
  if(Math.abs(dx*sz-dz*sx)>r.radius+q.radius+(r.half-r.radius)*Math.abs(Math.sin(a)))continue
  const room=ahead-q.half-r.radius-(r.half-r.radius)*Math.abs(Math.cos(a))-.65
  // 지나치게 가까이서 누른 경우 충돌 판정을 생략하지 않는다.
  force=Math.max(force,Math.min(speed*speed/(2*Math.max(.32,room)),14+speed*1.6))
 }
 return force
}
