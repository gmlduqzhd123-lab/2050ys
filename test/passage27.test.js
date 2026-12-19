import test from 'node:test'
import assert from 'node:assert/strict'
import {newCoast,prepare25,validCoast,wave23,barrier27,coastTick,traffic23,use23,item23} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {begin26,results26} from '../src/rain26.js'
import {ready24,range26} from '../src/arsenal24.js'
const start=()=>begin26(prepare25(nightShift24(newCoast(),8)))
function corridor(side=1,closed=true){
 const d=start()
 Object.assign(d,{x:-56,z:-15+side*.93,yaw:side===1?0:Math.PI,clock:400})
 Object.assign(d.foes[1],{x:-56,z:-15-side*.96,life:3})
 d.rain26.closed=closed
 return d
}
test('27.0 셔터 양면 × 여섯 무기 × 개폐, 조준점과 실제 차단 재질',()=>{
 for(const side of [1,-1])for(const closed of [true,false])for(let id=0;id<6;id++){
  const d=corridor(side,closed),e=d.foes[1]
  ready24(d,id)
  const focus=()=>range26(d,0,(x,z)=>barrier27(d,x,z))
  const r=focus()
  if(closed){e.z-=side*4;assert.equal(focus(),r);e.z+=side*4}
  wave23(d)
  assert.equal(!!e.down||e.life!==3,!closed,'slot '+id+' side '+side)
  if(closed&&!id)assert(d.waveStop27>0&&d.waveStop27<1)
  if(closed&&id&&d.shot24)assert.equal(d.shot24.material,'metal')
 }
})
test('27.0 7m 가림과 2m 앞의 철제 셔터',()=>{
 const d=corridor()
 d.z=-13;d.foes[1].z=-20
 const r=range26(d,0,(x,z)=>barrier27(d,x,z))
 wave23(d)
 assert(Math.abs(d.z-d.shot24.points[0].z-r)<.001)
 assert.equal(d.shot24.material,'metal')
})
const wait=(d,n)=>{for(let i=0;i<n;i++)coastTick(d,0,0,false,true)}
test('27.0 조명탄 중단 후 재인양, 저장과 복귀, 36개 조건',()=>{
 for(const seat of [3,4,5])for(const winch of [0,1])for(const vest of [0,1])for(const mode of ['normal','fast','abort']){
  let d=start();d.seat=seat;Object.assign(d.cars[seat],{x:-112,z:49})
  if(winch)d.run24.winch=seat
  if(vest)d.field25.pack.vest=1
  if(mode!=='normal')item23(d,'flare')
  use23(d)
  if(mode==='abort'){
   d.cars[seat].v=4;wait(d,1);d.cars[seat].v=0;wait(d,365)
   assert(!d.hoist24);use23(d)
  }
  const span=Math.ceil(Math.ceil((winch?38:seat===5?68:124)*(vest?.75:1))*(mode==='fast'?.55:1))
  assert.equal(d.hoist24.span,span);wait(d,4);assert(validCoast(d))
  d=JSON.parse(JSON.stringify(d));wait(d,span-4)
  assert(validCoast(d));assert.equal(d.passengers24,1+winch)
  assert.equal(results26(d).includes('신속 인양'),mode==='fast')
 }
})
test('27.2 셔터 뒤 정지 대상과 유인 소리의 기억은 분리',()=>{
 const d=corridor(),e=d.foes[1]
 traffic23(d);assert(!e.target)
 d.sound24={x:-56,z:-14,radius:22,until:401}
 traffic23(d);assert(e.target.listen);assert.equal(e.target.z,-14)
 d.clock++;d.z=-13.37;traffic23(d)
 assert.equal(e.target.z,-14)
 d.clock+=109;traffic23(d);assert(!e.target)
 d.rain26.closed=false;traffic23(d)
 assert.equal(e.target.z,d.z)
})
import {counters27} from '../src/blocks25.js'
import {walkable} from '../src/drive23.js'
test('27.3 진열대 가림과 이전 위치 복구, 서쪽 출구 통행',()=>{
 for(const [x,z] of counters27){
  const d=start();Object.assign(d,{x,z})
  assert(!walkable(d,x,z));assert.equal(barrier27(d,x,z),'metal')
  assert(validCoast(d));prepare25(d);assert(walkable(d,d.x,d.z))
 }
 const d=start()
 for(let z=-11;z>=-25;z-=.1)assert(walkable(d,-56,z))
 for(let x=-56;x>-66;x-=.1)assert(walkable(d,x,-25))
})
import {strike24,reload24} from '../src/arsenal24.js'
test('27.4 산탄 다섯 발 궤적의 독립 재질과 취소 시 탄약 보존',()=>{
 const d=start();Object.assign(d,{x:0,z:0,yaw:0});ready24(d,3)
 strike24(d,0,(x,z)=>z< -2?(x<-.06?'metal':x>.06?'glass':'stone'):false)
 assert.deepEqual(d.shot24.points.map(p=>p.material),['metal','metal','stone','glass','glass'])
 assert.equal(d.kit.clip[3],4)
 reload24(d);wait(d,22);ready24(d,2);wait(d,60)
 assert.equal(d.kit.clip[3],4);assert.equal(d.kit.reserve[3],5)
})
test('27.4 계단과 웅크린 사수, 낮춘 표적의 높이',()=>{
 const d=start();Object.assign(d,{x:-66,z:-18,yaw:0,cover25:true})
 Object.assign(d.foes[4],{x:-66,z:-20,down:0,kind25:4})
 wave23(d)
 assert.equal(d.foes[4].zone,'chest')
 assert(Math.abs(d.shot24.points[0].y-1.99)<.001)
})
import {docks,board23,leave23,clear23} from '../src/drive23.js'
test('27.5 차 3종에서 선박 3종으로 인양 장치 이동 및 주야 5개 부두 복귀',()=>{
 for(let car=0;car<3;car++)for(let boat=3;boat<6;boat++)for(const night of [false,true])for(const x of docks){
  const d=start();d.night=night
  d.run24.winch=-1
  Object.assign(d,{x:d.cars[car].x,z:3.05})
  board23(d,car);assert.equal(d.run24.winch,car)
  leave23(d);assert.equal(d.run24.winch,-1)
  const v=d.cars[boat];Object.assign(d,{x:v.x-4.1,z:16})
  board23(d,boat);assert.equal(d.run24.winch,boat)
  const side=clear23(d,boat,x+4.1,16,Math.PI)?1:-1
  Object.assign(v,{x:x+side*4.1,z:16,v:-.85})
  assert.match(leave23(d),/정지/);assert.equal(d.seat,boat)
  v.v=0;const q=JSON.parse(JSON.stringify(d));assert(validCoast(q));leave23(q)
  assert.equal(q.seat,-1);assert.equal(q.run24.winch,-1)
  assert(validCoast(q))
 }
})
import {canRecover27,cache27,need27} from '../src/rain26.js'
import {deck23} from '../src/bridge23.js'
test('27.6 추천 보급, 경로 기록, 직행 구조자 비상함 일회 회수',()=>{
 for(const route of ['direct','market','stairs']){
  const d=start()
  assert.equal(need27(d).kind,'tackle')
  d.run24.med=0;assert.equal(need27(d).kind,'drug')
  assert(!canRecover27(d))
  d.seat=3
  if(route!=='direct'){d.run24.winch=3;d.rain26.market=true}
  if(route==='stairs')d.rain26.stairs=true
  Object.assign(d.cars[3],{x:-112,z:49});use23(d);wait(d,124)
  assert.equal(d.rain26.route,route)
  assert.equal(canRecover27(d),route==='direct')
  assert.equal(deck23(d,()=>'',true).includes('비상함'),route==='direct')
  const q=JSON.parse(JSON.stringify(d))
  Object.assign(q.cars[3],cache27,{v:4});use23(q);assert(!q.rain26.cache)
  q.cars[3].v=0;use23(q);use23(q)
  assert.equal(q.run24.med,route==='direct'?1:0)
  assert.equal(q.items.fuel,route==='direct'?3:2)
  assert(!canRecover27(q));assert(validCoast(q))
  q.rain26.cache='yes';assert(!validCoast(q))
 }
})

import {hear25} from '../src/tide25.js'
test('27.3 입구, 수조, 하역장의 잔향과 소리가 다르다',()=>{
 const d=start(),patterns=new Set()
 Object.assign(d,{x:-56,clock:23})
 for(const z of [-11,-17,-23]){
  const notes=[]
  d.z=z;hear25(d,(...args)=>notes.push(args),()=>{})
  assert(notes.length>=2&&notes.every(args=>args.every(Number.isFinite)))
  patterns.add(JSON.stringify(notes))
 }
 assert.equal(patterns.size,3)
})
test('27.4 이동 중인 감염자의 탄착과 조준 거리, 총구 차단 시 탄약 유지',()=>{
 for(const slot of [2,3,5]){
  const d=corridor(1,false)
  ready24(d,slot)
  Object.assign(d.foes[1],{z:-18,face:Math.PI})
  wait(d,13)
  assert(d.foes[1].z> -18)
  const r=range26(d,0,(x,z)=>barrier27(d,x,z))
  wave23(d)
  assert(d.shot24.points.some(p=>p.material==='body'&&Math.abs(d.z-p.z-r)<.001))
  if(slot===3){
   assert.equal(d.shot24.points.length,5)
   assert.equal(d.shot24.points[2].material,'body')
   assert.equal(d.foes[1].life,-1)
   assert.equal(d.foes[1].zone,'chest')
  }
  const fresh=corridor()
  ready24(fresh,slot);fresh.z=-14.46
  const total=fresh.kit.clip[slot]
  assert.match(wave23(fresh),/장애물/)
  assert.equal(fresh.kit.clip[slot],total)
  assert(!fresh.shot24)
 }
})
test('27.6 세 경로의 실제 통과 기록, 조명탄 소진 후 구조·화물·폐선·귀환',()=>{
 for(const route of ['direct','market','stairs']){
  const d=start()
  d.items.flare=0
  if(route!=='direct'){
   Object.assign(d,{x:-56,z:-23});wait(d,1);use23(d)
   assert.equal(d.run24.winch,-1);assert(d.rain26.market)
   if(route==='stairs'){
    Object.assign(d,{x:-66,z:-24});wait(d,1)
    for(let i=0;i<80;i++)coastTick(d,0,-1,false,true,0)
    assert(d.rain26.stairs)
   }
  }
  Object.assign(d,{x:-132,z:16});use23(d)
  assert.equal(d.seat,3)
  const arrive=(x,z)=>{Object.assign(d.cars[d.seat],{x,z});use23(d)}
  arrive(-112,49);wait(d,126)
  assert.equal(d.rain26.route,route)
  if(route==='direct')arrive(cache27.x,cache27.z)
  arrive(19,111);arrive(98,89);wait(d,92)
  arrive(186,16)
  assert(d.finish)
  assert.equal(d.passengers24,route==='direct'?1:2)
  assert(validCoast(d))
 }
})
