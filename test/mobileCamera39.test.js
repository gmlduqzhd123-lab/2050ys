import test from 'node:test'
import assert from 'node:assert/strict'
import {cameraDefaults,initialCamera33,travelCamera} from '../src/follow25.js'
import {controlDefaults36} from '../src/aim36.js'
import {validPrefs} from '../src/storage20.js'
import {movementStick} from '../src/stick317.js'
import {phoneProfile39,touchLook39,shoulder39} from '../src/mobileCamera39.js'
import {jumpPose29} from '../src/leap29.js'
import {cameraOptions} from '../src/cameraOptions25.js'
import {cameraBudget35} from '../src/cameraBudget35.js'

const rad=Math.PI/180
const desktop=()=>initialCamera33({...cameraDefaults,...controlDefaults36(false)},false)
test('39.0 휴대폰은 새 게임과 이전 기본 추적에서 고정, 직접 선택한 시점과 PC 설정 보존',()=>{
 const pc=desktop()
 for(const o of [pc,{}, {controls30:'travel'}, {controls30:'fixed',autoFollow:true}]){
  assert.equal(phoneProfile39(o).controls30,'fixed')
 }
 for(const controls30 of ['classic','soft','travel','fixed']){
  const o={...pc,controls30,picked33:true}
  assert.equal(phoneProfile39(o).controls30,controls30)
  assert.equal(phoneProfile39({...o,phoneMode39:'fixed'}).controls30,'fixed')
  assert.equal(validPrefs({phoneMode39:controls30}),true)
 }
 assert.equal(validPrefs({phoneMode39:'corrupt'}),false)
 assert.equal(pc.controls30,'travel')
})
test('39.0 전진·대각선·좌우·후진 각 200회와 추적 전환, PC 회전량 유지',()=>{
 for(const phone of [false,true]){
  const o=desktop()
  if(phone)Object.assign(o,phoneProfile39(o))
  const c=travelCamera(o),d={seat:-1,yaw:.5},s={harbor23:d}
  for(let i=0;i<200;i++)for(const angle of [0,35,-35,90,-90,180]){
   const start=d.yaw
   for(let tick=0;tick<20;tick++){
    c.plan(s,Math.sin(angle*rad),Math.cos(angle*rad),false,false,phone)
    c.advance(d)
    if(phone)assert.equal(d.yaw,start)
   }
   assert(Math.abs(d.yaw-start-(phone||angle===180?0:angle*rad))<1e-8)
   if(phone&&angle!==180)assert(c.face39)
   if(angle===180)assert(c.retreat)
   c.plan(s,0,0);c.advance(d)
  }
 }
})
test('39.1 작은 좌우 보정을 없애고 스틱 세기와 반전, 손 떼기, 대각선 보존',()=>{
 for(const sign of [1,-1])for(const r of [.24,.43,.92,1]){
  const stick=movementStick()
  stick.begin(1)
  for(let i=0;i<200;i++){
   const a=sign*(i%2?7:-7)*rad
   stick.move(1,r*Math.sin(a),sign*r*Math.cos(a),true);stick.tick()
   assert(Math.abs(stick.x)<1e-8)
   assert(Math.abs(stick.z-sign*(r-.08)/.92)<1e-8)
  }
  const diag=stick.move(1,r/Math.SQRT2,-sign*r/Math.SQRT2,true)
  stick.tick();assert(Math.abs(diag.x+sign*diag.z)<1e-8)
  assert(stick.z*sign<0)
  stick.release(1);assert.equal(stick.x,0);assert.equal(stick.z,0)
 }
})

test('39.2 시점 드래그 8px까지 무시, 기본 감도와 조준 배율, 빠른 밀기 상한과 취소',()=>{
 const pref=phoneProfile39(desktop())
 assert.equal(pref.sens,.55);assert.equal(pref.aim31,.35)
 const look=touchLook39(),e={pointerId:3,clientX:40,clientY:30,timeStamp:10}
 let pan=0
 const rotate=(x,y)=>{pan+=x;assert.equal(y,0)}
 look.begin(e)
 const go=(x,ms,aim=false)=>look.move({...e,clientX:40+x,timeStamp:ms},pref,aim,rotate)
 for(let i=1;i<=8;i++)assert(!go(i,10+i))
 assert.equal(pan,0)
 assert(go(13,52))
 assert(Math.abs(pan-5*.0064*.55)<1e-9)
 const first=pan
 go(18,78,true)
 assert(Math.abs(pan-first-first*.35)<1e-9)
 assert(!look.move({...e,pointerId:4},pref,false,rotate))
 look.cancel();assert(!go(150,200))
 for(const hz of [30,60,90,120,240]){
  pan=0;look.begin(e)
  for(let i=1;i<=hz;i++)go(i*40,10+1000*i/hz)
  assert(Math.abs(pan-105*rad)<1e-7)
  const max=pan;go(1e4,3000)
  assert(pan-max<3.51*rad)
 }
 assert(!validPrefs({touchSens39:4}));assert(!validPrefs({touchAim39:.1}))
})

test('39.3 벽과 주차 차량 옆에서 안전거리 우선, 어깨 복귀 속도 제한 및 100회 점프',()=>{
 for(const hz of [30,60,120]){
  const arm=shoulder39()
  for(const sign of [1,-1]){
   arm.reset()
   const step=safe=>sign*arm.follow(sign*safe,1/hz)
   assert.equal(step(.36),.36)
   let last=step(.04)
   assert.equal(last,.04)
   for(let i=0;i<2*hz;i++){
    const now=step(.36)
    assert(now>=last&&now<=.36&&now-last<=.72/hz+1e-8)
    last=now
   }
   assert(last>.359)
   assert(step(-.36)>=-.72/hz)
  }
 }
 for(let k=0;k<100;k++)for(let age=0;age<=27;age+=.5){
  const p={air29:{age}},m={time:t=>t}
  const stable=jumpPose29(p,m,{stable39:true})
  assert.equal(stable.rise,jumpPose29(p,m,{}).rise)
  assert(stable.cameraRise>=0&&stable.cameraRise<=.08*stable.rise+1e-8)
 }
})

test('39.4 이동하며 공격할 때 작은 흔들림 100회는 무시하고 손을 16px 넘게 밀 때만 조준',()=>{
 const prefs=phoneProfile39(desktop()),look=touchLook39(16)
 let pan=0
 const rotate=x=>{pan+=x}
 for(let i=0;i<100;i++){
  const e={pointerId:i,clientX:10,clientY:10,timeStamp:i*1000}
  look.begin(e)
  for(let j=1;j<=16;j++)assert(!look.move({...e,clientX:10+j,timeStamp:e.timeStamp+j*16},prefs,true,rotate))
  assert.equal(pan,0)
  assert(look.move({...e,clientX:36,timeStamp:e.timeStamp+300},prefs,true,rotate))
  assert(Math.abs(pan-10*.0064*.55*.35)<1e-8)
  pan=0;look.cancel()
 }
})

test('39.5 도보 시점 3종과 터치 감도를 PC와 분리하고 저장한 뒤 복원',()=>{
 const pc=desktop(),mobile=cameraOptions(pc,true)
 assert(!cameraOptions(pc).includes('data-phone39'))
 assert.match(mobile,/value="fixed" selected>화면 안정형/)
 assert.match(mobile,/value="soft" .*부드러운 추적형/)
 assert.match(mobile,/value="travel" .*자유 추적형/)
 assert(!mobile.includes('value="classic"'))
 assert(mobile.includes('data-setting="touchSens39" value="0.55"'))
 assert(mobile.includes('data-setting="touchAim39" value="0.35"'))
 for(const phoneMode39 of ['fixed','soft','travel']){
  const prefs=JSON.parse(JSON.stringify({...pc,phoneMode39,touchSens39:.65,touchAim39:.45}))
  assert(validPrefs(prefs))
  const settings={...prefs,...phoneProfile39(prefs)}
  assert.equal(prefs.controls30,'travel')
  assert.equal(prefs.sens,1)
  assert.equal(settings.sens,.65);assert.equal(settings.aim31,.45)
  const c=travelCamera(settings),d={seat:-1,yaw:0},s={harbor23:d}
  for(let i=1;i<=200;i++){
   c.plan(s,1,0,false,false,true);c.advance(d)
   if(phoneMode39==='soft'&&i<=36)assert.equal(d.yaw,0)
  }
  assert(Math.abs(d.yaw-({fixed:0,soft:30,travel:90}[phoneMode39])*rad)<.0001)
 }
})

test('39.6 비스듬히 스쳐 가는 벽도 미리 감지하고 정지 상태와 PC의 기존 검사량을 유지한다',()=>{
 for(const hz of [30,60,90,120,144])for(const sign of [-1,1]){
  const lens=cameraBudget35(),dt=1/hz
  let length=3.85,turns=0,calls=0
  const clear=(x,z)=>{calls++;return x*sign<.16||z<.8}
  for(let i=0;i<hz;i++){
   const x=sign*.4*i*dt,room=x*sign<.16?3.85:.75
   const predicted=lens.anticipate(x,0,0,length,room,dt,clear,true)
   const next=lens.follow(length,predicted,3.85,dt)
   if(next<length)turns++
   assert(next<=room&&next>=0)
   assert(length-next<=13*dt+.00001)
   length=next
  }
  assert(turns>=8&&calls>0)
  for(const mobile of [false,true]){
   lens.reset()
   calls=0
   lens.anticipate(0,0,0,3,3,dt,clear,mobile)
   lens.anticipate(mobile?0:dt*.4,0,0,3,3,dt,clear,mobile)
   assert.equal(calls,0)
  }
 }
})
