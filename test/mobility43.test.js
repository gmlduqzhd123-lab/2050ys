import test from 'node:test'
import assert from 'node:assert/strict'
import {specials43,lots43,onLot43,openLots43,claim43} from '../src/mobility43.js'
import {newCoast,prepare25,action23,use23,walkable,drive23,leave23,clear23,board23} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {startRoad35,start35} from '../src/route35.js'
import {valid20} from '../src/storage20.js'
import {ride35} from '../src/rides35.js'
import {at35} from '../src/street35.js'
const road=(seed=0)=>startRoad35(prepare25(nightShift24(newCoast(),8)),0,seed)
const visit=(d,p)=>{
 openLots43(d)
 Object.assign(d,{x:p.exit.x,z:p.exit.z,yaw:Math.atan2(p.x-p.exit.x,p.exit.z-p.z)})
}
test('43.2 여섯 이륜·삼륜 차종과 슈퍼카 네 차종을 전 구간에서 만난다',()=>{
 const bikes=lots43.filter(p=>p.spec.open)
 assert.equal(lots43.length,25)
 assert.equal(bikes.length,19)
 assert.deepEqual(new Set(lots43.map(p=>p.model34)),new Set(Object.keys(specials43)))
 assert(bikes[0].s-start35<=100)
 assert(bikes.every((p,i)=>!i||p.s-bikes[i-1].s<=250||p.s>2488&&bikes[i-1].s<2284))
 for(let i=0;i<48;i++){
  const d=road(932*i+1)
  openLots43(d)
  assert(onLot43(d,bikes[0]))
  assert(valid20('road35',d))
 }
})
test('43.2 주차 25곳 도보 접근과 장애물·열쇠·배터리·연료·탑승·저장·하차',()=>{
 for(const p of lots43){
  const d=road()
  visit(d,p)
  const key=p.model34+p.s
  assert(walkable(d,d.x,d.z),key+' 접근')
  assert(!walkable(d,p.x,p.z),key+' 차체')
  assert.deepEqual(action23(d).slice(0,1),['lot43'],key+' '+action23(d))
  if(p.need){
   d.items[p.need]=0;const old=structuredClone(d.cars)
   assert.match(use23(d),/필요합니다/);assert.deepEqual(d.cars,old)
   assert.equal(d.seat,-1);assert(onLot43(d,p));d.items[p.need]=1
  }
  const note=use23(d)
  assert(note.includes(p.spec.name),key+' '+note)
  const i=d.seat,v=d.cars[i]
  assert.equal(ride35(v,i),p.spec);assert(!onLot43(d,p))
  if(p.need)assert.equal(d.items[p.need],0)
  assert(clear23(d,i,v.x,v.z,v.yaw),key+' 출발')
  assert(valid20('road35',structuredClone(d)),key+' 저장')
  const move=structuredClone(d),a=move.cars[i]
  move.foes=[]
  for(let n=0;n<180&&Math.hypot(a.x-p.x,a.z-p.z)<22;n++)drive23(move,1,0,false)
  assert(Math.hypot(a.x-p.x,a.z-p.z)>=22&&a.hp===100,key+' 직진 22m')
  leave23(d)
  assert.equal(d.seat,-1,key+' 하차')
  assert(valid20('road35',structuredClone(d)),key+' 하차 후 저장')
 }
})
test('43.2 모든 신차의 최고 속도에 도달하고 220km/h까지 기록을 복원한다',()=>{
 for(const spec of Object.values(specials43)){
  const d=road(),p=lots43.find(q=>q.spec===spec)
  visit(d,p)
  use23(d)
  const v=d.cars[d.seat],a=at35(370,0)
  assert(clear23(d,d.seat,a.x,a.z,a.yaw),spec.name+' 직선 시험장')
  for(let j=0;j<300;j++){
   Object.assign(v,{x:a.x,z:a.z,yaw:a.yaw})
   drive23(d,1,0,false)
  }
  assert(Math.abs(v.v*3.6-spec.kmh)<.2,spec.name+' '+v.v)
  assert(valid20('road35',structuredClone(d)),spec.name+' 고속 저장')
 }
})
test('43.2 적재물과 겹치는 예전 위치 보존, 손상된 주차 식별자와 이중 획득 거부',()=>{
 const d=road(),p=lots43[0]
 d.x=p.x;d.z=p.z;openLots43(d)
 assert(!onLot43(d,p));assert(valid20('road35',d))
 for(const a of [[0,0],[25],[1.4],['3'],{},null])assert(!valid20('road35',{...d,road33:{...d.road33,lots43:a}}))
 const q=lots43[1];visit(d,q)
 for(const v of d.cars.slice(0,3))v.cargo=1
 assert.match(use23(d),/짐을/);assert(onLot43(d,q))
 d.cars[0].cargo=0
 assert(use23(d).includes('탑승'))
 assert.equal(d.cars[1].cargo,1)
 assert.equal(claim43(d,q.id,board23),'')
})
