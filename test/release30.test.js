import test from 'node:test'
import assert from 'node:assert/strict'
import {focusGuard30} from '../src/focus30.js'
import {walkingDefaults30,walkingPrefs30,setMode30,travelCamera,chaseYaw} from '../src/follow25.js'
import {cameraOptions} from '../src/cameraOptions25.js'
import {validPrefs} from '../src/storage20.js'
import {travelPose} from '../src/motion14.js'
import {followLimit} from '../src/motionFrame.js'
import {setup} from '../src/journey.js'
import {setChannel,channel,contactRadio,relay} from '../src/rescue.js'
import {pauseAtRadio} from '../src/approach.js'
const pi=Math.PI
const near=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' != '+b)

function focusCase(){
 let now=0,active=true
 const actions=[]
 const guard=focusGuard30(()=>active,()=>{actions.push('pause');active=false},v=>actions.push(v?'hold':'continue'),()=>now)
 return {guard,actions,at:t=>{now=t},manual:()=>{active=false;guard.clear()}}
}
test('30.0 순간 포커스 이탈은 시간을 잡고 1.5초 전에 복귀하면 메뉴를 열지 않는다',()=>{
 const {guard,at,actions}=focusCase()
 guard.blur();at(1000);guard.blur();assert(guard.held)
 at(1499);guard.focus();guard.focus()
 assert(!guard.held)
 assert.deepEqual(actions,['hold','continue'])
})
test('30.0 중복 이탈, 지연된 타이머와 탭 숨김에도 일시정지는 한 번뿐이다',()=>{
 for(const time of [1500,1600,10000]){
  const {guard,at,actions}=focusCase()
  guard.blur();at(1499);guard.blur();at(time);guard.focus();guard.hidden();guard.focus()
  assert(!guard.held);assert.deepEqual(actions,['hold','pause'])
 }
 const {guard,actions}=focusCase()
 guard.blur();guard.hidden();guard.hidden();guard.focus()
 assert.deepEqual(actions,['hold','pause'])
 const user=focusCase()
 user.guard.blur();user.manual();user.guard.focus();user.guard.hidden()
 assert.deepEqual(user.actions,['hold'])
})
test('30.1 기존 설정은 최초 한 번만 고정형으로 전환하며 무전 보조와 감도를 따로 보존한다',()=>{
 const old={autoFollow:true,turnBack:true,radioStop:true,sens:1.3,distance23:2.89,input29:true}
 walkingPrefs30(old)
 assert.equal(old.controls30,'fixed');assert(!old.autoFollow&&!old.turnBack&&!old.radioStop)
 assert.equal(old.sens,1.3);assert.equal(old.distance23,2.89)
 old.radioStop=true;setMode30(old,'classic');old.turnBack=false
 const loaded=walkingPrefs30(JSON.parse(JSON.stringify(old)))
 assert.equal(loaded.controls30,'classic');assert(loaded.autoFollow&&loaded.radioStop&&!loaded.turnBack)
 assert(!validPrefs({...old,controls30:'invalid'}))
 assert(validPrefs(walkingDefaults30))
})
function view(mode,yaw=0){
 const opts={...walkingDefaults30}
 setMode30(opts,mode)
 const cam=travelCamera(opts),s={x:0,z:0,facing:yaw,yaw}
 function move(x,z,n=1,lock=false,touch=false,allowed=true){
  for(let j=0;j<n;j++){
   const a=cam.plan(s,x,z,lock,false,touch)
   if(x||z){
    travelPose(s,a,4.3,4.3,cam.backing)
    s.x+=Math.sin(a)*.1;s.z-=Math.cos(a)*.1
   }
   cam.advance(s,allowed)
  }
 }
 return {cam,s,move}
}
test('30.2 여덟 방향과 키보드·스틱 좌우 100회 왕복 후 시점과 몸의 방향이 변하지 않는다',()=>{
 for(const touch of [false,true])for(const start of [-3.12,0,pi*.5,2.7]){
  const {s,move}=view('fixed',start)
  for(let j=0;j<100;j++){
   move(1,0,18,false,touch);near(s.yaw,start);near(s.facing,start)
   move(-1,0,18,false,touch);near(s.yaw,start);near(s.facing,start)
  }
  near(s.x,0);near(s.z,0)
  for(const x of [-1,0,1])for(const z of [-1,0,1]){
   move(x,z,44,false,touch);near(s.yaw,start);near(s.facing,start)
   if(x||z)assert.equal(s.backstep,z<0)
  }
 }
})
test('30.3 옆걸음과 후진에서 전환 동작이 이동을 막지 않으며 수동 회전을 유지한다',()=>{
 const {s,move,cam}=view('fixed')
 s.pivot=7;s.pivotWeight=1
 near(travelPose(s,pi/2,4.3,4.3,true),4.3);assert.equal(s.pivot,0)
 move(1,0,20);near(cam.side,1)
 move(0,-1,60);assert(s.backstep&&cam.reverse)
 cam.manual();s.yaw+=.71;move(1,0,100)
 near(s.yaw,.71);near(s.facing,.71);near(cam.basis,.71)
})
test('30.4 추적형은 1.2초 대기, 최대 30도, 후진·조준·장애물 보호와 기준 경로 유지',()=>{
 for(const d of [-1,1]){
  const {s,move}=view('soft')
  move(d,0,36);near(s.yaw,0);move(d,0)
  assert(s.yaw*d>0&&s.yaw*d<.021)
  move(d,0,160)
  assert(s.yaw*d<=pi/6&&s.yaw*d>.52);near(s.z,0)
  const prev=s.yaw
  move(0,-1,140);move(d,-1,100);move(d,0,110,true);move(-d,0,80,false,false,false)
  near(s.yaw,prev)
 }
 const old=view('classic');old.move(1,0,32);near(old.s.yaw,pi/2)
 const html=cameraOptions({})
 for(const label of ['고정형','부드러운 추적형','기존 추적형'])assert(html.includes(label))
 assert.match(html,/value="fixed" selected/)
})
test('30.5 벽 충돌 시 즉시 당기고 복귀 속도 및 자동차·선박 회전을 제한한다',()=>{
 for(const hz of [30,60,120,144]){
  near(followLimit(5,1,1/hz),1)
  let arm=1
  for(let n=0;n<hz;n++){
   const next=followLimit(arm,5,1/hz)
   assert(next>=arm&&next-arm<=5.6/hz+1e-9)
   arm=next
  }
  near(arm,followLimit(1,5,1))
  for(const sea of [false,true]){
   const turn=chaseYaw(0,{v:13,steer:1,yaw:2.65},1/hz,sea,true)
   assert(turn>0&&turn<=(sea?1.54:2.22)/hz)
  }
 }
})
test('30.6 달리며 무전기를 스칠 때 한 번 잡은 신호만 잠시 유지하고 중복 송신을 막는다',()=>{
 for(let i=0;i<3;i++){
  const s=setup('normal',1,'D')
  setChannel(s,i)
  const p=channel(s)
  Object.assign(s,{x:p.x-3.2,z:p.z,area:'DF',yaw:1.57})
  assert(!contactRadio(s));assert(!pauseAtRadio(s,false,0,1));assert(!contactRadio(s))
  s.x=p.x-1.25
  assert(!pauseAtRadio(s,false,0,1));assert(contactRadio(s))
  s.x=p.x-3.2;s.tick+=18;assert(contactRadio(s))
  s.tick++;assert(!contactRadio(s))
  s.x=p.x-1.25;assert(!pauseAtRadio(s,false,0,1));s.x=p.x-4.3
  assert(!contactRadio(s));assert(!pauseAtRadio(s,false,0,1))
  s.x=p.x-3.2;assert(!contactRadio(s))
  s.x=p.x-1.25;assert(!pauseAtRadio(s,false,0,1));s.x=p.x-3.2
  assert(relay(s));assert(!relay(s))
 }
})
