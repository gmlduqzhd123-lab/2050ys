import test from 'node:test'
import assert from 'node:assert/strict'
import {newCoast,prepare25,coastTick,walkable,use23,action23,drive23,clear23,hull23,touchesHull27,item23,wave23,leave23,tow23} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {startRoad35} from '../src/route35.js'
import {at35,begin35,where35,clearance35,places35,gatePath35,gate35,right35} from '../src/street35.js'
import {rides35,stands35,added35,ride35,kind35,park35,siege35,flank35,aboard35,shake35,siren35,validRides35} from '../src/rides35.js'
import {variantName34} from '../src/fleet34.js'
import {trunks35} from '../src/items35.js'
import {valid20} from '../src/storage20.js'
import {trainer34} from '../src/trainer34.js'

const copy=d=>JSON.parse(JSON.stringify(d))
const field=(kind,s=begin35+300,u=1.6)=>{
 const d=startRoad35(prepare25(nightShift24(newCoast(),8))),q=at35(s,u);d.ready=0;d.clock=210
 d.foes.forEach((e,i)=>{for(const k of ['hide35','target'])delete e[k];const far=at35(begin35+1500+i*6,0);Object.assign(e,{x:far.x,z:far.z,down:0,stun:0})})
 for(const [i,k] of [[1,900],[2,930]]){const far=at35(begin35+k,1.6);Object.assign(d.cars[i],{x:far.x,z:far.z,yaw:far.yaw,locked:false})}
 Object.assign(d,{x:q.x,z:q.z,yaw:q.yaw});delete d.field25.pack.armor
 if(kind){const v=d.cars[0];if(kind!=='mini')v.model34=kind;Object.assign(v,{x:q.x,z:q.z,yaw:q.yaw,v:0,locked:false,flat:false});d.seat=0}
 return d
}
const near=(d,k,side,along=0,more={})=>{const v=d.cars[0],q=ride35(v,0),u=side*(q.radius+.5);return Object.assign(d.foes[k],{x:v.x+Math.cos(v.yaw)*u+Math.sin(v.yaw)*along,z:v.z+Math.sin(v.yaw)*u-Math.cos(v.yaw)*along,notice:0,target:{x:v.x,z:v.z,until:1e6},...more})}
const kinds=Object.keys(rides35)

test('35 탈것 열한 가지는 이름과 크기가 서로 다르고 길에서 모두 만난다',()=>{
 assert.equal(kinds.length,11);assert.equal(new Set(kinds.map(k=>rides35[k].name)).size,11)
 for(const k of kinds){assert(stands35.some(q=>q.kind===k),k);assert.equal(variantName34({model34:k},'경차'),rides35[k].name)}
 for(const [i,q] of stands35.entries()){
  if(i)assert(q.s-stands35[i-1].s>90&&q.kind!==stands35[i-1].kind)
  const d=field();Object.assign(d.cars[0],{x:q.x,z:q.z,yaw:q.yaw,model34:q.kind});assert(clear23(d,0,q.x,q.z,q.yaw),q.kind+' '+q.s)
  assert(valid20('road35',copy(d)))
 }
 for(const k of kinds){
  const v={x:0,z:0,yaw:0,model34:k},q=rides35[k],far=Math.max(...hull23(v,0).map(c=>Math.abs(c.z)+c.r));assert(Math.abs(far-q.half)<1e-9,k)
  for(let z=-q.half+.1;z<q.half-.08;z+=.2)assert(touchesHull27(q.radius*.25,z,v,0,0),k+' 차체에 빈틈 '+z)
 }
})
test('35 탈것마다 속도와 멈추는 거리, 도는 폭, 연료가 다르다',()=>{
 const run=kind=>{
  const d=field(kind,places35.bend+240,0);let top=0;const v=d.cars[0],a={x:v.x,z:v.z}
  for(let t=0;t<330;t++){const w=where35(v.x,v.z),p=at35(w.s+14,0);let e=Math.atan2(p.x-v.x,v.z-p.z)-v.yaw;e=Math.atan2(Math.sin(e),Math.cos(e));drive23(d,1,Math.max(-1,Math.min(1,e*2.5)),false,false);top=Math.max(top,v.v)}
  const fuel=v.fuel,s=where35(v.x,v.z).s;for(let t=0;t<150&&Math.abs(v.v)>.05;t++)drive23(d,0,0,true,false)
  return {top,fuel,stop:where35(v.x,v.z).s-s}
 }
 const all=Object.fromEntries(kinds.map(k=>[k,run(k)]))
 for(const k of kinds)assert(all[k].top>rides35[k].top*.8&&all[k].top<=rides35[k].top+.01,k+' '+all[k].top)
 assert(all.police.top>all.taxi.top&&all.taxi.top>all.bus.top&&all.bus.top>all.cycle.top&&all.cycle.top>all.kick.top)
 assert.equal(all.cycle.fuel,100);assert(all.kick.fuel<100&&all.bus.fuel<all.moto.fuel)
 for(const k of kinds)assert(all[k].stop<16,k+' 멈춘 거리 '+all[k].stop)
})
test('35 자전거는 연료 없이 가고 킥보드는 예비 배터리로 채우며 차마다 짐칸이 다르다',()=>{
 const d=field('cycle');d.cars[0].fuel=0;for(let t=0;t<60;t++)drive23(d,1,0,false,false);assert(d.cars[0].v>4)
 const k=field('kick');k.cars[0].fuel=0;for(let t=0;t<30;t++)drive23(k,1,0,false,false);assert(k.cars[0].v<.1)
 k.cars[0].v=0;k.items.fuel=1;k.items.battery=1;item23(k,'fuel');assert.equal(k.items.battery,0);assert.equal(k.items.fuel,1);assert(k.cars[0].fuel>0)
 const c=field('cycle');c.items.fuel=1;c.cars[0].fuel=50;assert.equal(item23(c,'fuel'),'');assert.equal(c.items.fuel,1)
 for(const kind of ['cycle','kick'])assert.equal(rides35[kind].load,0);assert.equal(rides35.bus.load,5)
})
test('35 처음 탄 배달 오토바이, 택시, 경찰차, 버스에는 물건이 실려 있고 한 번만 준다',()=>{
 for(const [kind,[,box]] of Object.entries(aboard35)){
  const d=field(kind);d.seat=-1;d.road33.cars35=trunks35.map((_,i)=>i);const v=d.cars[0],p=at35(begin35+300,1.6-rides35[kind].radius-.7);d.x=p.x;d.z=p.z
  const amount=k=>k==='med'?d.run24.med:k==='ammo'?d.kit.reserve[2]:d.field25.pack[k]||0,was=Object.keys(box).map(amount)
  const say=use23(d);assert.equal(d.seat,0,kind);assert.match(say,/에서/);assert(v.treated34&&v.used35)
  Object.keys(box).forEach((k,i)=>assert(amount(k)>was[i],kind+' '+k));assert(valid20('road35',copy(d)))
  const got=Object.keys(box).map(amount);assert(leave23(d)||d.seat===-1);d.x=p.x;d.z=p.z;assert.doesNotMatch(use23(d),/에서/);assert.deepEqual(Object.keys(box).map(amount),got)
 }
})
test('35 지나온 탈것은 앞쪽 빈자리에 다른 종류로 서고 짐을 실은 차는 그대로다',()=>{
 const d=field(),seen=new Set()
 for(let s=begin35+20;s<places35.gate-30;s+=3){
  const q=at35(s,0);d.x=q.x;d.z=q.z;d.clock+=30;const was=d.cars.slice(0,3).map(v=>({x:v.x,z:v.z}));park35(d,clear23)
  for(const [i,v] of d.cars.slice(0,3).entries()){
   if(v.x!==was[i].x){assert(Math.hypot(v.x-d.x,v.z-d.z)>95,'눈앞에 나타난 차');assert(clear23(d,i,v.x,v.z,v.yaw))}
   if(where35(v.x,v.z).s>s)seen.add(kind35(v,i))
  }
  assert.equal(new Set(d.cars.slice(0,3).map(kind35)).size,3,'같은 탈것 두 대');if(s%60<3)assert(valid20('road35',copy(d)))
 }
 assert(seen.size>=10,'만난 종류 '+[...seen])
 const c=field('taxi');c.seat=-1;Object.assign(c.cars[0],{cargo:2});const far=at35(begin35+900,0);c.x=far.x;c.z=far.z;c.clock=240;park35(c,clear23)
 assert.equal(c.cars[0].model34,'taxi');assert.equal(c.cars[0].cargo,2);assert(where35(c.cars[0].x,c.cars[0].z).s>begin35+1000)
 // 방금 내린 차는 가까운 동안 사라지지 않는다.
 const u=field('moto');u.seat=-1;u.cars[0].used35=true;const p=at35(begin35+500,0);u.x=p.x;u.z=p.z;u.clock=240;const x=u.cars[0].x;park35(u,clear23);assert.equal(u.cars[0].x,x)
})
test('35 멈춘 차는 감염자가 두드려 차체가 상하고 두 바퀴 탈것은 탄 사람이 다친다',()=>{
 const hit=(kind,easy=false,ticks=240,go={})=>{const d=field(kind);d.run24.health=100;for(const [k,s] of [[0,1],[2,-1]])near(d,k,s);for(let t=0;t<ticks;t++){for(const k of [0,2])near(d,k,k?-1:1);if(go.v)d.cars[0].v=go.v;d.clock++;const b=siege35(d,()=>true,easy);if(b)d.run24.health-=b.harm}return {hp:100-d.cars[0].hp,me:100-d.run24.health,d}}
 const car=hit('mini'),bus=hit('bus'),moto=hit('moto'),kid=hit('mini',true)
 assert(car.hp>15&&car.me===0);assert(bus.hp>0&&bus.hp<car.hp*.6);assert(kid.hp<car.hp*.6);assert(moto.me>30&&moto.hp===0)
 assert.equal(hit('mini',false,240,{v:9}).hp,0,'달리는 차는 두드리지 못한다')
 const d=field('mini');d.cars[0].hp=0;d.run24.health=100;d.easy=false
 for(let t=0;t<400&&d.run24.health>90;t++){near(d,0,1);coastTick(d,0,0,false,false,d.yaw)}
 assert(d.run24.health<=94,'부서진 차 안은 안전하지 않다');assert(valid20('road35',copy(d)))
})
test('35 매달린 감염자는 차를 늦추고 핸들을 꺾거나 급히 멈추면 떨어진다',()=>{
 const grab=(kind='taxi',v=5)=>{const d=field(kind);d.cars[0].v=v;near(d,1,1);d.clock++;siege35(d,()=>true);assert(d.cling35&&d.foes[1].cling35);return d}
 const d=grab();assert(valid20('road35',copy(d)));const bad=copy(d);bad.cling35.by=9;assert(!valid20('road35',bad));const lost=prepare25(copy(d));assert(!lost.cling35&&!lost.foes[1].cling35)
 let t=0;for(;t<400&&d.cling35;t++){d.clock++;d.cars[0].v=5;d.cars[0].steer=1;siege35(d,()=>true)}
 assert(t>=shake35[0]&&t<60,'떨치는 틱 '+t);assert(d.foes[1].down||d.foes[1].stun>d.clock);assert(!d.foes[1].cling35)
 const b=grab();for(t=0;t<200&&b.cling35;t++){b.clock++;b.cars[0].v=Math.max(0,5-t*.4);b.cars[0].brake=true;siege35(b,()=>true)}assert(t<14,'급히 멈춤')
 const w=grab(),side=at35(begin35+300,right35(begin35+300)-ride35(w.cars[0],0).radius-.3);Object.assign(w.cars[0],{x:side.x,z:side.z,yaw:side.yaw});for(t=0;t<30&&w.cling35;t++){w.clock++;w.cars[0].v=5;siege35(w,()=>true)}assert(t<12&&w.foes[1].down,'벽에 스침')
 const n=grab(),hp=n.cars[0].hp;for(t=0;t<200;t++){n.clock++;n.cars[0].v=5;n.cars[0].steer=0;siege35(n,()=>true)}assert(n.cling35&&n.cars[0].hp<hp)
 // 매달린 무게로 최고 속도가 준다.
 const top=c=>{const d=field('taxi',places35.bend+240,0);if(c){d.cling35={by:1,car:0,side:1,along:0,at:210,shake:0};d.foes[1].cling35=true}for(let i=0;i<140;i++)drive23(d,1,0,false,false);return d.cars[0].v}
 assert(top(true)<top(false)*.9)
 // 내리면 떨어지고 비틀거린다.
 const e=grab('taxi',0.7);e.cars[0].v=0;leave23(e);assert.equal(e.seat,-1);assert(!e.cling35&&!e.foes[1].cling35&&e.foes[1].stun>e.clock)
})
test('35 감염자에 둘러싸여도 문을 밀치고 내릴 수 있다',()=>{
 for(const kind of ['mini','bus','kick']){
  const d=field(kind),v=d.cars[0];d.foes.forEach((e,i)=>{const a=i*Math.PI/4;Object.assign(e,{x:v.x+2*Math.sin(a),z:v.z-2*Math.cos(a)})})
  leave23(d);assert.equal(d.seat,-1,kind);assert(walkable(d,d.x,d.z));assert(d.foes.filter(e=>Math.hypot(e.x-d.x,e.z-d.z)<1.9).every(e=>e.stun>d.clock))
 }
})
test('35 경찰차 사이렌은 20초 동안 감염자를 차로 끌어모은다',()=>{
 const d=field('police'),v=d.cars[0];assert.match(wave23(d),/사이렌 켬/);assert.equal(v.siren35,d.clock+siren35);assert(valid20('road35',copy(d)))
 assert.match(wave23(d),/끔/);assert.equal(v.siren35,undefined);wave23(d);leave23(d);const away=at35(begin35+330,1.6);d.x=away.x;d.z=away.z
 const e=near(d,0,1,-14);delete e.target;const was=Math.hypot(e.x-v.x,e.z-v.z);for(let t=0;t<150;t++){Object.assign(d,{x:away.x,z:away.z});coastTick(d,0,0,false,false,d.yaw)}
 assert(Math.hypot(e.x-v.x,e.z-v.z)<was-4);while(d.clock<210+siren35+5)coastTick(d,0,0,false,false,d.yaw);assert.equal(v.siren35,undefined);assert(valid20('road35',copy(d)))
 const m=field('mini');assert.equal(m.cars[0].siren35,undefined);wave23(m);assert.equal(m.cars[0].siren35,undefined)
})
test('35 다른 임무의 기록에는 새 탈것이 들어가지 못한다',()=>{
 const d=prepare25(nightShift24(newCoast(),8));assert(valid20('handover24',copy(d)));for(const k of added35){const bad=copy(d);bad.cars[0].model34=k;assert(!valid20('handover24',bad),k)}
 const r=field();for(const [k,v] of [['model34','tank'],['siren35',300],['used35',1],['cargo',6]]){const bad=copy(r);bad.cars[1][k]=v;assert(!valid20('road35',bad),k)}
 const sea=copy(r);sea.cars[3].model34='taxi';assert(!valid20('road35',sea));assert(validRides35(r))
})
test('35 자전거와 킥보드는 교문을 지나고 큰 차는 못 지난다',()=>{
 const G=gatePath35.road
 const pass=kind=>{const d=field(kind);for(let u=-3.4;u<3.4;u+=.1){let ok=true;for(let t=gate35-6;t<gate35+4&&ok;t+=.2){const q=G.at(t,u);ok=clear23(d,0,q.x,q.z,q.yaw)}if(ok)return true}return false}
 for(const k of ['cycle','kick','moto','bike'])assert(pass(k),k);for(const k of ['mini','taxi','police','bus'])assert(!pass(k),k)
})
test('35 세워 둔 탈것 옆에 멈추면 한 번에 갈아타고 타던 차는 그 자리에 남는다',()=>{
 for(const [from,to] of [['mini','cycle'],['cycle','taxi'],['moto','bus'],['bus','kick'],['taxi','police']]){
  const d=field(from),v=d.cars[0],q=at35(begin35+300,1.6+rides35[from].radius+rides35[to].radius+1.3)
  Object.assign(d.cars[2],{x:q.x,z:q.z,yaw:q.yaw,model34:to,locked:false,flat:false,v:0});delete d.cars[2].used35;assert(valid20('road35',copy(d)),from+' '+to)
  const at={x:v.x,z:v.z};assert.equal(action23(d)[0],'swap35',from+' '+to);assert.match(action23(d)[1],new RegExp(rides35[to].name+'로 갈아타기'))
  const msg=use23(d);assert.equal(d.seat,2,msg);assert.match(msg,new RegExp(rides35[to].name));assert(v.x===at.x&&v.z===at.z&&v.used35!==false);assert(valid20('road35',copy(d)))
  // 타던 차로 되돌아가라고 권하지 않는다.
  v.used35=true;assert.equal(action23(d)[0],'exit')
 }
 const d=field('mini'),q=at35(begin35+300,4.4);Object.assign(d.cars[2],{x:q.x,z:q.z,yaw:q.yaw,model34:'cycle',locked:false,flat:false})
 d.cars[0].v=3;assert.notEqual(action23(d)[0],'swap35');d.cars[0].v=0;d.cars[2].used35=true;assert.equal(action23(d)[0],'exit')
})
// 실제 한 틱을 그대로 돌리며 길 가운데를 똑바로 달린다.
const cruise=(d,speed,n,each=()=>{})=>{
 for(let t=0;t<n;t++){
  const v=d.cars[0],s=where35(v.x,v.z).s,to=at35(s+6,0),turn=Math.atan2(Math.sin(Math.atan2(to.x-v.x,v.z-to.z)-v.yaw),Math.cos(Math.atan2(to.x-v.x,v.z-to.z)-v.yaw))
  coastTick(d,Math.max(-1,Math.min(1,turn*1.5)),v.v<speed?1:0,false,false,d.yaw);if(each(t)===false)break
 }
 return d
}
const held=(kind,v)=>{const d=field(kind,places35.bend+240,0);d.run24.health=100;d.cars[0].v=v;near(d,1,1);cruise(d,v,3);assert(d.cling35,kind+'에 매달리지 않음');return d}
test('35 달리는 차에 매달린 감염자는 타고 있는 차에 닿았다고 떨어지지 않는다',()=>{
 for(const kind of kinds){
  const speed=kind==='kick'||kind==='cycle'?4:5,d=held(kind,speed),v=d.cars[0],hp=v.hp;let n=0
  cruise(d,speed,100,()=>{if(!d.cling35)return false;n++})
  assert(n>90,kind+' '+n+'틱 만에 떨어짐');assert(ride35(v,0).open?d.run24.health<100:v.hp<hp,kind+' 피해 없음')
 }
})
test('35 매달린 감염자는 달리다 한 번 끝까지 멈추면 떨어지고 멈춰 있으면 안내가 바뀐다',()=>{
 const plan={path:[{x:0,z:0},{x:1,z:1}],s:0,theta:0,arrow:'↑',title:''}
 for(const kind of ['mini','taxi','moto','bike','bus','cycle'])for(const speed of [4,5.5]){
  const d=held(kind,speed);for(let t=0;t<120&&d.cling35;t++)coastTick(d,0,0,true,false,d.yaw)
  assert(!d.cling35,kind+' '+speed+' m/s에서 멈춰도 그대로 매달림')
 }
 const d=held('moto',4),say=touch=>trainer34()(d,plan,{guide34:'standard'},touch,false,'exit','').text
 assert.match(say(true),/꺾거나 제동/);d.cars[0].v=0;assert.match(say(true),/내려서 떨치세요/);assert.match(say(false),/내려서 떨치세요/)
 delete d.cling35;delete d.foes[1].cling35;d.bang35=d.clock;d.cars[0].fuel=0
 assert.match(say(true),/연료를 보충/,'연료가 없으면 속도를 내라고 하지 않는다')
})
test('35 감염자가 매달린 채 경유지로 돌아가도 기록이 남고 감염자는 다시 움직인다',()=>{
 const d=held('mini',1.2);tow23(d)
 assert.equal(d.seat,-1);assert(!d.cling35&&!d.foes.some(e=>e.cling35));assert(valid20('road35',copy(d)))
})
test('35 사이렌을 켜도 차에 닿은 감염자는 두드린다',()=>{
 const loss=siren=>{
  const d=field('police'),v=d.cars[0];d.run24.health=100
  ;[[0,1,-1],[1,1,1],[2,-1,-1],[3,-1,1]].forEach(([k,side,along])=>near(d,k,side,along))
  if(siren)wave23(d);for(let t=0;t<300;t++)coastTick(d,0,0,false,false,d.yaw)
  return 100-v.hp
 }
 const quiet=loss(false),loud=loss(true);assert(quiet>20&&loud>quiet*.6,quiet+' / '+loud)
})
test('35 예전 기록에서 타고 있던 차로 되돌아 갈아타라고 하지 않는다',()=>{
 const d=field('mini');delete d.cars[0].used35;const g=prepare25(copy(d));assert.equal(g.cars[0].used35,true)
 const e=field('mini');delete e.cars[0].used35;leave23(e);assert.equal(e.cars[0].used35,true)
})
