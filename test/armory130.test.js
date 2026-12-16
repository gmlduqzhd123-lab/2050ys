import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,BoxGeometry,Mesh} from 'three'
import {setup,hydrate} from '../src/journey.js'
import {arm,equip,collectWeapon,pickups,nearby,attack,weaponTick,lockList,weaponPanel} from '../src/armory.js'
import {clearStep,resetGeometry,registerScenery,cameraLimit} from '../src/clearance.js'

function spawn(){
 const s=setup('normal',1,'A')
 arm(s)
 s.films=0
 s.enemies=[{x:0,y:0,z:6.1,kind:0,id:'AD',area:'A',life:1,ai:'walk'}]
 return s
}
const hit=s=>attack(s,()=>{})

test('광장 출발 전에도 필름 없이 공격하고 처치가 한 번만 기록된다',()=>{
 const s=spawn()
 assert.ok(!s.started)
 assert.equal(s.loadout.selected,0)
 assert.equal(lockList(s).length,1)
 assert.deepEqual(hit(s),{count:1,kills:1})
 assert.equal(hit(s),null)
 assert.equal(s.films,0)
 assert.equal(s.enemies.length,0)
 assert.equal(s.killLog.length,1)
 assert.equal(s.faint.length,1)
 for(let i=0;i<120;i++)weaponTick(s)
 assert.equal(s.faint.length,0)
 assert.equal(s.tick,s.begin)
 assert.deepEqual(hit(s),{count:0,kills:0})
})

test('중증 감염자에게 재충전 뒤 연속 명중하며 교체로 대기 시간을 건너뛰지 않는다',()=>{
 const s=spawn()
 Object.assign(s.enemies[0],{kind:6,life:2})
 assert.deepEqual(hit(s),{count:1,kills:0})
 s.z=8.1
 assert.equal(collectWeapon(s,1),true)
 for(let i=0;i<14;i++)weaponTick(s)
 assert.equal(hit(s),null)
 weaponTick(s)
 assert.deepEqual(hit(s),{count:1,kills:1})
})

test('아이템창에서 근처 무기만 획득하고 선택 상태를 복원한다',()=>{
 const s=spawn()
 assert.equal(pickups(s).length,2)
 assert.ok(!equip(s,2)&&!collectWeapon(s,2))
 s.z=8.1
 assert.equal(nearby(s).length,2)
 assert.match(weaponPanel(s),/줍고 장착/)
 for(let n of [2,1]){
  assert.ok(collectWeapon(s,n))
  assert.equal(s.loadout.selected,n)
  assert.ok(!collectWeapon(s,n))
 }
 assert.ok(equip(s,2))
 const restored=hydrate(JSON.parse(JSON.stringify(s)))
 arm(restored)
 assert.deepEqual(restored.loadout,{owned:[0,1,2],selected:2,cooldown:0})
 assert.equal(pickups(restored).length,0)
 restored.loadout={owned:[2,2,6],selected:1,cooldown:999}
 arm(restored)
 assert.deepEqual(restored.loadout,{owned:[0,2],selected:0,cooldown:0})
})

test('해일의 고리는 한 번에 최대 네 명에게 적용된다',()=>{
 const s=spawn()
 s.z=8.1
 assert.ok(collectWeapon(s,2))
 s.enemies=[-2,-1,0,1,2].map(x=>({...s.enemies[0],x,z:5}))
 assert.deepEqual(hit(s),{count:4,kills:4})
 assert.equal(s.enemies.length,1)
})

test('숨거나 자유 탐방 중에는 공격할 수 없다',()=>{
 const s=spawn()
 s.hide=true
 assert.equal(hit(s),null)
 s.hide=false
 s.mode='free'
 assert.equal(hit(s),null)
 assert.deepEqual(pickups(s),[])
 assert.equal(weaponPanel(s),'')
})

test('실내외 벽은 얼굴과 카메라를 막고 공격과 획득 판정을 가린다',t=>{
 resetGeometry()
 t.after(resetGeometry)
 const s=spawn(),wall=new Group()
 const panel=new Mesh(new BoxGeometry(6,2.5,.3))
 panel.position.set(0,1.25,7)
 wall.add(panel)
 registerScenery(wall)
 assert.equal(clearStep(s,0,7.3,0),false)
 assert.equal(clearStep(s,0,7.6,0),true)
 assert.ok(cameraLimit(null,{x:0,y:1.5,z:9},{x:0,y:1.5,z:5})<.5)
 assert.deepEqual(hit(s),{count:0,kills:0})
 s.z=7.9
 assert.equal(nearby(s).length,2)
 s.z=6.95
 s.x=1.85
 assert.equal(nearby(s).length,0)
 wall.position.set(517,0,-95)
 registerScenery(wall,'D0')
 s.room={trip:-1,unit:'D0',x:0,z:9}
 assert.equal(clearStep(s,0,7.3,0),false)
 assert.ok(cameraLimit(s.room,{x:517,y:1.5,z:-86},{x:517,y:1.5,z:-90})<.5)
})
