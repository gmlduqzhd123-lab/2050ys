import test from 'node:test'
import assert from 'node:assert/strict'
import {begin35,at35,where35,clearance35} from '../src/street35.js'
import {startRoad35,plan35} from '../src/route35.js'
import {startRoad33,haven33} from '../src/route33.js'
import {newCoast,prepare25,coastTick,wave23,jumpCoast29,validCoast,walkable,use23} from '../src/drive23.js'
import {dodge34} from '../src/field34.js'
import {nightShift24} from '../src/handover24.js'
import {ready24} from '../src/arsenal24.js'
import {valid20} from '../src/storage20.js'
import {trainer34} from '../src/trainer34.js'
import {hear25} from '../src/tide25.js'
import {windup35,leap35,hold35,contact35,lairs35,warn35,wild35,swinging35} from '../src/assault35.js'

const copy=d=>JSON.parse(JSON.stringify(d))
// 넓고 곧은 길 한가운데에 세우고 감염자는 모두 멀리 보낸다.
const field=()=>{
 const d=startRoad35(prepare25(nightShift24(newCoast(),8))),q=at35(begin35+60,1.6)
 Object.assign(d,{x:q.x,z:q.z,yaw:q.yaw,ready:0,clock:200});d.kit.slot=0;d.road33.own35.push(4);delete d.field25.pack.armor
 d.foes.forEach((e,i)=>{for(const k of ['hide35','target'])delete e[k];const far=at35(begin35+900+i*6,0);Object.assign(e,{x:far.x,z:far.z,down:0,stun:0})})
 return d
}
const foe=(d,k,ahead,side=0,more={})=>{
 const e=d.foes[k],c=Math.cos(d.yaw),s=Math.sin(d.yaw)
 return Object.assign(e,{x:d.x+s*ahead+c*side,z:d.z-c*ahead+s*side,notice:d.clock-30,target:{x:d.x,z:d.z,until:d.clock+300}},{face:0},more,{face:more.face??Math.atan2(-(s*ahead+c*side),-(c*ahead-s*side))})
}
const tick=(d,n=1,easy=false)=>{let last='';for(let i=0;i<n;i++)last=coastTick(d,0,0,false,false,d.yaw,easy)||last;return last}
const until=(d,test,limit=200,easy=false)=>{for(let t=0;t<limit;t++){if(test())return t;tick(d,1,easy)}assert.fail('기다린 일이 일어나지 않았다')}

test('35 덮치기는 웅크리는 예고 뒤에 뛰어들고 옆으로 피하면 비틀거린다',()=>{
 const d=field(),e=foe(d,1,3.2);d.kit.slot=0
 until(d,()=>e.move35?.type==='pounce');const at=d.clock,hp=d.run24.health
 assert.equal(warn35(d).type,'pounce')
 tick(d,windup35.pounce[0]-1);assert.equal(d.run24.health,hp,'예고 동안에는 다치지 않는다')
 const {x,z}=e;until(d,()=>d.run24.health<hp,leap35+3);assert.equal(d.run24.health,hp-22);assert(Math.hypot(e.x-x,e.z-z)>1);assert(d.clock-at>=windup35.pounce[0])
 const c=field(),f=foe(c,1,3.2);until(c,()=>f.move35?.type==='pounce');tick(c,windup35.pounce[0]-3)
 assert.notEqual(dodge34(c,1,0,c.yaw),'');const full=c.run24.health
 until(c,()=>f.open35>c.clock,40);assert.equal(c.run24.health,full);assert(!f.move35)
 // 비틀거리는 동안에는 권총 한 발이 두 배로 다치게 한다.
 const hit=stunned=>{const d=field(),e=foe(d,3,2.4);d.clock+=60;e.notice=d.clock;e.stun=d.clock+30;if(stunned)e.open35=d.clock+30;ready24(d,2);wave23(d,-.12);return (e.life??3)}
 assert(hit(false)>0);assert(hit(true)<hit(false))
})

test('35 붙잡기는 물러나면 빗나가고 붙잡히면 연타로 뿌리친다',()=>{
 const make=()=>{const d=field(),e=foe(d,0,1.5);until(d,()=>e.move35?.type==='grab');return [d,e]}
 const [a,back]=make();for(let t=0;t<30;t++)coastTick(a,0,-1,false,false,a.yaw);assert(!a.held35);assert.equal(a.run24.health,100);assert(back.open35)
 const [d,e]=make();until(d,()=>d.held35,40);const {x,z}=d
 assert.equal(warn35(d).type,'held');assert.equal(d.held35.need,4)
 for(let t=0;t<5;t++)coastTick(d,0,1,false,false,d.yaw);assert.deepEqual([d.x,d.z],[x,z],'붙잡힌 동안에는 걷지 못한다')
 assert.match(wave23(d),/뿌리/);assert.equal(wave23(d),'','한 틱에 여러 번 누른 것은 한 번으로 센다')
 for(let i=0;i<3;i++){tick(d,6);if(d.held35)wave23(d)}
 tick(d);assert(!d.held35);assert(e.stun>d.clock);assert(e.open35>d.clock);assert(valid20('road35',copy(d)))
 const [c]=make();until(c,()=>c.held35,40);const start=c.clock;until(c,()=>!c.held35,hold35+4);assert(c.clock-start<=hold35+1);assert(c.run24.health<100&&c.run24.health>=76,'가만히 있어도 풀려난다')
 const [j]=make();j.held35||until(j,()=>j.held35,40);for(let i=0;i<4;i++){tick(j,6);dodge34(j,1,0,j.yaw)}tick(j);assert(!j.held35,'회피로도 뿌리친다')
})

test('35 쓰러진 감염자는 때로 기어 와 발목을 잡고 점프하면 놓친다',()=>{
 let crawler
 for(let n=0;n<40&&!crawler;n++){
  const d=field();d.clock+=n;const e=foe(d,3,1.6,0,{life:1});e.down=1;e.zone='chest';e.push25=d.yaw;e.hit=d.clock
  for(let t=0;t<110&&!crawler;t++){d.run24.health=100;tick(d);if(e.crawl35!==undefined)crawler=[d,e]}
 }
 assert(crawler,'기어 오는 감염자가 한 번도 없었다')
 const [d,e]=crawler;assert.equal(e.down,0);assert.equal(e.life,1);assert(valid20('road35',copy(d)))
 const jumped=copy(d),hp=d.run24.health
 until(d,()=>e.move35?.type==='crawl',300);until(d,()=>d.run24.health<hp,30);assert.equal(d.run24.health,hp-10);assert(d.snare35>d.clock)
 const {x,z}=d;coastTick(d,0,1,false,false,d.yaw);const slow=Math.hypot(d.x-x,d.z-z);assert(slow<.11)
 const j=jumped,q=j.foes[3];until(j,()=>q.move35?.type==='crawl',300);tick(j,8);assert(!/못/.test(jumpCoast29(j)||''));tick(j,12);assert.equal(j.run24.health,hp);assert(!j.snare35)
 // 머리를 맞고 쓰러지면 다시 움직이지 않는다.
 for(let n=0;n<12;n++){const d=field();d.clock+=n;const e=foe(d,3,1.6);e.down=1;e.zone='head';tick(d,110);assert.equal(e.crawl35,undefined)}
})

test('35 무리 부르기는 소리치기 전에 맞히면 끊어진다',()=>{
 const make=()=>{const d=field(),e=foe(d,5,3);delete e.target;until(d,()=>e.move35?.type==='call');return [d,e]}
 const [d,e]=make();tick(d,windup35.call[0]-2);assert.equal(d.howl25,undefined);tick(d,3);assert(d.howl25>0);assert(e.call25>d.clock)
 const [c,f]=make();tick(c,10);ready24(c,2);wave23(c,-.1);assert(f.hit);tick(c,80);assert.equal(c.howl25,undefined)
})

test('35 셋 이상이면 옆과 뒤로 돌아 에워싸고 한 번에 한 명만 덤빈다',()=>{
 const d=field(),near=[[3,6,0],[4,7,1.6],[6,6.6,-1.6],[2,8,.8]].map(([k,a,s])=>foe(d,k,a,s,{arm:true}))
 let ring=false
 for(let t=0;t<240;t++){
  d.run24.health=100;delete d.held35;tick(d);if(d.ring35)ring=true
  assert(d.foes.filter(e=>e.move35&&e.move35.type!=='call').length<=1)
  assert.equal(d.foes.length,8)
 }
 assert(ring)
 const side=e=>Math.sin(Math.atan2(e.x-d.x,d.z-e.z)-d.yaw),ahead=e=>Math.cos(Math.atan2(e.x-d.x,d.z-e.z)-d.yaw)
 assert(near.some(e=>side(e)>.4||ahead(e)<-.2)&&near.some(e=>side(e)<-.4||ahead(e)<-.2),'양쪽으로 퍼지지 않았다')
})

test('35 차 뒤에 숨은 감염자는 소리로 먼저 알리고 가까이 가면 뛰쳐나온다',()=>{
 assert(lairs35.length>60);for(const q of lairs35)assert(clearance35(q.x,q.z)>.55)
 const d=field(),e=foe(d,3,9,0,{hide35:true});delete e.target
 let knock=0;const heard=[];for(let t=0;t<140;t++){tick(d);if(e.knock35===d.clock){knock++;hear25(d,(...a)=>heard.push(a),()=>{})}}
 assert(knock>=2);assert(heard.some(a=>a[0]===126));assert.equal(warn35(d).type,'hide');assert(e.hide35);assert(valid20('road35',copy(d)))
 Object.assign(e,foe(d,3,4.4));e.hide35=true;delete e.target;until(d,()=>!e.hide35,20);assert(e.spring35)
 until(d,()=>e.move35?.type==='pounce',60);assert(e.move35.wind<windup35.pounce[0])
 // 먼저 알아채고 맞히면 뛰쳐나오지 못한다.
 const c=field(),f=foe(c,3,6,0,{hide35:true,life:1});delete f.target;ready24(c,2);wave23(c,-.05);assert(f.down)
})

test('35 장갑은 이 길에서 두세 번 맞혀야 하고 친절한 안내에서는 한 번이다',()=>{
 const count=(k,easy)=>{const d=field(),e=foe(d,k,2);let n=0;while(!e.down&&n<9){d.ready=0;e.stun=d.clock+40;wave23(d,0,0,easy);n++;d.clock+=20}return n}
 assert.equal(count(3,false),2);assert.equal(count(2,false),3);assert.equal(count(3,true),1);assert.equal(count(2,true),1)
})

test('35 둔기는 휘두른 끝이 닿는 틱에 맞고 이어 휘두르면 방향이 바뀐다',()=>{
 for(const [slot,id] of [[1,4],[4,13]]){
  const d=field(),e=foe(d,3,1.4,0,{life:9});ready24(d,slot);e.stun=d.clock+400
  assert.equal(wave23(d),'');assert.equal(e.hit,undefined);assert.equal(wave23(d),'','휘두르는 동안에는 다시 누를 수 없다')
  const start=d.clock;tick(d,contact35[id]-1);assert.equal(e.hit,undefined);tick(d);assert.equal(e.hit,start+contact35[id]);assert.match(d.swing35.note,/명중|부상/);assert.equal(d.shot24.at,d.clock);assert(valid20('road35',copy(d)))
  const v=[d.swing35.v];for(let i=0;i<3;i++){until(d,()=>d.clock>=d.ready,60);e.stun=d.clock+400;Object.assign(e,foe(d,3,1.4));wave23(d);v.push(d.swing35.v)}
  assert.deepEqual(v,[0,1,2,0])
 }
 // 휘두르기 전에 맞으면 끊어진다.
 const d=field();ready24(d,1);const e=foe(d,3,.8);until(d,()=>e.swing26&&d.clock-e.swing26.at===e.swing26.delay-2,60);const f=foe(d,4,1.2,.6);f.stun=d.clock+99
 wave23(d);tick(d,8);assert(d.run24.health<100);assert.equal(f.hit,undefined);assert(!d.swing35)
 // 발밑으로 기어 온 감염자에게는 낮게 내려친다.
 const c=field(),q=foe(c,3,1.1,0,{crawl35:0,life:1});c.clock+=5;q.stun=c.clock+99;ready24(c,1);wave23(c);assert.equal(c.swing35.v,3);tick(c,6);assert(q.down)
})

test('35 새 공격은 다른 임무에 나오지 않고 둔기도 예전처럼 바로 맞는다',()=>{
 for(const d of [startRoad33(prepare25(nightShift24(newCoast(),8))),prepare25(nightShift24(newCoast(),8))]){
  assert(!wild35(d))
  for(let t=0;t<900;t++){d.run24.health=100;coastTick(d,Math.sin(t*.01),1,false,false);assert(!d.held35&&!d.swing35&&!d.ring35);for(const e of d.foes)assert(!e.move35&&!e.hide35&&e.crawl35===undefined&&e.flank35===undefined)}
 }
 const d=prepare25(nightShift24(newCoast(),8));ready24(d,1);const {x,z,yaw}=d;Object.assign(d.foes[3],{x:x+Math.sin(yaw)*1.3,z:z-Math.cos(yaw)*1.3,down:0,stun:0});d.foes.forEach((e,i)=>i!==3&&(e.x+=300));wave23(d);assert.equal(d.foes[3].hit,d.clock)
})

test('35 공격 도중의 저장은 유효하고 이어 하면 서 있는 상태로 시작한다',()=>{
 const d=field(),e=foe(d,0,1.5);until(d,()=>d.held35,80);const kept=copy(d);assert(valid20('road35',kept))
 const back=prepare25(copy(kept));assert(!back.held35&&!back.foes.some(e=>e.move35));assert(validCoast(back));for(let t=0;t<60;t++)coastTick(back,0,1,false,false);assert(Math.hypot(back.x-d.x,back.z-d.z)>1)
 for(const [k,v] of [['held35',{by:9,at:0,tug:0,need:4,last:0}],['held35',null],['swing35',{at:0,id:8,v:0,pitch:0,help:0}],['swing35',{at:1e9,id:4,v:0,pitch:0,help:0}],['snare35','x'],['ring35',-1]])assert(!validCoast({...copy(kept),[k]:v}),k)
 for(const [k,v] of [['move35',{type:'없음',at:0,wind:9,angle:0}],['move35',null],['crawl35','a'],['hide35',1],['flank35',99],['open35',NaN]]){const b=copy(kept);b.foes[0][k]=v;assert(!validCoast(b),k)}
 // 34.13.0까지의 저장에는 새 값이 하나도 없다.
 const old=copy(kept);delete old.held35;for(const e of old.foes)for(const k of Object.keys(e))if(k.endsWith('35'))delete e[k];assert(valid20('road35',old));const on=prepare25(old);for(let t=0;t<200;t++)coastTick(on,0,1,false,false);assert(validCoast(on))
 assert(walkable(on,on.x,on.z))
})

test('35 공격마다 화면 글과 소리로 피하는 방법과 쪽을 알린다',()=>{
 const guide=trainer34(),say=(d,o={},touch=true)=>guide(d,plan35(d),{guide34:'normal',...o},touch,false,'','').cue?.word||''
 const d=field(),e=foe(d,1,.1,3.2);until(d,()=>e.move35?.type==='pounce',60)
 assert.equal(say(d),'뒤로 회피');assert.equal(say(d,{},false),'Z 뒤로 회피');assert.equal(say(d,{guide34:'survival'}),'');d.stamina25=10;assert.equal(say(d),'뒤로 피하기','기력이 없으면 회피하라고 하지 않는다')
 const heard=[];hear25(d,(...a)=>heard.push(a),()=>{});const at=d.clock;d.clock=e.move35.at;hear25(d,(...a)=>heard.push(a),()=>{});d.clock=at
 assert(heard.some(a=>a[0]===92&&a[5]>.9),'오른쪽에서 나는 으르렁 소리')
 const c=field();foe(c,0,1.5);until(c,()=>c.held35,80);assert.match(say(c),/연타/);assert.match(say(c,{guide34:'survival'}),/연타/);assert.match(say(c,{},false),/연타/)
 // 울음소리는 소리친 감염자가 있는 쪽에서 난다.
 const h=field();foe(h,5,.1,5);h.howl25=h.clock;let pan;hear25(h,()=>{},p=>pan=p);assert(pan>.9);foe(h,5,.1,-5);hear25(h,()=>{},p=>pan=p);assert(pan<-.9)
})

test('35 휘두른 직후 차에 타도 저장은 유효하다',()=>{
 const d=field(),v=d.cars[0];ready24(d,1);Object.assign(d,{x:v.x+Math.cos(v.yaw)*1.7,z:v.z+Math.sin(v.yaw)*1.7});d.foes.forEach(e=>{delete e.target})
 wave23(d);tick(d,20);assert(d.swing35);const said=use23(d);assert.equal(d.seat,0,said);assert(valid20('road35',copy(d)));assert(!d.swing35)
})

test('35 바짝 붙은 감염자끼리도 서로 떨어지며 계속 움직인다',()=>{
 for(const [a,b] of [[2,3],[4,6],[0,2]]){
  const d=field(),p=foe(d,a,6),q=foe(d,b,6,.65);const at=[p.x,p.z,q.x,q.z]
  tick(d,150);d.run24.health=100
  assert(Math.hypot(p.x-at[0],p.z-at[1])>1&&Math.hypot(q.x-at[2],q.z-at[3])>1,a+','+b+' 감염자가 멈춰 섰다')
 }
})

test('35 차 위에 올라서서도 둔기로 맞힌다',()=>{
 const d=field(),e=foe(d,3,1.5,0,{life:1});ready24(d,1);d.high29=.9;e.stun=d.clock+99;wave23(d,-.4);const w=d.swing35;assert(w)
 for(let t=0;t<contact35[4];t++){d.high29=.9;d.clock++;if(d.clock-w.at===contact35[4])assert.equal(swinging35(d,4),true);else assert.equal(swinging35(d,4),false)}
 d.high29=undefined;const j=field();foe(j,3,1.5);ready24(j,1);wave23(j);j.jump25={v:1};assert.equal(swinging35(j,4),false);assert(!j.swing35)
})

test('35 덮치기 예고를 보고 언제 옆으로 회피해도 맞지 않는다',()=>{
 for(const easy of [false,true])for(const ahead of [2,3.2,4])for(let wait=1;wait<windup35.pounce[easy?1:0];wait+=3)for(const side of [-1,1]){
  const d=field(),e=foe(d,1,ahead);until(d,()=>e.move35?.type==='pounce',90,easy);d.stamina25=100
  tick(d,wait,easy);if(e.move35?.type!=='pounce')continue
  const hp=d.run24.health;assert.equal(dodge34(d,side,0,d.yaw),'회피');until(d,()=>!e.move35,80,easy)
  assert.equal(d.run24.health,hp,[easy,ahead,wait,side].join(' '))
 }
})

test('35 보호구는 붙잡혔을 때도 피해를 줄이고 한 번에 하나만 닳는다',()=>{
 const run=armor=>{const d=field(),e=foe(d,0,1.5);if(armor)d.field25.pack.armor=armor;until(d,()=>d.held35,80);const kept=copy(d);tick(d,20);assert(valid20('road35',copy(d)));until(d,()=>!d.held35,hold35+4);return [d.run24.health,d.field25.pack.armor,kept]}
 const [bare]=run(0),[safe,left]=run(4);assert.equal(bare,76);assert(safe>=90);assert.equal(left,3)
})

test('35 차 뒤에서 뛰쳐나온 감염자는 차에 막히지 않고 돌아 나온다',()=>{
 let tried=0,came=0
 for(const q of lairs35.filter((_,i)=>i%5===0)){
  const w=where35(q.x,q.z),p=[[7,0],[7.5,1],[7.5,-1],[8,2],[8,-2]].map(([b,u])=>at35(w.s-b,w.u+u)).find(c=>clearance35(c.x,c.z)>.5&&!haven33(c.x,c.z));if(!p)continue
  const d=field(),e=d.foes[0];{const far=at35(begin35+900,1.6);Object.assign(d.cars[2],{x:far.x,z:far.z,yaw:far.yaw})}Object.assign(d,{x:p.x,z:p.z,yaw:p.yaw});Object.assign(e,{x:q.x,z:q.z,face:q.face,notice:190,target:{x:d.x,z:d.z,until:1e6}})
  tried++;for(let t=0;t<300;t++){d.run24.health=100;e.target={x:d.x,z:d.z,until:d.clock+200};tick(d);if(d.held35||e.move35||Math.hypot(e.x-d.x,e.z-d.z)<1.7){came++;break}}
  assert(validCoast(d))
 }
 assert(tried>12);assert(came>=tried*.9,came+' / '+tried)
})
