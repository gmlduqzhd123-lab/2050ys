import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,Vector3} from 'three'
import {footwork} from '../src/animation.js'
import {bindJump,movementStick,strideSpeed} from '../src/stick317.js'
import {advance29,launch29,velocity29} from '../src/leap29.js'
import {coastTick,jumpCoast29,newCoast,prepare25,validCoast} from '../src/drive23.js'
import {travelCamera,walkingDefaults30} from '../src/follow25.js'
import {travelPose} from '../src/motion14.js'
import {gait24} from '../src/life24.js'

test('31.7 스틱 소유권은 다른 손가락을 대거나 뗄 때 바뀌지 않고 취소 즉시 멈춤',()=>{
 const p=movementStick()
 assert(p.begin(7))
 p.move(7,1,0)
 assert(!p.begin(8))
 assert.equal(p.move(8,-1,0),undefined)
 assert(!p.release(8))
 p.tick()
 assert.equal(p.x,1)
 p.move(7,0,-1)
 p.tick()
 assert(p.x>0&&p.z<0)
 assert(p.release(7))
 p.move(7,1,1)
 p.tick()
 assert.deepEqual([p.x,p.z,p.running],[0,0,false])
 assert(p.begin(11));p.move(11,0,-1);p.release()
 assert(p.begin(12))
 assert(!p.release(11))
})

test('31.7 스틱을 유지하고 두 번째 손가락을 누르는 순간 점프, 뒤늦은 클릭 중복 방지',()=>{
 const handlers={}
 const button={addEventListener:(type,fn)=>handlers[type]=fn}
 const pad=movementStick()
 pad.begin(5);pad.move(5,1,0)
 let starts=0
 const press=()=>starts++
 bindJump(button,press)
 const down=()=>handlers.pointerdown({pointerId:8,pointerType:'touch',isPrimary:false,button:0,preventDefault(){}})
 const click=detail=>{
  let bubble=true
  handlers.click({detail,stopPropagation(){bubble=false}})
  if(bubble)press()
 }
 down();assert.equal(starts,1)
 pad.release(8);assert.equal(pad.x,1)
 click(1);assert.equal(starts,1)
 button.disabled=true;down();assert.equal(starts,1)
 button.disabled=false;click(0);assert.equal(starts,2)
})

test('34.18 줍거나 타서 스틱이 풀려도 떼지 않은 같은 손가락이 다시 잡는다',()=>{
 const p=movementStick()
 assert(p.begin(3));p.move(3,0,-1);p.tick();assert(p.z<-.5)
 p.release();assert.equal(p.z,0)
 // 화면은 손가락이 움직일 때마다 다시 잡는다. 이미 잡고 있으면 아무 일도 없다.
 assert(p.begin(3));p.move(3,0,-1);p.tick();assert(p.z<-.5);assert(!p.begin(3));assert(!p.begin(4))
})

test('31.7 92px 스틱의 2px 경계 흔들림에 속도와 보행 표시가 유지됨',()=>{
 for(const first of [0,1]){
  const p=movementStick()
  p.begin(1)
  const speeds=[],labels=new Set()
  for(let i=first;i<first+32;i++){
   p.move(1,(i%2?33.5:31.5)/(.41*92),0)
   p.tick()
   speeds.push(strideSpeed(p.x,2.25,4.3));labels.add(p.running)
  }
  assert(Math.max(...speeds)-Math.min(...speeds)<.01)
  assert.equal(labels.size,1)
  p.move(1,1,0)
  for(let i=0;i<6;i++)p.tick()
  assert.equal(strideSpeed(p.x,2.25,4.3),4.3)
  assert(p.running)
  p.move(1,.52,0);assert(!p.running)
  p.move(1,.07,0);assert.equal(p.x,0)
 }
 for(const walk of [2.25,2.55]){
  let prev=0
  for(let i=0;i<=100;i++){
   const v=strideSpeed(i/100,walk,4.3)
   assert(v>=prev&&v-prev<.13)
   prev=v
  }
  assert.equal(prev,4.3)
 }
})

test('31.7 옆으로 달릴 때 미세한 후진 성분이 걸음 위상을 뒤집지 않음',()=>{
 for(const dir of [-1,1]){
  const s={x:0,z:0,yaw:.2,facing:.2},cam=travelCamera({...walkingDefaults30})
  const stride={},v={x:0,z:0,yaw:0}
  gait24(stride,v,1/30)
  for(let i=0;i<45;i++){
   const offset=i%2?.26:.32
   const a=cam.plan(s,dir,-offset,false,false,true)
   travelPose(s,a,4.3,4.3,cam.backing,cam.reverse)
   cam.advance(s)
   assert(!s.backstep&&cam.side*dir>.93)
   assert.equal(s.yaw,.2)
   v.x+=dir*.12;v.z+=offset*.12
   const before=stride.stride
   gait24(stride,v,1/30)
   assert(stride.stride>before)
  }
  cam.plan(s,0,-1,false,false,true);assert(cam.reverse)
  cam.plan(s,dir,-.28,false,false,true);assert(cam.reverse)
  cam.plan(s,dir,0,false,false,true);assert(!cam.reverse)
 }
})

test('31.7 발을 구르는 동안 이동 키를 떼도 속도를 유지하고 착지 후 정지',()=>{
 const p={}
 launch29(p,.14,0)
 for(let i=1;i<=27;i++){
  advance29(p)
  const [dx,dz]=velocity29(p.air29,0,0)
  assert.equal(dz,0)
  if(i<=22)assert(dx>.1)
  else assert.equal(dx,0)
 }
 assert(!p.air29)
})

test('31.7 방호벽 앞에서 후진·옆 점프는 방향을 유지하고 전진할 때만 넘음',()=>{
 for(const angle of [Math.PI,Math.PI/2,-Math.PI/2,0]){
  const d=prepare25(newCoast())
  Object.assign(d,{x:-101,z:4,yaw:0})
  jumpCoast29(d,angle)
  if(!angle){assert(d.jump25&&!d.air29);continue}
  assert(d.air29&&!d.jump25)
  for(let i=0;i<14;i++)coastTick(d,Math.sin(angle),Math.cos(angle),false,false)
  assert(d.z>=4&&validCoast(d))
  assert((d.x+101)*Math.sin(angle)-(d.z-4)*Math.cos(angle)>1)
 }
 const d=prepare25(newCoast())
 Object.assign(d,{x:d.cars[0].x+1.27,z:2.68,yaw:0})
 jumpCoast29(d,Math.PI)
 assert(d.air29&&!d.high29)
})

test('31.7 양방향 옆걸음에서 지지 발과 반대쪽 발이 교차하지 않음',()=>{
 const root=new Group(),waist=new Group(),pos=new Vector3()
 root.add(waist)
 const parts=[-1,1].map(d=>{
  const hip=new Group(),knee=new Group(),ankle=new Group()
  hip.position.x=d*.103;knee.position.y=-.435;ankle.position.y=-.394
  waist.add(hip);hip.add(knee);knee.add(ankle)
  return {d,hip,knee,ankle}
 })
 const actor={hero:true,waist,parts,blend:{}}
 const flat=()=>({y:0})
 for(const dir of [-1,1]){
  actor.blend.side25=dir
  for(let i=0;i<120;i++){
   const phase=i*.18
   root.position.x+=dir*.065
   waist.position.y=.91;waist.rotation.y=-dir*.16
   for(const {d,hip,knee,ankle} of parts){
    hip.rotation.set(.2,-.01,dir*d*(.052+.21*Math.sin(phase-.63)),'ZXY')
    knee.rotation.x=-.37;ankle.rotation.x=.17;ankle.rotation.z=-hip.rotation.z
   }
   footwork(actor,root,{world:true},1,1,0,phase,1/60,flat)
   for(const {d,ankle} of parts){
    const x=root.worldToLocal(ankle.getWorldPosition(pos)).x
    assert(d*x>.04,'발이 몸 중앙을 넘어감 '+[dir,i,d,x])
   }
  }
 }
})
