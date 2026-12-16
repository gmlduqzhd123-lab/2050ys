import {followRoom,indoorAlly} from '../src/followRoom.js'
import {layouts} from '../src/city.js'
import {canWalkIn} from '../src/story.js'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {setup,hydrate} from '../src/journey.js'
import {detours,byDoor,shortcutOpen,useShortcut} from '../src/sideways.js'
import {toggleGate,separated,closed} from '../src/shutters.js'
import {operations,insidePrompt} from '../src/travel.js'
import {explore,trips} from '../src/city.js'
import {prepare,evasion,obstruction,requiredTime} from '../src/exposure.js'
import {setChannel,calls,channel} from '../src/rescue.js'
import {guideStation,approachSignal} from '../src/tide.js'
import {allowed} from '../src/errands.js'
import {acquire,limit,useItem,activeBuff,craft} from '../src/satchel.js'

const save=s=>hydrate(JSON.parse(JSON.stringify(s)))
const nop=()=>{}
const run=s=>operations(s,{menu:nop,pane:nop,save:nop,say:nop,sound:nop,success:nop,refresh:nop,align:nop,clear:nop,album:nop})
for(const [id,p] of Object.entries(detours)){
 test('11.5 · '+p.name+' 입장과 물품 선택 보류, 저장, 연결 통로',()=>{
  const c=id[0],s=setup('normal',17,c==='C'?'C':trips[c][0])
  s.started=true
  if(c==='C')s.room={unit:'C2',trip:-1,parent:{unit:'C',trip:-1}}
  else {
   assert.ok(explore(s,c))
   assert.ok(allowed(c,p.x,p.z))
  }
  Object.assign(s.room,{x:p.x,z:p.z})
  assert.equal(byDoor(s.room),id)
  assert.equal(insidePrompt(s)[0],'visit')
  run(s)('visit',id)
  assert.equal(s.room.unit,id)
  s.room.z=-3.13
  assert.equal(useShortcut(s),false)
  s.room.z=1.23
  assert.equal(insidePrompt(s)[0],'search')
  run(s)('search')
  const t=save(s),key='desk'+id
  assert.ok(t.visits.includes(id))
  assert.ok(shortcutOpen(t,t.room))
  assert.ok(!t.gathered.includes(key))
  run(t)('search')
  run(t)('take',key,p.kit[0])
  assert.ok(t.gathered.includes(key))
  const once=JSON.stringify(t)
  run(t)('take',key,p.kit[1])
  assert.equal(JSON.stringify(t),once)
  t.room.z=-3.13
  assert.ok(useShortcut(t))
  const u=save(t)
  assert.equal(u.room.unit,p.exit)
  assert.deepEqual(u.links,[id])
  assert.ok(u.gathered.includes(key))
 })
}

test('11.0 · 세 무전기 기본 안내, 직접 선택, 16m 접근, 이전 저장',()=>{
 for(const [i,c] of calls.entries()){
  let s=setup('normal',1,'D')
  setChannel(s,i)
  assert.equal(channel(s),c)
  assert.ok(guideStation(s,c))
  assert.ok(!approachSignal(s,c))
  s.area='DF';s.x=c.x-16.1;s.z=c.z
  assert.ok(!approachSignal(s,c))
  s.x+=.2
  assert.ok(approachSignal(s,c))
  s.guideCall=false
  assert.ok(!approachSignal(s,c))
  assert.equal(save(s).guideCall,false)
  delete s.guideCall
  assert.equal(save(s).guideCall,true)
 }
})

test('11.4 · 셔터 양쪽 판정, 가로막힌 감염자, 저장과 수동 개방',()=>{
 const s=setup('normal',2,'A')
 s.started=true;explore(s,'G')
 let r=s.room
 assert.ok(allowed('G',.4,-10.55))
 assert.ok(!allowed('G',2,-10.55))
 Object.assign(r,{x:0,z:-3.99})
 let e={x:0,z:-3.1,kind:1,reach:13}
 s.fields.G=[e]
 toggleGate(s)
 assert.ok(!closed(r))
 e.z=-2.51
 s.exposure={t:18}
 toggleGate(s)
 assert.ok(closed(r))
 assert.equal(s.exposure,null)
 assert.ok(separated(r,r,e))
 assert.equal(obstruction(s,e),'지형에 가려졌습니다')
 evasion(s,false)
 assert.equal(e.reach,13)
 let t=save(s)
 assert.ok(closed(t.room))
 toggleGate(t)
 assert.ok(!closed(t.room))
 assert.ok(!separated(t.room,t.room,e))
 acquire(t,'grip');toggleGate(t)
 assert.equal(t.room.lock,330)
})

test('11.4 · 회피 직후의 초점 판정은 36틱 후 종료되고 필름은 유지된다',()=>{
 const s=setup('normal',1,'D')
 prepare(s);s.started=true
 const e={x:s.x+1,z:s.z,y:s.y,kind:1,reach:.54}
 s.enemies=[e]
 acquire(s,'grip')
 const before=requiredTime(s,e),energy=s.energy,films=s.films
 assert.equal(evasion(s,false),null)
 assert.equal(s.energy,energy-14)
 assert.equal(e.reach,0)
 assert.ok(requiredTime(s,e)<before)
 assert.equal(s.films,films)
 s.tick+=36
 assert.equal(requiredTime(s,e),before)
})

test('11.5 · 방수 배낭, 식량, 사진 복원, 조합과 숨은 구조 신호가 저장된다',()=>{
 let s=setup('normal',2,'D'),n=limit(s)
 s.energy=18
 for(let k of ['drybag','ration','solution','pocket'])assert.ok(acquire(s,k))
 useItem(s,'ration')
 assert.equal(s.energy,53)
 assert.ok(activeBuff(s,'stamina'))
 useItem(s,'solution')
 assert.ok(!s.bag.solution&&s.bag.crystal)
 assert.ok(acquire(s,'cloth')&&acquire(s,'herb'))
 assert.ok(craft(s,0))
 let t=save(s)
 assert.equal(t.cleaned,1)
 assert.equal(t.bag.wrap,1)
 assert.equal(limit(t),n+1)
 assert.equal(channel(t),calls[2])
 assert.equal(t.energy,s.energy)
 assert.ok(!t.bag.ration)
 assert.ok(activeBuff(t,'stamina'))
})

test('11.3 · 실내와 옥상마다 두 동료가 가구를 피해 앞뒤 출입구 사이를 왕복한다',()=>{
 assert.equal(Object.keys(layouts).length,44)
 for(const unit of Object.keys(layouts)){
  const s=setup('normal',8,'D')
  s.team=['B','E'];s.waiting=false
  s.room={unit,trip:-1,x:0,z:3.3}
  const path=[[0,3.3],[0,1.13],[1.54,1.13],[1.54,-1.13],[0,-1.13],[0,-3.3],[0,-1.13],[1.54,-1.13],[1.54,1.13],[0,1.13],[0,3.3]]
  let count=[0,0]
  for(let j=1;j<path.length;j++){
   let [x,z]=path[j-1],[a,b]=path[j]
   let n=Math.ceil(Math.hypot(a-x,b-z)/.083)
   for(let i=0;i<=n;i++){
    s.room.x=x+(a-x)*i/n;s.room.z=z+(b-z)*i/n
    assert.ok(canWalkIn(unit,s.room.x,s.room.z,layouts),unit+' '+s.room.x+' '+s.room.z)
    followRoom(s)
    for(let k of [0,1]){
     let v=indoorAlly(s,k)
     if(!v)continue
     count[k]++
     assert.ok(canWalkIn(unit,v.x,v.z,layouts),unit+' '+v.x+' '+v.z)
     assert.ok(Number.isFinite(v.phase)&&Number.isFinite(v.face)&&v.pace<3)
    }
   }
  }
  assert.ok(count.every(n=>n>190),unit+' '+count)
  s.room={unit,trip:-1,x:0,z:3.3}
  assert.equal(indoorAlly(s,0),null)
 }
})

test('11.3 · 동료가 대기하거나 셔터가 닫히면 추종 정지, 재개 시 실내 촬영 가림 처리',()=>{
 const s=setup('normal',1,'A')
 s.started=true;explore(s,'G')
 s.team=['B','E'];s.waiting=false
 s.room.z=-1.78
 for(let i=0;i<28;i++){s.room.z-=.08;followRoom(s)}
 const p=indoorAlly(s,0)
 assert.ok(p)
 s.waiting=true;s.room.z-=.06;followRoom(s)
 assert.equal(indoorAlly(s,0).pace,0)
 assert.equal(obstruction(s,{x:0,z:-1.9,kind:1}),'동료가 가립니다')
 s.room.lock=90
 assert.equal(indoorAlly(s,1),null)
 s.room.lock=0;s.waiting=false;followRoom(s)
 assert.ok(indoorAlly(s,1))
})
