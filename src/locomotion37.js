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
  g.length=.32;g.strideScale=g.slow=g.velocity=g.brake=g.start=g.coast=g.load=g.pull=g.transfer42=g.swing42=g.lateral42=0;g.reset=true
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
 // 마지막 발이 닿기 전에 보폭이 0으로 꺼지지 않도록 감속 경과 시간을 보관한다.
 const braking=(v<g.velocity*.73&&v<2.9)||(v<.001&&g.velocity>0)
 if(braking)g.coast=0
 else g.coast=Math.min(.05,g.coast+dt)
 const coast=g.brake&&v<=g.velocity+.005&&(v<.001||g.coast<.034)
 g.brake=braking||coast?Math.min(.25,g.brake+dt):0
 if(g.velocity<.001&&g.speed<.06&&v>.001){
  // 양발이 쉬는 자세에서 가장 가까운 다음 지지발을 고른다.
  g.phase=Math.ceil(g.phase/Math.PI)*Math.PI
  g.start=0
 }
 g.start=Math.min(.12,g.start+dt)
 // 몸통이 먼저 멈추고 장비는 천천히 따라온다. 후진 관성은 반대로 작용한다.
 const push=Math.max(-1,Math.min(1,(v-g.speed)*g.forward*.42))
 g.load+=(push-g.load)*(1-Math.exp(-14*dt))
 g.pull+=(g.load-g.pull)*(1-Math.exp(-8*dt))
 // 횡이동과 급반전에서는 어깨가 먼저 기울고 배낭은 약간 늦게 따라간다.
 const shift=Math.max(-1,Math.min(1,(v*g.side-(g.lateral42||0))*.4))
 g.lateral42=v*g.side
 g.transfer42+=((shift*.6+g.side*Math.min(1,v*.25)*.4)-g.transfer42)*(1-Math.exp(-13*dt))
 g.swing42+=(g.transfer42-g.swing42)*(1-Math.exp(-7*dt))
 g.velocity=v
 g.speed+=(v-g.speed)*k
 g.back=smooth(-g.forward,.06,.8)
 g.weight=smooth(g.speed,0,1.12)
 g.run=smooth(g.speed,1.8,4.85)
 const loss=.28*g.back+.34*Math.abs(g.side)
 // 저속에서는 작은 보폭으로 더 자주 디딘다. 상체 동작의 크기는 접지와 독립이다.
 g.slow=1-smooth(g.speed,.72,1.9)
 const cycle=1.42+1.5*smooth(g.speed,.45,5.1)-loss
 g.length=cycle+(.22+.72*g.speed-loss*.32-cycle)*g.slow
 g.strideScale=smooth(g.speed,.02,.26)*smooth(g.start,0,.115)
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
 if(a.reset||a.start<=1/30||a.speed<.2||Math.floor(before/Math.PI)===Math.floor(a.phase/Math.PI))return 0
 return Math.floor(a.phase/Math.PI)%2?1:-1
}
