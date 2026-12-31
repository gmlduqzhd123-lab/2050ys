import test from 'node:test'
import assert from 'node:assert/strict'
import {setup,hydrate} from '../src/journey.js'
import {startTrial} from '../src/crossing.js'
import {channel,calls,setChannel,contactRadio,relay,locker,aid,witness,logbook,inFlood,routeReport} from '../src/rescue.js'
import {blocked,surface} from '../src/rules.js'
import {localPlan,traces} from '../src/atlas.js'
import {inventory} from '../src/travel.js'
import {craft} from '../src/satchel.js'
import {transfer} from '../src/animation.js'
import {explore} from '../src/city.js'
import {training,combatTick,beginExposure} from '../src/exposure.js'
const start=()=>{const s=setup('normal',1,'D');startTrial(s);return s}
test('9.1 사진 전달 중 최소 한쪽 손이 끝까지 받치고 있다',()=>{
 for(let n=0;n<=240;n++){
  const p=transfer(.6+n/80)
  assert(Math.max(p.hero,p.friend)>.999)
 }
})
test('9.4 29틱에 취소하면 보존하고 30틱에 딱 1장 소모, 사전 신호와 처치는 한 번씩',()=>{
 const s=start();training(s)
 const events=[],emit=k=>events.push(k)
 beginExposure(s)
 for(let j=0;j<29;j++)combatTick(s,emit)
 assert.equal(s.films,3);assert.equal(s.killLog.length,0)
 s.exposure=null;events.length=0;beginExposure(s)
 for(let j=0;j<40;j++)combatTick(s,emit)
 assert.equal(s.films,2);assert.equal(s.killLog.length,1)
 assert.deepEqual(events,['focused','exposed'])
})
test('9.4 가림으로 초점 소실 시 이유 표시와 필름 보존',()=>{
 const s=start();training(s);beginExposure(s);s.yaw=Math.PI
 let why;combatTick(s,(_,v)=>why=v)
 assert.equal(why,'대상을 화면 중앙에 맞추세요');assert.equal(s.films,3)
})
test('9.4 지원 중복 방지 및 필름 소진 시 동료 지원으로 복구',()=>{
 const s=start();s.films=0
 assert(aid(s));assert.equal(s.films,1);assert(!aid(s))
})
test('9.5 보관함은 구역별로 분리하고 가방이 찼을 때 회수 실패해도 물건을 남긴다',()=>{
 const s=setup('normal',1,'D');s.started=true
 s.bag={paper:1,herb:1,salt:1,wire:1}
 assert(locker(s,'paper'));s.bag.cloth=1
 const saved=hydrate(JSON.parse(JSON.stringify(s)))
 assert(saved);assert(!locker(saved,'paper',true))
 assert.equal(saved.lockers.D.paper,1)
 saved.area='C';delete saved.bag.cloth;assert(!locker(saved,'paper',true))
 saved.area='D';assert(locker(saved,'paper',true));assert.equal(saved.bag.paper,1)
 assert(!locker(saved,'paper',true))
})
test('9.5 조합 전 수량과 마지막 인화지 경고를 확인하고 취소하면 수량 유지',()=>{
 const s=start();s.bag={crystal:1,paper:1}
 const raw=JSON.stringify(s)
 assert(inventory(s).includes('마지막 인화지'));assert.equal(JSON.stringify(s),raw)
 assert(craft(s,3));assert.equal(s.films,3);assert(!s.bag.paper)
})
test('9.5 목격 방향과 반경 기척을 구분하며 30초 뒤 지운다',()=>{
 const s=start();training(s);s.drill=false;s.tick=6;const e=s.enemies[0]
 witness(s,{alert:1,audible:[]})
 assert(s.contacts.shore[e.uid].seen)
 s.yaw=Math.PI;s.tick+=84;witness(s,{alert:0,audible:[{enemy:e}]})
 assert(!s.contacts.shore[e.uid].seen)
 s.tick+=906;witness(s,{alert:0,audible:[]})
 assert(!s.contacts.shore[e.uid]);assert.equal(traces(s,'shore',x=>x,x=>x),'')
})
test('9.5 실내 층별 지도와 비상문 위치',()=>{
 const s=start()
 s.room={trip:-1,unit:'D0',parent:{unit:'D'},secret:true,x:1,z:2}
 assert.match(localPlan(s),/비상문/);assert.match(localPlan(s),/횟집 주방/)
})
test('9.6 세 무전의 좌표에 도달 가능하며 무전 보상과 탈출 기록 중복 없음',()=>{
 for(const [i,p] of calls.entries()){
  const s=start();setChannel(s,i);assert.equal(channel(s),p)
  assert(!blocked(p.x,p.z));assert.equal(surface(p.x,p.z).area,'DF')
  assert(!contactRadio(s))
  Object.assign(s,{area:'DF',x:p.x-.8,z:p.z,listReady:true})
  assert.equal(!!inFlood(s),i===1)
  assert(relay(s));assert(!relay(s));assert(!channel(s));assert(s.bonusSeat)
  const r={};logbook(r,s);assert(!r.calls)
  s.finish='escape';logbook(r,s);logbook(r,s);assert.deepEqual(r.calls,[i]);assert(routeReport(s).includes(p.name))
 }
})
test('9.6 기존 포차 저장이 새 천막과 겹치면 현장 입구 복귀',()=>{
 const s=setup('normal',1,'D');s.started=true;explore(s,'P')
 Object.assign(s.room,{x:5.1,z:6.61})
 const a=hydrate(s)
 assert.equal(a.room.x,0);assert.equal(a.room.z,8)
})
