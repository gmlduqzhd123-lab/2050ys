import test from 'node:test'
import assert from 'node:assert/strict'
import {newCoast,prepare25,action23,use23,validCoast,walk23,wave23,coastTick,supplies24,drive23,board23,hull23,leave23,item23} from '../src/drive23.js'
import {startRoad33,open33} from '../src/route33.js'
import {nightShift24} from '../src/handover24.js'
import {shops34} from '../src/services34.js'
import {settle34} from '../src/portrait34.js'
import {streetPlan34} from '../src/guideMap34.js'
import {condition34,service34,dodge34} from '../src/field34.js'
import {embark34,disembark34} from '../src/voyage34.js'
import {makeStore,valid20,readArchive} from '../src/storage20.js'
import {slot26} from '../src/rain26.js'
import {assignFleet34,ambulance34} from '../src/fleet34.js'

test('34.2 출발과 제동의 반대 방향 하중, 정지 시 안정화',()=>{
 const p={hero:true,blend:{},head:{},bag:{position:{}},body:{}}
 const frame=m=>{
  for(const q of [p.bag,p.head,p.body])q.rotation={x:0,z:0}
  settle34(p,{field19:true},1/60,m,0,0)
  return p.body.rotation.x
 }
 assert.equal(frame(0),0);assert(frame(1)<0)
 for(let i=0;i<180;i++)frame(1)
 assert(frame(0)>0)
 for(let i=0;i<180;i++)frame(0)
 assert(Math.abs(frame(0))<1e-5)
})
test('34.3 상점 출입구와 벽, 진열대, 1회 수색, 경로 및 저장 호환',()=>{
 const d=startRoad33(prepare25(nightShift24(newCoast(),8)))
 for(const q of shops34){
  const {x,z,side}=q
  d.x=x-side*1.8;d.z=z
  for(let i=0;i<36;i++)walk23(d,side*.15,0)
  assert.equal(action23(d)[0],'visit34')
  assert.equal(streetPlan34(d).path[1].z,z)
  assert(use23(d).includes(q.name));assert(!use23(d))
  assert(!open33(x,z+2));assert(!open33(x+side*3,z+3.45));assert(!open33(x+side*6,z))
  assert(validCoast(d))
  for(let i=0;i<36;i++)walk23(d,-side*.15,0)
  assert(Math.abs(d.x-x+side*1.8)<.01)
 }
 assert.deepEqual(d.road33.visited,[0,1,2])
 d.road33.visited.push(1);assert(!validCoast(d))
})

test('34.4 유효 발사만 소모, 정비 중복 방지, 치료, 안전구역의 장비 유지',()=>{
 const d=startRoad33(prepare25(nightShift24(newCoast(),8)))
 const n=d.items.repair
 wave23(d);wave23(d)
 assert.equal(condition34(d),98);assert.equal(d.kit.clip[2],8)
 service34(d);service34(d);assert.equal(d.items.repair,n-1)
 assert.equal(condition34(d),100)
 d.run24.health=55;supplies24(d,'med');assert.equal(d.run24.health,100)
 d.x=-148;d.z=-327;d.clock=100
 assert.match(wave23(d),/안전지대/);assert.equal(d.kit.clip[2],8)
 assert(validCoast(d));d.road33.condition[1]=120;assert(!validCoast(d))
})
test('34.4 회피는 벽을 통과하지 않으며, 중복 입력과 저장 복원 후에도 진행된다',()=>{
 const d=startRoad33(prepare25(nightShift24(newCoast(),8)))
 d.x=9.3;d.z=-25
 assert(dodge34(d,1,0));assert(!dodge34(d,1,0))
 assert.equal(d.stamina25,76);assert(validCoast(d))
 for(let j=0;j<12;j++)coastTick(d,0,0,false,false)
 assert(d.x>9.3&&d.x<9.64);assert(!d.road33.evade);assert(validCoast(d))
 const p=structuredClone(d)
 dodge34(p,0,0)
 for(let j=0;j<12;j++)coastTick(p,0,0,false,false)
 assert(p.z>d.z+1.8)
})

test('34.5 출항, 조타, 제동, 인양, 새로고침 복원, 1회 지급과 기존 해안 기록 격리',()=>{
 const d=startRoad33(prepare25(nightShift24(newCoast(),8)))
 const s=makeStore(()=>null,true),old=prepare25(newCoast())
 assert(s.write('harbor23',old))
 const h=embark34(d)
 assert.equal(h.seat,3);assert.equal(slot26(h),'road33')
 assert(s.write('road33',h));assert(!valid20('handover24',h))
 for(let i=0;i<104;i++)drive23(h,1,0,false)
 assert.equal(action23(h)[0],'slow')
 for(let j=0;j<58;j++)drive23(h,0,0,true)
 assert.equal(action23(h)[0],'salvage34');assert(use23(h).includes('인양'));assert(h.lift34)
 assert(s.write('road33',h))
 const q=s.get('road33')
 assert(!valid20('road33',{...q,return34:q}));assert(!valid20('road33',{...q,lift34:4}))
 const returned=disembark34(q)
 assert.equal(returned.z,d.z);assert.equal(returned.items.repair,d.items.repair+1)
 assert(!disembark34(q));assert(!embark34(returned));assert(s.write('road33',returned))
 assert.deepEqual(s.get('harbor23'),old)
 const p=embark34(d)
 assert.deepEqual(disembark34(p),d)
})

test('34.5 광장 배차 선택과 잠금, 오토바이 차폭·적재 한도, 구급차의 1회 회복',()=>{
 const d=startRoad33(prepare25(nightShift24(newCoast(),8)))
 const v=d.cars[0],old=hull23(v,0)[0]
 assert(assignFleet34(d,0));assert(assignFleet34(d,1));assert(valid20('road33',d))
 assert(hull23(v,0)[0].r<old.r)
 Object.assign(d,{x:1.17,z:-13})
 assert.match(board23(d,0),/오토바이/)
 item23(d,'stow');item23(d,'stow');assert.equal(v.cargo,1)
 assert(validCoast(d));leave23(d)
 Object.assign(d,{x:0,z:8});assert(!assignFleet34(d,0))
 Object.assign(d,{x:-87.15,z:-82})
 assert.match(board23(d,1),/구급차/)
 d.run24.health=45;d.cars[1].v=1
 assert.match(ambulance34(d),/제동/);assert.equal(d.run24.health,45)
 d.cars[1].v=0
 assert.match(ambulance34(d),/완료/);assert.equal(d.run24.health,100)
 d.run24.health=33;assert(!ambulance34(d));assert.equal(d.run24.health,33)
 assert(validCoast(d));d.cars[2].model34='bike';assert(!validCoast(d))
})

test('34.6 기존 도심 기록에서 출항 후 백업·복원, 변형된 값 차단, 저장 실패 시 탭 내 보존',()=>{
 const memory=new Map()
 const disk=()=>({getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v),removeItem:k=>memory.delete(k)})
 const store=makeStore(disk)
 const city=startRoad33(prepare25(nightShift24(newCoast(),8)))
 assert(store.write('road33',city))
 const trip=embark34(store.get('road33'))
 assert(store.write('road33',trip))
 const archive=store.exportFile(),data=readArchive(archive)
 assert.equal(data.road33.seat,3)
 const restored=makeStore(disk)
 assert(restored.replace(data))
 assert.deepEqual(disembark34(restored.get('road33')),city)
 const bad=JSON.parse(archive)
 bad.data.road33.return34.road33.visited=[2,2]
 assert.throws(()=>readArchive(JSON.stringify(bad)))
 assert(!restored.replace(bad.data))
 assert.deepEqual(restored.get('road33'),trip)
 const full=makeStore(()=>({setItem(){throw Error('quota')}}))
 assert(!full.write('road33',trip))
 assert(full.failed)
 assert.deepEqual(full.get('road33'),trip)
})
