import test from 'node:test'
import assert from 'node:assert/strict'
import {begin35,at35,where35,clearance35,supplies35,kits35} from '../src/street35.js'
import {startRoad35} from '../src/route35.js'
import {startRoad33,collect33} from '../src/route33.js'
import {newCoast,prepare25,coastTick,wave23,use23,action23,walkable,barrier27,validCoast} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {arms24,owned24,ready24,reload24,issue24} from '../src/arsenal24.js'
import {melee} from '../src/gear19.js'
import {contact35} from '../src/assault35.js'
import {consume25,names25} from '../src/scavenge25.js'
import {hear25} from '../src/tide25.js'
import {condition34,service34} from '../src/field34.js'
import {valid20} from '../src/storage20.js'
import {throws35,remedies35,zones35,crates35,box35,rack35,trunks35,trunk35,beside35,rummage35,alarmed35,give35,aim35,throw35,drop35,arm35,veiled35,quick35,turn35,choose35,stock35,settleItems35,spare35,heals35} from '../src/items35.js'

const copy=d=>JSON.parse(JSON.stringify(d))
const fresh=(luck=0)=>startRoad35(prepare25(nightShift24(newCoast(),8)),luck)
const clear=d=>d.foes.forEach((e,i)=>{for(const k of ['hide35','target'])delete e[k];const far=at35(begin35+900+i*6,0);Object.assign(e,{x:far.x,z:far.z,down:0,stun:0})})
const field=(luck=0)=>{
 const d=fresh(luck),q=at35(begin35+60,1.6)
 Object.assign(d,{x:q.x,z:q.z,yaw:q.yaw,ready:0,clock:200});clear(d);return d
}
const foe=(d,k,ahead,side=0,more={})=>{
 const e=d.foes[k],c=Math.cos(d.yaw),s=Math.sin(d.yaw)
 return Object.assign(e,{x:d.x+s*ahead+c*side,z:d.z-c*ahead+s*side,notice:d.clock-30,target:{x:d.x,z:d.z,until:d.clock+300},face:Math.atan2(-(s*ahead+c*side),-(c*ahead-s*side))},more)
}
const tick=(d,n=1,x=0,up=0)=>{let last='';for(let i=0;i<n;i++)last=coastTick(d,x,up,false,false)||last;return last}
const wall=d=>(x,z,y)=>barrier27(d,x,z,y)
const own=(d,slot)=>{arm35(d,slot);assert.match(ready24(d,slot),/장착/)}
const good=d=>{assert(validCoast(d),'기록이 올바르지 않다');assert(valid20('road35',copy(d)))}
// 차 옆 가운데 설 수 있는 자리에 세운다.
const beside=(d,i)=>{
 const q=trunks35[i],c=Math.cos(q.yaw),s=Math.sin(q.yaw)
 for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){
  const u=a*(q.w+.6),v=b*(q.h+.6),x=q.x+u*c-v*s,z=q.z+u*s+v*c
  if(walkable(d,x,z)){Object.assign(d,{x,z});return q}
 }
 assert.fail('설 자리가 없는 차')
}

test('35 새 게임은 장갑과 쇠파이프, 권총만 갖고 나머지는 길에서 찾는다',()=>{
 const d=fresh();good(d)
 assert.deepEqual(owned24(d),[0,1,2]);assert.equal(d.kit.slot,2);assert.equal(d.kit.clip.length,arms24.length)
 for(let i=3;i<arms24.length;i++)assert.equal(ready24(d,i),'')
 // 어느 판에서도 무기 열두 자루가 한 번씩 나온다.
 for(let luck=0;luck<4;luck++){
  const g=fresh(luck),all=[...supplies35.keys()].map(i=>rack35(g,'box',i)).concat([...trunks35.keys()].map(i=>rack35(g,'car',i))).filter(v=>v!==undefined)
  assert.deepEqual(all.sort((a,b)=>a-b),[3,4,5,6,7,8,9,10,11,12,13,14])
 }
 assert.notDeepEqual([3,8,14,18].map(i=>rack35(fresh(0),'box',i)),[3,8,14,18].map(i=>rack35(fresh(1),'box',i)))
})

test('35 예전 기록은 여섯 무기를 그대로 쓰고 칸만 늘어난다',()=>{
 const old=fresh();delete old.road33.own35;delete old.road33.luck35
 old.kit={slot:5,clip:[0,0,4,5,0,3],reserve:[0,0,18,5,0,5],reload:0};old.road33.condition=[100,80,70,100,60,90];good(old)
 const d=prepare25(copy(old));good(d)
 assert.deepEqual(owned24(d),[0,1,2,3,4,5]);assert.equal(d.kit.slot,5);assert.deepEqual(d.kit.clip.slice(0,6),old.kit.clip);assert.deepEqual(d.road33.condition.slice(0,6),old.road33.condition)
 assert.equal(d.kit.clip.length,arms24.length);assert.equal(d.road33.condition.length,arms24.length);assert.equal(ready24(d,7),'')
 // 상자에서 찾은 새 무기는 갖고 있던 여섯에 더해진다.
 const q=supplies35[3];for(let a=0;a<6.3;a+=.3)if(walkable(d,q.x+1.4*Math.cos(a),q.z+1.4*Math.sin(a))){Object.assign(d,{x:q.x+1.4*Math.cos(a),z:q.z+1.4*Math.sin(a)});break}
 assert.match(collect33(d,3),/경찰.*새 무기/);assert.equal(owned24(d).length,7);assert.deepEqual(owned24(d).slice(0,6),[0,1,2,3,4,5]);good(d)
 // 다른 임무는 여섯 칸 그대로다.
 for(const h of [startRoad33(prepare25(nightShift24(newCoast(),8))),prepare25(nightShift24(newCoast(),8))]){assert.equal(h.kit.clip.length,6);assert.deepEqual(owned24(h),[0,1,2,3,4,5]);assert(validCoast(h));h.road33&&(h.road33.own35=[0]);if(h.road33)assert(!validCoast(h))}
})

test('35 근접 무기는 모두 맞는 틱이 있고 저마다 다른 쓰임이 있다',()=>{
 for(const [i,w] of arms24.entries())if(i&&!w.cap){assert(melee(w.id));assert(contact35[w.id]>0&&contact35[w.id]<w.delay,w.name)}
 const hit=(slot,set)=>{const d=field();own(d,slot);const list=set(d);for(const e of list)e.stun=d.clock+99;wave23(d);tick(d,contact35[arms24[slot].id]);return [d,list]}
 // 방망이는 셋을 한꺼번에 밀어낸다.
 {const [d,list]=hit(6,d=>[foe(d,3,1.5),foe(d,4,1.45,.75),foe(d,6,1.45,-.75)]);assert(list.every(e=>e.hit),'셋 모두 맞아야 한다');good(d)}
 {const [,list]=hit(1,d=>[foe(d,3,1.5),foe(d,4,1.45,.75)]);assert(list[0].hit&&!list[1].hit)}
 // 충격봉은 오래 멈추게 하고 구조 도끼는 한 번에 쓰러뜨린다.
 {const [d,[e]]=hit(10,d=>[foe(d,3,1.4)]);assert(e.stun>=d.clock+79&&!e.down)}
 {const [,[e]]=hit(9,d=>[foe(d,3,1.4)]);assert(e.down)}
 // 식칼은 등 뒤에서만 한 번에 쓰러뜨린다.
 {const [d,[e]]=hit(8,d=>{return [foe(d,3,1.2,0,{face:d.yaw})]});assert(e.down);assert.match(d.swing35.note,/기습/)}
 {const [,[e]]=hit(8,d=>[foe(d,3,1.2)]);assert(!e.down)}
})

test('35 석궁과 작살총은 조용하고 기관단총은 이어서 쏜다',()=>{
 for(const slot of [11,12,13,14]){
  const d=field();own(d,slot);const w=arms24[slot],e=foe(d,3,7);e.stun=d.clock+99
  assert.equal(d.kit.clip[slot],w.cap);wave23(d,-.02);assert.equal(d.kit.clip[slot],w.cap-1);assert(e.hit,w.name);assert.equal(d.shot24.id,w.id);good(d)
  assert.equal(d.ready-d.clock,w.delay)
  d.kit.clip[slot]=0;assert.match(reload24(d),/재장전/);tick(d,w.load);assert.equal(d.kit.clip[slot],Math.min(w.cap,w.cap));good(d)
 }
 // 작살은 한 줄로 선 둘을 꿰뚫고 석궁은 하나만 맞힌다.
 for(const [slot,n] of [[14,2],[11,1]]){const d=field();own(d,slot);const a=foe(d,3,4),b=foe(d,4,6.2);a.stun=b.stun=d.clock+99;wave23(d,-.04);assert.equal([a,b].filter(e=>e.down).length,n);good(d)}
 // 조용한 무기에 맞고 버틴 감염자는 알아챈다.
 const d=field();own(d,11);const e=foe(d,2,8,0,{life:9});delete e.target;wave23(d,-.02);assert(e.hit&&e.target&&!e.down)
 // 상태는 무기마다 다르게 닳고 정비할 수 있다.
 assert(condition34(d)<100);d.items.repair=1;assert.match(service34(d),/완료/);assert.equal(condition34(d),100)
})

test('35 보급함은 다섯 종류이고 이름대로 물건이 나온다',()=>{
 const kinds=new Set(supplies35.map((q,i)=>box35(i)));assert.deepEqual([...kinds].sort(),Object.keys(crates35).sort());assert(kits35.every(i=>box35(i)==='tool'))
 const d=fresh(1);clear(d)
 for(const [i,q] of supplies35.entries()){
  Object.assign(d,{x:q.x+.9,z:q.z});if(!walkable(d,d.x,d.z))Object.assign(d,{x:q.x,z:q.z})
  d.kit.reserve[2]=0;const ammo=0,repair=d.items.repair,relief=d.road33.relief35||0,text=collect33(d,i)
  assert(text.startsWith(crates35[box35(i)]),text);assert(d.kit.reserve[2]>ammo);assert(!/undefined|NaN/.test(text));assert(text.length<46,text)
  // 수리 키트는 네 개까지 담고, 그 뒤로는 구호품이 된다.
  if(kits35.includes(i)){assert.equal(d.items.repair,Math.min(4,repair+1));if(repair<4)assert.match(text,/수리 키트/);else assert(d.road33.relief35>relief)}
  assert.equal(collect33(d,i),'')
 }
 assert(d.run24.med<=5&&d.run24.food<=5&&Object.values(d.field25.pack).every(n=>n<=9))
 for(const k of ['aid','can','water','pain','armor','tools','cell','scope','flash','smoke','fire'])assert(d.field25.pack[k]>0,names25[k])
})

test('35 세워진 차 서른 대쯤을 뒤질 수 있고 움직이면 끊긴다',()=>{
 assert(trunks35.length>=28&&trunks35.length<=34);const s=trunks35.map(q=>q.s);assert(s.every((v,i)=>!i||v-s[i-1]>=92)&&s.at(-1)-s[0]>3500)
 const d=field();for(const i of trunks35.keys()){beside(d,i);assert.equal(trunk35(d),i);assert.equal(action23(d)[0]==='trunk'||action23(d)[0]==='box',true)}
 beside(d,2);assert.match(use23(d),/차량 수색 중/);good(d);tick(d,8);assert(d.search35);tick(d,2,0,1);assert.equal(d.search35,undefined);assert.equal(d.road33.cars35,undefined)
 beside(d,2);use23(d);const text=tick(d,rummage35(d)+1);assert(text);assert.deepEqual(d.road33.cars35,[2]);assert.notEqual(action23(d)[0],'trunk');good(d)
 // 경보가 울리면 그 자리로 감염자가 몰리고, 쇠지렛대가 있으면 울리지 않는다.
 const loud=[...trunks35.keys()].find(i=>alarmed35(d,i))
 for(const bar of [false,true]){
  const c=field();if(bar)arm35(c,7);const q=beside(c,loud);assert.equal(rummage35(c),bar?13:24);use23(c);const note=tick(c,rummage35(c)+1)
  assert.equal(/경보/.test(note),!bar);assert.equal(!!c.alarm35,!bar);if(!bar){assert(c.sound24.lure&&Math.hypot(c.sound24.x-q.x,c.sound24.z-q.z)<.01);good(c);tick(c,180);assert.equal(c.alarm35,undefined)}
 }
})

test('35 쓰러진 감염자가 떨어뜨린 물건은 걸어가면 줍는다',()=>{
 const d=field();let n=0
 for(let i=0;i<40;i++){d.clock++;const before=d.road33.drops35?.length||0;drop35(d,{x:d.x+20+i,z:d.z},i%8);if((d.road33.drops35?.length||0)>before)n++}
 assert(n>=6&&n<=14||d.road33.drops35.length===6);good(d)
 const q=d.road33.drops35[0]={x:d.x+.6,z:d.z,key:'water'};const had=d.field25.pack.water||0;assert.match(tick(d),/생수 주움/);assert.equal(d.field25.pack.water,had+1);assert(!d.road33.drops35.includes(q))
 // 더 넣을 수 없으면 구호품이 되고, 예전에 넉넉히 모은 것은 줄지 않는다.
 d.field25.pack.water=9;d.road33.drops35=[{x:d.x,z:d.z,key:'water'}];assert.match(tick(d),/구호품 1/);assert.equal(d.road33.drops35.length,0);assert.equal(d.field25.pack.water,9);assert.equal(give35(d,'water'),'');assert.equal(d.road33.relief35,2);good(d)
})

test('35 화염병은 불길 안의 감염자를 쓰러뜨리고 가까이 서면 나도 다친다',()=>{
 const d=field();d.field25.pack.fire=2;const e=foe(d,3,7,0),far=foe(d,4,7,4.5);e.stun=far.stun=d.clock+400
 assert.match(throw35(d,'fire',0,wall(d)),/던지기/);assert.equal(d.field25.pack.fire,1);assert.equal(throw35(d,'fire',0,wall(d)),'');good(d);const span=d.toss35.span
 tick(d,span);assert.equal(d.toss35,undefined);assert.equal(d.areas35[0].key,'fire');good(d);tick(d,45);assert(e.down&&!far.hit);tick(d,60);assert(!e.again35&&e.crawl35===undefined,'불에 탄 감염자는 다시 기지 않는다')
 const hp=d.run24.health;Object.assign(d,{x:d.areas35[0].x,z:d.areas35[0].z});const text=tick(d,16);assert.match(text,/불길/);assert(d.run24.health<hp);d.run24.health=3;tick(d,60);assert(d.run24.health>=1);tick(d,220);assert.equal(d.areas35,undefined)
 // 벽을 넘겨 던질 수 없다.
 const c=field(),q=aim35(c,0,(x,z)=>Math.hypot(x-c.x,z-c.z)>3);assert(q.r<3.1);assert(aim35(c,.4,()=>false).r>aim35(c,-.3,()=>false).r)
 c.field25.pack.fire=0;assert.match(throw35(c,'fire',0,wall(c)),/없음/);assert.equal(throw35(startRoad33(prepare25(nightShift24(newCoast(),8))),'fire',0,()=>false),'')
})

test('35 손 조명탄은 감염자를 부르고 연막은 눈을 가린다',()=>{
 const d=field(),e=foe(d,3,14,3);delete e.target;const p=at35(where35(d.x,d.z).s+9,-1.5);d.areas35=[{key:'flash',x:p.x,z:p.z,at:d.clock,until:d.clock+390}]
 tick(d,4);assert(e.target&&Math.hypot(e.target.x-p.x,e.target.z-p.z)<.01,'빛 쪽으로 간다');good(d)
 const c=field(),f=foe(c,3,6);c.moving24=true;const mid={x:(c.x+f.x)/2,z:(c.z+f.z)/2};c.areas35=[{key:'smoke',x:mid.x,z:mid.z,at:c.clock-20,until:c.clock+300}]
 assert(veiled35(c,f,c,6));assert(!veiled35(c,f,c,1.2));delete f.target;tick(c,5);assert(!f.target);delete c.areas35;tick(c,3,0,.6);assert(f.target,'연막이 없으면 알아본다')
})

test('35 도구 여덟 가지는 이 길에서도 저마다 쓸 수 있다',()=>{
 const d=field(),p=d.field25.pack;Object.assign(p,{armor:1,pain:1,aid:1,can:1,water:1,tools:1,cell:1,scope:1})
 d.run24.health=30;assert.match(consume25(d,'can'),/사용/);assert.equal(d.run24.health,62);assert.match(consume25(d,'water'),/사용/);assert.equal(d.run24.health,70);assert.match(consume25(d,'aid'),/사용/);assert.equal(d.run24.health,100)
 assert.match(consume25(d,'pain'),/사용/);assert(d.field25.buff>d.clock);assert.match(consume25(d,'cell'),/사용/);assert(d.field25.light>d.clock&&d.lights)
 assert.match(consume25(d,'scope'),/쌍안경 사용/);assert.equal(action23(d)[0],'return25');use23(d);assert(!d.field25.optic);assert.match(consume25(d,'tools'),/탑승/)
 const e=foe(d,3,.8);tick(d,30);assert(d.run24.health>=93-7&&!p.armor,'방호판이 먼저 막는다');assert(e);good(d)
})

test('35 빠른 단추는 가진 것을 보여 주고 고른 것을 기억한다',()=>{
 const d=field(),p=d.field25.pack;d.run24.med=d.run24.food=0;Object.assign(p,{smoke:2,flash:1,water:1})
 assert.equal(quick35(d,0),'flash');assert.equal(quick35(d,1),'water');assert.match(turn35(d,0),/연막/);assert.equal(quick35(d,0),'smoke');good(d);p.smoke=0;assert.equal(quick35(d,0),'flash')
 choose35(d,'water');assert.equal(quick35(d,1),'water');assert.equal(choose35(d,'없는것'),'');assert.equal(stock35(d,'med'),0);for(const k of [...throws35,...remedies35])assert(names25[k]);assert.deepEqual(Object.keys(zones35),throws35)
})

test('35 던지거나 뒤지던 중의 기록도 이어서 할 수 있다',()=>{
 const d=field();d.field25.pack.fire=1;throw35(d,'fire',0,wall(d));d.areas35=[{key:'smoke',x:d.x,z:d.z,at:d.clock,until:d.clock+99}];good(d)
 const c=prepare25(copy(d));assert.equal(c.toss35,undefined);assert.equal(c.areas35,undefined);assert.equal(c.field25.pack.fire,1);good(c)
 const bad=[a=>a.road33.own35=[0,99],a=>a.road33.own35=[1,2],a=>a.road33.own35=[0,1],a=>a.road33.cars35=[1,1],a=>a.road33.luck35=9,a=>a.road33.drops35=[{x:0,z:0,key:'x'}],a=>a.areas35=[{key:'fire',x:NaN,z:0,at:0,until:9}],a=>a.areas35=Array(5).fill({key:'fire',x:0,z:0,at:0,until:9}),a=>a.search35={i:400,at:0},a=>a.toss35={key:'x',x:0,z:0,tx:0,tz:0,at:0,span:9},a=>a.road33.quick35=['med','med'],a=>a.kit.clip.pop(),a=>a.kit.clip[13]=21,a=>a.road33.condition=[100,2,3]]
 for(const [i,f] of bad.entries()){const g=copy(c);f(g);assert(!validCoast(g),'잘못된 기록 '+i)}
 settleItems35(c);assert(issue24().clip.length===6)
})

test('35 멀거나 잦아든 소리도 크기가 0인 음을 만들지 않는다',async()=>{
 const zero=[],listen=(d,n)=>{for(let i=0;i<n;i++){coastTick(d,0,0,0);hear25(d,(hz,l,loud=.08)=>{if(!(loud>0))zero.push([d.clock,loud])},()=>{})}}
 const d=field();d.field25.pack.smoke=1;throw35(d,'smoke',0,wall(d));listen(d,360)
 const c=field(),e=foe(c,3,36);e.stun=c.clock+200;c.areas35=[{key:'fire',x:e.x,z:e.z,at:c.clock,until:c.clock+200}];listen(c,60);assert(e.hit)
 const a=field();a.alarm35={x:a.x+61,z:a.z,at:a.clock,until:a.clock+170};listen(a,30)
 assert.deepEqual(zero,[])
 // 소리 장치에도 0을 넘기지 않는다. 0을 넘기면 브라우저가 오류를 내고 화면이 멈춘다.
 const made=[],param=()=>({value:0,setValueAtTime(){},setTargetAtTime(){},exponentialRampToValueAtTime(v){if(!(v>0))throw new RangeError('0');made.push(v)}})
 const part=()=>({gain:param(),pan:param(),frequency:param(),playbackRate:param(),delayTime:param(),connect:q=>q,start(){},stop(){}})
 class Fake{constructor(){return new Proxy({currentTime:1,sampleRate:480,destination:{},resume:async()=>{},createBuffer:(a,n)=>({getChannelData:()=>new Float32Array(n)})},{get:(o,k)=>k in o?o[k]:part})}}
 const old=globalThis.window;globalThis.window={AudioContext:Fake};globalThis.AudioContext=Fake
 try{const s=await import('../src/sound.js');s.sound({mute:false});s.note(400,.2,0);s.note(400,.2,NaN);assert.equal(made.length,0);s.note(400,.2,.05);assert(made.length)}finally{globalThis.window=old;delete globalThis.AudioContext}
})

test('35 유인기와 경보 소리는 작은 소리나 총소리에 묻혀 사라지지 않는다',()=>{
 for(const [name,act] of [['연막',d=>{d.field25.pack.smoke=1;assert.match(throw35(d,'smoke',0,wall(d)),/던지기/)}],['식칼',d=>{d.road33.own35.push(11);assert(ready24(d,11));wave23(d)}],['권총',d=>{assert.match(ready24(d,2)||'권총',/권총/);wave23(d)}]]){
  const d=field(),at={x:d.x+Math.sin(d.yaw)*13,z:d.z-Math.cos(d.yaw)*13},e=foe(d,3,20);delete e.target
  d.sound24={...at,until:d.clock+170,radius:24,lure:true};d.alarm35={...at,at:d.clock,until:d.clock+170};tick(d,1);act(d);tick(d,60)
  assert(d.sound24?.lure&&d.sound24.until>d.clock,name+' 뒤에도 울린다');assert(e.target&&Math.hypot(e.target.x-at.x,e.target.z-at.z)<.1,name);good(d)
  tick(d,120);assert(!(d.sound24?.until>d.clock),'정한 시간이 지나면 멎는다')
  assert.equal(prepare25(copy(d)).echo35,undefined)
 }
})
test('35 예전 기록도 길에서 찾은 새 무기를 들 수 있다',()=>{
 const d=field();delete d.road33.own35;delete d.road33.luck35;d.kit=issue24();delete d.road33.condition;prepare25(d);good(d)
 assert.match(arm35(d,13),/새 무기 /);assert.deepEqual(owned24(d),[0,1,2,3,4,5,13]);assert(ready24(d,13));assert.equal(d.kit.slot,13);good(d)
 assert.match(arm35(d,3),/탄약/);assert.equal(owned24(d).length,7)
})
test('35 전기 충격봉으로 멈춘 감염자는 이어서 맞아도 풀려나지 않는다',()=>{
 const d=field();const e=foe(d,3,1.4);e.life=9;e.stun=d.clock+58;const until=e.stun;d.kit.slot=2;wave23(d);assert(e.hit===d.clock);assert(e.stun>=until);good(d)
})
test('35 장갑으로 밀쳐도 충격봉으로 멈춘 시간이 줄지 않고 안내는 회복 물건만 권한다',()=>{
 const d=field(),e=foe(d,3,1);d.kit.slot=0;e.life=9;const until=e.stun=d.clock+58;wave23(d);assert.equal(e.hit,d.clock);assert(e.stun>=until)
 for(const k of heals35)assert(remedies35.includes(k)&&names25[k]);assert(!heals35.includes('lure')&&!heals35.includes('scope'))
 d.run24.med=1;d.run24.food=0;d.run24.lure=0;for(const k of Object.keys(d.field25.pack))d.field25.pack[k]=0;assert.deepEqual(spare35(d,1),['med']);assert.equal(turn35(d,1),'');d.run24.lure=1;assert.deepEqual(spare35(d,1),['med','lure'])
})
