import test from 'node:test'
import assert from 'node:assert/strict'
import {modes,setup,rotate,hydrate,routeInfo,remaining,duration,viable,survival,damage,alignClue,homeOf,journalSpot,doorAt,findBox,safeField} from '../src/journey.js'
import {fresh,targets,center,resolve,ids,routeTo,roads,move,blocked,surface,ai} from '../src/rules.js'
test('세 난이도의 실시간 마감과 무제한 모드',()=>{
 for(let m of Object.keys(modes)){
 let s=setup(m),budget=modes[m][1]
 assert.equal(remaining(s),budget||Infinity);s.tick=18000
 assert.equal(resolve(s,null),budget?'late':null)
 if(!budget){s.tick=21500;assert(hydrate(s))}
 }
 assert.equal(duration(600),'10:00');assert.equal(duration(Infinity),'∞')
})
test('마감 7.47초 전 등대 자동 저장 거부 및 최근 세 구역 복원',()=>{
 let s=setup(),states=[];s.started=true
 for(let k of 'ABCD'){Object.assign(s,center(k),{area:k});states=rotate(s,states)}
 assert.deepEqual(states.map(v=>v.area),['D','C','B'])
 Object.assign(s,targets.F,{area:'F',tick:17776,team:['B','D']})
 assert(!viable(s));assert.deepEqual(rotate(s,states),states)
 assert.equal(hydrate(states[0]).team.length,0)
})
test('이전 v3 기록 이관 및 손상 데이터 거부',()=>{
 let f=fresh();f.started=true;f.tick=645
 assert.equal(hydrate(f).energy,100);assert.equal(hydrate(f).tick,645)
 for(let b of [null,{}, {...f,enemies:[{}]}, {...f,x:Infinity}, {...f,team:['X']}, {...f,version:4}])assert.equal(hydrate(b),null)
})
test('개통과 동시에 지도 안내와 이동 가능 경로 변경',()=>{
 let s=setup();Object.assign(s,center('D'),{area:'D',tick:7199})
 assert.equal(routeInfo(s,'F').path.join(''),'DEF')
 s.tick++;assert.equal(routeInfo(s,'F').path.join(''),'DF')
 s.tick=14400;assert.equal(routeInfo(s,'F').path.join(''),'DEF')
})
test('무작위 통제 뒤에도 구조 지점끼리 연결된다',()=>{
 for(let i=0;i<8;i++){
 const s=setup('hard',i)
 assert.equal(new Set([...'BDE'].map(k=>homeOf(s,k))).size,3)
 for(let k of ids)for(let j of ids){
 Object.assign(s,center(k),{area:k})
 let path=routeTo(s,j)
 assert.equal(path[0],k);assert.equal(path.at(-1),j)
 assert(!path.join('').includes(s.closed));assert(!path.reverse().join('').includes(s.closed))
 }
 }
})
test('자유 탐험은 감염자와 잔교 시간 제한 없음',()=>{
 let s=setup('free');assert.equal(s.enemies.length,0);Object.assign(s,center('D'),{area:'D'})
 assert.equal(routeTo(s,'F').join(''),'DF')
 for(let n=0;n<250;n++)move(s,.1,0,0)
 assert.equal(s.area,'DF')
})
test('피격과 회복 유예, 배터리, 기력 소진 및 회복',()=>{
 let s=setup();s.contact=1;damage(s,()=>{});assert.equal(s.hp,64)
 s.contact=1;damage(s,()=>{});assert.equal(s.hp,64);assert(!s.contact)
 s.lamp=true;s.charge=.1
 for(let i=0;i<990;i++)survival(s,4,()=>{})
 assert(!s.lamp&&s.tired)
 for(let i=0;i<150;i++)survival(s,0,()=>{})
 assert(!s.tired)
})
test('최초 감염자 여섯 유형과 은신 상태',()=>{
 let s=setup();assert.equal(new Set(s.enemies.map(e=>e.kind)).size,6)
 let p=roads[0].point(53);Object.assign(s,p,{area:'AB',hide:true})
 Object.assign(s.enemies[0],p)
 for(let i=0;i<110;i++){s.tick++;ai(s,0,()=>{})}
 assert(!s.contact)
})
test('사진 촬영 구도 및 시선 반대편',()=>{
 for(let k of 'ABCDE'){
 let s={...targets[k],z:targets[k].z+1.45,yaw:0,pitch:-.12}
 assert(alignClue(s,k));s.yaw=Math.PI;assert(!alignClue(s,k))
 }
})
test('외곽 필름 9곳, 은신처와 보급품의 접근 가능한 바닥',()=>{
 for(let p of [...Array.from({length:9},(_,i)=>journalSpot(i)),...ids.flatMap(k=>[doorAt(k),findBox(k),safeField(k)])]){
 assert(surface(p.x,p.z));assert(!blocked(p.x,p.z),JSON.stringify(p))
 }
})

test('마지막 한 명을 조용히 합류시킬 5초가 있으면 마감 직전 기록을 유지한다',()=>{
 const s=setup('normal',1,'E')
 Object.assign(s,targets.E,{team:['B'],tick:18000-37*30})
 // 전시관에서 등대까지 최소 약 20.4초, 승선 8초, 안전 여유 3초.
 assert.equal(rotate(s,[]).length,1)
 s.tick+=30
 assert.equal(rotate(s,[]).length,0)
})
