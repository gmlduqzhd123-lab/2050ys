import test from 'node:test'
import assert from 'node:assert/strict'
import {actionPlace,combatTick,training,subject,beginExposure,evasion} from '../src/exposure.js'
import {acquire,craft,goods,limit,filmLimit,learn,pointsLeft,useItem,recipes,maxLife} from '../src/satchel.js'
import {setup,hydrate,damage,remaining,stamp} from '../src/journey.js'
import {interiors,trips,districts,layouts,explore,transmit,fieldAI,terminal} from '../src/city.js'
import {passageOpen,resolve,center,move,routeTo,dist,blocked} from '../src/rules.js'
import {choices} from '../src/travel.js'
import {behaviour,motionProfiles} from '../src/acting.js'
import {advance,support,solveLeg} from '../src/gait.js'
const noop=()=>{}
const play=()=>{let s=setup();training(s);return s}
function frames(s,n){while(n--){s.tick++;combatTick(s,noop)}}
test('8개 유형과 8가지 반응 조합, 경직이 추격보다 우선한다',()=>{
 assert.equal(new Set(motionProfiles.map(v=>v.kind+'/'+v.action)).size,64)
 assert.equal(behaviour({ai:'chase',stun:32},10),'stumble')
 assert.equal(behaviour({ai:'chase',stun:32},29),'recover')
 assert.equal(behaviour({fell:0},99),'collapse')
})
test('잔상 필름은 정확히 1장 차감하며 처치와 저장 시점이 일치한다',()=>{
 const s=play(),before=structuredClone(s)
 assert.equal(beginExposure(s),'')
 frames(s,29);assert.equal(s.films,3);assert.equal(s.killLog.length,0)
 frames(s,12);assert.equal(s.killLog.length,1);assert.equal(s.films,2)
 const next=hydrate(JSON.parse(JSON.stringify(s)))
 assert.equal(next.enemies.length,2);assert.equal(next.films,2)
 assert.ok(!next.enemies.some(e=>next.killLog.includes(e.uid)))
 assert.equal(hydrate(before).enemies.length,3)
 frames(next,130);assert.deepEqual(next.faint,[])
})
test('가려진 대상, 방향 전환, 중도 저장은 필름을 쓰지 않는다',()=>{
 let s=play()
 beginExposure(s);frames(s,9);s.yaw=Math.PI;frames(s,31)
 assert.equal(s.films,3);assert.equal(s.exposure,null)
 s.yaw=0;beginExposure(s);frames(s,12)
 let saved=hydrate(structuredClone(s));assert.equal(saved.exposure,null);assert.equal(saved.films,3)
 let e=s.enemies[0];s.enemies=[e];Object.assign(s,{x:0,y:0,z:-1});Object.assign(e,{x:0,y:0,z:-11})
 assert.equal(subject(s),null)
})
test('중증형은 두 번 노출, 변이형은 연구소 기록으로 시간 단축',()=>{
 let s=play();s.enemies[0].kind=6;s.enemies[0].life=2
 beginExposure(s);frames(s,30);assert.equal(s.enemies[0].life,1);assert.ok(s.enemies[0].stun>s.tick)
 beginExposure(s);frames(s,30);assert.equal(s.killLog.length,1);assert.equal(s.films,1)
 s=play();s.enemies[0].kind=7;beginExposure(s);assert.ok(s.exposure.need>30)
 acquire(s,'research');beginExposure(s);assert.equal(s.exposure.need,30)
})
test('밀치기와 회피의 거리, 기력, 피해 무시 및 재사용',()=>{
 const s=play(),e=s.enemies[0];e.z=8.44
 assert.equal(evasion(s,true),null);assert.ok(dist(s,e)>2)
 assert.ok(evasion(s,false));frames(s,45);assert.equal(evasion(s,false),null)
 s.contact=1;damage(s,noop);assert.equal(s.contact,0);frames(s,11);assert.ok(s.x>107)
 s.contact=1;damage(s,noop);assert.equal(s.hp,100);frames(s,1)
 s.contact=1;damage(s,noop);assert.equal(s.hp,64)
})
test('장비와 기록은 공간을 차지하지 않고 조합 실패는 재료를 보존한다',()=>{
 const s=play()
 for(let k of ['water','bar','paper','crystal','key','diary'])assert.ok(acquire(s,k))
 assert.equal(limit(s),4);assert.equal(acquire(s,'rice'),false)
 assert.equal(craft(s,3),false);assert.equal(s.bag.paper,1);assert.equal(s.bag.crystal,1)
 acquire(s,'star');assert.equal(filmLimit(s),4);assert.ok(craft(s,3));assert.equal(s.films,4)
 acquire(s,'pack');assert.equal(limit(s),6)
 s.energy=50;useItem(s,'water');assert.equal(s.energy,85);assert.equal(s.quick,null)
 assert.ok(pointsLeft(s)>0);assert.ok(learn(s,'life'));assert.equal(maxLife(s),115);assert.ok(!learn(s,'life'))
})
test('물품 54종을 모두 얻을 수 있고 조합법 5개가 작동한다',()=>{
 const all=new Set([...Object.keys(interiors).flatMap(choices),...districts.map(c=>trips[c][5]),...recipes.map(r=>r[2])])
 assert.deepEqual([...all].sort(),Object.keys(goods).sort());assert.equal(all.size,54)
 for(let [i,[a,b,id]] of recipes.entries()){
  let s=setup();acquire(s,a);acquire(s,b);assert.ok(craft(s,i))
  assert.ok(s.discovered.includes(id));assert.ok(!s.bag[a]&&!s.bag[b])
 }
})
test('구항 6곳의 정류장과 실내 38곳, 옥상 6곳, 외곽 신호의 연결',()=>{
 let s=setup('saga');s.started=true
 assert.equal(stamp(s),'20:10:00');assert.equal(remaining(s),2400)
 assert.equal(Object.keys(interiors).filter(x=>layouts[x].length).length,38)
 assert.equal(Object.keys(interiors).length,44)
 s.team=['B','D','E'];assert.notEqual(resolve(s,'board'),'escape')
 for(const c of districts){
  s.area=trips[c][0];let p=terminal(s.area);assert.ok(!blocked(p.x,p.z));Object.assign(s,p)
  assert.ok(explore(s,c));assert.equal(actionPlace(s),c)
  assert.ok(!transmit(s,c));s.visits.push(c+'1',c+'2')
  assert.ok(transmit(s,c));assert.ok(!transmit(s,c));fieldAI(s,2,noop)
  const restored=hydrate(structuredClone(s));assert.equal(restored.fields[c].length,3)
  s.room=null
 }
 assert.equal(resolve(s,'board'),'escape');assert.equal(s.stamps.length,6)
})
test('일반 잔교 4분, 조기 잔교 2분, 마감 8분, 별도 90초 연습',()=>{
 const s=setup('normal',1,'D')
 s.tick=3599;s.early=true;assert.equal(!!passageOpen(s),false)
 s.tick++;assert.deepEqual(routeTo(s,'F'),['D','F'])
 s.early=false;assert.deepEqual(routeTo(s,'F'),['D','E','F'])
 s.tick=7200;assert.ok(passageOpen(s));s.tick=14400;assert.ok(!passageOpen(s))
 s.tick=15300;s.trial=true;assert.equal(remaining(s),90);assert.ok(passageOpen(s))
})
test('고소동 계단의 보행 높이가 시각 계단과 일치한다',()=>{
 const s={...center('C'),area:'C',x:41.96,mode:'normal'}
 for(let j=0;j<48;j++)move(s,0,-.14,0)
 assert.ok(s.y>11.5&&s.z< -90)
 for(let j=0;j<48;j++)move(s,0,.14,0)
 assert.equal(s.y,9)
})
test('평지 보행, 달리기, 웅크린 보행의 완전 지지 구간에서 발 미끄러짐 5cm 이하',()=>{
 for(const [run,low,v] of [[0,0,2.25],[1,0,4.3],[0,1,1.05]])for(let d of [-1,1]){
  let begin=null,contacts=0
  for(let j=0;j<240;j++){
   let x=j*v/60,q=support(advance(x,run,low),d,run,low)
   if(q.weight<.9999){begin=null;continue}
   let drop=Math.sqrt(.82**2-q.forward**2),leg=solveLeg(q.forward,drop)
   let foot=x+.435*Math.sin(leg.hip)+.394*Math.sin(leg.hip+leg.knee)
   begin??=foot;assert.ok(Math.abs(foot-begin)<.05);contacts++
  }
  assert.ok(contacts>20)
 }
})
test('이전 버전 저장과 손상된 물품 키',()=>{
 const s=setup('normal',0,'A')
 for(let k of ['gear','folio','bag','discovered','films','fields','killLog','skills','faint'])delete s[k]
 const v=hydrate(s);assert.equal(v.films,1);assert.deepEqual(v.gear,[])
 s.bag={'<invalid>':2};assert.equal(hydrate(s),null)
})
