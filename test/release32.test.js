import test from 'node:test'
import assert from 'node:assert/strict'
import {newCoast,prepare25,use23,validCoast,action23,walkable,drive23,board23,leave23,traffic23,seaWork,salvage23,coastTick,barrier27,wave23} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {begin26,slot26,gate26} from '../src/rain26.js'
import {start32,reserve32,pumping32,spot32} from '../src/signal32.js'
import {speed28,within28} from '../src/hoist28.js'
import {zone32} from '../src/hit32.js'
import {charge24,ray27,reload24,ready24} from '../src/arsenal24.js'
import {provision,service,spend,staged32,tickMagazine} from '../src/supplies18.js'
import {equip} from '../src/armory.js'
import {validPrefs,valid20,readArchive} from '../src/storage20.js'
import {deck23} from '../src/bridge23.js'

const legacy=()=>begin26(prepare25(nightShift24(newCoast(),8)))
const fresh=()=>start32(legacy())
const archive=data=>readArchive(JSON.stringify({format:'ys2050-1',data}))
const staged=()=>{const d=fresh();use23(d);return d}
test('32.6 사진을 직접 확인하거나 지붕을 발견하기 전에는 장치 좌표를 공개하지 않는다',()=>{
 const d=fresh(),marked=()=>deck23(d,()=>'',true).includes('M-56 -8V-30')
 assert(validCoast(d))
 assert(!marked())
 assert.equal(action23(d)[0],'photo32')
 use23(d);assert(marked());assert.notEqual(action23(d)[0],'photo32')
 const q=fresh()
 Object.assign(q,{x:-56,z:4,yaw:Math.PI})
 spot32(q);assert(!q.signal32.photo)
 q.yaw=0;spot32(q);assert(q.signal32.photo)
 assert(!walkable(q,-6,-8));assert(walkable(legacy(),-6,-8))
 assert.equal(barrier27(q,-6,-8,1),'wood')
})
test('32.6 이전 임무와 새 임무를 함께 복원하고 잘못된 기록과 슬롯 바꿔치기는 거부',()=>{
 const d=staged(),a=legacy()
 assert.equal(slot26(d),'signal32');assert.equal(slot26(a),'rain26')
 const data={rain26:a,signal32:d}
 assert.deepEqual(archive(data),JSON.parse(JSON.stringify(data)))
 assert(!valid20('rain26',d));assert(!valid20('signal32',a))
 for(const patch of [{photo:'yes'},{version:10},{pad:'usedCargo'},{pad:'extra'}]){
  assert.throws(()=>archive({...data,signal32:{...d,signal32:{...d.signal32,...patch}}}))
 }
})
test('32.6 방진 고무는 실패한 작동에 소비되지 않고 첫 셔터 조작만 조용하게 한다',()=>{
 const d=staged();reserve32(d,'gate')
 Object.assign(d,{x:-56,z:-15})
 gate26(d);assert.equal(d.signal32.pad,'gate')
 d.z=-13.9;gate26(d)
 assert(d.rain26.closed&&!d.sound24);assert.equal(d.signal32.pad,'usedGate')
 assert.equal(reserve32(d,'cargo'),'')
 d.clock+=24;gate26(d);assert.equal(d.sound24.radius,32)
 assert.equal(d.rain26.used,1);assert.equal(d.rain26.noise,1)
})
test('32.6 펌프 작동 중 발소리만 감소하고 총성은 통과한다',()=>{
 const d=staged()
 Object.assign(d,{x:-56,z:-12.7,yaw:0,moving24:true})
 const e=d.foes[2];Object.assign(e,{x:-56,z:-19,face:Math.PI})
 d.foes.forEach(q=>{if(q!==e)q.down=1})
 assert(pumping32(d))
 traffic23(d);assert(!e.target)
 const q=structuredClone(d)
 q.clock=240;assert(!pumping32(q));traffic23(q);assert(q.foes[2].target)
 d.yaw=Math.PI;wave23(d);assert(d.sound24.radius>=22);traffic23(d);assert(e.target)
})
test('32.4 신체 판정 거리, 자세, 관통 방지 및 조준 보조',()=>{
 for(const r of [3,10,20,30]){
  for(const kind25 of [0,4]){
   const e={x:0,z:-r,kind25,face:Math.PI},d={x:0,z:0,foes:[e]}
   const pitch=Math.atan2((kind25===4?.65:1.04)-1.27,r)
   assert.equal(ray27(d,pitch,0,39).zone,'chest')
   const hit=ray27(d,pitch,0,39,(x,z)=>z<-r*.5?'metal':false,1)
   assert(!hit.e);assert.equal(hit.material,'metal')
  }
 }
 const e={x:0,z:0,face:0}
 assert.equal(zone32(e,.24,0,1.58,0,24,0),'')
 assert.equal(zone32(e,.24,0,1.58,0,24,1),'head')
 assert.equal(zone32(e,.11,0,.32,0,5),'leg')
 assert.equal(zone32(e,.29,0,1,0,5),'arm')
})
test('32.4 산탄총 낱발 장전 후 전환, 발사, 저장, 승차 시 탄약 수 보존',()=>{
 for(const mode of ['change','fire','board','reload']){
  let d=staged()
  ready24(d,3);d.kit.clip[3]=0;reload24(d)
  for(let i=0;i<23;i++)charge24(d)
  assert.equal(d.kit.clip[3],1);assert.equal(d.kit.reserve[3],4)
  d=archive({signal32:d}).signal32
  if(mode==='change')ready24(d,2)
  if(mode==='fire')wave23(d)
  if(mode==='board'){d.x=-56;d.z=3;board23(d,1);assert.equal(d.seat,1)}
  for(let n=0;n<60;n++)charge24(d)
  assert.equal(d.kit.clip[3]+d.kit.reserve[3],mode==='fire'?4:5)
  assert.equal(d.kit.clip[3],mode==='reload'?5:mode==='fire'?0:1)
  assert(validCoast(d))
 }
})
test('32.5 차와 배 여섯 종 승하차 시 인양 장치 하나만 이동, 자동 적재 소음은 한 번만 차단',()=>{
 for(let i=0;i<6;i++){
  const d=staged(),v=d.cars[i]
  d.run24.winch=-1;reserve32(d,'cargo')
  Object.assign(d,i<3?{x:v.x,z:3}:{x:v.x-2.9,z:16})
  for(let j=0;j<3;j++){
   board23(d,i);assert.equal(d.seat,i);assert.equal(d.run24.winch,i)
   assert(validCoast(d))
   assert.equal(d.rain26.noise,i<3?j:0)
   leave23(d);assert.equal(d.seat,-1);assert.equal(d.run24.winch,-1)
   assert(validCoast(d))
  }
  assert.equal(d.rain26.used,i<3?1:0)
  const run=loaded=>{
   const a=staged();a.seat=i;a.run24.winch=loaded?i:-2
   drive23(a,1,0,false,true)
   return a.cars[i].v
  }
  assert(run(true)<run(false))
 }
})
test('32.5 모든 배에서 속도 표시와 구조 시작 한계가 일치한다',()=>{
 for(const i of [3,4,5])for(const speed of [-2.001,-2,0,2,2.001]){
  const d=staged();d.seat=i;d.run24.winch=i
  Object.assign(d.cars[i],seaWork[0][2],{v:speed})
  salvage23(d)
  assert.equal(!!d.hoist24,within28(speed))
  assert.equal(!!d.hoist24,speed28(speed)<=7.2)
 }
})
test('32.6 장치가 없을 때 한 명 구조로 잠기지 않는다. 고무 없이 두 명 구조 후 하멜등대 인계',()=>{
 const d=staged();d.seat=5
 const berth={...d.cars[5]}
 Object.assign(d.cars[5],seaWork[0][2])
 salvage23(d);assert(!d.hoist24)
 d.run24.winch=5
 for(const [key,,p] of seaWork){
  Object.assign(d.cars[5],p)
  if(key==='폐선')d.flare=60
  use23(d)
  for(let k=0;k<130&&d.hoist24;k++)coastTick(d,0,0,false,true)
  assert(d.done.includes(key))
 }
 assert.equal(d.passengers24,2)
 d.cars[5]=berth
 use23(d);assert(d.finish);assert.equal(d.run24.reward,200)
 assert.equal(d.signal32.pad,'held')
 assert(valid20('signal32',d))
})

test('32.6 적재 중 연타와 틱별 저장, 재개, 거리 이탈을 구분한다',()=>{
 const d=staged();Object.assign(d,{x:-56,z:3});d.run24.winch=-1
 reserve32(d,'cargo')
 assert.equal(action23(d)[0],'board');use23(d)
 for(let n=0;n<9;n++){
  use23(d);assert.equal(d.seat,-1);assert.equal(d.run24.winch,-1)
  assert.equal(d.signal32.pad,'cargo')
  const a=archive({signal32:d}).signal32
  for(let k=n;k<9;k++)coastTick(a,0,0,false,true)
  assert.equal(a.seat,1);assert.equal(a.run24.winch,1);assert.equal(a.rain26.used,1)
  assert(validCoast(a));assert(!a.signal32.grip)
  coastTick(d,0,0,false,true)
 }
 const q=staged();q.x=-56;q.z=3;q.run24.winch=-1
 use23(q);q.x=-45;coastTick(q,0,0,false,true)
 assert(!q.signal32.grip);assert.equal(q.run24.winch,-1);assert.equal(q.items.key,1)
 assert(validCoast(q))
})

test('32.4 조준 보조 범위와 이전 설정',()=>{
 for(const n of [0,70,100])assert(validPrefs({assist32:n}))
 for(const n of [-1,101,Infinity,NaN,'80',null])assert(!validPrefs({assist32:n}))
 assert(validPrefs({layout31:'legacy'}))
})
test('32.4 본편 산탄총도 중간 저장 후 한 발을 발사하거나 장착을 바꿀 수 있다',()=>{
 const s={stock:{},loadout:{owned:[8,9],selected:9}}
 provision(s,9)
 const box=s.stock[9],total=box.spare
 box.ammo=0
 service(s,9,'reload')
 assert(!spend(s,9))
 for(let i=0;i<60&&staged32(s)<2;i++)tickMagazine(s)
 assert.equal(staged32(s),2)
 const copy=structuredClone(s)
 assert(spend(copy,9))
 assert.equal(copy.stock[9].ammo,1)
 assert.equal(copy.stock[9].spare+copy.stock[9].ammo,total-1)
 assert(equip(s,8))
 assert.equal(s.stock[9].ammo,2)
 assert.equal(s.stock[9].spare+s.stock[9].ammo,total)
 assert(!s.loading18)
})

for(const combat of [false,true])test('32.6 광장부터 하멜등대까지 연속 입력 · '+(combat?'전투 경로':'무발포 경로'),()=>{
 const d=fresh()
 let shots=0,respawns=0,collisions=0
 const tick=(x=0,z=0,b=false,basis=d.yaw)=>{
  const msg=coastTick(d,x,z,b,true,basis)
  if(msg?.includes('긴급 구조'))respawns++
  if(msg?.includes('충돌'))collisions++
  if(d.clock%100===0)assert(validCoast(d))
 }
 const pos=()=>d.cars[d.seat]||d
 const along=(x,z)=>Math.hypot(x-pos().x,z-pos().z)
 const interact=action=>{
  assert.equal(action23(d)[0],action)
  use23(d)
  while(d.signal32.grip||d.hoist24)tick()
  assert(validCoast(d))
 }
 const walk=(x,z)=>{
  assert.equal(d.seat,-1)
  for(let n=0;n<500&&along(x,z)>.25;n++)tick(0,1,false,Math.atan2(x-d.x,d.z-z))
  assert(along(x,z)<.3)
 }
 const stop=()=>{for(let n=0;n<110&&pos().v;n++)tick(0,0,true);assert.equal(pos().v,0)}
 const sail=(x,z,tolerance=1.5)=>{
  const v=pos(),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
  for(let n=0;n<1300;n++){
   let dist=along(x,z)
   if(dist<Math.max(.7,.087*v.v*v.v+.48))break
   const a=wrap(Math.atan2(x-v.x,v.z-z)-v.yaw-v.steer*.33)
   const steer=Math.max(-1,Math.min(1,a*3))
   const target=dist>18&&Math.abs(a)<.18?8.8:dist>7?4.4:2.58
   tick(steer,v.v<target?1:0,v.v>target+.35)
  }
  stop()
  assert(along(x,z)<=tolerance)
 }
 // Start at the square. Drive from the market, brake before the parked truck, then sail through the bridge.
 interact('photo32')
 if(combat)reserve32(d,'cargo')
 walk(-50,4.8);walk(-50,-5);walk(-56,-5);walk(-56,-12.5)
 if(combat){
  for(let k=0;k<4;k++){
   const e=d.foes.find(q=>!q.down&&Math.hypot(q.x-d.x,q.z-d.z)<10)
   if(!e)break
   d.yaw=Math.atan2(e.x-d.x,d.z-e.z)
   wave23(d);shots++
   for(let j=0;j<10;j++)tick()
  }
 }
 walk(-56,-23.5);interact('winch')
 walk(-56,-1.3);interact('board');assert.equal(d.seat,1)
 for(let n=0;n<480&&pos().x<11;n++)tick(0,1)
 stop();interact('exit')
 walk(d.x,5.2);walk(32,5.2);walk(32,16);interact('board');assert.equal(d.seat,4)
 sail(36,37);sail(-97,37);sail(-112,53,5.5);interact('sea')
 sail(-70,56);sail(19,111,5.5);interact('sea')
 sail(97,89,2);interact('sea');interact('sea')
 sail(104,62);sail(178,49);sail(185.9,37);sail(185.9,27);sail(185.9,16,1.1);interact('exit')
 assert.equal(respawns,0);assert.equal(collisions,0)
 assert.equal(shots>0,combat);assert(d.finish&&d.passengers24===2)
 assert.equal(d.signal32.pad,combat?'usedCargo':'held')
 assert(validCoast(d))
})
