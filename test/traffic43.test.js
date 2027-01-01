import test from 'node:test'
import assert from 'node:assert/strict'
import {newCoast,prepare25,drive23,clear23,fleet} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {startRoad35} from '../src/route35.js'
import {at35,begin35} from '../src/street35.js'
import {rides35} from '../src/rides35.js'
import {sweep43,steering43,speedValid43} from '../src/traffic43.js'
import {valid20} from '../src/storage20.js'
const old={mini:15,suv:17,truck:13,bike:18,medic:15,moto:15.5,taxi:18,police:19,cycle:7.6,kick:7,bus:11.5}
const mock=kind=>{
 const d=startRoad35(prepare25(nightShift24(newCoast(),8)))
 d.seat=0;d.clock=210
 const v=d.cars[0],p=at35(begin35+310,0)
 Object.assign(d,{x:p.x,z:p.z,yaw:p.yaw})
 Object.assign(v,{model34:kind,x:p.x,z:p.z,yaw:p.yaw})
 for(const [i,e]of d.foes.entries())Object.assign(e,{x:at35(begin35+600+i*8,0).x,z:at35(begin35+600+i*8,0).z})
 // 같은 평지에서 반복 가속한다. 도로 위 주행과 제동 거리는 rides35에서 따로 확인한다.
 const rev=(input,wet=false)=>{
  for(let j=0;j<380;j++){
   Object.assign(v,{x:p.x,z:p.z,yaw:p.yaw})
   drive23(d,input,0,false,wet)
  }
  return v.v
 }
 return {d,v,p,rev}
}
test('43.1 지상 11종 평지 최고 속도 2배, 후진·선박 유지, 비와 급제동 구별',()=>{
 for(const [kind,before]of Object.entries(old)){
  const {v,rev}=mock(kind)
  assert.equal(rides35[kind].top,before*2,kind)
  assert(Math.abs(rev(1)-before*2)<.04,kind+' 전진 '+v.v)
  assert(Math.abs(rev(1,true)-before*2*.84)<.04,kind+' 빗길 '+v.v)
  assert(Math.abs(rev(-1)+before*.32)<.04,kind+' 후진 '+v.v)
 }
 assert.deepEqual(fleet.map(q=>q[2]),[30,34,26,10,22,15])
 assert(steering43(38)<steering43(12));assert.equal(steering43(3),1)
})
test('43.1 79.2 km/h를 넘는 정상 차량 기록만 이어서 읽고 선박과 손상값은 거부한다',()=>{
 const {d,v}=mock('police')
 v.v=38
 assert(valid20('road35',structuredClone(d)))
 v.v+=.01;assert(!valid20('road35',structuredClone(d)))
 for(const n of [-12,22.1,Infinity,NaN,null,'9'])assert(!speedValid43({v:n},3))
})
test('43.1 한 틱의 끝이 비었어도 중간 장애물을 뛰어넘지 않는다',()=>{
 const v={x:0,z:0,yaw:0},d={cars:[v]}
 const ok=(d,i,x)=>x<.85||x>1.2
 assert(!sweep43(d,0,2,0,.02,ok))
 assert(v.x>0&&v.x<.85)
 const {d:q,v:car,p}=mock('police')
 const r=at35(begin35+315,0)
 Object.assign(q.cars[1],{x:r.x,z:r.z,yaw:r.yaw})
 car.v=38
 for(let i=0;i<5;i++){
  drive23(q,1,0,false)
  assert(clear23(q,0,car.x,car.z,car.yaw))
 }
 assert(Math.hypot(car.x-p.x,car.z-p.z)<2.1)
 assert(car.hp<100)
})
