import test from 'node:test'
import assert from 'node:assert/strict'
import {travelCamera,cameraDefaults,stickVector,chaseYaw} from '../src/follow25.js'
import {fixedStep,motionFrames} from '../src/motionFrame.js'
import {travelPose} from '../src/motion14.js'
import {delta} from '../src/rules.js'
import {newCoast,prepare25,coastTick} from '../src/drive23.js'
import {validPrefs} from '../src/storage20.js'
import {cameraOptions} from '../src/cameraOptions25.js'

const pi=Math.PI
const hero=(yaw=0)=>({yaw,facing:yaw,x:0,y:0,z:0,enemies:[],pitch:0})
const close=(x,y,t=1e-7)=>assert.ok(Math.abs(x-y)<t,`${x} != ${y}`)
const setup=(opts={},yaw=0)=>{
 const s=hero(yaw),camera=travelCamera({...cameraDefaults,...opts})
 const tick=(x,z,lock=false,freeze=false,stick=false,move=true)=>{
  const a=camera.plan(s,x,z,lock,freeze,stick)
  if(move&&(x||z)){
   s.x+=Math.sin(a)/10;s.z-=Math.cos(a)/10
   travelPose(s,a,3,3,camera.backing)
  }
  camera.advance(s,move)
  return a
 }
 return {s,camera,tick}
}

test('여덟 방향을 10초씩 유지해도 최초 기준의 직선 이동과 최단 회전을 유지한다',()=>{
 for(let k=-3;k<=4;k++){
  const a=pi*k/4,target=3.07+a
  const {tick,s}=setup({},3.07)
  for(let i=0;i<300;i++){
   const prev=s.yaw
   const travel=tick(Math.round(Math.sin(a)),Math.round(Math.cos(a)))
   close(delta(travel,target),0)
   assert(Math.abs(s.yaw-prev)<=.36+1e-9)
   assert(Math.abs(delta(s.yaw,target))<=Math.abs(delta(prev,target))+1e-8)
  }
  close(s.x,30*Math.sin(target));close(s.z,-30*Math.cos(target));close(delta(s.yaw,target),0)
 }
})

test('짧은 후진과 방향 전환, 뒤돌기 끄기, 이동 정지 및 조작 중단',()=>{
 const {s,camera,tick}=setup()
 for(let i=0;i<10;i++)tick(0,-1)
 close(s.yaw,0);assert(s.backstep&&camera.backing)
 for(let i=0;i<24;i++)tick(0,-1)
 close(s.yaw,pi)
 tick(0,0)
 for(let i=0;i<8;i++)tick(-1,0)
 const mid=s.yaw
 for(let i=0;i<30;i++)tick(-1,0,false,false,false,false)
 close(s.yaw,mid)
 for(let i=0;i<30;i++)tick(0,0)
 close(s.yaw,mid)
 const off=setup({turnBack:false})
 for(let i=0;i<90;i++)off.tick(0,-1)
 close(off.s.yaw,0);assert(off.s.backstep)
})

test('짧은 연속 입력은 대각선으로 합치고 급격한 좌우 반복에는 반응하지 않는다',()=>{
 const {s,tick}=setup()
 for(let i=0;i<42;i++)tick(i%2?1:-1,0)
 close(s.yaw,0)
 for(let i=0;i<30;i++)tick(1,1)
 close(s.yaw,pi/4)
 for(let i=0;i<50;i++)tick(0,1)
 close(s.yaw,pi/4)
})

test('고개를 돌리거나 Ctrl을 눌러도 진행 방향은 그대로이고 지정한 시간 후 돌아온다',()=>{
 const {s,camera,tick}=setup()
 for(let i=0;i<25;i++)tick(1,0)
 camera.manual();s.yaw-=1.2
 const start=s.yaw
 for(let i=0;i<45;i++)close(tick(1,0),pi/2)
 close(start,s.yaw)
 for(let i=0;i<25;i++)tick(1,0)
 close(s.yaw,pi/2);close(s.z,0)
 for(let i=0;i<31;i++)tick(0,1,false,true)
 const stop=s.yaw
 for(let i=0;i<31;i++)tick(-1,0,false,true)
 close(s.yaw,stop)
 for(let i=0;i<31;i++)tick(-1,0)
 close(s.yaw,0)
})

test('조준과 공격 중 옆걸음·뒷걸음 및 추적 해제는 시선을 바꾸지 않는다',()=>{
 const {s,camera,tick}=setup({},.63)
 for(let i=0;i<60;i++)tick(-1,0,true)
 assert.equal(camera.side,-1);close(s.facing,.63)
 for(let i=0;i<50;i++)tick(0,-1,true)
 assert(s.backstep);close(s.yaw,.63);close(s.facing,.63)
 const off=setup({autoFollow:false})
 for(let i=0;i<40;i++)off.tick(1,0)
 close(off.s.yaw,0);close(off.s.facing,pi/2)
})

test('30·60·120Hz의 빠른 180도 회전도 중간 프레임을 건너뛰지 않고 수동 입력 시 보이는 각도에서 멈춘다',()=>{
 for(const hz of [30,60,120]){
  const {s,tick}=setup({turnSpeed:140})
  const m=motionFrames()
  let acc=0,prev=0
  for(let k=0;k<hz*2;k++){
   acc+=1/hz
   while(acc>=fixedStep){
    acc-=fixedStep;m.capture(s,3);tick(0,-1);m.finish(s)
   }
   m.begin(s,acc/fixedStep)
   const yaw=m.yaw(s.yaw)
   assert(yaw>=prev-1e-8&&yaw-prev<11/hz)
   if(prev>.1&&yaw<pi-.01)assert(yaw>prev)
   prev=yaw
  }
  close(prev,pi)
  m.capture(s,0);s.yaw+=.28;m.finish(s);m.begin(s,.25)
  const seen=m.yaw(s.yaw)
  m.takeYaw(s);close(s.yaw,seen);close(m.yaw(s.yaw),seen)
 }
})

test('작은 스틱 움직임과 미세한 각도 오차를 무시하고 두 번째 방향을 정확히 반영한다',()=>{
 assert.deepEqual(stickVector(.10,.08,false),{x:0,z:0})
 close(stickVector(2,0,true).x,1)
 const {s,tick}=setup()
 for(let i=0;i<90;i++)tick(1,.01*(i%2),false,false,true)
 close(s.yaw,pi/2)
 for(let i=0;i<55;i++)tick(-1,1,false,false,true)
 close(s.yaw,-pi/4)
})

test('해안의 가속·감속이나 화면 전환은 입력 기준과 주행 방향을 바꾸지 않는다',()=>{
 const s=hero(),d=s.harbor23=newCoast();prepare25(d)
 d.x=-120;d.z=4;d.yaw=0;d.foes=[]
 const cam=travelCamera(cameraDefaults)
 for(let i=0;i<22;i++){
  cam.plan(s,1,0)
  coastTick(d,1,0,false,false,cam.basis)
  cam.advance(d,true)
 }
 close(d.z,4);assert(d.x>-118);close(d.yaw,pi/2)
 const v={yaw:-pi+.01,v:12,steer:1},copy={...v}
 const next=chaseYaw(pi-.01,v,.016,false,true)
 assert(next>pi-.01&&next<pi+.08)
 assert.deepEqual(v,copy)
 s.harbor23=null
 close(cam.plan(s,0,1),0)
})

test('기존 설정 호환, 수치 및 체크박스 검증, 기본값 복원 버튼',()=>{
 assert(validPrefs({sens:1,distance23:2.5}))
 assert(validPrefs(cameraDefaults))
 assert(validPrefs({...cameraDefaults,turnSpeed:60,lookDelay:.5}))
 assert(validPrefs({...cameraDefaults,turnSpeed:140,lookDelay:4}))
 for(const invalid of [{turnSpeed:141},{turnSpeed:59},{lookDelay:NaN},{lookDelay:0},{lookDelay:4.1},{autoFollow:1},{turnBack:'false'},{followVehicle:2},{steadyView:null},{combatHold:'yes'}])assert(!validPrefs(invalid))
 const html=cameraOptions({})
 for(const key of Object.keys(cameraDefaults))assert(html.includes('data-setting="'+key+'"'))
 assert(html.includes('cameraDefaults25'))
})

test('장애물에 막혀도 누르고 있는 방향으로 시선을 맞추고 뒤로 물러날 수 있다',()=>{
 const s=hero(pi/2),cam=travelCamera(cameraDefaults)
 for(let i=0;i<34;i++){
  const heading=cam.plan(s,-1,0)
  travelPose(s,heading,4.3,0,cam.backing)
  cam.advance(s)
 }
 close(s.x,0);close(s.z,0);close(s.yaw,0);close(s.facing,0)
 cam.plan(s,0,0);cam.advance(s)
 const back=cam.plan(s,0,-1)
 assert(-Math.cos(back)>.99)
})

test('회전 도중 공격해도 유지 중인 키는 같은 길을 가고 새 조준 입력만 옆걸음이 된다',()=>{
 for(const stick of [true,false]){
  for(const attackAt of [3,7,24]){
   const {s,tick,camera}=setup()
   for(let i=0;i<attackAt;i++)tick(1,0,false,false,stick)
   const held=s.yaw
   for(let i=0;i<20;i++)close(tick(1,0,true,false,stick),pi/2)
   close(s.yaw,held);close(s.z,0)
   for(let i=0;i<25;i++)close(tick(1,0,false,false,stick),pi/2)
   close(s.yaw,pi/2);close(s.z,0)
   tick(-1,0,true,false,stick);close(camera.side,-1)
   s.yaw+=.32
   close(tick(-1,0,true,false,stick),.32)
   for(let i=0;i<22;i++)close(tick(-1,0,false,false,stick),.32)
   close(s.yaw,.32)
  }
 }
})

test('해안에서 우회전 후 위 키로 전환할 때 관성이 옆으로 튀지 않는다',()=>{
 const s=hero(),d=s.harbor23=newCoast();prepare25(d)
 d.x=-120;d.z=4;d.yaw=0;d.foes=[]
 const cam=travelCamera(cameraDefaults)
 for(let i=0;i<28;i++){
  const right=i<21?1:0,up=1-right
  cam.plan(s,right,up)
  const x=d.x
  coastTick(d,right,up,false,false,cam.basis)
  cam.advance(d)
  if(up)assert(d.x-x>.169)
  close(d.z,4)
 }
})
