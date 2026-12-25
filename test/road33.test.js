import test from 'node:test'
import assert from 'node:assert/strict'
import {startRoad33,open33,supplies33,route33,safe33,last33} from '../src/route33.js'
import {newCoast,prepare25,coastTick,walkable,action23,use23,wave23,tow23,jumpCoast29,clear23,barrier27,mission23} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {menu} from '../src/panels.js'
import {slot26} from '../src/rain26.js'
import {valid20,makeStore} from '../src/storage20.js'
import {cameraDefaults,travelCamera,initialCamera33} from '../src/follow25.js'

const city=()=>startRoad33(prepare25(nightShift24(newCoast(),8)))
const valid=d=>assert(valid20('road33',JSON.parse(JSON.stringify(d))),'save at '+d.x+', '+d.z+' on '+d.clock)
test('33.4 광장부터 정문까지 도보로 연속 이동, 차례로 경유, 진행 복원',()=>{
 const d=city(),s={harbor23:d},cam=travelCamera(initialCamera33({...cameraDefaults},false))
 let n=0
 const tick=(x,z)=>{
  cam.plan(s,x,z)
  coastTick(d,x,z,false,false,cam.basis);cam.advance(d)
  if(n!==d.road33.stage){assert.equal(d.road33.stage,++n);valid(d)}
  if(d.clock%75===0)valid(d)
 }
 for(const [x,z,coord,dest] of [[0,1,'z',-68],[-1,0,'x',-86],[1,0,'z',-210],[-1,0,'x',-148],[1,0,'z',-336]]){
  for(let t=0;t<1660&&d[coord]>dest;t++)tick(x,z)
  for(let j=0;j<6;j++)tick(0,0)
  assert(Math.abs(d[coord]-dest)<1,JSON.stringify([d.x,d.z,d.yaw,d.road33]))
 }
 assert.equal(n,last33);assert(d.road33.arrived)
 assert.match(mission23(d),/도착/);assert.match(wave23(d),/안전지대/);valid(d)
})
test('33.4 사진은 선택, 보급 중복 방지, 슬롯 분리와 손상 기록 거절',()=>{
 const d=city(),other=prepare25(nightShift24(newCoast(),8)),store=makeStore(()=>null,true)
 assert.equal(slot26(d),'road33');assert.equal(slot26(other),'handover24')
 assert.equal(action23(d)[0],'photo33');use23(d);assert(d.road33.photo);valid(d)
 for(const q of supplies33){Object.assign(d,{x:q.x,z:q.z+1.15});assert(walkable(d,d.x,d.z));assert(!walkable(d,q.x,q.z));assert.match(use23(d),/탄약/);assert.equal(use23(d),'');valid(d)}
 assert(store.write('road33',d));assert(store.write('handover24',other))
 assert(!valid20('handover24',d));assert(!valid20('road33',other))
 assert(!valid20('road33',{...d,road33:{...d.road33,stage:23}}))
 assert(!valid20('road33',{...d,road33:{...d.road33,found:[0,0]}}))
 assert.equal(store.get('road33').road33.found.length,4)
})
test('33.4 탑승, 주행, 제동, 하차, 복귀와 점프',()=>{
 const d=city()
 for(let i=0;i<105;i++)coastTick(d,0,1,false,false)
 for(let i=0;i<12;i++)coastTick(d,1,1,false,false)
 assert.match(use23(d),/탑승/);valid(d)
 for(let i=0;i<60;i++)coastTick(d,0,1,false,false)
 assert(d.cars[0].z< -19)
 for(let i=0;i<70;i++)coastTick(d,0,0,true,false)
 assert.match(use23(d),/내렸/);valid(d)
 tow23(d);valid(d);jumpCoast29(d,0);assert(d.air29);valid(d)
 for(let i=0;i<42;i++)coastTick(d,0,1,false,false)
 assert(!d.air29);valid(d)
})
test('33.5 시장 우회로와 구조물 충돌, 정문 차량 차단, 안전구역',()=>{
 const d=city()
 for(let x=-69;x<=-18;x+=.25)assert(open33(x,-84))
 for(let z=-84;z<=-68;z+=.25)for(const x of [-69,-18])assert(open33(x,z))
 for(const [x,z] of [[-12,-3],[7.5,-8],[-43,-72.7],[-142,-246],[-30,-80],[-155,-338]]){
  assert(!walkable(d,x,z));assert(barrier27(d,x,z,.7))
 }
 assert(!clear23(d,0,-148,-332,0))
 assert(safe33(-321));Object.assign(d,{x:-148,z:-321})
 d.foes[0]={x:-148,z:-316,down:0}
 for(let i=0;i<60;i++)coastTick(d,0,0,false,false)
 assert.equal(d.run24.health,100);assert.equal(d.foes[0].z,-316)
 valid(d)
})

test('33.5 교차로 진입 전에 꺾지 않고 경유지를 빠져나간 뒤에도 길을 다시 찾는다',()=>{
 const d=city()
 Object.assign(d,{z:-61});coastTick(d,0,0,false,false);assert.equal(d.road33.stage,1)
 Object.assign(d,{z:-66});coastTick(d,0,0,false,false);assert.equal(d.road33.stage,2)
 for(let n=0;n<130;n++)coastTick(d,-1,0,false,false)
 assert(d.x< -20);valid(d)
})
test('33.6 비상 복귀 위치가 주차 차량과 겹치면 옆으로 피하고 저장한다',()=>{
 const d=city()
 d.road33.stage=3;Object.assign(d.cars[0],route33[3])
 d.seat=0;tow23(d)
 assert(d.seat<0&&walkable(d,d.x,d.z));assert(Math.hypot(d.x+86,d.z+68)<6);valid(d)
})
test('33.6 처음 화면에 저장한 경유 단계와 정문 도착 후 탐험을 표시한다',()=>{
 const store=makeStore(()=>null,true), d=city()
 const home=()=>menu(null,'normal','','',undefined,false,store.get('road33'))
 assert.match(home(),/data-action="route33"/)
 Object.assign(d,{x:-148,z:-322});d.road33.stage=7
 assert(store.write('road33',d));assert.match(home(),/data-action="route33">짧은 도심 경로<em>이어하기 7\/8/)
 for(let i=0;i<127&&!d.road33.arrived;i++)coastTick(d,0,1,false,false)
 assert(d.road33.arrived);assert(store.write('road33',d))
 assert.match(home(),/data-action="route33">짧은 도심 경로<em>도착함/)
})
