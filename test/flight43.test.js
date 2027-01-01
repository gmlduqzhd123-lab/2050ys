import test from 'node:test'
import assert from 'node:assert/strict'
import {pads43,safeFloor43,ceiling43,rooftop43,rooflines43,range43} from '../src/airspace43.js'
import {leaveAir43,fly43,flying43,autoPilot43,serviceAir43,auto43} from '../src/flight43.js'
import {newCoast,prepare25,action23,use23,walkable,coastTick} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {startRoad35,roadTick35} from '../src/route35.js'
import {valid20} from '../src/storage20.js'
import {openLots43} from '../src/mobility43.js'
const pilot=(id=0)=>{
 const d=startRoad35(prepare25(nightShift24(newCoast(),8)))
 openLots43(d)
 const q=pads43[id]
 Object.assign(d,{x:q.gate.x,z:q.gate.z,yaw:q.yaw})
 assert(walkable(d,d.x,d.z),q.name)
 assert.equal(action23(d)[0],'hangar43',q.name+' '+action23(d))
 assert(use23(d).includes('헬기'))
 assert(flying43(d))
 assert(valid20('road35',d),q.name+' 탑승 후 유효')
 return d
}
function until(d,done,ticks=7200){
 const f=d.flight43
 for(let i=0;i<ticks&&!done();i++){
  fly43(d)
  assert(f.y>=safeFloor43(f.x,f.z)-.002&&f.y<=ceiling43)
  if(i%400===0)assert(valid20('road35',structuredClone(d)),'비행 중 유효 '+f.mode+' '+f.pad+' '+f.goal+' '+i)
 }
 assert(done(),'시간 초과 '+JSON.stringify(f))
}
test('43.3 이륙·호버링·선회·전후·옆 이동, 체공 중 하차 차단, 입력 해제, 착륙',()=>{
 const d=pilot(),f=d.flight43,q=pads43[0]
 for(let n=0;n<70;n++)coastTick(d,0,0,true,false)
 assert(f.y>q.y+5)
 until(d,()=>!f.hover&&Math.abs(f.vy)<.04,221)
 const stop={...f}
 assert.match(leaveAir43(d,walkable),/착륙한 뒤/)
 for(let n=0;n<38;n++)fly43(d,.5,.4,0,1)
 assert(f.yaw!==stop.yaw&&range43(f,stop)>5)
 for(let n=0;n<42;n++)fly43(d,0,-.55)
 for(let n=0;n<160;n++)fly43(d)
 assert.equal(f.vx,0);assert.equal(f.vz,0);assert.equal(f.turn,0)
 autoPilot43(d)
 assert(auto43(f));fly43(d,0,.7);assert.equal(f.mode,'fly')
 autoPilot43(d,true)
 until(d,()=>f.mode==='deck')
 assert.equal(f.pad,0)
 assert.match(use23(d),/하차/);assert(!flying43(d));assert(valid20('road35',d))
})
test('43.3 여섯 착륙장 사이 30개 구간 × 세 기체, 지형·건물·저장·출구 검사',()=>{
 assert.equal(rooflines43().length,1242)
 for(const p of pads43)for(const q of pads43)if(q!==p)for(let k=0;k<3;k++){
  const d=pilot(p.id),f=d.flight43
  serviceAir43(d,'kind',k);serviceAir43(d,'goal',q.id)
  d.weather=k===1?'rain':'sun'
  autoPilot43(d)
  until(d,()=>f.mode==='deck')
  assert.equal(f.pad,q.id)
  assert.equal(f.tanks[k].hp,100,p.id+' → '+q.id+' 기체 '+k)
  assert(f.tanks[k].fuel>0&&f.tanks[k].fuel<100)
  assert.equal(f.legs,1);assert.equal(d.road33.stage,0)
  assert.equal(d.road33.arrived,false)
  assert(valid20('road35',d))
  assert.match(use23(d),/하차/)
  assert(walkable(d,d.x,d.z))
  assert(range43(d,q.gate)<9)
  roadTick35(d,true);assert.equal(d.road33.arrived,false)
  assert(valid20('road35',d),'하차 후 유효 '+q.name+' '+k)
 }
})
test('43.3 연료·손상 비상귀환과 정비, 비행 중 재시작 및 손상 기록 거부',()=>{
 for(const flag of ['hp','fuel']){
  let d=pilot()
  autoPilot43(d)
  for(let n=0;n<188;n++)fly43(d)
  d=JSON.parse(JSON.stringify(d));assert(valid20('road35',d))
  const f=d.flight43,tank=f.tanks[f.kind]
  tank[flag]=1
  assert.match(fly43(d),/비상/);assert.equal(f.mode,'reserve')
  assert.match(autoPilot43(d),/비상/);assert.match(serviceAir43(d,'kind',2),/착륙/)
  until(d,()=>f.mode==='deck')
  const left=tank[flag],item=flag==='hp'?'repair':'fuel',n=d.items[item]
  assert(left>1)
  serviceAir43(d,item)
  assert.equal(d.items[item],n-1);assert(tank[flag]>left)
  for(const patch of [{x:1e8},{y:-33},{kind:4},{active:'yes'},{mode:'x'},{goal:7},{pad:-1},{pan:NaN},{sent:[0,0]},{tanks:[tank]}])assert(!valid20('road35',{...d,flight43:{...f,...patch}}))
 }
})
test('43.3 고층 건물이나 지형에 가까워지면 관통하지 않고 정지한다',()=>{
 const d=pilot(),f=d.flight43
 const b=rooflines43().find(h=>h.kind===1&&h.box.w>7)
 assert(rooftop43(b.box.x,b.box.z)>=b.top)
 let blocked=false
 for(let x=b.box.x-130;x<b.box.x;x+=.5){
  const h=safeFloor43(x,b.box.z)
  if(safeFloor43(x+1.4,b.box.z)>h+5){
   Object.assign(f,{mode:'fly',x,z:b.box.z,y:h+1,rpm:1,yaw:Math.PI/2,vx:46})
   assert.match(fly43(d,0,1),/정지/);assert.equal(f.vx,0);assert(f.tanks[0].hp<100)
   assert.equal(f.x,x);blocked=true;break
  }
 }
 assert(blocked)
})

import {motionFrames} from '../src/motionFrame.js'
test('43.3 고속 비행·주행은 30 Hz 사이를 보간하고 강제 이동은 즉시 반영한다',()=>{
 for(const air of [true,false]){
  const d=air?pilot():startRoad35(prepare25(nightShift24(newCoast(),8)))
  if(!air)d.seat=0
  const eye=air?d.flight43:d.cars[0],s={harbor23:d,pitch:0}
  if(air)eye.vx=55
  else eye.v=60
  const m=motionFrames(),origin=eye.x
  m.capture(s,0);eye.x+=1.8;m.finish(s);m.begin(s,.5)
  assert(Math.abs(m.pose(eye).x-origin-.9)<.001)
  eye.x+=10;assert.equal(m.pose(eye).x,eye.x)
 }
})

test('43.3 주기장 동체를 관통할 수 없으며 종전 좌표가 겹치면 호출대로 남는다',()=>{
 const d=startRoad35(prepare25(nightShift24(newCoast(),8)))
 const p=pads43[0],legacy=structuredClone(d)
 openLots43(d);assert(!walkable(d,p.x,p.z));assert(walkable(d,p.gate.x,p.gate.z))
 legacy.x=p.x;legacy.z=p.z;openLots43(legacy)
 assert(walkable(legacy,p.x,p.z))
 assert(valid20('road35',legacy));assert.equal(action23(legacy)[0],'hangar43')
})
test('43.6 착륙 직전의 기수·시점을 유지하고 남는 구급상자는 구호품으로 돌린다',()=>{
 const d=pilot(),f=d.flight43,q=pads43[1]
 d.field25.pack.aid=2
 const had=d.road33.relief35||0
 Object.assign(f,{mode:'fly',x:q.x,z:q.z,y:q.y+.03,vy:-2,yaw:q.yaw+1.6,pan:.4,rpm:1})
 const want=f.yaw,txt=fly43(d,0,0,-1)
 assert.equal(f.mode,'deck')
 assert(Math.abs(f.yaw-want)<1e-6)
 assert.equal(f.pan,.4)
 assert.match(txt,/구호품/)
 assert.equal(d.field25.pack.aid,2)
 assert(d.road33.relief35>had)
 assert(valid20('road35',d))
})
