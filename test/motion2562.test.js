import test from 'node:test'
import assert from 'node:assert/strict'
import {BoxGeometry,Group,Mesh,PerspectiveCamera,Vector3} from 'three'
import {cameraLimit,registerScenery,resetGeometry,clearFraction} from '../src/clearance.js'
import {movingLimit} from '../src/crowd22.js'
import {motionFrames,frameDelta,fixedStep,followLimit} from '../src/motionFrame.js'
import {contactStep,footPhase} from '../src/gait.js'
import {newCoast} from '../src/drive23.js'
import {bodyPose} from '../src/bodycam.js'
import {gait24} from '../src/life24.js'

const hero=()=>({x:0,y:0,z:0,yaw:0,pitch:0,enemies:[]})
const near=(value,expected)=>assert.ok(Math.abs(value-expected)<1e-8,`${value} != ${expected}`)

test('30·60·90·120·144Hz에서 물리 이동량과 발걸음은 같고 매 화면마다 전진한다',()=>{
 for(const hz of [30,60,90,120,144]){
  const m=motionFrames(),s=hero()
  let acc=0,prev=0,prevPhase=0,updates=0
  contactStep(s,0)
  for(let f=1;f<=hz*2;f++){
   acc+=1/hz
   while(acc>=fixedStep){
    acc-=fixedStep
    m.capture(s,4.3)
    s.x+=4.3*fixedStep;updates++
    contactStep(s,4.3)
    m.finish(s)
   }
   m.begin(s,acc/fixedStep)
   const p=m.pose(s),phase=m.stride(s)
   near(p.x,Math.max(0,f/hz-fixedStep)*4.3)
   if(f/hz>2*fixedStep){near(p.x-prev,4.3/hz);assert.ok(phase>prevPhase)}
   prev=p.x;prevPhase=phase
  }
  near(s.x+acc*4.3,8.6)
  near(updates*fixedStep+acc,2)
  assert.ok(prevPhase<=footPhase(s))
 }
})

test('입력 직후의 마우스 회전과 조준은 즉시 적용하고 게임 상태와 감염자 기록은 건드리지 않는다',()=>{
 const m=motionFrames(),s=hero(),e={x:0,y:.2,z:1,face:Math.PI-.04,local:6}
 s.enemies.push(e)
 m.capture(s,1)
 Object.assign(s,{x:.2,pitch:.04,yaw:.08,hop:1})
 Object.assign(e,{y:.4,z:.8,face:-Math.PI+.04,local:7})
 m.finish(s)
 s.yaw+=.16;s.pitch-=.03
 const saved=JSON.stringify(s)
 m.begin(s,.5)
 near(m.yaw(s.yaw),.2);near(m.pitch(s.pitch),-.01)
 near(m.pace(2),1.5);near(m.jump(s.hop),.5)
 const p=m.pose(e)
 near(p.y,.3);near(p.z,.9);near(p.face,Math.PI);near(p.local,6.5)
 assert.equal(JSON.stringify(s),saved)
 m.reset();m.begin(s,0)
 assert.equal(m.pose(s),s)
 near(m.pace(0),0)
})

test('장면 전환과 순간 이동, 탑승과 하차 시 이전 위치로 되돌아가지 않는다',()=>{
 const m=motionFrames(),s=hero()
 m.capture(s,2);s.x=41;m.finish(s);m.begin(s,.1)
 assert.equal(m.pose(s),s)
 s.room={x:1,z:0};m.begin(s,.1);near(m.pace(0),0)
 m.capture(s,2);s.room.x=1.1;m.finish(s);m.begin(s,.5)
 near(m.pose(s.room).x,1.05)
 s.room=null;s.harbor23=newCoast()
 const d=s.harbor23
 m.capture(s,1);d.seat=3;m.finish(s);m.begin(s,.25)
 near(m.pace(0),0)
 const boat=d.cars[3],x=boat.x
 m.capture(s,0)
 boat.x+=.4;boat.spin+=.7;boat.steer=.16;boat.tilt=.2;boat.v=1;d.look=.06
 m.finish(s);m.begin(s,.5)
 const v=m.pose(boat)
 near(v.x,x+.2);near(v.spin,.35);near(v.steer,.08);near(v.tilt,.1);near(v.v,.5)
 near(m.glance(d.look),.03);near(m.time(18),17.5)
 d.seat=-1;m.begin(s,0);assert.equal(m.pose(boat),boat)
 const other=hero();m.begin(other,0);assert.equal(m.pose(other),other)
})

test('긴 멈춤과 잘못된 시간 입력을 제한하며 정상적인 프레임은 그대로 둔다',()=>{
 for(const ms of [NaN,Infinity,-42,0])assert.equal(frameDelta(ms),0)
 near(frameDelta(16),.016)
 let acc=fixedStep*.98+frameDelta(2500),steps=0
 while(acc>=fixedStep){steps++;acc-=fixedStep}
 assert.equal(steps,3)
})

test('카메라는 벽 앞에서 즉시 멈추고 벽에서 나올 때 갱신 빈도에 관계없이 부드럽게 복귀한다',()=>{
 for(const stop of [0,.017,.376,.615,.992,1]){
  const r=clearFraction(x=>x<=stop)
  assert.ok(r<=stop&&stop-r<1/256)
 }
 near(followLimit(4,1,.016),1)
 near(followLimit(null,3,.016),3)
 const first=followLimit(1,4,1/60)
 assert.ok(first>1&&first<2)
 near(followLimit(first,4,1/60),followLimit(1,4,1/30))
})

test('옆걸음의 미세한 방향 오차로 발이 앞뒤로 바뀌지 않고 후진은 역방향으로 재생한다',()=>{
 const state={}
 for(let n=0;n<8;n++){
  const old=state.stride
  gait24(state,{x:n*.06,z:n%2*.0001,yaw:0},1/60)
  if(n>0)assert.ok(state.stride>old)
 }
 const prev=state.stride
 gait24(state,{x:.42,z:.07,yaw:0},1/60)
 assert.ok(state.stride<prev)
})

test('1인칭 달리기 중 상하 진폭을 제한하고 동작 줄이기에서는 시점 흔들림을 없앤다',()=>{
 const cam=new PerspectiveCamera(),first=new Vector3(2,1.6,3),forward=new Vector3(0,0,-1)
 for(let i=0;i<40;i++){
  bodyPose(cam,first,forward,0,.1,i,1,4.3,1,false,i,0)
  assert.ok(Math.abs(cam.position.y-1.48)<.0051)
  assert.ok(Math.abs(cam.rotation.z)<=.006)
  bodyPose(cam,first,forward,0,.1,i,1,4.3,1,true,i,.14)
  near(cam.position.y,1.48);near(cam.position.x,2)
  near(cam.rotation.z,0);near(cam.rotation.x,.1);near(cam.rotation.y,0)
 }
})

test('벽이나 임시 엄폐물을 따라 카메라가 한 번에 5mm 이상 튀거나 장애물을 통과하지 않는다',t=>{
 resetGeometry();t.after(resetGeometry)
 const wall=new Group(),panel=new Mesh(new BoxGeometry(6,2.5,.3))
 panel.position.set(0,1.25,7);wall.add(panel)
 registerScenery(wall)
 for(const moving of [false,true]){
  const offset=moving?95:0,front=moving?7.5:7.31
  let prev
  for(let i=0;i<120;i++){
   const a={x:moving?517:0,y:1,z:8.5+i*.01-offset},b={...a,z:a.z-4}
   const u=moving?movingLimit({cover22:{x:0,z:7}},a,b):cameraLimit(null,a,b)
   const z=a.z-4*u+offset
   assert.ok(z>=front-1e-6)
   if(i)assert.ok(Math.abs(z-prev)<.005,`${prev} → ${z}`)
   prev=z
  }
 }
})
