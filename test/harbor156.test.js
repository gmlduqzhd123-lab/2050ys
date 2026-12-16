import test from 'node:test'
import assert from 'node:assert/strict'
import {setup,hydrate} from '../src/journey.js'
import {ai,goal,routeTo,surface,dist,move,blocked} from '../src/rules.js'
import {travelPose} from '../src/motion14.js'
import {arm,equip,attack,weaponTick,collectWeapon,nearby,lockList} from '../src/armory.js'
import {startTrial} from '../src/crossing.js'
import {fieldAI} from '../src/city.js'
import {allowed} from '../src/errands.js'
import {restoreKit,materialSource,tracked,trailItem} from '../src/kit14.js'
import {stations,collectSignal,signalAt,backup15,dispatchPanel} from '../src/harbor14.js'
import {recipes} from '../src/satchel.js'
import {choices,boxContents} from '../src/travel.js'

const play=(k='D')=>{const s=setup('normal',1556,k);arm(s);restoreKit(s);return s}
const resume=s=>{const copy=hydrate(JSON.parse(JSON.stringify(s)));assert.ok(copy);arm(copy);restoreKit(copy);return copy}
const noop=()=>{}
test('15.0 두 야경 답사 지점은 걸을 수 있는 구역에 있고 복원 시 위치가 유지된다',()=>{
 for(const [k,x,z] of [['D',105,3],['F',239.75,13]]){
  const s=setup('free',1556,k,'rain')
  Object.assign(s,{x,z,tick:13200,rehearsal:k})
  assert.equal(surface(x,z)?.area,k)
  assert.ok(!blocked(x,z))
  assert.equal(dist(resume(s),s),0)
 }
})
test('15.1 달리면서 0~180도 회전 · 연속된 1도 간격에서 첫 6틱 변위가 5cm 이내',()=>{
 let prior=0
 for(let deg=0;deg<=180;deg++){
  const s={x:0,y:0,z:10,facing:0,yaw:0,moveYaw:0,area:'A'},a=deg*Math.PI/180
  let v=4.3
  for(let i=0;i<6;i++){
   v=travelPose(s,a,4.3,v)
   move(s,Math.sin(a)*v/30,-Math.cos(a)*v/30,0)
  }
  const d=Math.hypot(s.x,s.z-10)
  if(deg)assert.ok(Math.abs(d-prior)<.05,deg+'°')
  prior=d
 }
 assert.ok(prior<.26)
})
test('15.2 시장 셔터 양방향 30회 · 감염자 3명이 겹치지 않고 모두 통과',()=>{
 for(let j=0;j<30;j++){
  const flow=j%2?1:-1,a=(j%5-2)*.24,r={x:a,z:flow===1?-.91:-8,field:'G',trip:-1}
  const mobs=[0,1,2].map(i=>({kind:(j+i)%8,face:flow>0?Math.PI:0,reach:0,x:a+Math.sin(i*4+j)*.09,z:(flow===1?-4.64:-2.63)-flow*i*.93,start:a,local:j*.18,tempo:1,ai:'chase',stun:0,awake:true,y:0}))
  const s=Object.assign(play('A'),{room:r,fields:{G:mobs},noise:10,started:true})
  let n=0
  for(;n<300;n++){
   s.tick++;fieldAI(s,3,noop)
   for(let [i,e] of mobs.entries()){
    assert.ok(allowed('G',e.x,e.z))
    for(let o of mobs.slice(i+1))assert.ok(dist(e,o)>=(o.kind===6||e.kind===6?.79:.65)-1e-5)
   }
   if(mobs.every(e=>(e.z+3.16)*flow>0))break
  }
  assert.ok(n<300)
 }
})
test('15.4 5m 파수꾼 · 일반과 고속 장갑 모두 예고 후 대응하며 무적 구간은 없다',()=>{
 for(let fast of [false,true]){
  const s=play();startTrial(s)
  const e={...s.enemies.at(-1),x:189,z:-.4,y:0,kind:6,elite:true,life:5,face:-1.57,stun:0,dir:-1,awake:true,area:'DF',id:'DF',local:0,suspicion:0,ai:'walk',reach:0}
  delete e.uid
  Object.assign(s,{enemies:[e],wardenRun:true,weather:'storm',lamp:true,x:184,z:-.4,area:'DF',yaw:Math.PI/2,pitch:-.08,facing:Math.PI/2})
  s.attunement[0]=fast?'fast':''
  let beats=0,moved=0
  for(let i=0;i<=60&&e.life;i++){
   if(i)weaponTick(s)
   const hit=attack(s,noop)
   if(hit)beats++
   if(!e.life)break
   const prev={...e}
   ++s.tick;ai(s,0,noop)
   moved+=dist(e,prev)
   if(s.tick<e.dodgeAt)assert.equal(moved,0)
  }
  assert.ok(moved>1&&e.dodged&&s.wardenCleared)
  assert.equal(beats,5);assert.equal(s.killLog.length,1)
 }
})
test('15.4 구슬 탐색은 빗나가도 작동하고 고리는 살아남은 개체를 민다',()=>{
 const s=play('A')
 s.enemies=[];s.loadout.owned=[0,1,2]
 equip(s,1);assert.equal(attack(s,noop).count,0);assert.equal(s.revealUntil,s.tick+210)
 const e={kind:6,life:2,x:0,z:s.z-2,y:0,area:'A',id:'AD',face:Math.PI}
 s.enemies=[e];equip(s,2);s.loadout.cooldown=0
 assert.equal(attack(s,noop).count,1)
 assert.ok(e.life===1&&dist(e,s)>2.45)
})
test('15.4 두 시점과 세 장비에서 등 뒤 직접 명중 없음',()=>{
 for(let bodyCam of [true,false])for(let w=0;w<3;w++){
  const s=play('A')
  s.bodyCam=bodyCam;s.loadout.owned=[0,1,2];equip(s,w);s.yaw=0
  for(let i=0;i<36;i++){
   let a=Math.PI*(.5+i/35)
   s.enemies=[{x:s.x+Math.sin(a),z:s.z-Math.cos(a),y:0,kind:1,life:1}]
   assert.equal(lockList(s).length,0)
  }
 }
})
test('15.5 같은 거리 좌우 20회 · 화면 선택과 획득 일치, 미세한 시점 떨림으로 바뀌지 않는다',()=>{
 for(let i=0;i<20;i++)for(let side of [-1,1]){
  const s=play('A');s.z=8.1;s.yaw=side*1.56+i*.001
  const id=side===1?2:1
  weaponTick(s)
  assert.equal(nearby(s)[0].id,id)
  s.yaw=-side*.025
  assert.equal(nearby(s)[0].id,id)
  assert.ok(collectWeapon(s,id));assert.equal(s.handPose.id,id)
  assert.equal(s.loadout.selected,id);assert.equal(nearby(s).length,1)
 }
})
test('15.5 제작 재료 10종의 안내는 실제 선택 가능한 칸과 일치하고 소진 칸을 제외한다',()=>{
 for(const row of recipes)for(const id of row.slice(0,2)){
  const s=play()
  let n=0,q
  while((q=materialSource(s,id))){
   assert.ok(q.box?boxContents(q.k).includes(id):choices(q.unit).includes(id))
   assert.notEqual(q.unit,'B2')
   s.gathered.push(q.key)
   assert.ok(++n<50)
  }
  assert.ok(n>0,id)
 }
})
test('15.5 재료 추적, 확인과 소진 상태가 저장되며 다음 수색처로 전환된다',()=>{
 const s=play()
 Object.assign(s,{tracking:1,hunt15:'wire',surveyed15:['boxD']})
 assert.equal(tracked(s).key,'boxD');assert.match(trailItem(s),/확인/)
 s.loot.push('D')
 const next=resume(s)
 assert.notEqual(tracked(next).key,'boxD')
 next.bag.wire=1;assert.equal(tracked(next),null)
})
test('15.5 잔교 만료, 통제, 수동 전환 모두 열쇠와 필름 없이 전시관 수신 후 등대에서 구조한다',()=>{
 for(const conditions of [{tick:14400},{closed:'DF'},{detour15:true}]){
  let s=Object.assign(play(),{mayday:true,gear:[],films:0},conditions)
  for(const point of [stations[0],backup15,stations[2]]){
   s=resume(s)
   assert.equal(signalAt(s),point)
   assert.match(dispatchPanel(s),new RegExp(point.name))
   if(point===backup15){
    assert.equal(goal(s),'E');assert.equal(routeTo(s,goal(s)).at(-1),'E')
   }
   Object.assign(s,{x:point.x,z:point.z+.7,y:point.y,area:point.zone})
   assert.ok(collectSignal(s))
  }
  assert.ok(s.backupRelay);assert.equal(s.rescueStep,3)
  assert.equal(collectSignal(s),'')
 }
})
