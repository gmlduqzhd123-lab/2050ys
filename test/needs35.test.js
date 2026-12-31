import test from 'node:test'
import assert from 'node:assert/strict'
import {begin35,at35,supplies35,stops35,blocks35,places35,jams35At} from '../src/street35.js'
import {startRoad35} from '../src/route35.js'
import {startRoad33,collect33} from '../src/route33.js'
import {newCoast,prepare25,coastTick,walkable} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {arms24} from '../src/arsenal24.js'
import {valid20} from '../src/storage20.js'
import {arm35,drop35,give35} from '../src/items35.js'
import {spots35} from '../src/spots35.js'
import {ride35} from '../src/rides35.js'
import {roadPanel33,result35} from '../src/roadPanels33.js'
import {button} from '../src/panels.js'
import {lines35,crewTick35,crew35} from '../src/ending35.js'
import {rounds35,full35,bag35Max,relief35Max,price35,load35,save35,store35,take35,tell35,dry35,hurt35,depot35,lack35,offer35,trade35,steps35,step35,thanks35,validNeeds35} from '../src/needs35.js'

const copy=d=>JSON.parse(JSON.stringify(d)),good=d=>assert(valid20('road35',copy(d)))
const field=(s=begin35+300,u=1.6)=>{
 const d=startRoad35(prepare25(nightShift24(newCoast(),8))),q=at35(s,u);Object.assign(d,{x:q.x,z:q.z,yaw:q.yaw,ready:0,clock:300})
 d.foes.forEach((e,i)=>{for(const k of ['hide35','target'])delete e[k];const far=at35(begin35+1600+i*6,0);Object.assign(e,{x:far.x,z:far.z,down:0,stun:0})})
 return d
}
const arrived=n=>{const d=field(places35.gate-30);Object.assign(d.road33,{arrived:true,stage:15,arrive35:200,cast35:250,inside:{v:1,power:true,sheet:true,cast:true,seen:[],taken:[]}});if(n)d.road33.relief35=n;return d}
const tick=(d,n=1)=>{let last='';for(let i=0;i<n;i++)last=coastTick(d,0,0,false,false,d.yaw)||last;return last}
const guns=[2,3,5,11,12,13,14],parked=blocks35.find(q=>q.kind==='van')

test('35 탄약 한 묶음은 한 총에만 들어가고 탄창 두세 개에서 멈춘다',()=>{
 for(const i of guns){assert(rounds35[i]>=1&&full35[i]>=rounds35[i]*1.5&&full35[i]<=rounds35[i]*3,arms24[i].name)}
 const d=field();for(const i of guns.slice(1))arm35(d,i)
 d.kit.reserve=d.kit.reserve.map(()=>0);d.kit.slot=13
 assert.deepEqual(load35(d,1),{over:0,text:'기관단총 탄약 20'});assert.equal(d.kit.reserve.reduce((a,b)=>a+b),20)
 // 들고 있는 총이 조금 차면 가장 빈 총으로 넘어가고, 모두 차면 묶음이 남는다.
 for(let k=0;k<40;k++)load35(d,1);for(const i of guns)assert(d.kit.reserve[i]>full35[i]-rounds35[i]/2&&d.kit.reserve[i]<=full35[i],arms24[i].name)
 const was=[...d.kit.reserve];assert.deepEqual(load35(d,3),{over:3,text:''});assert.deepEqual(d.kit.reserve,was);good(d)
 // 총이 권총뿐이면 다른 총의 탄약은 생기지 않는다.
 const c=field();c.kit.reserve=c.kit.reserve.map(()=>0);for(let k=0;k<9;k++)load35(c,1);assert.equal(c.kit.reserve.reduce((a,b)=>a+b),full35[2])
})
test('35 새 총은 꽉 찬 탄창과 여분 하나로 나오고 이미 가진 총이면 탄약이나 구호품이 된다',()=>{
 for(const i of guns.slice(1)){
  const d=field(),text=arm35(d,i);assert.match(text,/새 무기/);assert.equal(d.kit.clip[i],arms24[i].cap);assert.equal(d.kit.reserve[i],rounds35[i])
  arm35(d,i);arm35(d,i);assert(d.kit.reserve[i]<=full35[i]);for(let k=0;k<3;k++)arm35(d,i);assert(d.road33.relief35>=4);good(d)
 }
})
test('35 가방에 다 담지 못한 아이템은 빠짐없이 구호품으로 센다',()=>{
 for(const [key,max] of Object.entries(bag35Max)){
  const d=field(),bag=key in d.items?d.items:key in d.run24?d.run24:d.field25.pack;bag[key]=max-1
  assert(store35(d,key,3).length>0,key);assert.equal(bag[key],max);assert.equal(d.road33.relief35,2);assert.equal(give35(d,key),'');assert.equal(d.road33.relief35,3);good(d)
 }
 const d=field();d.items.repair=4;d.items.fuel=4
 const got=take35(d,{repair:1,fuel:1,med:1});assert.deepEqual(got.slice(1),['구호품 2 · 바꿔 쓰거나 학교에 전하세요']);assert.equal(take35(d,{repair:1}).at(-1),'구호품 1','쓰임은 처음 한 번만 알린다')
 assert.equal(save35(d,relief35Max*2),relief35Max-3);assert.equal(d.road33.relief35,relief35Max);assert.deepEqual(take35(d,{repair:1}),[]);assert.equal(tell35([]),'');good(d)
})
test('35 예전 기록의 탄약 200발과 물건 스무 개는 줄지 않는다',()=>{
 const d=field();for(const i of guns.slice(1))arm35(d,i)
 d.kit.reserve=d.kit.reserve.map((n,i)=>arms24[i].cap?200:0);Object.assign(d.items,{fuel:29,repair:12,battery:9});Object.assign(d.run24,{med:5,food:5,lure:5});for(const k of ['aid','can','water','armor','fire','cell'])d.field25.pack[k]=9;d.field25.pack.scope=4
 good(d);const from={x:d.x,z:d.z},was=copy({r:d.kit.reserve,i:d.items,m:[d.run24.med,d.run24.food,d.run24.lure],p:d.field25.pack})
 for(const [i,q] of supplies35.entries()){Object.assign(d,{x:q.x+.9,z:q.z});if(!walkable(d,d.x,d.z))Object.assign(d,{x:q.x,z:q.z});collect33(d,i)}
 d.kit.reserve.forEach((n,i)=>assert(n>=was.r[i]));for(const k in was.i)assert(d.items[k]>=was.i[k],k);assert.deepEqual([d.run24.med,d.run24.food,d.run24.lure],was.m);for(const k in was.p)assert(d.field25.pack[k]>=was.p[k],k)
 assert(d.road33.relief35>40&&d.road33.relief35<=relief35Max);Object.assign(d,from);good(d)
})
test('35 보급함은 가방이 꽉 차도 가득 찼다는 말로 끝나지 않고 안내는 한 줄에 들어간다',()=>{
 for(const full of [false,true]){
  const d=field();if(full){for(const i of guns)if(i!==2)arm35(d,i);d.kit.reserve=[...arms24].map((w,i)=>full35[i]||0);for(const [k,n] of Object.entries(bag35Max)){if(k in d.items)d.items[k]=n;else if(k in d.run24)d.run24[k]=n;else d.field25.pack[k]=n}}
  for(const [i,q] of supplies35.entries()){
   Object.assign(d,{x:q.x+.9,z:q.z});if(!walkable(d,d.x,d.z))Object.assign(d,{x:q.x,z:q.z})
   const text=collect33(d,i);assert(text.includes(' · ')&&!/가득|undefined|NaN/.test(text),text);assert(text.length<46,text);if(full)assert.match(text,/구호품 \d/)
  }
 }
 assert.equal(tell35(['가','나','다','라']),'가 · 나 · 다 등');assert.equal(tell35(['가','나','다','구호품 3']),'가 · 나 등 · 구호품 3');assert.equal(tell35(['구호품 1']),'구호품 1');assert.equal(tell35([]),'')
})
test('35 쓰러진 감염자는 총이 비면 탄약을, 다쳤는데 약이 없으면 붕대를 떨어뜨린다',()=>{
 const run=set=>{
  const d=field();set(d);const keys=[];for(let i=0;i<96;i++){d.clock++;const n=d.road33.drops35?.length||0;drop35(d,{x:d.x+30+i,z:d.z},i%8);if((d.road33.drops35?.length||0)>n)keys.push(d.road33.drops35.pop().key)}
  return keys
 }
 const share=(l,k)=>l.filter(q=>q===k).length/l.length
 const rich=d=>{d.kit.clip[2]=9;d.kit.reserve[2]=27;d.run24.health=100},empty=d=>{d.kit.clip[2]=0;d.kit.reserve[2]=0},weak=d=>{rich(d);d.run24.health=30;d.run24.med=d.run24.food=0;d.field25.pack={}}
 assert(run(rich).length>10);assert.deepEqual(run(rich),run(rich),'같은 상태면 같은 것');assert.deepEqual(run(empty),run(empty))
 assert(share(run(rich),'ammo')<.6);assert.equal(share(run(empty),'ammo'),1);assert.equal(share(run(weak),'med'),1);assert.equal(run(empty).length,run(rich).length,'나오는 횟수는 그대로')
 const both=run(d=>{weak(d);empty(d)});assert(share(both,'med')>.2&&share(both,'ammo')>.2)
 const d=field();empty(d);assert(dry35(d));d.kit.reserve[2]=9;assert(!dry35(d));d.run24.health=40;d.run24.med=1;assert(!hurt35(d));d.run24.med=0;d.run24.food=0;d.field25.pack={};assert(hurt35(d))
 // 몸에 지녔던 탄약은 반 묶음이고, 꽉 찼으면 구호품이 된다.
 tick(d);empty(d);d.road33.drops35=[{x:d.x,z:d.z,key:'ammo'}];assert.match(tick(d),/권총 탄약 5 주움/);assert.equal(d.kit.reserve[2],5);d.kit.reserve[2]=27;d.road33.drops35=[{x:d.x,z:d.z,key:'ammo'}];assert.match(tick(d),/구호품 1/);assert.equal(d.road33.drops35.length,0);good(d)
})
test('35 구호품은 차 안이나 차 옆, 경유지에서만 모자란 것으로 바꾼다',()=>{
 const far=d=>{const q=at35(begin35+300,1.6);for(const v of d.cars.slice(0,3))Object.assign(v,at35(begin35+900,1.6),{v:0});Object.assign(d,{x:q.x,z:q.z});return d}
 let s=begin35+120;const lonely=()=>{const d=far(field());for(;depot35(d);s+=11)Object.assign(d,at35(s,-1.6));return d}
 const d=lonely();d.road33.relief35=12;d.kit.reserve[2]=0;d.kit.clip[2]=2;assert(!offer35(d).ok);assert.equal(trade35(d),'');assert.equal(d.road33.relief35,12)
 // 차 옆
 Object.assign(d.cars[0],{x:d.x+ride35(d.cars[0],0).half+1,z:d.z});let q=offer35(d);assert(q.ok);assert.equal(q.gain,'권총 탄약 18발')
 const say=trade35(d);assert.equal(say,'구호품 5개를 사용해 권총 탄약 18발을 채웠습니다');assert.equal(d.kit.reserve[2],18);assert.equal(d.road33.relief35,12-price35)
 // 알려 준 만큼만, 가득 찰 때까지만 채운다.
 d.kit.reserve[2]=17;d.run24.med=4;d.items.repair=4;q=offer35(d);assert.equal(q.gain,'권총 탄약 10발');trade35(d);assert.equal(d.kit.reserve[2],27);assert.equal(offer35(d).lack,null);d.road33.relief35=50;assert.equal(trade35(d),'');assert.equal(d.road33.relief35,50)
 // 경유지와 세워진 승합차
 for(const [,at] of stops35){const c=far(field());Object.assign(c,at35(at,1.6));assert(depot35(c),'경유지 '+at)}
 const v=far(field());Object.assign(v,{x:parked.x+parked.w+.8,z:parked.z});assert(depot35(v));
 // 달리는 차 안에서는 안 되고 멈추면 된다. 도착한 뒤에는 바꿀 수 없다.
 const c=field();c.seat=0;c.cars[0].v=6;assert(!depot35(c));c.cars[0].v=0;assert(depot35(c));c.road33.arrived=true;c.road33.relief35=9;assert(!depot35(c));assert.equal(offer35(c),null);assert.equal(trade35(c),'')
 // 차 안에서 바꾼 기록도 이어진다.
 const g=field();g.road33.relief35=9;good(g);Object.assign(g,at35(stops35[2][1],1.6));assert(offer35(g).ok);for(const s of jams35At.slice(1)){Object.assign(g,at35(s,1.2));assert(offer35(g).ok,'길을 막은 차 옆 '+s)}Object.assign(g,at35(stops35[2][1],1.6));const from=at35(begin35+300,1.6);assert(trade35(g));Object.assign(g,from);good(g)
 // 다섯 개가 되지 않으면 바꿀 수 없다.
 const e=field();e.seat=0;e.cars[0].v=0;e.road33.relief35=price35-1;assert(!offer35(e).ok);assert.equal(trade35(e),'')
})
test('35 바꿀 것은 급한 것부터 고른다',()=>{
 const d=field();d.seat=0;Object.assign(d.cars[0],{v:0,hp:100});d.kit.reserve[2]=27;d.run24.med=4;d.items.repair=4;assert.equal(lack35(d),null)
 d.items.repair=1;assert.deepEqual(lack35(d),['repair']);d.run24.med=2;assert.deepEqual(lack35(d),['med']);d.kit.reserve[2]=15;assert.deepEqual(lack35(d),['ammo',2]);d.run24.med=0;assert.deepEqual(lack35(d),['med']);d.kit.reserve[2]=3;d.kit.clip[2]=0;assert.deepEqual(lack35(d),['ammo',2])
 d.run24.health=40;d.run24.food=0;d.field25.pack={};assert.deepEqual(lack35(d),['med']);d.items.repair=0;d.cars[0].hp=30;assert.deepEqual(lack35(d),['repair'])
 // 근접 무기를 들었으면 가장 빈 총의 탄약을 준다.
 const c=field();arm35(c,13);c.kit.reserve[13]=0;c.kit.clip[13]=0;c.kit.reserve[2]=27;c.kit.slot=0;c.run24.med=4;assert.deepEqual(lack35(c),['ammo',13])
})
test('35 가방 화면은 구호품과 쓰임을 한 줄로 알리고 바꿀 수 있을 때만 단추가 하나 붙는다',()=>{
 const show=(d,tab)=>roadPanel33(d,button,false,{},true,tab),n=t=>(t.match(/data-action="trade35"/g)||[]).length
 const d=field();for(const v of d.cars.slice(0,3))Object.assign(v,at35(begin35+900,1.6))
 for(let s=begin35+120;depot35(d);s+=11)Object.assign(d,at35(s,-1.6))
 assert(!/구호품 \d/.test(show(d,0)));assert.match(show(d,3),/담지 못한 아이템은 학교에 전할 <b>구호품/)
 d.road33.relief35=3;for(const tab of [0,1,2,3]){assert.match(show(d,tab),/구호품 3<\/b> · 학교에 전할 아이템.*5개가 되면/);assert.equal(n(show(d,tab)),0)}
 d.road33.relief35=9;assert.match(show(d,0),/차 옆이나 경유지에서 5개로/);assert.equal(n(show(d,0)),0)
 d.seat=0;d.cars[0].v=0;const seat=show(d,0);assert.equal(n(seat),1);assert.match(seat,/구호품 5개 → .*지금 9개 · 남으면 학교에/);assert.doesNotMatch(seat,/undefined|NaN/)
 d.seat=-1;Object.assign(d,at35(stops35[2][1],1.6));for(const tab of [0,1,2,3])assert.equal(n(show(d,tab)),1)
 // 다른 길의 가방에는 나오지 않는다.
 const old=startRoad33(prepare25(nightShift24(newCoast(),8)));assert.doesNotMatch(roadPanel33(old,button,false,{},true),/구호품/)
})
test('35 학교에 전한 구호품은 결과에 한 줄로 나오고 수에 따라 말과 인사가 달라진다',()=>{
 const none=arrived(0);assert(!lines35(none).some(q=>q[0]==='gift'));assert.equal(thanks35(none),'');assert.doesNotMatch(result35(none),/구호품/)
 const seen=new Set();for(const [i,n] of steps35.entries()){const d=arrived(n);assert.equal(step35(d),i+1);assert.equal(step35(arrived(n-1)),i);assert(result35(d).includes(thanks35(d)));assert(result35(d).includes(n+'개'));seen.add(thanks35(d));good(d);assert(result35(d).indexOf('구조 방송을 보내세요')<result35(d).indexOf(thanks35(d)),'할 일이 먼저')}
 assert.equal(seen.size,steps35.length);const early=field();early.road33.relief35=99;assert.equal(step35(early),0,'도착 전에는 아직 전하지 않았다')
 assert.deepEqual(lines35(arrived(23)).find(q=>q[0]==='gift'),['gift','전한 구호품','23개'])
 // 생존자의 인사
 const greet=n=>{const d=arrived(n);d.road33.cast35=d.clock-30*600;d.clock+=30*600;d.road33.cast35=300;const q=crew35[0];let say='';for(let t=0;t<40&&!say;t++){const at=q.way.at(-1);Object.assign(d,{x:at.x+.7,z:at.z});say=crewTick35(d)||'';d.clock++}return say}
 const plain=greet(0),rich=greet(steps35[1]);assert.match(plain,/생존자 · “/);assert.match(rich,/생존자 · “/);assert.notEqual(plain,rich)
})
test('35 구호품 수는 엄격히 확인하고 없는 기록은 그대로 받는다',()=>{
 const d=field();delete d.road33.relief35;good(d);for(const n of [0,1,relief35Max]){const c=copy(d);c.road33.relief35=n;assert(valid20('road35',c))}
 for(const n of [-1,1.5,relief35Max+1,'3',null,NaN,true,[]]){const c=copy(d);c.road33.relief35=n;assert(!valid20('road35',c),String(n))}
 assert(validNeeds35({}));const old=startRoad33(prepare25(nightShift24(newCoast(),8))),slot='road33';if(valid20(slot,copy(old))){const c=copy(old);c.road33.relief35=3;assert(!valid20(slot,c))}
})
test('35 뒤질 자리에 놓인 물건은 저마다 담을 수 있는 종류이고 양이 적다',()=>{
 for(const q of spots35)for(const [k,n] of Object.entries(q.goods||{})){assert(k==='ammo'||bag35Max[k],q.name+' '+k);assert(n>=1&&n<=2,q.name)}
})
