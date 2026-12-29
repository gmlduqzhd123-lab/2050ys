import {readFileSync} from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,Vector3} from 'three'
import {gait24} from '../src/life24.js'
import {footwork} from '../src/animation.js'
import {path37,upper37} from '../src/legPose37.js'
import {flight29} from '../src/leap29.js'
import {velocity37,steps37,footfall37} from '../src/locomotion37.js'
import {cameraBudget35} from '../src/cameraBudget35.js'
import {movementStick} from '../src/stick317.js'
import {mobilePace37} from '../src/pace35.js'

// 게임의 엉덩이·무릎·발목 길이와 같은 좌표계를 만든다. 틱 사이의 자세도 검사한다.
function skeleton(hz){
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
 const ground=()=>({y:.004})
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

test('37.0 정지 100회씩 양발 모두 180~600ms 사이 무릎 10도, 발목 3cm 이내',()=>{
 for(const hz of [30,60,120]){
  const r=skeleton(hz)
  let angle=0,foot=0
  for(let i=0;i<100;i++){
   for(let j=0;j<13+(i*17)%33;j++)r.tick(0,i%2?-.7:1)
   let prev,n=0
   for(let j=0;j<22;j++)for(const pair of r.tick(0,0)){
    if(++n/hz>=.18&&n/hz<=.60)for(let k=0;k<2;k++){
     angle=Math.max(angle,Math.abs(pair[k].angle-prev[k].angle)*180/Math.PI)
     foot=Math.max(foot,pair[k].pos.distanceTo(prev[k].pos))
    }
    prev=pair
   }
   assert(prev.every(a=>a.lock))
   assert.equal(r.v.moveZ25,0)
   const still=r.tick(0,0).at(-1)
   assert(still.every((a,i)=>a.pos.distanceTo(prev[i].pos)<.0005))
  }
  assert(angle<=10&&foot<=.03,hz+' Hz '+angle+'° '+foot+' m')
 }
})
test('37.1 반대 방향으로 100회 전환해도 동작이 역재생되지 않고 좌우 발의 순서가 유지된다',()=>{
 for(const hz of [30,60,120]){
  const r=skeleton(hz)
  for(let i=0;i<100;i++){
   for(const z of [1,-.7]){
    for(let j=0;j<11+i%9;j++){
     const before=r.stride.ground.phase
     for(const [l,h] of r.tick(0,z)){
      assert(l.pos.x<h.pos.x)
      assert(l.angle<0&&h.angle<0)
     }
     assert(r.stride.ground.phase>=before)
    }
    assert.equal(r.stride.ground.back,z>0?0:1)
   }
  }
  assert.equal(r.root.rotation.y,0)
  const g=r.stride.ground
  r.frame(6,4)
  assert(g.reset&&g.phase===0&&g.speed===0)
 }
})
test('37.1 전진과 후진의 지지발은 노면에 남으며, 옆과 대각선 보행에서 발을 꼬지 않는다',()=>{
 for(const [x,z] of [[0,1],[0,-.7],[1,0],[-1,0],[.7,.7],[-.48,-.48]]){
  const r=skeleton(60)
  let prev,drift=0,n=0
  for(let i=0;i<82;i++)for(const q of r.tick(x,z)){
   assert(q[0].pos.x<q[1].pos.x)
   if(i>12&&x===0)for(let k=0;k<2;k++){
    if(prev[k].plant&&q[k].plant){
     drift=Math.max(drift,q[k].pos.distanceTo(prev[k].pos))
     n++
    }
   }
   prev=q
  }
  if(!x)assert(n>24&&drift<.05,'지지 '+n+' / '+drift)
 }
})
test('37.1 디디는 구간은 연속이고 후진할 때 발을 낮게 든다',()=>{
 const lift=[]
 for(const z of [1,-1]){
  const g={},a={}
  steps37(g,0,0,0,1/60,true)
  for(let i=0;i<120;i++)steps37(g,0,-z*.05,0,1/60)
  let high=0
  for(let u=0;u<100;u++){
   path37(u/100*2*Math.PI,-1,g,a)
   high=Math.max(high,a.lift)
   if(a.support)assert(a.lift<1e-8)
  }
  lift.push(high)
 }
 assert(lift[1]>0&&lift[1]<lift[0])
})
test('37.1 걷기·달리기에서 양팔이 반대편 발과 함께 움직인다',()=>{
 const clip=JSON.parse(readFileSync(new URL('../src/stride.json',import.meta.url)))
 for(const run of [0,1])for(const forward of [1,-1]){
  const g={run,weight:1,length:run?2.92:1.42,side:0,forward,back:+(forward<0)}
  let swing=0,step=0,dot=0
  for(let i=0;i<48;i++){
   const pose=upper37(g,clip,i,run),foot={}
   path37(i/48*2*Math.PI,-1,g,foot)
   const arms=pose[14]-pose[18],leg=foot.forward*forward
   swing+=arms*arms;step+=leg*leg;dot+=arms*leg
  }
  assert(dot/Math.sqrt(step*swing)<-.8)
 }
})

test('37.1 빠른 반전에서 지지한 발은 한 프레임에 5cm 이상 미끄러지지 않는다',()=>{
 for(const hz of [30,60,120])for(const [x,z] of [[0,1],[0,-.7],[1,0],[.7,.7],[-.5,-.5]]){
  const r=skeleton(hz)
  let prev,drift=0,steps=0
  for(let i=0;i<640;i++){
   const t=i%64,scale=t>=45?0:t<20?1:-1
   for(const q of r.tick(x*scale,z*scale)){
    assert(q[1].pos.x-q[0].pos.x>.12)
    if(prev)for(let k=0;k<2;k++)if(prev[k].plant&&q[k].plant){
     steps++;drift=Math.max(drift,q[k].pos.distanceTo(prev[k].pos))
    }
    prev=q
   }
  }
  assert(steps>0&&drift<.05,[hz,x,z,steps,drift].join(' '))
 }
})

test('37.2 출발·반전·정지 응답, 발소리는 양발 교대하며 대기·점프·탑승 때는 멈춘다',()=>{
 const d={moveX25:0,moveZ25:0,x:0,z:0,yaw:0,clock:0,seat:-1}
 for(let i=0;i<6;i++)velocity37(d,0,-.17)
 assert(d.moveZ25<-.16&&d.moveZ25>-.17)
 velocity37(d,0,.119)
 assert(d.moveZ25<0)
 for(let i=0;i<7;i++)velocity37(d,0,.119)
 assert(d.moveZ25>.107)
 for(let i=0;i<6;i++)velocity37(d,0,0)
 assert.equal(d.moveZ25,0)
 const beats=[]
 for(let i=0;i<90;i++){
  d.z-=.17;d.clock++
  const beat=footfall37(d)
  if(beat)beats.push(beat)
  assert.equal(footfall37(d),0)
 }
 assert(beats.length>=9&&beats.length<=12)
 assert(beats.slice(1).every((b,i)=>b===-beats[i]))
 for(let i=0;i<20;i++){d.clock++;assert.equal(footfall37(d),0)}
 for(const s of [{air29:{}},{seat:0,air29:null}]){
  Object.assign(d,s)
  for(let i=0;i<20;i++){d.clock++;d.z-=.17;assert.equal(footfall37(d),0)}
 }
})
test('37.2 이륙부터 접지까지 전진·제자리·후진의 무릎이 한 프레임에 튀지 않고 새 노면에 디딘다',()=>{
 for(const hz of [30,60,120])for(const speed of [1,0,-.7]){
  const r=skeleton(hz)
  for(let i=0;i<23;i++)r.tick(0,speed)
  let prev,peak=0
  for(let j=-1;j<=hz;j++){
   const age=j*30/hz
   const flight=age>=0&&age<27?flight29(age):null
   r.state.air29=flight;r.state.air26=!!flight
   r.root.position.y=.018+(flight?.arc||0)*.94
   const q=r.frame(0,-speed*5.1/hz)
   if(flight?.arc>0)assert(q.every(p=>!p.lock&&!p.plant))
   if(prev)for(let i=0;i<2;i++)peak=Math.max(peak,Math.abs(prev[i].angle-q[i].angle))
   prev=q
  }
  assert(peak*hz<15,'무릎 각속도 '+peak*hz)
  if(!speed)assert(prev.every(p=>p.lock&&Math.abs(p.pos.y-.113)<.004))
 }
})
test('37.3 후진 중 뒤쪽 벽을 예상해 감속하고, 틈이 잠깐 열려도 확대가 반복되지 않는다',()=>{
 const c=cameraBudget35(),dt=1/60,clear=(x,z)=>z<3.1
 c.anticipate(0,0,0,3,3,dt,clear)
 const a=c.anticipate(0,.06,0,3,3,dt,clear)
 assert(a<3&&a>=3-13*dt)
 assert.equal(c.follow(3,.28,3,dt),.28)
 for(let i=0;i<5;i++)assert.equal(c.follow(.28,3,3,dt),.28)
 const start=c.follow(.28,3,3,dt)
 assert(start>.28&&start<.30)
})
test('37.5 미세한 각도 잡음과 다른 손가락은 무시하며 방향 전환은 바로 전달한다',()=>{
 const p=movementStick()
 p.begin(3);p.move(3,0,-1)
 for(let i=1;i<=15;i++){
  p.move(4,1,0);p.move(3,Math.sin(i)*.025,-1);p.tick()
  assert.equal(p.x,0);assert(p.z<-.99)
 }
 p.move(3,.05,-1);p.tick();assert(p.x>.02)
 p.move(3,0,1);p.tick();assert.equal(p.z,1)
 p.release();p.tick();assert.equal(p.z,0)
})
test('37.5 자동 모드만 지속적인 부하에 반응하고 멈춤과 일시적인 지연에는 반응하지 않는다',()=>{
 const pace=mobilePace37()
 let now=0,last
 const frame=(ms,auto=true,on=true)=>last=pace(now+=ms,auto,on)
 for(let i=0;i<70;i++)frame(33)
 frame(750);frame(17,true,false)
 for(let i=0;i<100;i++)frame(33)
 assert.equal(last,60)
 for(let i=0;i<40;i++)frame(33)
 assert.equal(last,30)
 for(let i=0;i<17*30;i++)frame(1000/30)
 assert.equal(last,30)
 for(let i=0;i<5*30;i++)frame(1000/30)
 assert.equal(last,60)
 for(let i=0;i<190;i++)frame(30)
 assert.equal(last,30)
 for(let i=0;i<30*30;i++)frame(1000/30)
 assert.equal(last,30)
 assert.equal(frame(31,false),60)
})
