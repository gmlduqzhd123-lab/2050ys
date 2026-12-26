import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {newCoast,prepare25,coastTick,walkable,wave23,swap35,tow23,board23} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {startRoad33} from '../src/route33.js'
import {startRoad35,plan35,route35} from '../src/route35.js'
import {at35,where35,begin35,clearance35,blocks35,places35,fork35} from '../src/street35.js'
import {bends35,lane35,ahead35,stand35,warm35,skirt35} from '../src/lane35.js'
import {jams35} from '../src/jam35.js'
import {arms24} from '../src/arsenal24.js'
import {gift35} from '../src/needs35.js'
import {nosed35,nose35,berth35} from '../src/rides35.js'
import {trainer34} from '../src/trainer34.js'
import {radio35,calls35} from '../src/radio35.js'
import {before35,after35,fallCard35} from '../src/feel35.js'
import {valid20,makeStore,prefix} from '../src/storage20.js'
import {button} from '../src/panels.js'

const copy=d=>JSON.parse(JSON.stringify(d)),gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),o={guide34:'friendly',level35:'easy'}
const field=(s=begin35+60,u=1.6)=>{
 const d=startRoad35(prepare25(nightShift24(newCoast(),8))),q=at35(s,u);Object.assign(d,{x:q.x,z:q.z,yaw:q.yaw});d.clock=400
 let i=0;while(route35[i+1].s<=s)i++;d.road33.stage=Math.min(i,route35.length-2);d.road33.nest=8
 return calm(d)
}
const calm=d=>{d.foes.forEach((e,i)=>{Object.assign(e,{x:route35[0].x,z:route35[0].z,down:30});delete e.hide35;delete e.target});return d}
const foe=(d,k,ahead,more={})=>{const e=d.foes[k],a=d.yaw;Object.assign(e,{x:d.x+Math.sin(a)*ahead,z:d.z-Math.cos(a)*ahead,down:0,kind25:3,notice:d.clock-40,target:{x:d.x,z:d.z,until:d.clock+900},face:a+Math.PI},more);return e}
const legs=(list,need,what)=>{for(let i=1;i<list.length;i++){const [a,b]=[list[i-1],list[i]],n=Math.ceil(gap(a,b)/.25);for(let k=0;k<=n;k++)assert(clearance35(a.x+(b.x-a.x)*k/n,a.z+(b.z-a.z)*k/n)>=need,what+' '+where35(a.x,a.z).s.toFixed(0))}}

test('34.22 걷는 안내선은 버려진 차와 방호벽을 한 곳도 뚫고 지나가지 않는다',()=>{
 // 예전의 곧은 줄은 서른 곳 넘게 막혀 있었다.
 let was=0,inside=false
 for(let s=72;s<places35.gate-20;s+=.5){const p=at35(s,s>fork35&&s<places35.bend?.8:1.6),hit=clearance35(p.x,p.z)<.4;if(hit&&!inside)was++;inside=hit}
 assert(was>=30,was)
 const line=lane35(72,places35.gate-30);assert(line.length>250);let last=0
 for(let s=72;s<places35.gate-60;s+=60){const part=lane35(s,s+72);legs(part,.45,'걷는 줄');for(const q of part)assert(q.s>s&&q.s<s+72);last=s}
 assert(last>3800)
 // 어디에서 이어 해도 같은 줄이 나온다.
 const key=q=>q.s.toFixed(1)+'/'+q.x.toFixed(2),far=lane35(1990,2050).map(key);lane35(3000,3060);assert.deepEqual(lane35(1990,2050).map(key).filter(k=>far.includes(k)),far)
 for(const drive of [false,true])for(const q of bends35(drive))legs(q.bend,drive?1.1:.45,drive?'차의 줄':'걷는 줄')
})

test('34.22 안내가 가리키는 첫 점까지는 언제나 곧게 갈 수 있다',()=>{
 let n=0
 for(let s=76;s<places35.gate-30;s+=7)for(const u of [1.6,-2,4.4]){
  const p=at35(s,u);if(clearance35(p.x,p.z)<.4||jams35.some(q=>Math.abs(q.s-s)<30))continue
  const list=ahead35(p,where35(p.x,p.z).s,places35.gate-8);assert(list,s+'/'+u);n++
  const own=clearance35(p.x,p.z);legs([p,...list],Math.min(own-.06,.33),'첫 점 '+s+'/'+u)
 }
 assert(n>1200,n)
 // 화살표만 보고 걸어도 예전에 걸리던 차들을 지나간다.
 for(const [s,u] of [[245,1.6],[413,4.2],[581,1.6],[605,4.2],[770,1.6],[1226,1.6],[2171,4.2],[2414,4.2],[2816,1.6],[3320,4.2]]){
  const d=field(s,u)
  for(let t=0;t<300;t++){calm(d);const q=plan35(d).path[1];d.yaw=Math.atan2(q.x-d.x,d.z-q.z);d.stamina25=100;coastTick(d,0,1,false,false,d.yaw,true)}
  assert(where35(d.x,d.z).s>s+28,s+'/'+u+' → '+where35(d.x,d.z).s.toFixed(0))
 }
})

test('34.22 고장 나 세워 둔 차가 앞을 가리면 그 둘레로 돌아가라고 한다',()=>{
 // 검문소 방호벽에 코를 박은 화물차와, 교문을 가로막은 버스.
 for(const [s,u,model,cs,cu,turn,goal] of [[2000.4,5.6,'',2000,3.7,.2,2030],[1997,2.5,'',2000,3.5,.05,2030],[2001,5.2,'bus',1999.1,3.3,0,2030],[4017.8,3,'bus',4020.5,5.5,Math.PI/2,0]]){
  const d=field(s,u),q=at35(cs,cu),v=d.cars[2];if(!goal)d.road33.stage=14;delete v.model34;if(model)v.model34=model;Object.assign(v,{x:q.x,z:q.z,yaw:q.yaw+turn,v:0,hp:0,flat:false,locked:false})
  assert(walkable(d,d.x,d.z),s+'/'+u);let t=0
  for(;t<500&&!d.road33.arrived&&!(goal&&where35(d.x,d.z).s>goal);t++){calm(d);const path=plan35(d).path,to=path.find((q,i)=>i&&(i===path.length-1||gap(q,d)>.6));d.yaw=Math.atan2(to.x-d.x,d.z-to.z);d.stamina25=100;coastTick(d,0,1,false,false,d.yaw,true)}
  assert(t<500,s+'/'+u+' '+model)
 }
})

test('34.22 세워 둔 차로 다가가는 동안 길 찾기가 화면을 멈추게 하지 않고, 차로 갈 때는 차 너비만큼 비켜 간다',()=>{
 // 걸어서: 안내선 위에 선 차까지 15 m 를 걷는 동안 헛된 긴 계산을 되풀이하지 않는다.
 let heavy=0
 for(const s of [84,431,1301]){const d=field(s-17);const q=at35(s,2.1);Object.assign(d.cars[0],{x:q.x,z:q.z,yaw:q.yaw});plan35(d);for(let k=0;k<30;k++){const p=at35(s-17+k*.5,1.6);Object.assign(d,{x:p.x,z:p.z});const t=process.cpuUsage().user;plan35(d);if(process.cpuUsage().user-t>25000)heavy++}}
 assert(heavy<=8,heavy)
 // 차로: 몸통 반지름 1 m 인 차의 안내선은 세워 둔 차에서 늘 1.05 m 넘게 떨어져 있다.
 for(const s of [1301,1449,1745,2929]){
  const d=field(s-10,1),v=d.cars[0],o=d.cars[1],q=at35(s,2.5);delete v.model34;Object.assign(v,{x:d.x,z:d.z,yaw:d.yaw,v:0,locked:false,flat:false,fuel:80,hp:100});d.seat=0;Object.assign(o,{x:q.x,z:q.z,yaw:q.yaw})
  const path=plan35(d).path;let far=0
  for(let i=1;i<path.length&&far<16;i++){const [a,b]=[path[i-1],path[i]],n=Math.max(1,Math.ceil(gap(a,b)/.25));for(let k=1;k<=n;k++){far+=gap(a,b)/n;const r=berth35(o,1,a.x+(b.x-a.x)*k/n,a.z+(b.z-a.z)*k/n);assert(r>1.05,s+' '+far.toFixed(1)+' m 앞 '+r.toFixed(2))}}
 }
})

test('34.22 쓰러지면 마지막 경유지보다 뒤로 가지 않고 가까운 길 위에서 일어난다',()=>{
 for(const [easy,back] of [[true,45],[false,45],['hard',90]])for(let s=route35[0].s+14;s<places35.gate-14;s+=41){
  const p=at35(s,1.6);if(clearance35(p.x,p.z)<.4)continue
  const d=field(s);d.run24.health=5;foe(d,3,.7);foe(d,4,2);let e
  for(let t=0;t<90&&e?.type!=='fell';t++){d.stamina25=0;const was=before35(d);e=after35(d,was,coastTick(d,0,0,false,false,d.yaw,easy))}
  assert.equal(e?.type,'fell',s+'');const w=where35(d.x,d.z),home=route35[d.road33.stage]
  assert(walkable(d,d.x,d.z));assert.equal(d.run24.health,65);assert(valid20('road35',copy(d)),s+'')
  assert(w.s>=home.s-9,s+'');assert(s-w.s<=back+30||gap(d,home)<9.1,s+' → '+w.s.toFixed(0))
  if(s-back>home.s+30)assert(s-w.s>=back-2,s+' → '+w.s.toFixed(0))
  for(const q of d.foes)assert(q.down||gap(q,d)>=12)
  const card=fallCard35(d,e,button)
  assert(gap(d,home)<10?card.includes(home.name):/쓰러진 곳에서 약 \d+ m 뒤<\/b>에서 다시/.test(card));assert.doesNotMatch(card,/NaN|undefined/)
 }
 // 스스로 고른 긴급 귀환은 예전처럼 경유지로 간다.
 const d=field(route35[5].s+150);d.road33.stage=5;tow23(d);assert(gap(d,route35[5])<9.1)
 const q=stand35(700);assert(Math.abs(where35(q.x,q.z).s-700)<1);assert(Math.cos(q.yaw-at35(700,0).yaw)>.8,'앞을 보고 일어난다')
})

test('34.22 경유지 보급은 탄약이나 약이 다 떨어졌을 때만, 경유지마다 한 번 받는다',()=>{
 const pass=(d,i,easy)=>{const q=at35(route35[i].s-2.4,1.6);Object.assign(d,{x:q.x,z:q.z,yaw:q.yaw});d.road33.stage=i-1;let said='';for(let t=0;t<40&&!said;t++){calm(d);said=/통과/.test(said=coastTick(d,0,1,false,false,d.yaw,easy)||'')?said:''}return said}
 const dry=()=>{const d=field();d.kit.clip.fill(0);d.kit.reserve.fill(0);d.run24.med=d.run24.food=0;d.run24.health=40;return d}
 const d=dry(),said=pass(d,4,false);assert.match(said,/통과 · 구호소 보급: 권총 탄약 9 · 붕대$/);assert.equal(d.kit.reserve[2],9);assert.equal(d.run24.med,1);assert(valid20('road35',copy(d)))
 // 남아 있으면 주지 않고 남은 거리를 알린다.
 assert.match(pass(d,5,false),/통과 · 학교까지 \d/);assert.equal(d.kit.reserve[2],9)
 // 되돌아갔다 다시 지나도 한 번뿐이다.
 d.kit.reserve[2]=0;for(const s of [route35[5].s-9,route35[5].s-2]){const q=at35(s,1.6);Object.assign(d,{x:q.x,z:q.z,yaw:q.yaw});for(let t=0;t<30;t++){calm(d);coastTick(d,0,1,false,false,d.yaw,false)}}assert.equal(d.kit.reserve[2],0)
 const h=dry();pass(h,4,'hard');assert.equal(h.kit.reserve[2],5,'어려움은 절반이다')
 const w=dry();w.run24.health=80;gift35(w,false);assert.equal(w.run24.med,0,'많이 다치지 않았으면 붕대는 남겨 둔다')
})

test('34.22 빈 총으로 공격하면 장갑을, 장갑도 비었으면 근접 무기를 꺼낸다',()=>{
 const empty=()=>{const d=field();d.kit.slot=2;d.kit.clip[2]=d.kit.reserve[2]=0;return d}
 const d=empty(),e=foe(d,3,2.5);assert.equal(swap35(d,true),'권총 탄약 없음 · 파동 장갑 사용');assert.equal(d.kit.slot,0);assert.match(wave23(d,0,0,true),/처치/);assert(e.down);assert.equal(swap35(d,true),'')
 const c=empty();c.road33.palm35={n:0,wait:60};assert.match(swap35(c,false),/쇠파이프 사용/);assert.equal(c.kit.slot,1);assert(valid20('road35',copy(c)))
 const r=empty();r.kit.reserve[2]=4;assert.equal(swap35(r,true),'','예비 탄약이 있으면 재장전한다');assert.equal(r.kit.slot,2)
 const glass=empty();glass.field25.optic=true;assert.equal(swap35(glass,true),'','쌍안경을 보는 동안에는 바꾸지 않는다')
 const safe=empty(),end=route35.at(-1);Object.assign(safe,{x:end.x,z:end.z});assert.equal(swap35(safe,true),'')
 // 짧은 도심 경로는 예전 그대로다.
 const city=startRoad33(prepare25(nightShift24(newCoast(),8)));city.kit.slot=2;city.kit.clip[2]=city.kit.reserve[2]=0;assert.equal(swap35(city,true),'');assert.equal(city.kit.slot,2)
 // 빈 총을 들고 걷는 동안 급한 안내가 길 안내를 가리지 않는다.
 const g=trainer34(),w=empty();w.road33.lessons={moved:true,attacked:true,healed:false,looted:true,rides:true,deaths:0};let text='';for(let t=0;t<200;t++){calm(w);w.clock++;text=g(w,plan35(w),o,true,false,'','').text}assert.doesNotMatch(text,/다른 무기/);assert.match(text,/^↑ /)
})

test('34.22 앞이 막힌 차에서는 뒤로 빼라고 한다',()=>{
 const van=blocks35.find(q=>q.kind==='van'&&jams35.every(j=>Math.abs(j.s-where35(q.x,q.z).s)>60)&&Math.abs(where35(q.x,q.z).u)<4),s=where35(van.x,van.z).s
 const d=field(s-9,where35(van.x,van.z).u),v=d.cars[0];d.road33.lessons={moved:true,attacked:true,healed:false,looted:true,rides:true,deaths:0}
 for(const i of [1,2]){const q=at35(1420+i*14,0);Object.assign(d.cars[i],{x:q.x,z:q.z,yaw:q.yaw})}
 Object.assign(v,{x:d.x,z:d.z,yaw:d.yaw,v:0,locked:false,flat:false,fuel:80,hp:100});d.seat=0
 const g=trainer34(),say=(up,n)=>{let tip;for(let t=0;t<n;t++){calm(d);coastTick(d,0,up,false,false,undefined,true);tip=g(d,plan35(d),o,true,false,'','')}return tip.text}
 assert.doesNotMatch(say(1,60),/막혔/);assert.match(say(1,130),/^막혔습니다 · 스틱을 아래로 당겨 뒤로 빼세요$/);assert.equal(nosed35(d),1)
 // 손을 떼고 읽는 동안에도 남아 있고, 뒤로 빠지면 사라진다.
 assert.match(say(0,60),/^막혔습니다/);assert.doesNotMatch(say(-1,40),/막혔/);assert.equal(nosed35(d),0)
 assert(valid20('road35',copy(d)),'막힌 시간은 기록에 남지 않는다')
 // 내렸다가 다시 타면 앞이 열렸을 수 있으므로 잊는다.
 for(let i=0;i<60;i++)nose35(d,1,false,0);assert.equal(nosed35(d),1);v.v=0;d.seat=-1;const side=at35(where35(v.x,v.z).s,where35(v.x,v.z).u+1.7);Object.assign(d,{x:side.x,z:side.z});board23(d,0,true);assert.equal(d.seat,0);assert.equal(nosed35(d),0)
})

test('34.22 세워 둔 차 옆구리에 닿은 차는 끼지 않고 스쳐 지나간다',()=>{
 // 자동 운전이 화물차 옆에서 꼼짝하지 못했던 자리와 각도.
 for(const [model,s,u,turn,other,os,ou] of [['police',1914.87,.69,-.14,'truck',1916.9,2.53],['bus',1899.88,1.39,-.02,'bike',1900.9,3.0]]){
  const d=field(s,u),[v,o]=[d.cars[2],d.cars[1]],q=at35(os,ou);v.model34=model;if(other==='truck')o.model34='truck';else o.model34=other
  Object.assign(v,{x:d.x,z:d.z,yaw:d.yaw+turn,v:0,locked:false,flat:false,fuel:80,hp:100});Object.assign(o,{x:q.x,z:q.z,yaw:q.yaw});d.seat=2
  if(!walkable({...d,cars:d.cars.map((c,i)=>i===2?{...c,x:0,z:0}:c)},v.x,v.z))continue
  for(let t=0;t<150;t++){calm(d);coastTick(d,0,1,false,false,undefined,true)}
  assert(where35(v.x,v.z).s>s+8,model+' '+where35(v.x,v.z).s.toFixed(1));assert.deepEqual([o.x,o.z],[q.x,q.z]);assert(valid20('road35',copy(d)))
 }
})

test('34.22 버려진 차 옆에 차를 세워 둬도 화살표만 따라가면 길을 오락가락하지 않고 빠져나간다',()=>{
 const cross=(d,to)=>{let turns=0,old=null;for(let t=0;t<520;t++){calm(d);const path=plan35(d).path,q=path.find((q,i)=>i&&(i===path.length-1||gap(q,d)>.6)),yaw=Math.atan2(q.x-d.x,d.z-q.z);if(old!==null&&Math.abs(Math.atan2(Math.sin(yaw-old),Math.cos(yaw-old)))>1.2)turns++;old=d.yaw=yaw;d.stamina25=100;coastTick(d,0,1,false,false,yaw,true);if(where35(d.x,d.z).s>to)return turns}return -1}
 // 왼쪽과 오른쪽을 끝없이 오가던 자리: 버려진 승합차나 버스 바로 너머에 제 차가 서 있다.
 for(const [model,x,z,yaw] of [['police',-764.85,-1413.91,-1.873],['police',-1399.83,-1542.81,-1.362],['moto',-2298.07,-2042.82,-1.224],['bus',-874.59,-1414.29,-1.545],['bus',-255.62,-998.88,-1.519]]){
  const s=where35(x,z).s;for(const back of [43.4,45,46.7]){const d=field(s-back),p=stand35(s-back);d.cars[0].model34=model;Object.assign(d.cars[0],{x,z,yaw});Object.assign(d,{x:p.x,z:p.z});const turns=cross(d,s+7);assert(turns>=0&&turns<=6,model+' '+s.toFixed(1)+' '+back+' → '+turns)}
 }
 // 세워 둔 차가 경유지를 덮고 있어도 앞쪽 길로 돌아간다.
 for(const [i,model,ds] of [[1,'bus',1.5],[1,'bus',0],[5,'medic',0],[8,'bus',-1.5]]){
  const s=route35[i].s,q=at35(s+ds,1.6),d=field(s-20);d.cars[0].model34=model;Object.assign(d.cars[0],{x:q.x,z:q.z,yaw:q.yaw});assert(cross(d,s+9)>=0,route35[i].name+' '+model)
 }
})

test('34.22 감염자에게 쫓기며 앞이 막혀도 속도를 내라고 하지 않고 뒤로 빼라고 한다',()=>{
 const d=field(1200),v=d.cars[0],g=trainer34();delete v.model34;Object.assign(v,{x:d.x,z:d.z,yaw:d.yaw,v:0,locked:false,flat:false,fuel:80,hp:100});d.seat=0
 const read=()=>{let x;for(let t=0;t<60;t++){calm(d);d.clock++;d.bang35=d.clock-3;x=g(d,plan35(d),o,true,false,'','').text}return x}
 assert.match(read(),/속도를 내세요/);for(let i=0;i<60;i++)nose35(d,1,false,0);assert.equal(nosed35(d),1);assert.match(read(),/막혔습니다/)
 d.cling35={on:1};assert.match(read(),/매달린 감염자/)
})

test('34.22 버려진 차 옆 보도에서는 트인 앞길을 두고 뒤로 돌아가라고 하지 않는다',()=>{
 const g=trainer34(),d=field(1049,-7.4);let text;for(let t=0;t<60;t++){calm(d);d.clock++;text=g(d,plan35(d),o,true,false,'','').text}
 assert.doesNotMatch(text,/막힌 곳/);assert(where35(plan35(d).path[1].x,plan35(d).path[1].z).s>1049)
})

test('34.22 좁은 틈 앞에서는 화살표가 곧바로 틈을 가리킨다',()=>{
 const g=trainer34(),d=field(1400);d.road33.lessons={moved:true,attacked:true,healed:false,looted:true,rides:true,deaths:0};d.clock=4000;const read=(m,theta,n)=>{let a;for(let t=0;t<n;t++){calm(d);d.clock++;const plan={...plan35(d),theta,arrow:'↑'};plan.path=[plan.path[0],{x:d.x+Math.sin(d.yaw+theta)*m,z:d.z-Math.cos(d.yaw+theta)*m}];a=g(d,plan,o,true,false,'','').text[0]}return a}
 // 25°쯤 옆의 점: 멀면 ↑ 그대로, 6 m 앞이면 돌라고 한다.
 assert.equal(read(13,0,5),'↑');assert.equal(read(13,.5,60),'↑');assert.equal(read(6,.5,60),'↗')
})

test('34.22 화살표는 시선이 조금 흔들려도 그대로이고 크게 돌면 곧 바뀐다',()=>{
 const d=field(1400),g=trainer34();d.road33.lessons={moved:true,attacked:true,healed:false,looted:true,rides:true,deaths:0};d.clock=4000
 const read=(theta,n)=>{const seen=new Set();for(let t=0;t<n;t++){calm(d);d.clock++;const plan=plan35(d);seen.add(g(d,{...plan,theta:theta(t),arrow:'↑'},o,true,false,'','').text.slice(0,1))}return [...seen].join('')}
 assert.equal(read(()=>0,60),'↑');assert.equal(read(t=>.5*Math.sin(t/9),240),'↑');assert.equal(read(t=>t%30<8?.8:0,240),'↑','잠깐 둘러본 것은 넘긴다')
 assert.equal(read(()=>-1.6,30).at(-1),'←')
 // 길이 앞에 오면 그 순간 곧은 화살표로 돌아온다. 늦으면 지나쳐 돌게 된다.
 assert.equal(read(()=>-.3,1),'↑');assert.equal(read(()=>.9,80).at(-1),'↗');assert.equal(read(()=>.35,1),'↑')
 // 화살표를 묶어도 옆길 안내는 실제 각도를 따른다.
 d.clock+=100;assert.match((()=>{let x;for(let t=0;t<90;t++){calm(d);d.clock++;const plan=plan35(d);x=g(d,{...plan,theta:1,arrow:'↗'},o,true,false,'','').text}return x})(),/^↗ 오른쪽 길로/)
})

test('34.22 첫 무전이 나오는 동안에는 급하지 않은 도움말이 끼어들지 않는다',()=>{
 const d=field(90),g=trainer34(),call=radio35();d.clock=0;let cut=0,seen=0,end=0,line=''
 for(let t=0;t<900&&!end;t++){
  calm(d);const e=d.foes[2];if(t>200)Object.assign(e,{...at35(where35(d.x,d.z).s+11,1.6),down:0,face:0});d.clock++
  // 기력이 줄어 도움말이 나올 때를 만든다.
  if(t>230){d.moving24=true;d.stamina25=20}
  g.hear(call.air);const tip=g(d,plan35(d),o,true,false,'','');line=call(d,90,tip,'',false);if(call.sound==='cut')cut++;if(line)seen++;else if(seen)end=t
 }
 assert(seen>200);assert.equal(cut,0);assert.deepEqual(d.road33.radio35,[0]);assert(calls35[0].text)
})

test('34.22 무전 중에 다른 임무로 옮겨도 그 임무의 안내는 예전 그대로다',()=>{
 const g=trainer34(),city=startRoad33(prepare25(nightShift24(newCoast(),8)));city.clock=500;foe(city,3,9);g.hear(true)
 const read=()=>g(city,{path:[{x:city.x,z:city.z},{x:city.x+Math.sin(city.yaw)*20,z:city.z-Math.cos(city.yaw)*20}],theta:0,arrow:'↑',title:'길',remaining:20,s:0},o,true,false,'','').text
 assert.equal(read(),'감염자를 향해 공격을 누르세요')
})

test('34.22 저장 공간이 모자라 남은 사본이 다른 창의 새 기록을 가리지 않는다',()=>{
 let full=false;const disk=new Map(),box={getItem:k=>disk.get(k)??null,setItem(k,v){if(full)throw Error('full');disk.set(k,String(v))},removeItem:k=>disk.delete(k)}
 const tab=()=>makeStore(()=>box),far=s=>{const d=copy(field(s));return d},at=q=>Math.round(where35(q.x,q.z).s)
 const a=tab(),b=tab();a.write('road35',far(700));a.hold('road35');full=true;a.write('road35',far(900));full=false;assert.equal(at(a.get('road35')),900)
 b.hold('road35');assert.equal(b.write('road35',far(1500)),true);assert.equal(a.write('road35',far(910)),'stale');assert.equal(at(a.get('road35')),1500)
 const game=readFileSync(new URL('../src/game.js',import.meta.url),'utf8')
 // 생존 기록을 고치는 네 곳은 모두 다른 창이 남긴 기록을 먼저 읽는다.
 assert.equal(game.split('latest35()').length-1,5)
})

test('34.22 창 두 개로 하면 나중에 저장한 기록을 예전 창이 덮어쓰지 않는다',()=>{
 const disk=new Map(),storage={getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,v),removeItem:k=>disk.delete(k)},open=()=>makeStore(()=>storage)
 const at=n=>{const d=field(route35[n].s+20);return d},a=open(),b=open(),k='road35',stage=()=>JSON.parse(disk.get(prefix+k)).road33.stage
 a.hold(k);assert.equal(a.write(k,at(2)),true);assert.equal(a.write(k,at(3)),true)
 // 둘째 창이 이어서 더 나아간 뒤에 첫 창이 닫힌다.
 assert.equal(b.get(k).road33.stage,3);b.hold(k);assert.equal(b.write(k,at(6)),true);assert(a.stale(k));assert.equal(a.write(k,at(3)),'stale');assert.equal(stage(),6);assert.equal(b.write(k,at(7)),true)
 // 이 창의 것으로 하겠다고 고르거나 새로 시작하면 다시 저장한다.
 a.hold(k);assert.equal(a.write(k,at(1)),true);assert.equal(stage(),1);assert(b.stale(k))
 // 잡아 두지 않은 기록, 지워진 기록, 공용 기기의 탭은 예전처럼 저장한다.
 assert.equal(open().write(k,at(2)),true);disk.clear();assert.equal(b.write(k,at(4)),true)
 const guest=makeStore(()=>storage,true);guest.hold(k);assert.equal(guest.write(k,at(5)),true);assert.equal(stage(),4)
 assert(b.replace({}));assert.equal(b.stale(k),false)
})

test('34.22 게임 화면은 새 규칙을 불러 쓴다',()=>{
 const game=readFileSync(new URL('../src/game.js',import.meta.url),'utf8')
 // 길게 눌러 연 무기 선택창에서 처음 떼는 손가락은 무시한다.
 assert.match(game,/if\(ui\.mode==='wheel25'\)lift35=e\.pointerId\},280\)/);assert.match(game,/e\.timeStamp-lifted35<400\)\{lifted35=-1e9;e\.preventDefault\(\);e\.stopImmediatePropagation\(\)\}\},true\)/)
 assert.match(game,/const swap=swap35\(d,easy35\(\)\),struck=wave23/);assert.match(game,/guide34\.hear\(call35\.air\)/)
 assert.match(game,/stale35=false;store20\.hold\(slot26\(h\)\)\n {2}menuOpen\('play'\);suspend\(\)/);assert.match(game,/if\(stale35\)\{twoTabs35\(d\);return\}/)
 // 멈춤 메뉴에서 나가거나 새 버전으로 갱신할 때도 진행을 몰래 버리지 않고 묻는다.
 assert.match(game,/c==='home'\)\{suspend\(\);if\(store20\.stale\(slot26\(d\)\)\)\{twoTabs35\(d\);return\}/);assert.match(game,/kept==='stale'\)\{twoTabs35\(s\.harbor23\);return\}/)
})

test('34.22.1 비켜 갈 줄은 미리 조금씩 풀어 두고, 돌아가는 길은 목표 쪽부터 찾는다',()=>{
 // 한 번에 조금씩만 쓰고 끝이 난다. 다 풀고 나면 더 할 일이 없다.
 let n=0;while(!warm35(2)&&n<2000)n++;assert(n<2000);assert.equal(warm35(0),true);assert(bends35(false).length>30&&bends35(true).length>30)
 const game=readFileSync(new URL('../src/game.js',import.meta.url),'utf8')
 assert.match(game,/if\(h\.road33\?\.map==='yeosu'\)while\(!warm35\(50\)\);/);assert.match(game,/ahead35\.lane=warm35\(4\)/)
 // 탁 트인 곳에서 10 m 앞의 목표까지: 둘레 1,600칸을 다 훑지 않고 수십 칸만 본다.
 let seen=0;const p={x:0,z:0},way=skirt35(p,[{x:0,z:-9,s:1}],(x,z)=>{seen++;return Math.hypot(x-0,z+4.5)-1.2},.42,.42)
 assert(way&&way.length>=2,'기둥을 돌아간다');assert(seen<700,seen)
 for(let i=1;i<way.length;i++)assert(Math.hypot((way[i].x+way[i-1].x)/2,(way[i].z+way[i-1].z)/2+4.5)>1.2+.3)
 assert.equal(skirt35(p,[{x:0,z:-9,s:1}],(x,z)=>Math.abs(z+4.5)-.5,.42,.42),null,'막힌 벽은 못 넘는다')
})
