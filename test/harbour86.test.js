import test from 'node:test'
import assert from 'node:assert/strict'
import {setup,hydrate} from '../src/journey.js'
import {allowed,posts,solve,ferry,advanceRide,flooded} from '../src/errands.js'
import {accompany,startTrial,crossingTick,order,routeChoice,boardSeconds,confirmBoarding} from '../src/crossing.js'
import {dispatch} from '../src/escort.js'
import {districts,fieldAI,explore,trips,fieldDoors} from '../src/city.js'
import {delta,dist,blocked,surface} from '../src/rules.js'
import {advance} from '../src/gait.js'
import {insidePrompt} from '../src/travel.js'
const enter=c=>{
 const s=setup('normal',1,trips[c][0]);s.started=true
 assert(explore(s,c));return s
}
test('명단은 후문 도착 후에만 수령하며 대기 시간만으로 지급되지 않는다',()=>{
 const s=setup('normal',0,'D');startTrial(s);routeChoice(s,'film',{x:111,z:1})
 order(s);s.tick+=170;crossingTick(s);order(s);s.tick++;accompany(s);crossingTick(s)
 assert(!s.listReady);assert(dist(s.party.E,dispatch)>17)
 for(let i=0;i<200&&!s.listReady;i++){
  const prev={...s.party.E}
  s.tick++;accompany(s);crossingTick(s)
  const p=s.party.E,step=dist(p,prev)
  assert(step<.196);assert(!blocked(p.x,p.z,.17)&&surface(p.x,p.z))
  const phase=advance(step,Math.min(1,Math.max(0,(p.pace-2.3)/2)),0)
  assert(Math.abs(delta(p.phase-prev.phase,phase))<1e-6)
 }
 assert(s.listReady);assert(dist(s.party.E,dispatch)<.65)
})
test('시장 감염자의 보행 주기와 도심 이동 거리 변환이 일치한다',()=>{
 const s=enter('G'),e=s.fields.G[0],before={...e}
 s.room.x=e.x;s.room.z=e.z+6
 for(let i=0;i<30;i++){s.tick++;fieldAI(s,0,()=>{})}
 assert(dist(e,before)>1);assert(Math.abs((e.local-before.local)-3*dist(e,before))<1e-6)
})
test('여섯 현장의 승강장과 목표, 건물 출입구, 귀환점을 막힘 없이 걸어서 연결한다',()=>{
 const layouts=new Set()
 for(const c of districts){
  const a=posts(c)
  layouts.add(JSON.stringify(a))
  const seen=new Set(),q=[{x:0,z:8}]
  for(let i=0;i<q.length;i++){
   const {x,z}=q[i]
   for(const [dx,dz] of [[.25,0],[-.25,0],[0,.25],[0,-.25]]){
    const p={x:x+dx,z:z+dz},id=p.x+','+p.z
    if(seen.has(id)||!allowed(c,p.x,p.z))continue
    seen.add(id);q.push(p)
   }
  }
  for(const p of [...a,...fieldDoors,{x:0,z:11},{x:0,z:1.35}])assert(q.some(v=>dist(v,p)<.46),c+JSON.stringify(p))
 }
 assert.equal(layouts.size,6)
})
test('건물 부품 두 개를 가져오면 포차와 중앙 송신기가 겹쳐도 복구할 수 있다',()=>{
 const s=enter('P');s.visits=['P1','P2'];s.room.z=1.6
 assert.equal(insidePrompt(s)[0],'signal')
})
test('시장의 전원 복구는 침수 효과를 영구 해제한다',()=>{
 const s=enter('G');s.bag.power=1;s.room.z=6;assert(flooded(s))
 Object.assign(s.room,posts('G')[1]);solve(s,1)
 s.room.z=6;assert(!flooded(hydrate(JSON.parse(JSON.stringify(s)))))
})
test('교량 관측은 이동 중인 구조선을 향해야 성공한다',()=>{
 const s=enter('K');s.tick=0;s.yaw=-3
 Object.assign(s.room,posts('K')[0]);solve(s,0)
 assert(!s.errands?.K)
 assert.equal(s.yaw,Math.atan2(ferry(0)-s.room.x,12+s.room.z))
 solve(s,0);assert.equal(s.errands.K,1)
})
test('객차는 150틱에 걸쳐 이동하며 도착 보상은 중복되지 않는다',()=>{
 const s=enter('J');s.tick=0;s.energy=2;Object.assign(s.room,posts('J')[1]);solve(s,1)
 for(let i=0;i<150;i++){
  const old={...s.room}
  s.tick++;advanceRide(s)
  assert(dist(old,s.room)<.1)
 }
 assert.equal(s.energy,24);assert(!advanceRide(s));assert.equal(s.energy,24)
})
test('직행 시 경보 3초가 추가되며 확인 단계 도중 취소·복원을 구분한다',()=>{
 const s=setup('normal',0,'D');startTrial(s)
 s.area='DF';s.x=130;crossingTick(s)
 assert.equal(boardSeconds(s),11)
 for(let elapsed of [0,90,179])assert(!confirmBoarding(s,{type:'board',elapsed}))
 assert(confirmBoarding(s,{type:'board',elapsed:180}))
 assert.equal(boardSeconds(s),5)
})
