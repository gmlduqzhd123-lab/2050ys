import test from 'node:test'
import assert from 'node:assert/strict'
import {Vector3,Group} from 'three'
import {setup,hydrate,remaining} from '../src/journey.js'
import {center,dist,surface,blocked,targets} from '../src/rules.js'
import {cameraBlocked,startTrial,accompany,order,boardSeconds,checked,confirmBoarding,routeChoice,crossingTick,switchBox} from '../src/crossing.js'
import {prepare,beginExposure,shutter,clearFrame,evasion,combatTick} from '../src/exposure.js'
import {deploy} from '../src/listening.js'
import {explore,transmit,trips,districts} from '../src/city.js'
import {localPrompt,solve,posts,advanceRide,cabin,ferry,correct,goalPost,ready,crossingWater} from '../src/errands.js'
import {insidePrompt,operations} from '../src/travel.js'
import {transfer,landing,passPrint,footwork} from '../src/animation.js'
const run=()=>{const s=setup('normal',1,'D');startTrial(s);return s}
const go=c=>{const s=setup('saga',12,trips[c][0]);s.started=true;assert.ok(explore(s,c));return s}
const noop=()=>{}
test('종포와 승선대는 같은 난이도와 출발 시각에 재현된다',()=>{
 let s=run();prepare(s)
 assert.equal(remaining(s),90);assert.equal(s.team.length,2)
 assert.equal(new Set(s.enemies.map(e=>e.uid)).size,s.enemies.length)
 assert.equal(beginExposure(s),'')
 for(let i=0;i<30;i++){s.tick++;shutter(s,noop)}
 assert.equal(s.killLog.length,1);assert.equal(s.films,1)
 assert.ok(routeChoice(s,'film',s.faint[0]));assert.equal(s.passage,true)
 s.tick+=120;assert.equal(crossingTick(s),'');assert.equal(s.listReady,undefined)
 for(let i=0;i<170&&!s.listReady;i++){s.tick++;accompany(s);crossingTick(s)}
 assert.equal(s.listReady,true);assert.equal(boardSeconds(s),5)
 assert.equal(routeChoice(s,'dark'),'')
})
test('녹음기가 울리기 전에는 유인 효과가 없다. 주방 소등에는 웅크리기가 필요하다',()=>{
 let s=run();deploy(s);s.tick+=89;assert.equal(crossingTick(s),'')
 s.tick++;assert.ok(crossingTick(s));assert.equal(s.buff.stamina,s.tick+420)
 s=run();Object.assign(s,switchBox)
 assert.equal(routeChoice(s,'dark'),'')
 s.crouch=true;assert.ok(routeChoice(s,'dark'))
 assert.equal(s.bag.paper,1);assert.equal(s.lamp,false);assert.equal(s.buff.hush,s.tick+780)
})
test('승선 확인의 90틱 경계, 중단·복구, 고난도, 승선권과 동료 합류',()=>{
 let s=setup('normal',2,'F')
 assert.equal(boardSeconds(s),8)
 const act={type:'board',elapsed:89}
 assert.equal(confirmBoarding(s,act),false);act.elapsed++
 assert.equal(confirmBoarding(s,act,true),false)
 assert.equal(confirmBoarding(s,act),true);assert.equal(confirmBoarding(s,act),false)
 let r=hydrate(JSON.parse(JSON.stringify(s)))
 assert.equal(checked(r),true);assert.equal(boardSeconds(r),5);assert.equal(boardSeconds(r,true),8)
 r.gear.push('ticket');assert.equal(boardSeconds(r),3)
 r.team.push('B');assert.equal(boardSeconds(r),2)
})
test('대기와 합류, 동료 위치와 촬영 가림 판정, 근접 카메라',()=>{
 const s=run(),who=s.team[1],p=s.party[who]
 order(s);s.x+=4;const x=p.x;accompany(s);assert.equal(x,p.x)
 order(s);for(let i=0;i<80;i++)accompany(s)
 assert.ok(Math.abs(x-p.x)>1);assert.equal(blocked(p.x,p.z,.2),false)
 const e={x:s.x,y:s.y,z:s.z-6,awake:true}
 s.enemies=[e];p.x=s.x;p.z=s.z-3;assert.equal(clearFrame(s,e),false)
 p.x+=2;assert.equal(clearFrame(s,e),true)
 const cam={x:0,z:0},dir={x:0,z:-1}
 assert.ok(cameraBlocked(cam,dir,{x:.18,z:-1.77}))
 assert.ok(!cameraBlocked(cam,dir,{x:1.38,z:-1.77}))
})
test('승선로 양쪽의 물로 걸을 수 없고 예전 저장의 물 위 위치를 복구한다',()=>{
 for(let z=9.21;z<17.65;z+=.14){
  const x=239+.196*(z-9.2)
  assert.equal(surface(x,z).area,'F');assert.equal(surface(x-3,z),null);assert.equal(surface(x+3,z),null)
 }
 const s=setup('normal',0,'F')
 s.x=247;s.z=11;let r=hydrate(s)
 assert.equal(dist(r,targets.F),0)
})
test('경사면과 벽 주변의 쓰러지는 방향, 바깥 건물 안으로 회피 금지',()=>{
 const e={x:106,y:0,z:-.42,face:0}
 assert.notEqual(landing(e,null).turn,0)
 const s=go('G');Object.assign(s.room,{x:8,z:3.75});s.yaw=-Math.PI/2
 evasion(s,false);for(let i=0;i<9;i++){combatTick(s,noop);s.tick++}
 assert.ok(s.room.z>=3.67)
})
for(const c of districts)test(c+' 현장 임무, 건물 수색 없이 신호 획득 및 중복 차단',()=>{
 let s=go(c)
 assert.equal(localPrompt(s),null);assert.equal(transmit(s,c),false)
 for(let n=0;n<3&&!ready(s,c);n++){
  let point=goalPost(s,c)
  Object.assign(s.room,{x:point.x,z:point.z})
  if(c==='J')s.tick=0
  if(c==='K')s.yaw=Math.atan2(ferry(s.tick)-point.x,12+point.z)
  const p=insidePrompt(s)
  assert.equal(p[0],'task');assert.equal(p[2],point.i)
  assert.ok(solve(s,p[2]))
  if(c==='J'){
   assert.ok(s.room.ride);assert.equal(ready(s,c),false)
   s.tick+=149;assert.equal(advanceRide(s),false)
   s=hydrate(JSON.parse(JSON.stringify(s)));s.tick++;assert.equal(advanceRide(s),true)
  }
  s=hydrate(JSON.parse(JSON.stringify(s)))
  assert.ok(s)
 }
 assert.ok(ready(s,c));assert.equal(transmit(s,c),true);assert.equal(transmit(s,c),false)
 assert.equal(s.stamps.length,1)
})
test('틀린 보관함과 객차 시간, 침수 지연과 방수 덧신',()=>{
 let s=go('H'),i=(correct(s,'H')+1)%3
 Object.assign(s.room,posts('H')[i]);solve(s,i);assert.equal(ready(s,'H'),false)
 s=go('J');Object.assign(s.room,posts('J')[1]);s.tick=62
 assert.ok(cabin(s.tick)>5);solve(s,1);assert.equal(ready(s,'J'),false)
 s=go('G');s.room.z=6;assert.ok(crossingWater(s,2)<2)
 s.buff.hush=s.tick+100;assert.ok(crossingWater(s,2)<2)
 s.buff.dry=s.tick+100;assert.equal(crossingWater(s,2),2)
})
test('가득 찬 배낭이면 시장 획득물을 등불에 맡기고 한 번만 받는다',()=>{
 const s=go('G');s.bag={cloth:1,herb:1,wire:1,salt:1}
 const travel=operations(s,new Proxy({},{get:()=>noop}))
 Object.assign(s.room,posts('G')[0]);travel('task',0)
 Object.assign(s.room,posts('G')[2]);travel('task',2)
 assert.equal(s.unclaimed,'G');delete s.bag.cloth
 s.room.x=0;s.room.z=1.24
 assert.equal(insidePrompt(s)[1],'보상 받기')
 travel('signal');travel('signal')
 assert.equal(s.bag.sole,1);assert.equal(s.unclaimed,null)
})
test('사진 교환 시 두 인물 손끝과 종이 좌표의 거리 2cm 이내',()=>{
 for(const hero of [true,false]){
  const root=new Group(),waist=new Group(),body=new Group(),sign=hero?1:-1,arm=new Group(),elbow=new Group(),wrist=new Group(),head=new Group()
  root.position.x=-sign*.59;root.rotation.y=hero?-1.83:1.79;waist.position.y=.924
  root.add(waist);waist.add(body);body.add(arm);arm.add(elbow);elbow.add(wrist)
  arm.position.set(.202*sign,.382,0);elbow.position.y=-.302;wrist.position.y=-.262;wrist.userData.bend={target:new Group()}
  const card=transfer(1.96)
  passPrint({hero,waist,body,parts:[{arm,elbow,wrist,d:sign}],head},root,1.96)
  const tip=wrist.localToWorld(new Vector3(0,-.111,0))
  assert.ok(tip.distanceTo(new Vector3(card.x-sign*.059,card.y,card.z))<.02,JSON.stringify(tip))
 }
})
test('정지 회전의 지지발 고정 오차 5cm 이하',()=>{
 const root=new Group(),waist=new Group(),hip=new Group(),knee=new Group(),ankle=new Group()
 waist.position.y=.918;hip.position.x=.103;knee.position.y=-.435;ankle.position.y=-.394
 root.add(waist);waist.add(hip);hip.add(knee);knee.add(ankle)
 const actor={waist,parts:[{d:1,hip,knee,ankle}],blend:{}}
 for(let i=0;i<=15;i++){
  root.rotation.y=i*.09
  footwork(actor,root,{world:true,twist:.5},0,0,0,0,1/30)
  const end=ankle.getWorldPosition(new Vector3())
  assert.ok(Math.hypot(end.x-.103,end.z)<.05)
 }
})
