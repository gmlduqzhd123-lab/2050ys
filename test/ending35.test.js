import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {newCoast,prepare25,coastTick,wave23,use23} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {startRoad33} from '../src/route33.js'
import {startRoad35,plan35,route35,nests35,haven35} from '../src/route35.js'
import {at35,where35,places35,clearance35,wing35,place35} from '../src/street35.js'
import {walkable} from '../src/drive23.js'
import {trainer34} from '../src/trainer34.js'
import {spots35} from '../src/spots35.js'
import {scenes35} from '../src/scenes35.js'
import {goalInside35} from '../src/relief35.js'
import {result35,result33,relief35Panel,roadPanel33} from '../src/roadPanels33.js'
import {menu,results,button} from '../src/panels.js'
import {valid20,makeStore} from '../src/storage20.js'
import {last35Slots,begins35,liveLast35,gateTick35,gateHint35,crew35,gathered35,people35,helped35Count,crewTick35,cast35,settleEnding35,validEnding35,kills35,falls35,minutes35,book35,former35,validBest35,events35,style35,lines35} from '../src/ending35.js'

const gate=places35.gate,copy=d=>JSON.parse(JSON.stringify(d)),gap=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z),spot=d=>d.cars[d.seat]||d,far=d=>where35(spot(d).x,spot(d).z).s
// 길 어디에서든 시작한다. 앞쪽 거처 여덟 곳에 감염자를 놓아 실제 진행과 같게 만든다.
const field=s=>{
 const d=startRoad35(prepare25(nightShift24(newCoast(),8))),q=at35(s,1.6);Object.assign(d,{x:q.x,z:q.z,yaw:q.yaw,ready:0});d.field25.sos=7000
 let i=0;while(route35[i+1]&&route35[i+1].s<=s)i++;d.road33.stage=Math.min(i,14)
 let n=8;while(nests35[n].s<s-40)n++;d.road33.nest=Math.min(192,n+8)
 d.foes.forEach((e,k)=>{const p=nests35[Math.min(191,n+k)];Object.assign(e,{x:p.x,z:p.z,face:p.face,down:0});delete e.hide35;delete e.target})
 return d
}
const step=(d,{up=1,fight=false}={})=>{
 const p=plan35(d).path.find((q,i,l)=>i&&(i===l.length-1||gap(q,d)>.6));let a=Math.atan2(p.x-d.x,d.z-p.z);d.yaw=a
 const e=fight&&d.foes.filter(e=>!e.down).sort((a,b)=>gap(a,d)-gap(b,d))[0]
 if(e&&gap(e,d)<6){d.kit.slot=0;d.yaw=a=Math.atan2(e.x-d.x,d.z-e.z);up=gap(e,d)>1.4?.8:0;if(d.clock>=(d.ready||0))wave23(d,0,.7)}
 return coastTick(d,0,up,false,false,a)
}
const walk=(s,o={},limit=6000)=>{
 const d=field(s),log=[];let min=100
 for(let t=0;t<limit&&!d.road33.arrived;t++){
  const m=step(d,o);if(m)log.push(m);min=Math.min(min,d.run24.health)
  assert(d.foes.filter(e=>!e.down).length<=8,'한 번에 여덟 명을 넘지 않는다')
  if(t%90===0)assert(valid20('road35',copy(d)),'틱 '+t+'의 저장')
 }
 return {d,log,min}
}
// 방송까지 마친 상태. 플레이어는 정문 안에 서 있다.
const cast=(help=true,clock=20000)=>{
 const d=field(3900);d.clock=clock;Object.assign(d.road33,{arrived:true,stage:15,arrive35:clock-3000,cast35:clock,inside:{v:1,power:true,sheet:true,cast:true,seen:[],taken:[]}})
 if(help)(d.road33.scenes35??={}).help={at:10,done:true}
 return d
}

test('마지막 무리는 정문 안전지대 앞, 걸을 수 있는 곳에 여섯 자리로 선다',()=>{
 assert.equal(last35Slots.length,6);assert.deepEqual(last35Slots.map(q=>q.knot).sort(),[1,1,1,2,2,2])
 const d=field(3700)
 for(const q of last35Slots){assert(clearance35(q.x,q.z)>.8);assert(!haven35(q.x,q.z));assert(walkable(d,q.x,q.z));assert(q.s<gate-40&&q.s>gate-95)}
 for(let i=0;i<6;i++)for(let k=i+1;k<6;k++)assert(gap(last35Slots[i],last35Slots[k])>1.2)
})
test('달리거나, 천천히 걷거나, 맨손으로 싸워도 정문에 닿고 무리는 한 번만 선다',()=>{
 for(const [s,o] of [[3700,{}],[3712,{}],[3700,{up:.55}],[3700,{fight:true}]]){
  const {d,log}=walk(s,o,18000);assert(d.road33.arrived,JSON.stringify(o)+' 도착');const at=d.clock;step(d,{up:0})
  const q=d.road33.last35;assert(q&&q.all>=3&&q.all<=6);assert(q.end!==undefined);assert.equal(log.filter(m=>m.startsWith('정문 앞 감염자 무리 ·')).length,1)
  assert.equal(d.foes.some(e=>e.last35),false);assert.equal(d.road33.arrive35,at)
 }
})
test('같은 입력은 같은 결과를 내고, 도중에 저장해 다시 열어도 끝까지 이어진다',()=>{
 const a=walk(3760,{fight:true}).d,b=walk(3760,{fight:true}).d;assert.equal(JSON.stringify(a),JSON.stringify(b))
 let d=field(3800),n=0;while(!d.road33.last35&&n++<2000)step(d);for(let i=0;i<60;i++)step(d)
 assert(liveLast35(d));d=copy(d);assert(valid20('road35',copy(d)));d=prepare25(d);assert(liveLast35(d));assert(d.foes.some(e=>e.last35))
 n=0;while(!d.road33.arrived&&n++<3000)step(d);assert(d.road33.arrived)
})
test('정해진 구간에서만 시작하고 예전 저장이나 도착한 뒤에는 서지 않는다',()=>{
 const ok=()=>true
 for(const s of [begins35[0]-3,begins35[2]+3]){const d=field(s);d.foes.forEach(e=>e.down=30);Object.assign(d,at35(s,1.6));d.foes.forEach(e=>{e.x=0;e.z=0});assert.equal(gateTick35(d,ok),'');assert.equal(d.road33.last35,undefined)}
 const d=field(begins35[0]+5);d.foes.forEach(e=>{e.down=30;e.x=0;e.z=0});d.road33.arrived=true;assert.equal(gateTick35(d,ok),'');delete d.road33.arrived
 assert.match(gateTick35(d,ok),/정문 앞 감염자 무리 · 뒤에서/);assert.equal(d.road33.last35.all,6);assert.equal(d.road33.nest,nests35.length)
 const old=startRoad33(prepare25(nightShift24(newCoast(),8)));assert.equal(gateTick35(old,ok),'');assert.equal(old.road33.last35,undefined)
})
test('모두 쓰러뜨리면 보상을 받고, 지나쳐 도착하면 보상 없이 끝난다',()=>{
 const make=()=>{const d=field(begins35[0]+5);d.foes.forEach(e=>{e.down=30;e.x=0;e.z=0});gateTick35(d,()=>true);return d}
 const d=make();for(const e of d.foes)if(e.last35)e.down=1
 d.clock+=1;const said=gateTick35(d,()=>true);assert.match(said,/모두 쓰러뜨렸습니다 · .+/);assert.equal(d.road33.last35.done,true);assert.equal(events35(d)[0],1);assert.equal(events35(d)[1],7)
 d.clock+=1;assert.equal(gateTick35(d,()=>true),'','보상은 한 번만')
 const p=make();p.road33.arrived=true;p.clock+=1;assert.equal(gateTick35(p,()=>true),'');assert(p.road33.last35.end&&!p.road33.last35.done);assert.equal(events35(p)[0],0)
})
test('시작 문구와 남는 안내는 걷기, 자전거, 오토바이에 맞는다',()=>{
 for(const [kind,line,tip] of [['',/뒤에서 먼저 치거나/,/가면 안전합니다/],['cycle',/내려서/,/내리세요/],['kick',/내려서/,/내리세요/],['bike',/사이로 빠르게/,/내리세요/]]){
  const d=field(begins35[0]+5);d.foes.forEach(e=>{e.down=30;e.x=0;e.z=0})
  if(kind){Object.assign(d.cars[0],{x:d.x,z:d.z,yaw:d.yaw,v:6,model34:kind,locked:false,flat:false});d.seat=0}
  assert.match(gateTick35(d,()=>true),line);assert.match(gateHint35(d),tip)
  d.foes.forEach(e=>delete e.target);const guide=trainer34();let shown='';for(let i=0;i<400&&!tip.test(shown);i++){d.clock++;shown=guide(d,plan35(d),{guide34:'normal'},true,false,'','').text}
  assert.match(shown,tip)
  const c=d.cars[d.seat]||d,q=at35(gate-30,1.6);c.x=q.x;c.z=q.z;assert.equal(gateHint35(d),'')
  c.x=at35(gate-60,1.6).x;c.z=at35(gate-60,1.6).z;assert(gateHint35(d));d.road33.arrived=true;assert.equal(gateHint35(d),'')
 }
})
test('서 있거나 세워 둔 차 안에서는 뒷무리가 듣지 못한다',()=>{
 const d=field(begins35[0]+5);d.foes.forEach(e=>{e.down=30;e.x=0;e.z=0});gateTick35(d,()=>true)
 const e=d.foes.find(e=>e.last35===2),q=at35(where35(e.x,e.z).s-15,1);Object.assign(d,{x:q.x,z:q.z,clock:1200,moving24:false})
 gateTick35(d,()=>true);assert.equal(e.target,undefined);d.moving24=true;gateTick35(d,()=>true);assert.equal(e.target?.last,true);delete e.target
 Object.assign(d.cars[0],{x:q.x,z:q.z,v:0});d.seat=0;gateTick35(d,()=>true);assert.equal(e.target,undefined);d.cars[0].v=5;gateTick35(d,()=>true);assert.equal(e.target?.last,true)
})
test('방송 뒤 세 사람이 차례로 걸어 들어오고 벽을 지나지 않는다',()=>{
 const d=cast(false);assert.equal(people35(d).length,0)
 assert.deepEqual([60,240,540].map(t=>people35(d,d.road33.cast35+t+1).length),[1,2,3])
 for(const q of crew35)assert.equal(q.kind.length,1);assert(gathered35<30*80)
 const last={}
 for(let t=0;t<=gathered35+60;t++)for(const q of people35(d,d.road33.cast35+t)){
  assert(clearance35(q.x,q.z)>=.7,'틱 '+t+' 사람 '+q.id+' 폭 '+clearance35(q.x,q.z).toFixed(2))
  const p=last[q.id];if(p){assert(Math.hypot(p.x-q.x,p.z-q.z)<.075);assert(Math.abs(Math.atan2(Math.sin(p.yaw-q.yaw),Math.cos(p.yaw-q.yaw)))<.35)}
  last[q.id]={x:q.x,z:q.z,yaw:q.yaw}
 }
 assert(people35(d,d.road33.cast35+gathered35+60).every(q=>q.pace===0))
})
test('도운 사람이 있으면 네 명, 없으면 세 명이고 그릴 때 빈 자리를 건너뛴다',()=>{
 for(const [help,n] of [[true,4],[false,3]]){const d=cast(help);d.clock+=gathered35;assert.equal(people35(d).length,n);assert.equal(helped35Count(d),n);assert.equal(crewTick35(d),'생존자 '+n+'명이 학교에 모였습니다')}
 const bay=readFileSync(new URL('../src/bay23.js',import.meta.url),'utf8');assert.match(bay,/for\(const p of passengers\)if\(p\)p\.rig\.visible=false/)
})
test('탈것에 탄 채로도 가까운 사람까지의 거리를 옳게 잰다',()=>{
 const d=cast(false),q=crew35[2].end;d.clock+=gathered35;d.seat=0;Object.assign(d.cars[0],{x:q.x+5,z:q.z})
 assert(Math.abs(people35(d).find(p=>p.id===2).far-5)<.01)
})
test('무전 답과 들어온다는 말, 인사는 한 번씩만 나온다',()=>{
 const d=cast(true),said=[],at=(m)=>{d.clock=d.road33.cast35+m;return crewTick35(d)};Object.assign(d,place35(wing35,24,-4))
 assert.match(at(75),/무전 · “방송 들었어요/);assert.match(at(420),/마중 나가 보세요/);assert.equal(at(76),'')
 d.clock=d.road33.cast35+gathered35+90
 for(const q of people35(d).map(q=>({...q}))){Object.assign(d,{x:q.x+1.2,z:q.z});for(let i=0;i<125;i++){d.clock++;const m=crewTick35(d);if(m)said.push(m)}}
 assert.equal(said.length,4);assert(said.every(m=>/^생존자 · “.+”$/.test(m)));assert.equal(new Set(said).size,4);assert(valid20('road35',copy(d)))
 assert.match(goalInside35(d,{task:null}),/학교 탐험/)
 const drive=readFileSync(new URL('../src/drive23.js',import.meta.url),'utf8');assert.match(drive,/const place=roadTick33\(d,easy\);return d\.road33\.map&&crewTick35\(d\)\|\|place\|\|msg/)
})
test('방송을 보내면 정문 앞에 남은 감염자는 길 아래로 흩어진다',()=>{
 const d=field(3960);Object.assign(d.road33,{arrived:true,stage:15,arrive35:d.clock,inside:{v:1,power:true,sheet:true,cast:true,seen:[],taken:[]}})
 cast35(d,(x,z)=>!haven35(x,z)&&walkable(d,x,z));assert.equal(d.road33.cast35,d.clock)
 for(const e of d.foes)assert(e.down||where35(e.x,e.z).s<=gate-230);assert(valid20('road35',copy(d)))
})
test('예전 저장은 그대로 열리고 없는 시간을 지어내지 않는다',()=>{
 const d=cast(true);for(const k of ['last35','arrive35','cast35','rode35','falls35','met35'])delete d.road33[k]
 assert(valid20('road35',copy(d)));assert.deepEqual(former35(d),{v:1,n:1,casts:1,people:4});d.road33.kills=41;const moved=former35(d);assert.equal(moved.kills,41);assert(validBest35(moved));assert.equal(book35(moved,{...d,road33:{...d.road33,kills:3}},'gate').best.kills,41);d.road33.kills=0;assert.equal(lines35(d).some(q=>q[0]==='time'),false)
 const h=prepare25(copy(d));assert.equal(people35(h).length,4);assert(people35(h).every(q=>q.pace===0));assert.equal(h.road33.arrive35,undefined)
 const walkOnly=field(3000);assert.equal(former35(walkOnly),null);const e=field(3920);delete e.road33.last35;e.foes[0].last35=2;settleEnding35(e);assert.equal(e.foes[0].last35,undefined)
})
test('기록은 더 나은 값만 바꾸고 소수점 시계에도 깨지지 않는다',()=>{
 const d=cast(true);d.road33.arrive35=9000.5;d.road33.rode35=0;d.road33.kills=12
 const a=book35(undefined,d,'gate');assert.deepEqual(a.won,[]);assert.equal(a.best.time,9001);assert.equal(a.best.foot,9001);assert.equal(a.best.n,1);assert(valid20('best',{wins:0,max:0,road35:a.best}))
 d.road33.arrive35=12000;d.road33.kills=20;const b=book35(a.best,d,'gate');assert.deepEqual(b.won,['kills']);assert.equal(b.best.time,9001);assert.equal(b.best.n,2)
 d.road33.arrive35=8000;d.road33.rode35=900;const c=book35(b.best,d,'gate');assert.deepEqual(c.won,['time']);assert.equal(c.best.foot,9001)
 const e=book35(c.best,d,'cast');assert.equal(e.best.casts,1);assert.equal(e.best.n,3)
 delete d.road33.rode35;d.road33.arrive35=200;assert.equal(book35(undefined,d,'gate').best.time,undefined,'중간부터 연 예전 길은 5분이 넘을 때만 센다')
 for(const bad of [{v:1,n:-1,casts:0},{v:1,n:1,casts:0,time:1.5},{v:1,n:1,casts:0,time:'9'},{v:2,n:1,casts:0},null,[]])assert.equal(validBest35(bad),false)
 assert.equal(valid20('best',{wins:0,max:0,road35:{v:1,n:1,casts:0,time:-5}}),false);assert(valid20('best',{wins:0,max:0}))
})
test('손상된 기록은 제목 화면이 덮어쓰지 않는다',()=>{
 const box=new Map([['ys2050.v3.best','{"wins":3,"max":2,"kills":-1}']]),disk={getItem:k=>box.get(k)??null,setItem:(k,v)=>box.set(k,String(v)),removeItem:k=>box.delete(k)}
 const store=makeStore(()=>disk);store.get('best',{});assert(store.bad.has('best'))
 const game=readFileSync(new URL('../src/game.js',import.meta.url),'utf8');assert.match(game,/if\(!store20\.bad\.has\('best'\)\)save\('best',record\)/)
})
test('새 저장 칸은 실제 거리 길에서만, 정해진 범위에서만 받는다',()=>{
 const d=cast(true);d.road33.last35={at:5,all:6,fell:2,end:90};assert(validEnding35(d))
 for(const [k,v] of [['cast35',-1],['cast35',d.clock+1],['met35',[5]],['met35',[1,1]],['met35','1'],['rode35','x'],['rode35',-1],['falls35',1.5],['last35',null],['last35',{at:5,all:7,fell:0}],['last35',{at:5,all:3,fell:4}],['last35',{at:5,all:3,fell:3,done:true}],['last35',{at:5,all:3,fell:1,end:2}],['last35',{all:3,fell:1}],['arrive35',NaN]]){const c=cast(true);c.road33[k]=v;assert.equal(validEnding35(c),false,k+' '+JSON.stringify(v))}
 const c=cast(true);c.foes[0].last35=3;assert.equal(validEnding35(c),false)
 const old=startRoad33(prepare25(nightShift24(newCoast(),8)));assert(validEnding35(old));old.road33.rode35=3;assert.equal(validEnding35(old),false)
})
test('결과 창은 시간, 이동, 처치, 도운 사람을 보이고 새 기록을 표시한다',()=>{
 const d=cast(true);d.road33.arrive35=28440;d.road33.rode35=812;d.road33.kills=14
 const text=result35(d,['time']).replace(/<[^>]+>/g,' ');assert.match(text,/15분 48초/);assert.match(text,/걸어서 3\.1 km · 차량 0\.8 km/);assert.match(text,/새 기록/);assert.match(text,/게임 속 건물 내부는 실제와 다르게 구성했습니다/)
 assert.match(relief35Panel(d,[]).replace(/<[^>]+>/g,' '),/도운 사람\s+4명/)
 d.road33.rode35=4100;assert.equal(lines35(d).find(q=>q[0]==='way')[2],'차량 4.1 km');d.road33.rode35=0;assert.match(lines35(d).find(q=>q[0]==='way')[2],/^걸어서 4\.0 km$/)
 assert.equal(minutes35(28440),'15분 48초');assert.equal(minutes35(300),'10초')
 d.road33.falls35=0;assert.match(style35(d),/한 번도 쓰러지지 않고/);d.road33.falls35=4;assert.match(style35(d),/여러 번 쓰러졌지만/);assert.equal(falls35(d),4);assert.equal(kills35(d),14)
 const map=roadPanel33(d,button,true,{},true);assert.match(map,/임무 결과 보기/);assert.equal(/임무 결과 보기/.test(roadPanel33(field(3000),button,true,{},true)),false)
 assert.match(result33(startRoad33(prepare25(nightShift24(newCoast(),8)))),/광장에서 정문까지 무사히 도착했습니다/)
})
test('제목과 생존 기록에 최고 기록이 보이고 기록이 없으면 예전과 같다',()=>{
 const d=cast(true),best={v:1,n:3,casts:2,time:28440,foot:30000,kills:21,people:4}
 const order=h=>[...h.matchAll(/data-action="(route35|resume35|route33)"/g)].map(m=>m[1]),args=[null,'normal','','',undefined,false,null]
 assert.deepEqual(order(menu(...args,d,best)).slice(0,2),['route35','resume35']);assert.match(menu(...args,d,best),/광장에서 다시 시작[\s\S]*최고 15분 48초/)
 const half=cast(true);half.road33.inside={...half.road33.inside,cast:false};delete half.road33.cast35;assert.equal(order(menu(...args,half,best))[0],'resume35')
 const page=results({wins:0,max:0,road35:best}).replace(/<[^>]+>/g,' ');assert.match(page,/학교 가는 길/);assert.match(page,/15분 48초/);assert.match(page,/항구 탈출/)
 assert.equal(/학교 가는 길/.test(results({wins:0,max:0})),false)
})
test('사람들이 한꺼번에 곁에 있어도 인사는 하나씩, 앞사람 말이 끝난 뒤에 나온다',()=>{
 const d=cast(true);d.clock+=gathered35+200;const q={...people35(d).find(q=>q.id===0)};Object.assign(d,{x:q.x+1,z:q.z})
 assert.match(crewTick35(d),/라디오를 듣고/);const p={...people35(d).find(q=>q.id===1)};Object.assign(d,{x:p.x+1,z:p.z})
 d.clock+=30;assert.equal(crewTick35(d),'');assert.deepEqual(d.road33.met35,[0],'못 한 인사는 기록에 남기지 않는다')
 d.clock+=95;assert.match(crewTick35(d),/불 켜진 창/)
})
test('첫 여정의 방송에는 새 기록을 붙이지 않고 두 번째부터 붙인다',()=>{
 const d=cast(true);d.road33.kills=17;d.road33.cast35=undefined;delete d.road33.cast35;const a=book35(undefined,d,'gate').best;assert.equal(a.people,1)
 d.road33.cast35=d.clock;d.road33.kills=20;const b=book35(a,d,'cast');assert.deepEqual(b.won,[]);assert.equal(b.best.people,4);assert.equal(b.best.kills,20)
 const c=book35({...b.best,people:3},{...d,road33:{...d.road33,kills:25}},'gate');assert.deepEqual(c.won,['kills','people'])
})
test('한 줄 평과 사건 수는 아래 숫자와 어긋나지 않는다',()=>{
 const d=cast(true);d.road33.rode35=800;d.road33.kills=17;d.road33.falls35=1;assert.match(style35(d),/쓰러져도 다시 일어나/);d.road33.falls35=0;assert.match(style35(d),/^무사히/)
 // 검문소는 지나치기만 해도 끝나지만 경찰 보급함을 열어야 해결로 센다.
 const post=spots35.findIndex(q=>q.kind==='post');assert(post>=0);const e=cast(false);e.road33.scenes35={check:{at:1,end:9,done:true}};assert.equal(events35(e)[0],0);e.road33.spots35=[post];assert.equal(events35(e)[0],1)
 e.road33.scenes35=Object.fromEntries(Object.keys(scenes35).map(k=>[k,{at:1,done:true}]));e.road33.last35={at:1,all:6,fell:6,end:2,done:true};e.road33.falls35=1;assert.match(style35(e),/모두 해결/);delete e.road33.last35;assert.match(style35(e),/거의 다 해결/)
})
test('도보 최단 시간은 거리의 새 기록처럼 보이지 않는다',()=>{
 const d=cast(true);d.road33.rode35=0;const text=result35(d,['foot']).replace(/<[^>]+>/g,' ');assert.match(text,/이동\s+도보 최단 시간/);assert.equal(/새 기록/.test(text),false)
})
