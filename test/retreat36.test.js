import test from 'node:test'
import assert from 'node:assert/strict'
import {cameraDefaults,initialCamera33,setMode30,travelCamera,retreatScale36} from '../src/follow25.js'
import {gait24} from '../src/life24.js'
import {settleHips36} from '../src/gait.js'
import {controlDefaults36,tracker36} from '../src/aim36.js'
import {startRoad35} from '../src/route35.js'
import {nightShift24} from '../src/handover24.js'
import {barrier27,coastTick,newCoast,prepare25,pulseRay36,wave23} from '../src/drive23.js'
import {arms24,ray27} from '../src/arsenal24.js'
import {contact35} from '../src/assault35.js'
import {at35,begin35} from '../src/street35.js'
import {valid20,validPrefs} from '../src/storage20.js'
import {remap31,initLayout} from '../src/input31.js'
import {cameraOptions} from '../src/cameraOptions25.js'

const approx=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' / '+b)
const opts=(touch=false)=>initialCamera33({...cameraDefaults,...controlDefaults36(touch)},false)
const copy=v=>JSON.parse(JSON.stringify(v))

test('36.0 골반 교대 충격을 줄이고 정지·착지·장면 전환 시 이전 높이를 버린다',()=>{
 for(const fps of [30,60,120]){
  const b={},p={}
  assert.equal(settleHips36(b,.92,1/fps,true),.92)
  const fall=settleHips36(b,.88,1/fps,true)
  assert(fall>.88&&fall<.92)
  for(let i=0;i<fps;i++)settleHips36(b,.88,1/fps,true)
  approx(b.hip36,.88)
  assert.equal(settleHips36(b,.63,1/fps,true),.63)
  assert.equal(settleHips36(b,.7,1/fps,false),.7)
  for(let i=0;i<=fps;i++)gait24(p,{x:0,z:-3*i/fps,yaw:0},1/fps)
  const phase=p.stride
  gait24(p,{x:0,z:-3,yaw:0},0);assert.equal(p.stride,phase)
  gait24(p,{x:0,z:-3,yaw:0},1/fps);assert.equal(p.stride,phase)
  gait24(p,{x:0,z:-2.96,yaw:0},1/fps);assert(p.stride<phase&&p.reverse)
  gait24(p,{x:0,z:100,yaw:0},1/fps);assert.equal(p.stride,0)
 }
})

for(const mode of ['travel','fixed','soft','classic'])test('36.1 '+mode+' 10초 후진과 양쪽 대각선, 전투·조준 해제 뒤에도 같은 시점',()=>{
 for(const stick of [false,true])for(const x of [0,-1,1]){
  const o=opts(stick);setMode30(o,mode)
  const yaw=3.08,d={yaw,seat:-1},s={harbor23:d},c=travelCamera(o)
  for(let i=0;i<330;i++){
   const u=stick&&!x&&i%2?.02:x
   const a=c.plan(s,u,-1,i<21||i>269&&i<305,i>28&&i<39,stick)
   c.advance(d)
   assert(c.retreat&&c.backing&&c.reverse)
   approx(c.basis,yaw);approx(d.yaw,yaw)
   approx(Math.cos(a-yaw),-1/Math.hypot(u,1))
   approx(retreatScale36(c,u,-1)*Math.hypot(u,1),.7)
  }
  c.plan(s,0,0);assert(!c.retreat);approx(retreatScale36(c,1,0),1)
 }
})
test('36.2 좌회전 중 후진, 후진 점프, 직접 시점 조절과 착지 뒤 방향 유지',()=>{
 const d={yaw:.3,seat:-1},s={harbor23:d},c=travelCamera(opts())
 for(let i=0;i<7;i++){c.plan(s,-1,0);c.advance(d)}
 const yaw=d.yaw;assert(yaw<.3)
 c.plan(s,0,-1);c.advance(d);approx(d.yaw,yaw)
 d.air29={age:1}
 for(let i=0;i<19;i++){c.plan(s,0,-1);c.advance(d);assert(c.reverse);approx(d.yaw,yaw)}
 delete d.air29
 c.manual();d.yaw+=.57
 for(let i=0;i<80;i++){c.plan(s,0,-1);c.advance(d);approx(d.yaw,yaw+.57);approx(c.basis,d.yaw)}
 c.plan(s,0,0);c.advance(d)
 for(let i=0;i<64;i++){c.plan(s,1,0);c.advance(d)}
 approx(d.yaw,yaw+.57+Math.PI/2)
})
test('36.2 후진 고정을 끄면 종전 추적형의 뒤돌아 달리기가 작동한다',()=>{
 const s={yaw:0},c=travelCamera({...opts(),backstep36:false})
 for(let i=0;i<60;i++){c.plan(s,0,-1);c.advance(s)}
 approx(Math.abs(s.yaw),Math.PI)
})

function road(slot=2){
 const d=startRoad35(prepare25(nightShift24(newCoast(),8)))
 const {x,z,yaw}=at35(begin35+60,1.6)
 Object.assign(d,{clock:300,x,z,yaw,ready:0})
 d.foes.forEach((e,i)=>{
  const far=at35(begin35+550+i*7,0)
  Object.assign(e,{x:far.x,z:far.z,down:0,stun:0})
  delete e.hide35;delete e.target
 })
 d.kit.slot=slot
 if(!d.road33.own35.includes(slot))d.road33.own35.push(slot)
 if(arms24[slot].cap)d.kit.clip[slot]=arms24[slot].cap
 return d
}
function threat(d,i,range,angle,other={}){
 const yaw=d.yaw+angle
 return Object.assign(d.foes[i],{x:d.x+range*Math.sin(yaw),z:d.z-range*Math.cos(yaw),face:yaw+Math.PI,notice:d.clock-24,target:{x:d.x,z:d.z,until:d.clock+160}},other)
}
const tracker=()=>tracker36(barrier27,pulseRay36)
test('36.3 포착만으로 탄약·준비 시간·적·저장 데이터를 바꾸지 않는다',()=>{
 const d=road(),o=opts(),t=tracker()
 const e=threat(d,1,12,.16),before=copy(d)
 assert.equal(t.update(d,o).e,e)
 assert.deepEqual(copy(d),before)
 for(const extra of [{down:1},{life:0},{hide35:true},{target:null,pace:0},{target:{listen:true},pace:0}]){
  const p=road();threat(p,1,5,.15,extra);assert.equal(t.update(p,o),null)
 }
 for(const [r,a] of [[15.1,0],[3,Math.PI],[5,1.2],[11,.55]]){
  const p=road();threat(p,0,r,a);assert(!t.update(p,o)?.e)
 }
})
test('36.3 벽·차체·연막 뒤, 안전 구역, 탑승, 붙잡힘, 점프 중 포착 금지',()=>{
 const o=opts(),d=road(),e=threat(d,1,6,.12)
 for(const kind of ['glass','stone','metal']){
  const test=tracker36((p,x,z)=>Math.hypot(x-p.x,z-p.z)>2&&kind,pulseRay36)
  assert(test.update(d,o)?.blocked)
 }
 const t=tracker(),car=copy(d.cars[0])
 Object.assign(d.cars[0],{x:(d.x+e.x)/2,z:(d.z+e.z)/2,yaw:d.yaw})
 assert(t.update(d,o)?.blocked)
 d.cars[0]=car
 d.areas35=[{key:'smoke',x:e.x,z:e.z,at:200,until:500}]
 assert(!t.update(d,o));delete d.areas35
 assert.equal(t.update(d,o).e,e)
 for(const extra of [{seat:0},{seat:3},{air29:{}},{jump25:{}},{held35:{}},{search35:{}},{field25:{optic:true}},{road33:{stroll35:true}}])assert(!t.update({...d,...extra},o))
})
test('36.3 위협 우선순위, 비슷한 두 대상 유지, 처치 뒤 전환 및 수동 조준 우선',()=>{
 const o=opts(),d=road(),t=tracker()
 const a=threat(d,0,5,-.18)
 assert.equal(t.update(d,o).e,a)
 const b=threat(d,3,4.9,.18)
 assert.equal(t.update(d,o).e,a)
 b.move35={type:'pounce'};assert.equal(t.update(d,o).e,b)
 b.down=1;assert.equal(t.update(d,o).e,a)
 t.manual(d);d.clock+=9;assert.equal(t.update(d,o),null)
 d.clock++;assert.equal(t.update(d,o).e,a)
 assert.equal(t.update(d,o,0,true),null)
 o.switch36=false;assert.equal(t.update(d,o).e,a)
 a.down=1;b.down=0
 assert.equal(t.update(d,o,0,false,true),null)
 assert.equal(t.update(d,o,0,false,true),null)
 assert.equal(t.update(d,o).e,b)
 o.autoAim36=false;assert(!t.update(d,o))
 o.autoAim36=true;o.strength36=0;assert(!t.update(d,o))
})

for(const [slot,w] of arms24.entries())test('36.4 '+w.name+' · 비껴선 대상 조준, 실제 명중, 시점과 장비 유지',()=>{
 const d=road(slot),o=opts(),t=tracker(),yaw=d.yaw
 const e=threat(d,1,slot&&!w.cap?1.25:4,.39)
 const sight=t.update(d,o)
 assert.equal(sight?.e,e);approx(sight.yaw,yaw+.39)
 if(w.cap)assert(!ray27(d,0,d.yaw,w.range).e)
 wave23(d,0,0,true,sight)
 if(slot&&!w.cap){
  assert.equal(e.hit,undefined);assert(d.swing35)
  for(let n=0;n<contact35[w.id];n++)coastTick(d,0,0,false,false,yaw,true)
 }
 assert(e.hit===d.clock||e.down,'무기 '+w.id)
 if(w.cap)assert.equal(d.kit.clip[slot],w.cap-1)
 approx(d.yaw,yaw);assert.equal(d.kit.slot,slot)
})
test('36.4 후진 중 연사·재장전과 다시 조준, 크롤러와 낮은 자세',()=>{
 const d=road(13),o=opts(true),t=tracker(),c=travelCamera(o),s={harbor23:d}
 const yaw=d.yaw,x=d.x,z=d.z
 const e=threat(d,1,4,-.24)
 d.kit.clip[13]=1;d.kit.reserve[13]=20
 for(let i=0;i<58;i++){
  c.plan(s,0,-1,i<12,false,true)
  coastTick(d,0,-retreatScale36(c,0,-1),false,false,c.basis,true);c.advance(d)
  const lock=t.update(d,o)
  if(i===4||i===10)wave23(d,0,0,true,lock)
  approx(d.yaw,yaw)
 }
 assert.equal(e.hit,305);assert.equal(d.kit.clip[13],20)
 assert(Math.hypot(x-d.x,z-d.z)>5)
 for(const extra of [{crawl35:220},{kind25:4}]){
  const p=road(),q=threat(p,0,3,.31,extra),lock=t.update(p,o)
  assert.equal(lock?.e,q);assert(lock.pitch<-.1)
  wave23(p,0,0,true,lock);assert.equal(q.hit,p.clock)
 }
})
test('36.5 설정 기본값·범위·이전 저장 호환, 조작 방식별 후진 키',()=>{
 for(const touch of [true,false]){
  const o=opts(touch)
  assert(validPrefs(o));assert.equal(o.strength36,touch?85:65)
  const html=cameraOptions(o)
  for(const key of ['autoAim36','backstep36','strength36','switch36'])assert(html.includes('data-setting="'+key+'"'))
 }
 for(const v of [{autoAim36:0},{backstep36:'yes'},{switch36:null},{strength36:-1},{strength36:101},{strength36:NaN}])assert(!validPrefs(v))
 assert(validPrefs({controls30:'travel',assist32:25,keys:{}}))
 const d=road();assert(valid20('road35',copy(d)))
 const labels={KeyA:'공격',KeyS:'조사',KeyE:'장전'}
 for(const layout31 of ['standard','keyboard','legacy']){
  const o={layout31};initLayout(o,labels,true)
  assert.equal(remap31(o,labels,layout31==='standard'?'KeyS':'ArrowDown'),'ArrowDown')
  if(layout31!=='standard')assert.equal(remap31(o,labels,'KeyS'),'KeyS')
 }
})
test('36.6 전후 교대와 정지 반복, 전투 종료 뒤에도 후진이 반전되지 않는다',()=>{
 const d=road(),s={harbor23:d},c=travelCamera(opts()),yaw=d.yaw
 for(let i=0;i<70;i++)for(const z of [1,1,1,-1,-1,-1,0]){
  c.plan(s,0,z,i%3===1)
  c.advance(d)
  approx(d.yaw,yaw)
  assert.equal(c.retreat,z<0)
 }
})
test('36.6 조준을 직접 맡으면 발밑의 다른 대상에게 임의로 숙여 쏘지 않는다',()=>{
 const d=road(),q=threat(d,3,2,.13,{crawl35:220})
 assert.equal(tracker().update(d,opts()).e,q)
 wave23(d,0,0,false,{manual:true})
 assert.equal(q.hit,undefined)
 assert.equal(d.kit.clip[2],8)
})
test('36.6 휘두른 뒤 비켜선 적은 맞지 않으며, 공격 도중 저장한 값의 손상을 거부한다',()=>{
 const d=road(1),q=threat(d,1,1.42,.4)
 wave23(d,0,0,false,tracker().update(d,opts()))
 assert(valid20('road35',copy(d)))
 const broken=copy(d);broken.swing35.yaw36=7
 assert(!valid20('road35',broken))
 const far=at35(begin35+390,1.6)
 Object.assign(q,{x:far.x,z:far.z})
 for(let i=0;i<5;i++)coastTick(d,0,0,false,false,d.yaw,true)
 assert(!q.hit)
})
test('36.6 연사 중 죽은 대상 해제, 무기 교체로 사거리가 짧아지면 잠금 해제',()=>{
 const d=road(13),t=tracker(),o=opts(true)
 const a=threat(d,1,4,.25),b=threat(d,3,7,-.21)
 assert.equal(t.update(d,o,0,false,true).e,a)
 a.down=1
 assert.equal(t.update(d,o,0,false,true).e,b)
 d.kit.slot=1
 assert(!t.update(d,o))
 d.kit.slot=0
 const sight=t.update(d,o)
 assert.equal(sight.e,b)
 wave23(d,0,0,false,sight)
 assert.equal(d.waveYaw36,sight.yaw)
 const invalid=copy(d);invalid.waveYaw36='0'
 assert(!valid20('road35',invalid))
})

test('38.6 키보드·터치 각각 100회, 후진과 조준 사격을 동시에 해도 방향과 명중을 유지한다',()=>{
 for(const touch of [false,true])for(let i=0;i<100;i++){
  const d=road(2),o=opts(touch),t=tracker(),c=travelCamera(o),s={harbor23:d}
  const {yaw,x,z}=d,ammo=d.kit.clip[2]
  const e=threat(d,1,3.1+(i%10)*.08,(i%21-10)*.019)
  for(let n=0;n<4+i%5;n++){
   c.plan(s,0,-1,true,false,touch)
   coastTick(d,0,-retreatScale36(c,0,-1),false,false,c.basis,true)
   c.advance(d)
   approx(d.yaw,yaw)
  }
  const sight=t.update(d,o)
  assert.equal(sight?.e,e)
  wave23(d,0,0,true,sight)
  assert.equal(e.hit,d.clock)
  assert.equal(d.kit.clip[2],ammo-1)
  assert((x-d.x)*Math.sin(yaw)-(z-d.z)*Math.cos(yaw)>.1)
  approx(d.yaw,yaw)
 }
})

test('42.5 표적 유지 강도는 유효한 표적의 우선순위만 바꾸고 사망과 수동 시점은 즉시 해제한다',()=>{
 for(const keep of [0,1]){
  const d=road(),o=opts(),t=tracker(),a=threat(d,3,7,.17)
  const track=()=>t.update(d,o,0,false,false,1.78,false,keep)
  assert.equal(track()?.e,a)
  const b=threat(d,5,5.6,-.17)
  const chosen=keep?a:b
  assert.equal(track()?.e,chosen)
  chosen.down=1;assert.notEqual(track()?.e,chosen)
  t.manual(d);assert(!track())
 }
})
