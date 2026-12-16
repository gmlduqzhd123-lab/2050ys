import {pierStatus,expiredSignal} from '../src/harbor14.js'
import {goal} from '../src/rules.js'
import {chargeText,weapons} from '../src/armory.js'
import {localPlan} from '../src/atlas.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {setup,hydrate} from '../src/journey.js'
import {arm,attack,weaponTick,lockList,collectWeapon,equip} from '../src/armory.js'
import {rememberCamera,rearThreat} from '../src/target14.js'
import {travelPose} from '../src/motion14.js'
import {restoreKit,swapSlots,makeLab,trailItem,gearLab,medicine} from '../src/kit14.js'
import {collectSignal,signalAt,recordLeg,routeDiagram,stations} from '../src/harbor14.js'
import {acquire,useItem} from '../src/satchel.js'
import {startTrial} from '../src/crossing.js'
function base(){
 const s=setup('normal',14,'A');arm(s);restoreKit(s)
 Object.assign(s,{started:true,yaw:0,pitch:0,x:0,y:0,z:11})
 s.enemies=[]
 return s
}
function enemy(s,x,z,kind=0){
 const e={x:s.x+x,y:0,z:s.z+z,id:'AD',kind,life:kind===6?2:1,face:Math.PI,awake:true,area:'A'}
 s.enemies.push(e);return e
}
const pulse=s=>attack(s,()=>{})
for(const bodyCam of [false,true]){
 test('14.0 화면 밖과 후방 직접 판정 차단 '+(bodyCam?'바디캠':'어깨'),()=>{
  for(let d of [1,1.6,1.65,1.66,2]){
   const s=base();s.bodyCam=bodyCam;enemy(s,0,d)
   assert.notEqual(rearThreat(s,s,s.enemies),0)
   assert.equal(lockList(s).length,0);assert.equal(pulse(s).kills,0)
  }
  const s=base();s.bodyCam=bodyCam;enemy(s,0,-4)
  rememberCamera(s,()=>({inside:false}),null);assert.equal(lockList(s).length,0)
  rememberCamera(s,()=>({inside:true}),null);assert.equal(lockList(s).length,1);assert.equal(pulse(s).kills,1)
 })
}
test('14.1 급회전 첫 틱에 감속, 8틱 이후 가속, 조준 시 뒤걸음',()=>{
 const s=base();s.facing=0;let v=4.3
 for(let i=0;i<9;i++){
  v=travelPose(s,Math.PI,4.3,v)
  if(!i)assert.ok(v<.5)
 }
 assert.equal(v,4.3);assert.equal(s.facing,Math.PI)
 s.exposure={};travelPose(s,Math.PI,3,3);assert.equal(s.backstep,true)
})
test('14.2 파수꾼은 다단계로 반응하며 처치 보상은 한 번만 적용',()=>{
 const s=base(),e=enemy(s,0,-4,6);e.elite=true;e.life=5
 const cells=s.cells
 for(let i=0;i<5;i++){assert.equal(pulse(s).kills,+(i===4));for(let j=0;j<15;j++)weaponTick(s)}
 assert.equal(s.cells,cells+1);assert.ok(s.wardenCleared);assert.equal(pulse(s).count,0)
})
test('14.4 반격은 한 번, 연속 처치 보상과 활력 회복',()=>{
 const s=base();s.riposteAt=s.tick;s.energy=22;s.attunement[0]='heart'
 enemy(s,0,-3,6);assert.equal(pulse(s).kills,1)
 assert.equal(s.energy,27);assert.equal(s.counterSpent,s.tick)
 for(let i=0;i<15;i++)weaponTick(s)
 enemy(s,0,-4,6);assert.equal(pulse(s).kills,0)
 for(let i=0;i<15;i++)weaponTick(s)
 assert.equal(pulse(s).kills,1);assert.equal(s.streak,2);assert.equal(s.xp,38*2+3)
})
test('14.4 무기 전환과 고속 충전의 기준 시간 일치',()=>{
 const s=base();s.z=8.1;s.attunement[0]='fast';pulse(s)
 assert.equal(s.recharge,12);assert.ok(collectWeapon(s,1))
 assert.equal(s.loadout.cooldown,12);assert.ok(equip(s,1))
 for(let i=0;i<12;i++)weaponTick(s)
 pulse(s);assert.equal(s.recharge,30)
})
test('14.5 무기 슬롯과 재료 추적 복구, 잘못된 저장값 복원',()=>{
 const s=base();s.z=8.1;collectWeapon(s,1);s.tracking=2
 assert.ok(swapSlots(s,0,2));assert.ok(!swapSlots(s,3,0))
 s.foundAt.rubber='D';s.attunement[1]='heart';const saved=hydrate(JSON.parse(JSON.stringify(s)))
 arm(saved);restoreKit(saved)
 assert.deepEqual(saved.slots,[2,1,0]);assert.equal(saved.attunement[1],'heart')
 assert.match(trailItem(saved),/종포/);assert.match(makeLab(saved),/방수 덧신/)
 assert.match(gearLab(saved),/model14/)
 saved.slots=[0,0,1];saved.tracking=40;saved.pocket='abc';restoreKit(saved)
 assert.deepEqual(saved.slots,[0,1,2]);assert.equal(saved.tracking,null);assert.equal(saved.pocket,null)
})
test('14.5 보조 사용 칸 소진 후 지우기',()=>{
 const s=base()
 acquire(s,'sole');s.pocket='sole'
 assert.match(medicine(s),/방수 덧신/);useItem(s,s.pocket)
 assert.equal(s.pocket,null);assert.equal(s.quick,null)
})
test('14.5 표류자 구조와 이동 기록, 중복 수신 차단',()=>{
 const s=base();startTrial(s);s.mayday=true
 assert.equal(collectSignal(s),'')
 const kits=s.kits
 for(const p of stations){
  assert.equal(signalAt(s),p);Object.assign(s,{x:p.x,z:p.z+.6,area:p.zone});recordLeg(s)
  assert.ok(collectSignal(s));s.tick+=30
 }
 assert.equal(s.rescueStep,3);assert.equal(collectSignal(s),'')
 assert.equal(s.kits,kits+1);assert.match(routeDiagram(s),/구조 성공/)
})
test('14.6 13.0 호환 · 기존 소지품과 선택 장비를 유지',()=>{
 const s=setup('normal',4819,'A')
 s.loadout={owned:[0,1,2],selected:2,cooldown:8};acquire(s,'rubber')
 const v=hydrate(JSON.parse(JSON.stringify(s)))
 arm(v);restoreKit(v);assert.equal(v.bag.rubber,1);assert.equal(v.loadout.selected,2);assert.equal(v.loadout.cooldown,8)
 assert.deepEqual(v.slots,[0,1,2]);assert.equal(v.rescueStep,0)
})
test('14.5 잔교 폐쇄와 개방, 반대편에서 재진입, 연락 시간 만료',()=>{
 const s=base()
 Object.assign(s,{area:'D',tick:7170,mayday:true,rescueStep:1,pin:'F'})
 assert.match(pierStatus(s),/1초/);assert.equal(goal(s),'D')
 s.tick=7200;assert.equal(pierStatus(s),'');assert.equal(goal(s),'F')
 s.area='F';assert.equal(goal(s),'D')
 s.tick=14400;assert.equal(expiredSignal(s),true)
 s.area='DF';assert.equal(expiredSignal(s),false)
 s.area='F';s.rescueStep=2;assert.equal(expiredSignal(s),false);assert.equal(goal(s),'F')
})
test('14.5 장비 충전 시간, 보조 키 변경과 실내 이동 안내',()=>{
 const s=base()
 assert.equal(chargeText(weapons[2],'fast'),1.03)
 acquire(s,'sole');assert.match(medicine(s,'Y','K'),/K 지정/)
 s.room={unit:'A',x:0,z:0};s.pin='F'
 assert.match(localPlan(s),/출입문 → .*하멜등대/);assert.match(localPlan(s),/외부 도보 약/)
})
