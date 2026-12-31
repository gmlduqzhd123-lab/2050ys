import test from 'node:test'
import assert from 'node:assert/strict'
import {begin35,at35} from '../src/street35.js'
import {startRoad35,plan35} from '../src/route35.js'
import {startRoad33} from '../src/route33.js'
import {newCoast,prepare25,coastTick,wave23} from '../src/drive23.js'
import {dodge34} from '../src/field34.js'
import {nightShift24} from '../src/handover24.js'
import {ready24} from '../src/arsenal24.js'
import {valid20,validPrefs} from '../src/storage20.js'
import {trainer34,guidanceLevel34} from '../src/trainer34.js'
import {windup35} from '../src/assault35.js'
import {options25,wheel25,drawHud25} from '../src/hud25.js'
import {menu,results,settingsPanel} from '../src/panels.js'
import {book35,validBest35,lines35,style35} from '../src/ending35.js'
import {levels35,names35,pick35,adopt35,rank35,rule35,chooser35,begin35Level,full35,charge35,spend35,levelTick35,palmLabel35,validLevel35,arrivals35} from '../src/level35.js'

const copy=d=>JSON.parse(JSON.stringify(d)),rules={easy:true,normal:false,hard:'hard'}
// 넓고 곧은 길 한가운데에 세우고 감염자는 모두 멀리 보낸다.
const field=()=>{
 const d=startRoad35(prepare25(nightShift24(newCoast(),8))),q=at35(begin35+60,1.6)
 Object.assign(d,{x:q.x,z:q.z,yaw:q.yaw,ready:0,clock:200});d.kit.slot=0;d.field25.sos=7000;d.road33.own35.push(4);delete d.field25.pack.armor
 d.foes.forEach((e,i)=>{for(const k of ['hide35','target'])delete e[k];const far=at35(begin35+900+i*6,0);Object.assign(e,{x:far.x,z:far.z,down:0,stun:0})})
 return d
}
const foe=(d,k,ahead,side=0,more={})=>{
 const e=d.foes[k],c=Math.cos(d.yaw),s=Math.sin(d.yaw)
 return Object.assign(e,{x:d.x+s*ahead+c*side,z:d.z-c*ahead+s*side,notice:d.clock-30,target:{x:d.x,z:d.z,until:d.clock+300}},{face:Math.atan2(-(s*ahead+c*side),-(c*ahead-s*side))},more)
}
const tick=(d,n=1,easy=false)=>{let last='';for(let i=0;i<n;i++)last=coastTick(d,0,0,false,false,d.yaw,easy)||last;return last}
const shoot=(d,easy)=>{d.ready=0;return wave23(d,0,0,easy)}

test('35 난이도를 고른 적이 없으면 예전 길 안내에서 한 번만 옮긴다',()=>{
 for(const [o,want] of [[{},'easy'],[{guide34:'friendly'},'easy'],[{guide34:'normal'},'normal'],[{guide34:'survival'},'normal'],[{coach:false},'normal']]){adopt35(o,guidanceLevel34(o));assert.equal(o.level35,want)}
 // 옮긴 뒤에는 길 안내를 바꿔도 싸움 규칙이 바뀌지 않는다.
 const o={};adopt35(o,guidanceLevel34(o));o.guide34='survival';adopt35(o,guidanceLevel34(o));assert.equal(o.level35,'easy');assert.equal(rule35(o),true)
 assert.deepEqual(levels35.map(level35=>rule35({level35})),[true,false,'hard'])
 for(const level35 of levels35)assert(validPrefs({level35}))
 for(const level35 of ['','max',1,null])assert(!validPrefs({level35}))
 assert(validPrefs({}))
})
test('35 규칙 표는 예전 두 칸이 그대로이고 어려움의 예고도 0.45초보다 짧지 않다',()=>{
 assert.deepEqual([false,true,'hard'].map(k=>pick35([1,2,3],k)),[1,2,3])
 assert.deepEqual(Object.fromEntries(Object.entries(windup35).map(([k,v])=>[k,v.slice(0,2)])),{pounce:[20,28],grab:[18,25],crawl:[15,21],call:[42,54]})
 for(const v of Object.values(windup35)){assert(v[2]>=14);assert(v[2]<v[0])}
})
test('35 어려움에서도 예고를 보고 옆으로 피하면 다치지 않는다',()=>{
 for(const [k,ahead] of [[1,3.2],[0,1.5]])for(const side of [1,-1]){
  const d=field(),e=foe(d,k,ahead);let t=0
  while(!e.move35&&t++<200)tick(d,1,'hard')
  assert(e.move35,'예고가 나온다');tick(d,10,'hard');assert.equal(d.run24.health,100)
  assert.notEqual(dodge34(d,side,0,d.yaw),'');tick(d,14,'hard')
  assert.equal(d.run24.health,100,e.move35?.type+' 0.33초 뒤 회피');assert(!d.held35)
 }
})
test('35 쉬움은 장갑을 세지 않고 보통과 어려움은 여섯 번 뒤에 밀어내기만 한다',()=>{
 const e=field();for(let i=0;i<20;i++){assert.doesNotMatch(shoot(e,true)||'',/충전 중/);e.clock++}
 assert.equal(e.road33.palm35,undefined);assert.equal(charge35(e,true),undefined)
 for(const easy of [false,'hard']){
  const d=field();foe(d,3,1.5,0,{life:9});assert.equal(charge35(d,easy),full35)
  for(let n=1;n<=full35;n++){assert(!/충전 중/.test(shoot(d,easy)));assert.equal(charge35(d,easy),full35-n)}
  const a=foe(d,3,1.5,0,{life:4,down:0}),life=4,b=foe(d,4,1.4,.7,{life:1}),back=foe(d,2,-1.4,0,{life:1}),far=foe(d,6,3.4,0,{life:1})
  for(const q of [a,b,back,far]){delete q.stun;delete q.push25}
  assert.match(shoot(d,easy),/충전 중/);assert.doesNotMatch(shoot(d,easy),/처치|명중|부상/)
  assert.equal(charge35(d,easy),0)
  for(const q of [a,b]){assert(q.stun>d.clock);assert.equal(typeof q.push25,'number');assert(!q.down)}
  assert.equal(a.life,life);assert.equal(b.life,1);for(const q of [back,far]){assert(!q.stun);assert(!q.down)}
  assert(valid20('road35',copy(d)))
  const gap0=Math.hypot(a.x-d.x,a.z-d.z);tick(d,8,easy);assert(Math.hypot(a.x-d.x,a.z-d.z)>gap0+.3,'틈이 난다')
 }
})
test('35 약하게 밀면 덮치려던 감염자의 공격이 끊긴다',()=>{
 const d=field();d.road33.palm35={n:0,wait:75};const e=foe(d,0,1.5);let t=0;while(!e.move35&&t++<200)tick(d,1,'hard')
 d.road33.palm35={n:0,wait:75};tick(d,4,'hard');assert.match(shoot(d,'hard'),/충전 중/);tick(d,20,'hard')
 assert.equal(d.run24.health,100);assert(!d.held35)
})
test('35 충전은 걸으면서도 차고 어려움이 더 느리며 가득 차면 적지 않는다',()=>{
 const time=easy=>{const d=field();spend35(d,easy);assert.equal(d.road33.palm35.n,5);let t=0;while(d.road33.palm35){coastTick(d,0,1,false,false,d.yaw,easy);assert(++t<400);d.run24.health=100}return t}
 assert.equal(time(false),75);assert.equal(time('hard'),90)
 const d=field();for(let i=0;i<6;i++)assert(spend35(d,false));assert.equal(spend35(d,false),false)
 for(let i=0;i<75*6-1;i++)levelTick35(d,false);assert.equal(d.road33.palm35.n,5);levelTick35(d,false);assert.equal(d.road33.palm35,undefined);assert.equal(charge35(d,false),6)
 // 다른 무기를 들고 있거나 차에 타고 있어도 찬다.
 const g=field();spend35(g,false);ready24(g,2);for(let i=0;i<75;i++)tick(g);assert.equal(g.road33.palm35,undefined)
 const c=field();spend35(c,false);c.seat=0;c.x=c.cars[0].x;c.z=c.cars[0].z;for(let i=0;i<75;i++)tick(c);assert.equal(c.road33.palm35,undefined)
})
test('35 붙잡히면 충전이 비어도 연타로 뿌리치고 충전은 줄지 않는다',()=>{
 for(const [easy,need] of [[false,4],['hard',5]]){
  const d=field();foe(d,0,1.5);let t=0;while(!d.held35&&t++<200)tick(d,1,easy)
  assert.equal(d.held35.need,need);d.road33.palm35={n:0,wait:600}
  for(let i=0;i<need;i++){tick(d,6,easy);assert.match(wave23(d,0,0,easy),/뿌리/)}
  tick(d,1,easy)
  assert(!d.held35);assert.equal(d.road33.palm35.n,0);assert(valid20('road35',copy(d)))
 }
})
test('35 다른 무기와 다른 임무에는 충전이 없다',()=>{
 const d=field();ready24(d,2);for(let i=0;i<3;i++){shoot(d,'hard');d.clock+=30}assert.equal(d.road33.palm35,undefined)
 for(const h of [startRoad33(prepare25(nightShift24(newCoast(),8))),prepare25(nightShift24(newCoast(),8))])for(const easy of [true,false]){
  h.kit.slot=0;for(let i=0;i<9;i++)assert.doesNotMatch(shoot(h,easy)||'',/충전 중/)
  tick(h,3,easy);assert.equal(charge35(h,easy),undefined);assert.equal(h.road33?.palm35,undefined);assert.equal(h.road33?.level35,undefined)
  begin35Level(h,{level35:'hard'},'normal',true);assert.equal(h.road33?.level35,undefined)
 }
})
test('35 여정에는 도착할 때까지 쓴 가장 쉬운 난이도가 남는다',()=>{
 const d=field();begin35Level(d,{level35:'hard'},'friendly',true);assert.equal(d.road33.level35,2)
 tick(d,1,'hard');assert.equal(d.road33.level35,2);tick(d,1,false);assert.equal(d.road33.level35,1);tick(d,2,'hard');assert.equal(d.road33.level35,1);tick(d,1,true);assert.equal(d.road33.level35,0)
 assert(valid20('road35',copy(d)))
 d.road33.level35=2;d.road33.arrived=true;levelTick35(d,true);assert.equal(d.road33.level35,2,'도착한 뒤에 바꿔도 기록은 그대로다')
 // 예전 버전에서 하던 길은 그때 규칙보다 높게 적지 않는다.
 for(const [level35,guide,want] of [['hard','friendly',0],['hard','normal',1],['easy','normal',0],['normal','survival',1]]){const o=field();begin35Level(o,{level35},guide,false);assert.equal(o.road33.level35,want)}
 // 이미 적힌 난이도는 이어 할 때 바뀌지 않는다.
 const k=field();k.road33.level35=2;begin35Level(k,{level35:'hard'},'friendly',false);assert.equal(k.road33.level35,2)
})
test('35 새 저장 값은 엄격하게 보고 예전 저장은 그대로 연다',()=>{
 const base=field();assert(valid20('road35',copy(base)))
 for(const good of [{level35:0},{level35:2},{palm35:{n:0,wait:1}},{palm35:{n:5,wait:90}}]){const d=copy(base);Object.assign(d.road33,good);assert(valid20('road35',d),JSON.stringify(good))}
 for(const bad of [{level35:3},{level35:-1},{level35:'hard'},{level35:null},{level35:1.5},{palm35:null},{palm35:4},{palm35:{n:6,wait:9}},{palm35:{n:-1,wait:9}},{palm35:{n:2}},{palm35:{n:2,wait:0}},{palm35:{n:2,wait:601}},{palm35:{n:1.5,wait:9}}]){const d=copy(base);Object.assign(d.road33,bad);assert(!valid20('road35',d),JSON.stringify(bad))}
 assert(validLevel35({}));assert(!validLevel35({level35:1}));assert(!validLevel35({palm35:{n:1,wait:9}}))
})
test('35 난이도는 새 길 창, 일시 정지, 환경 설정에서 고르고 길 안내는 난이도를 말하지 않는다',()=>{
 const b=(a,t,s='')=>'<button data-action="'+a+'">'+t+s+'</button>',pane=(a,t,body)=>t+body
 for(const level35 of levels35){
  const html=options25({level35,quality:'auto',keys:{}},b,pane,true);assert.equal(html.match(/name="level35"/g).length,3);assert.match(html,new RegExp('data-setting="level35" value="'+level35+'" checked'))
  for(const name of names35)assert(html.includes('<b>'+name+'</b>'))
 }
 const other=options25({level35:'hard',quality:'auto',keys:{}},b,pane);assert(!other.includes('level35'),'다른 임무에서는 나오지 않는다');assert(!/생존/.test(other))
 assert.match(settingsPanel({level35:'normal',quality:'auto',keys:{}}),/data-setting="level35" value="normal" checked/)
 // 새 길 창에서는 시작을 눌러야 정해지므로 바로 저장하는 표시가 없다.
 assert(!chooser35({level35:'easy'}).includes('data-setting'));assert.equal(rank35({level35:'이상한 값'}),0)
 const front=menu(null,'normal','','',{level35:'hard'},false,null,null);assert.match(front,/새 게임<em>학교까지 약 4 km · 어려움/);assert(!/ · (쉬움|보통|어려움)/.test(menu(null,'normal','','',undefined,false,null,null)))
})
test('35 남은 충전은 무기 이름, 무기 고르기, 공격 단추에 나온다',()=>{
 const made={},$=id=>made[id]??={dataset:{},style:{},children:[{},{},{},{}],classList:{list:{},toggle(k,v){this.list[k]=v}},setAttribute(k,v){this[k]=v},getAttribute(k){return this[k]},querySelector:()=>null}
 const d=field(),put=(k,v)=>{$(k).t=v},read=easy=>{drawHud25(d,{goal:'',where:'',action:''},$,put,easy);return [$('weapon25').t,$('weapon25')['aria-label'],$('wave23').dataset.charge35||'',!!$('weapon25').classList.list.empty25]}
 const plain=read(true);assert(!/\d \/ 6/.test(plain[0]+plain[1]));assert.equal(plain[2],'');assert.equal(plain[3],false)
 d.road33.palm35={n:4,wait:9};const some=read(false);assert.match(some[0],/4 \/ 6/);assert.match(some[1],/충전 4 \/ 6/);assert.equal(some[2],'●●●●○○');assert.equal(some[3],false)
 d.road33.palm35.n=0;assert.equal(read('hard')[3],true)
 assert.deepEqual([true,false].map(easy=>palmLabel35(d,easy,'무제한')),['무제한','충전 0 / 6'])
 const b=(a,t,s='')=>'['+t+'|'+s+']';assert.match(wheel25(d,b,false,false),/충전 0 \/ 6/);assert.match(wheel25(d,b,false,true),/무제한/)
})
test('35 충전 설명은 한 번만 나오고 쉬움과 최소 안내에는 없다',()=>{
 const said=o=>{
  const d=field(),guide=trainer34();let n=0,last=''
  for(let i=0;i<900;i++){d.clock++;if(i===200||i===600)d.road33.palm35={n:3,wait:75};const g=guide(d,plan35(d),{map34:true,...o},false,false,'',''),now=/파동 장갑은 6발마다 자동 충전됩니다/.test(JSON.stringify(g)||'');if(now&&!last)n++;last=now}
  return n
 }
 assert.equal(said({level35:'normal',guide34:'normal'}),1);assert.equal(said({level35:'easy'}),0);assert.equal(said({level35:'hard',guide34:'survival'}),0)
})
test('35 결과와 기록에 난이도가 남고 예전 기록도 그대로 쓴다',()=>{
 const d=field();d.clock=20000;Object.assign(d.road33,{arrived:true,arrive35:17000,stage:15,level35:2,kills:12})
 assert.deepEqual(lines35(d).find(q=>q[0]==='level'),['level','난이도','어려움'])
 const old={v:1,n:3,casts:1,time:18000,kills:9};assert(validBest35(old))
 const a=book35(old,d,'gate').best;assert.deepEqual(a.level,[0,0,1]);assert.equal(a.n,4);assert.equal(old.level,undefined);assert(validBest35(a));assert(valid20('best',{wins:0,max:0,road35:a}))
 d.road33.level35=0;const b=book35(a,d,'gate').best;assert.deepEqual(b.level,[1,0,1]);assert.deepEqual(a.level,[0,0,1]);assert.deepEqual(book35(b,d,'cast').best.level,[1,0,1],'방송은 도착으로 세지 않는다')
 assert.equal(arrivals35(b.level),'쉬움 1 · 어려움 1');assert.equal(arrivals35(undefined),'')
 for(const level of [[1,0],[0,0,-1],[9,9,9],'1',{0:1},[0,0,.5],null])assert(!validBest35({...a,level}))
 delete d.road33.level35;assert.equal(lines35(d).some(q=>q[0]==='level'),false);assert.deepEqual(book35(old,d,'gate').best.level,undefined)
 d.road33.level35=2;d.road33.falls35=0;assert.match(style35(d),/어려움/)
})
