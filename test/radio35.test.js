import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {newCoast,prepare25,coastTick,wave23} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {startRoad33} from '../src/route33.js'
import {startRoad35,plan35,route35,course35} from '../src/route35.js'
import {at35,where35,campus35,place35,wing35} from '../src/street35.js'
import {trainer34} from '../src/trainer34.js'
import {roadPanel33} from '../src/roadPanels33.js'
import {button} from '../src/panels.js'
import {valid20} from '../src/storage20.js'
import {calls35,airtime35,radio35,crackle35,heard35,radioLog35,validRadio35} from '../src/radio35.js'

const copy=d=>JSON.parse(JSON.stringify(d)),road=calls35
const field=(s=72)=>{
 const d=startRoad35(prepare25(nightShift24(newCoast(),8))),q=at35(s,1.6);Object.assign(d,{x:q.x,z:q.z,yaw:q.yaw,clock:400})
 let n=0;while(n<route35.length-2&&route35[n+1].s<=s)n++;d.road33.stage=n
 d.foes.forEach((e,i)=>{const p=at35(s<2600?s+700+i*12:s-700-i*12,1);Object.assign(e,{x:p.x,z:p.z,down:0});delete e.target});return d
}
const foe=(d,k,ahead,more={})=>Object.assign(d.foes[k],{x:d.x+Math.sin(d.yaw)*ahead,z:d.z-Math.cos(d.yaw)*ahead,down:0,target:{x:d.x,z:d.z,until:d.clock+900}},more)
// 화면이 하는 일을 그대로 따라 한다. 한 번에 한 틱씩 시계만 돌린다.
const listen=(d,box=radio35())=>{
 const said=[],guide=trainer34()
 return {box,said,run(n,more={}){let text='';for(let i=0;i<n;i++){
  d.clock++;const plan=plan35(d),tip={...guide(d,plan,{guide34:'normal'},true,false,'',more.line||''),...more.tip};text=box(d,plan.s,tip,more.line||'',false)
  if(box.sound==='open')said.push(calls35.findIndex(q=>q.text===text));if(tip.cue)assert.equal(text,'','위험 표시가 뜬 동안에는 무전을 띄우지 않는다')
 }return text}}
}

test('34.20 무전은 길 위에 여덟 자리이고 짧은 글이며 꺾는 안내와 겹치지 않는다',()=>{
 assert.equal(new Set(road.map(q=>q.s)).size,8)
 for(const q of calls35){assert(q.text.length<=52,q.text);assert(!/[<>&"]/.test(q.text+q.at));assert(q.text.split(/[.!?]/).filter(t=>t.trim()).length<=2,q.text);const t=airtime35(q.text)/30;assert(t>5&&t<8.2)}
 for(const q of road){assert(q.s<q.to&&q.to<3987);for(const [a,b] of Object.values(course35.turnAt))assert(q.s<a-35||q.s>=b,q.at);for(const r of route35)assert(!(q.s-r.s>-2&&q.s-r.s<6),q.at+' 경유지 알림과 겹침')}
 for(const word of ['발전기','주파수표','구조 방송','서시장','고갯길','터널','로터리'])assert(road.some(q=>q.text.includes(word)),word)
})
test('34.20 조용할 때만 시작하고 한 번 들은 무전은 다시 나오지 않는다',()=>{
 const d=field(),a=listen(d);assert.equal(a.run(40),'');assert.match(a.run(10),/학교 구호소/);a.run(260);assert.deepEqual(d.road33.radio35,[0]);assert.equal(a.run(900),'')
 const again=copy(d),b=listen(again);b.run(900);assert.deepEqual(b.said,[]);assert(valid20('road35',copy(d)))
 // 감염자가 쫓아오면 시작하지 않는다. 물러나면 시작한다.
 const c=field(),w=listen(c);foe(c,3,6);assert.equal(w.run(200),'');foe(c,3,60);assert.match(w.run(60),/구호소/)
})
test('34.20 싸움이 나거나 급한 안내가 뜨면 바로 비키고, 끊긴 무전은 네 번까지만 다시 띄운다',()=>{
 const d=field(),a=listen(d);assert.match(a.run(60),/구호소/)
 assert.equal(a.run(5,{line:'보급함 · 붕대 +1'}),'');assert.match(a.run(1),/구호소/)
 assert.equal(a.run(5,{tip:{now:true}}),'');assert.match(a.run(1),/구호소/)
 d.run24.hurt=d.clock+39;assert.equal(a.run(1),'');assert.equal(a.box.sound,'cut');assert.equal(a.run(60),'');assert.match(a.run(60),/구호소/)
 for(let i=0;i<3;i++){d.run24.hurt=d.clock+30;a.run(120)}
 assert.deepEqual(d.road33.radio35,[0]);assert.deepEqual(a.said,[0]);assert.equal(a.run(200),'')
 // 최소 안내에서는 위험 표시가 없으므로 감염자의 동작만 보고 비킨다.
 const c=field(),b=listen(c);b.run(60);foe(c,2,3,{move35:{type:'pounce',at:c.clock,wind:28,angle:0}});assert.equal(b.box(Object.assign(c,{clock:c.clock+1}),72,{text:'',cue:null}),'')
 // 빈 총을 든 채 걸어가도 8초 뒤에는 들을 수 있다.
 const e=field(),g=listen(e);assert.equal(g.run(200,{tip:{now:true}}),'');assert.match(g.run(120,{tip:{now:true}}),/구호소/)
})
test('34.20 이미 반쯤 간 예전 기록은 첫 인사부터 듣고 지나온 길 이야기는 목록에만 남는다',()=>{
 const d=field(2790);assert.equal(d.road33.radio35,undefined);assert(valid20('road35',copy(d)));const a=listen(d);a.run(3000)
 assert.deepEqual(a.said,[0,6,1,4]);assert.deepEqual([...d.road33.radio35].sort(),[0,1,2,3,4,5,6]);assert(valid20('road35',copy(d)))
 const near=field(3700),b=listen(near);b.run(2400);assert.deepEqual(b.said,[0,7]);const last=field(3900),c=listen(last);c.run(900);assert.deepEqual(c.said,[]);assert.equal(last.road33.radio35.length,8)
})
test('34.20 차에서도 들리고, 도착한 뒤에는 나오지 않으며 도착해 둔 예전 기록은 목록만 채운다',()=>{
 const d=field(3310);d.road33.radio35=[0,1,2,3,4,5,6];d.seat=0;Object.assign(d.cars[0],{x:d.x,z:d.z,yaw:d.yaw,v:9});const a=listen(d);assert.match(a.run(60),/지키러 나가요/);a.run(300);assert.equal(d.road33.radio35.at(-1),7)
 const old=field(72),q=route35.at(-1);Object.assign(old,{x:q.x,z:q.z});Object.assign(old.road33,{stage:route35.length-1,arrived:true});assert(valid20('road35',copy(old)));const b=listen(old);assert.equal(b.run(900),'');assert.deepEqual(b.said,[]);assert.deepEqual(old.road33.radio35,[0,1,2,3,4,5,6,7]);assert(valid20('road35',copy(old)))
 // 학교 터 어디에 서 있어도 길 거리는 마지막 무전보다 멀다.
 let n=0;for(let x=-70;x<80;x+=4)for(let z=-60;z<100;z+=4){const p=place35(wing35,x,z);if(campus35(p.x,p.z)>.3){n++;assert(where35(p.x,p.z).s>3830)}}assert(n>200)
})
test('34.20 기록은 번호만 남기고 잘못된 값은 막으며 늘어난 번호는 버리지 않는다',()=>{
 const d=field();for(const list of [undefined,[],[0,3],[40]]){d.road33.radio35=list;assert(valid20('road35',copy(d)),JSON.stringify(list))}
 for(const list of [null,{},[0,0],[-1],[1.5],[64],['0']]){d.road33.radio35=list;assert(!valid20('road35',copy(d)),JSON.stringify(list))}
 const city=startRoad33(prepare25(nightShift24(newCoast(),8)));assert(validRadio35(city.road33));city.road33.radio35=[0];assert(!valid20('road33',copy(city)))
 assert.deepEqual(heard35({radio35:[0,40]}),[0]);assert.equal(radioLog35({radio35:[]}),'')
 d.road33.radio35=[0,1];const map=roadPanel33(d,button,true,{},true);assert(map.includes('학교 무전 2건 읽기'));assert(map.indexOf(calls35[1].text)<map.indexOf(calls35[0].text),'새 무전이 위에 있다')
})
test('34.20 무전은 규칙을 바꾸지 않는다',()=>{
 const a=field(),b=copy(a),w=listen(b);for(let t=0;t<900;t++){coastTick(a,0,1,false,false,a.yaw,true);b.clock=a.clock-1;const c=b.clock;w.run(1);b.clock=c;coastTick(b,0,1,false,false,b.yaw,true)}
 const strip=d=>{const q=copy(d);delete q.road33.radio35;delete q.road33.lessons;return q};assert(b.road33.radio35.length);assert.deepEqual(strip(a),strip(b))
})
test('34.20 무전 소리는 짧고 작으며 화면에 말하는 곳이 보인다',()=>{
 for(const kind of ['open','again','close']){const list=[];crackle35((...n)=>list.push(n),kind);assert(list.length<=4);for(const [hz,length,loud,offset=0] of list){assert(hz<350);assert(loud>.002&&loud<=.13);assert(offset+length<.6)}}
 const css=readFileSync(new URL('../style.css',import.meta.url),'utf8'),game=readFileSync(new URL('../src/game.js',import.meta.url),'utf8')
 assert.match(css,/#line23\.call35::before\{content:'학교 무전'/);assert.match(game,/classList\.toggle\('call35'/);assert.match(game,/map==='yeosu'&&walking\(\)\?call35\(/)
})
test('싸움에 끊긴 무전도 바로 지도 목록에서 읽을 수 있다',()=>{
 const d=field(1700),{box,run}=listen(d);d.road33.radio35=[0,1,2,3];run(200);assert(run(1));assert.deepEqual(heard35(d.road33),[0,1,2,3,4]);assert.deepEqual(d.road33.radio35,[0,1,2,3])
 foe(d,0,5,{move35:{at:d.clock,kind:'pounce'}});const cut=box(Object.assign(d,{clock:d.clock+1}),1700,{cue:'x'},'',false);assert.equal(cut,'');assert(heard35(d.road33).includes(4));assert.match(radioLog35(d.road33),/5건/)
})
test('34.21 길막이 앞에서는 무전이 비키고 지난 뒤에 남은 만큼 이어진다',()=>{
 const d=field(350),v=d.cars[0],go=s=>{const q=at35(s,1);Object.assign(v,{x:q.x,z:q.z,yaw:q.yaw});Object.assign(d,{x:q.x,z:q.z,yaw:q.yaw})}
 d.road33.radio35=[0];Object.assign(v,{v:0,used35:true,locked:false,flat:false,hp:100,fuel:80});d.seat=0;go(350)
 const a=listen(d);assert.match(a.run(60),/전기가 끊겨/);go(470);assert.equal(a.run(1),'');assert.equal(a.run(700),'');assert.deepEqual(d.road33.radio35,[0])
 d.road33.jam35=1;go(512);assert.match(a.run(120),/전기가 끊겨/)
})
