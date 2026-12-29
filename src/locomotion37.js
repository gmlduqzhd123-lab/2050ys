// 목표 속도의 95%까지 걸리는 시간. 게임 시계는 초당 30틱이다.
const response=seconds=>1-Math.exp(-3/(seconds*30))
const start=response(.20),pivot=response(.18),reverse=response(.25),land=response(.15)
const stop=1-Math.exp(-4.6/(.18*30))

export function velocity37(d,x,z){
 const vx=d.moveX25,vz=d.moveZ25
 const length=Math.hypot(x,z)
 let gain=stop
 if(length){
  const old=Math.hypot(vx,vz)
  const dot=old>.001?(x*vx+z*vz)/(length*old):1
  gain=d.air29?land:dot<-.2?reverse:dot<.72?pivot:start
 }
 d.moveX25=vx+(x-vx)*gain
 d.moveZ25=vz+(z-vz)*gain
 if(!length&&Math.abs(d.moveX25)+Math.abs(d.moveZ25)<.0017)d.moveX25=d.moveZ25=0
}

const tau=2*Math.PI
function smooth(x,low,high){
 const t=Math.max(0,Math.min(1,(x-low)/(high-low)))
 return t*t*(3-2*t)
}

// 화면에 나타난 실제 이동량으로 한 주기를 계산한다. 방향을 바꿀 때도 공중에
// 있는 발이 뒤로 되감기지 않는다. 후진은 발끝을 먼저 내리고 낮게 들어 올린다.
export function steps37(g,dx,dz,yaw,dt,reset=false){
 const distance=Math.hypot(dx,dz)
 if(reset||!(distance<1.2)){
  g.phase=g.side=g.forward=g.speed=g.back=g.run=g.weight=0
  g.length=1.42;g.reset=true
  return
 }
 if(!(dt>0))return
 g.reset=false
 const k=1-Math.exp(-22*dt),s=Math.sin(yaw),c=Math.cos(yaw)
 const v=Math.min(5.5,distance/dt)
 if(distance>1e-5){
  const side=(dx*c+dz*s)/distance,forward=(dx*s-dz*c)/distance
  // 반대 방향으로 꺾을 때는 체중을 옮길 시간을 주고, 발을 딛기 전 첫 입력은 바로 받는다.
  const rate=g.speed<.07?1:side*g.side+forward*g.forward<0?1-Math.exp(-13*dt):k
  g.side+=(side-g.side)*rate
  g.forward+=(forward-g.forward)*rate
 }
 g.speed+=(v-g.speed)*k
 g.back=smooth(-g.forward,.06,.8)
 g.weight=smooth(g.speed,0,1.12)
 g.run=smooth(g.speed,1.8,4.85)
 const loss=.28*g.back+.34*Math.abs(g.side)
 g.length=Math.max(.54,1.42+1.5*smooth(g.speed,.45,5.1)-loss)
 g.phase+=distance*tau/g.length
}

// 음향은 그리기 빈도와 관계없이 이동한 거리로 좌우 발을 구분한다.
const sounds=new WeakMap()
export function footfall37(d){
 let a=sounds.get(d)
 if(!a){a={};sounds.set(d,a)}
 if(a.at===d.clock)return 0
 const skip=d.seat>=0||d.air29||d.jump25||d.road33?.evade||d.field25?.roof
 const before=a.phase
 steps37(a,d.x-a.x,d.z-a.z,d.yaw,1/30,!!skip||a.at!==d.clock-1)
 a.x=d.x;a.z=d.z;a.at=d.clock
 if(a.reset||a.speed<.2||Math.floor(before/Math.PI)===Math.floor(a.phase/Math.PI))return 0
 return Math.floor(a.phase/Math.PI)%2?1:-1
}
