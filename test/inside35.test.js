import test from 'node:test'
import assert from 'node:assert/strict'
import {Raycaster,Scene,Texture,Vector3} from 'three'
import {textures} from '../src/art.js'
import {makeSurfaces} from '../src/batching.js'
import {rooms35,doors35,stuff35,tasks35,finds35,entry35,floor35,ceiling35,indoor35,roomAt35,empty35,validInside35,bays35} from '../src/rooms35.js'
import {roomIn35,reliefAction35,planInside35,goalInside35,visited35,places35Inside} from '../src/relief35.js'
import {wing35,place35,inFrame35,height35,grade35,clearance35,indoors35,lens35,ground35,level35,RISE,halls35,at35,places35,campus35,clear35} from '../src/street35.js'
import {startRoad35,route35,last35,plan35,goal35,haven35} from '../src/route35.js'
import {newCoast,prepare25,coastTick,walkable,clear23,tow23,use23,action23,drive23} from '../src/drive23.js'
import {roof34} from '../src/services34.js'
import {nightShift24} from '../src/handover24.js'
import {valid20,makeStore} from '../src/storage20.js'
import {trainer34} from '../src/trainer34.js'
import {result35,relief35Panel,floors35Plan,roadPanel33} from '../src/roadPanels33.js'
import {button} from '../src/panels.js'
import {buildTown35} from '../src/town35.js'
import {insideSigns35,insidePlates35} from '../src/inside35.js'
import {readFileSync} from 'node:fs'

const copy=d=>JSON.parse(JSON.stringify(d)),M=wing35,B=level35+RISE,at=(a,b)=>place35(M,a,b)
function arrived(a=-20,b=4){
 const d=startRoad35(prepare25(nightShift24(newCoast(),8)));d.foes.forEach(e=>{e.down=1})
 d.road33.stage=last35;d.road33.arrived=true;return Object.assign(d,at(a,b))
}
const H=.2,key=(i,j)=>i*1e4+j+5e6
let reach=null
// 현관 앞에서 걸어서 갈 수 있는 자리. 긴 벽 기준의 칸이다.
function walked(){
 if(reach)return reach
 const d=arrived(),ok=(i,j)=>{const p=at(i*H,j*H);return clearance35(p.x,p.z)>=.37};reach=new Set();const list=[[Math.round(entry35.a/H),Math.round(2/H)]];reach.add(key(...list[0]))
 while(list.length){const [i,j]=list.pop();for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const x=i+a,y=j+b,k=key(x,y);if(y*H>2.4||Math.abs(x*H)>44.9||reach.has(k)||!ok(x,y))continue;reach.add(k);list.push([x,y])}}
 return reach
}
const cells=function*(){for(const k of walked()){const n=k-5e6,i=Math.round(n/1e4),j=n-i*1e4;yield [i*H,j*H]}}
const inRoom=(q,a,b)=>a>q.a0&&a<q.a1&&b>q.b0&&b<q.b1
test('현관에서 모든 방까지 걸어서 가고 벽 밖으로는 새지 않는다',()=>{
 const area=Object.fromEntries(rooms35.map(q=>[q.id,0]))
 for(const [a,b] of cells()){
  if(b<-.4)assert(indoor35(a,b)>=.369,'벽 속 '+a+' '+b)
  const q=rooms35.find(q=>inRoom(q,a,b));if(q)area[q.id]++
 }
 for(const q of rooms35){const full=(q.a1-q.a0)*(q.b1-q.b0)/H/H;assert(area[q.id]>full*(q.id==='stairs'?.3:.22),q.id+' '+area[q.id]+'/'+full)}
 // 방 안에 설 수 있으면서 갇힌 자리가 없다.
 let lost=0,all=0;for(const q of rooms35)for(let i=Math.ceil(q.a0/H);i*H<q.a1;i++)for(let j=Math.ceil(q.b0/H);j*H<q.b1;j++){const p=at(i*H,j*H);if(clearance35(p.x,p.z)>=.37){all++;if(!walked().has(key(i,j)))lost++}}
 assert(all>9000,all);assert(lost<all*.004,'갇힌 자리 '+lost+'/'+all)
})
test('가구는 방 안에 놓이고 서로 겹치거나 문과 계단을 막지 않는다',()=>{
 const solid=stuff35.filter(q=>!q.ghost)
 for(const q of solid){const r=rooms35.find(r=>r.id===q.room);assert(q.a-q.w>=r.a0-.02&&q.a+q.w<=r.a1+.02&&q.b-q.h>=r.b0-.02&&q.b+q.h<=r.b1+.02,q.room+' '+q.look)}
 for(const [i,q] of solid.entries())for(const p of solid.slice(i+1))assert(Math.abs(q.a-p.a)>=q.w+p.w-.001||Math.abs(q.b-p.b)>=q.h+p.h-.001,q.room+' '+q.look+' '+p.look)
 // 문 한가운데로 1.1 m씩 드나들 수 있다.
 for(const q of doors35)for(let t=-1.1;t<=1.1;t+=.1){const p=q.turned?at(q.a+t,q.b):at(q.a,q.b+t);assert(clearance35(p.x,p.z)>=.45,q.room+' 문 '+t.toFixed(1))}
 for(let b=2;b>-6;b-=.1){const p=at(entry35.a,b);assert(clearance35(p.x,p.z)>=.5,'현관 '+b)}
})
test('바닥 높이는 턱 없이 이어지고 2층은 한 층 위에 있으며 기울기가 높이와 맞는다',()=>{
 assert(Math.abs(height35(at(-20,3).x,at(-20,3).z)-B)<.02);assert(Math.abs(height35(at(0,-4).x,at(0,-4).z)-B-.06)<1e-6);assert(Math.abs(height35(at(24,-4).x,at(24,-4).z)-B-3.36)<1e-6)
 for(const [a,b] of cells()){const p=at(a,b),y=height35(p.x,p.z);for(const [u,v] of [[.2,0],[0,.2]])if(walked().has(key(Math.round((a+u)/H),Math.round((b+v)/H)))){const q=at(a+u,b+v);assert(Math.abs(height35(q.x,q.z)-y)<.12,'턱 '+a.toFixed(1)+' '+b.toFixed(1))}
  if(b<-.6){assert(ceiling35(a,b)>2.2,'낮은 천장 '+a+' '+b)}}
 for(const [a,sign] of [[19,1],[21.1,-1]]){const p=at(a,-5.2),up=Math.max(...[...Array(64).keys()].map(i=>grade35(p.x,p.z,i*Math.PI/32)));assert(up>.35&&up<.6,'계단 기울기 '+up);assert(sign*(height35(at(a,-4.9).x,at(a,-4.9).z)-height35(at(a,-5.5).x,at(a,-5.5).z))>.2)}
 for(const [a,b] of [[0,-4],[-20,-3],[40,-3]]){const p=at(a,b);assert(Math.abs(grade35(p.x,p.z,1))<1e-9)}
})
test('차와 오토바이는 본관에 들어가지 못하고 안에서는 싸우지 않는다',()=>{
 const d=arrived();d.cars.forEach(v=>{v.x+=900});d.cars[0].model34='bike'
 for(let a=-44;a<44;a+=1.1)for(let b=-9.6;b<-.6;b+=1)for(const i of [0,1,2])if(indoors35(at(a,b).x,at(a,b).z))assert(!clear23(d,i,at(a,b).x,at(a,b).z,M.yaw),'실내 차량 '+a)
 for(const q of rooms35){const p=at((q.a0+q.a1)/2,(q.b0+q.b1)/2);assert(haven35(p.x,p.z),q.id);assert.equal(roof34(p),'school')}
 Object.assign(d,at(0,-6));d.kit.slot=2;const clip=copy(d.kit.clip);drive23(d,'wave23');for(let t=0;t<30;t++)coastTick(d,0,0,false,false);assert.deepEqual(d.kit.clip,clip);assert(d.foes.every(e=>!indoors35(e.x,e.z)))
})
// 안내 선을 따라 실제 걸음으로 간다.
function follow(d,done,limit=9000){
 let t=0;for(;t<limit&&!done();t++){const plan=plan35(d);if(plan.path.length<2)break;const p=plan.path.find((q,i)=>i&&(i===plan.path.length-1||Math.hypot(q.x-d.x,q.z-d.z)>.5));coastTick(d,0,1,false,false,Math.atan2(p.x-d.x,d.z-p.z));if(t%50===0)assert(valid20('road35',copy(d)),'저장 '+t)}
 return t
}
test('정문에서 안내 선만 따라가도 발전기, 주파수표, 방송까지 끝낼 수 있다',()=>{
 const d=arrived();Object.assign(d,{x:route35[last35].x,z:route35[last35].z});let ticks=0
 for(const task of tasks35){
  assert.equal(planInside35(d).task.id,task.id);ticks+=follow(d,()=>reliefAction35(d)?.[2]===task.id);assert.equal(action23(d)[0],'relief35',task.id+' '+inFrame35(M,d.x,d.z));assert.match(goal35(d),new RegExp(task.goal))
  const line=use23(d);assert(line.length>5);assert.equal(d.road33.inside[task.id],true);assert(valid20('road35',copy(d)));assert.notEqual(action23(d)[2],task.id)
 }
 assert.equal(planInside35(d),null);assert.match(goal35(d),/구조 방송 완료/);assert.match(plan35(d).title,/탐험/);assert(ticks<30*240,'걸린 시간 '+ticks/30)
 assert.match(relief35Panel(d),/게임 속 건물 내부는 실제와 다르게 구성했습니다/);assert(visited35(d.road33.inside)>=4)
})
test('교정과 방 어디에서든 안내만 따라가면 뒤집히지 않고 도착한다',()=>{
 const follow=(d,done,limit)=>{let last=null,turns=0,t=0;for(;t<limit&&!done(d);t++){const p=plan35(d),n=p.theta+d.yaw+(d.look||0);if(last!==null&&Math.cos(n-last)<-.5)turns++;last=n;coastTick(d,0,1,false,false,n)}return [done(d),turns]}
 // 건물 뒤와 동쪽, 관람석 뒤, 서쪽 틈, 한려관 옆, 현관 양쪽.
 for(const [a,b] of [[0,-20],[30,2.5],[26,-19],[-12,38],[4,46],[25,45],[-59,0],[-64,25],[-18.95,3],[40,3]]){
  const d=arrived(a,b),p=at(a,b);if(clearance35(p.x,p.z)<.38)assert.fail('막힌 출발점 '+a+' '+b)
  d.cars.forEach((v,i)=>{v.x+=900+i*9});const first=planInside35(d);assert.match(first.title,/본관 현관 \d+ m/)
  const [ok,turns]=follow(d,d=>!!indoors35(d.x,d.z),2600);assert(ok,'못 감 '+a+' '+b);assert(turns<=1,'뒤집힘 '+a+' '+b+' '+turns)
 }
 // 도착한 뒤 길가로 나갔다가 돌아올 때도 담장이 아니라 정문을 지나게 한다.
 for(const [back,u] of [[7,3],[53,1.6],[177,-1]]){
  const d=arrived();Object.assign(d,at35(places35.gate-back,u));d.yaw=0;d.cars.forEach((v,i)=>{v.x+=9000+i*9});assert.match(plan35(d).title,/학교 정문 \d+ m/)
  const [ok,turns]=follow(d,d=>!!indoors35(d.x,d.z),back*9+900);assert(ok,'길가에서 못 감 '+back);assert(turns<=1,'길가 뒤집힘 '+back)
 }
 for(const [a,b] of [[-43.1,-3.5],[-35,-.8],[-33.2,-3.5],[26.2,-.8],[44,-1],[-29.3,-6.4]])for(const [i,t] of tasks35.entries()){
  const d=arrived(a,b);Object.assign(d.road33.inside=empty35(),{power:i>0,sheet:i>1})
  assert(follow(d,d=>reliefAction35(d)?.[2]===t.id,1700)[0],t.id+' 못 감 '+a+' '+b)
 }
})
test('빠른 막힘 검사는 원래 검사와 답이 같고 바닥 화살표 안내는 그릴 자리가 있을 때만 나온다',()=>{
 for(let a=-74;a<75;a+=2.3)for(let b=-31;b<98;b+=2.3)for(const r of [.2,.39]){const p=at(a,b);assert.equal(clear35(p.x,p.z,r),clearance35(p.x,p.z)>=r,a+' '+b)}
 let shown=0,plain=0
 for(const [a,b] of cells()){
  if(b>-.5||Math.abs(a*5%7)>.6||Math.abs(b*5%3)>.6)continue
  const d=arrived(a,b);d.road33.inside=empty35();d.yaw+=plan35(d).theta
  const guide=trainer34(),plan=plan35(d);let tip;for(let t=0;t<84;t++){d.clock+=4;tip=guide(d,plan,{guide34:'friendly'},true,false,'','')}
  if(!/바닥의 화살표/.test(tip.text)){plain++;continue}
  shown++;const q=tip.trail,n=Math.hypot(q.x-d.x,q.z-d.z);assert(n>2&&walkable(d,d.x+(q.x-d.x)*2/n,d.z+(q.z-d.z)*2/n),'화살표 없음 '+a+' '+b)
 }
 assert(shown>5&&plain>0,shown+' '+plain)
})
test('문을 비스듬히 지나도 문설주에 붙어 멈추지 않는다',()=>{
 for(const q of doors35.filter(q=>!q.open))for(const s of [1,-1])for(const x of [1,-1]){
  const start=q.turned?[q.a-s*.9,q.b]:[q.a,q.b+s*.9],d=arrived(...start),basis=M.yaw+(q.turned?s*Math.PI/2:s>0?0:Math.PI)
  if(!walkable(d,d.x,d.z))continue
  let still=0;for(let t=0;t<220;t++){const {x:X,z:Z}=d;coastTick(d,x,1,false,false,basis);still=Math.hypot(d.x-X,d.z-Z)<1e-6?still+1:0}
  const [a,b]=inFrame35(M,d.x,d.z);const [side,deep]=q.turned?[b-q.b,a-q.a]:[a-q.a,b-q.b];assert(still<150||Math.abs(side)>q.wide/2-.36||Math.abs(deep)>.6,q.room+' 문에 끼임 '+a.toFixed(2)+' '+b.toFixed(2))
 }
})
test('방송은 전기와 주파수가 있어야 하고 무엇이 모자란지 알려 준다',()=>{
 const spot=id=>{const t=tasks35.find(t=>t.id===id);for(const [a,b] of cells())if(Math.hypot(a-t.a,b-t.b)<1.2&&inRoom(rooms35.find(r=>r.id===t.room),a,b))return at(a,b)}
 const d=arrived();Object.assign(d,spot('cast'));assert.equal(action23(d)[0],'wait');assert.match(use23(d),/전기실/);assert(!d.road33.inside?.cast)
 d.road33.inside={...empty35(),power:true};assert.equal(action23(d)[0],'wait');assert.match(use23(d),/도서실/)
 d.road33.inside.sheet=true;assert.equal(action23(d)[0],'relief35');assert.match(use23(d),/구조 방송 송출/)
 // 순서를 바꿔 주파수표부터 챙겨도 이어진다.
 const e=arrived();Object.assign(e,spot('sheet'));assert.match(use23(e),/전기실/);assert.equal(planInside35(e).task.id,'power')
})
test('벽 너머의 물건은 집지 못하고 구호품은 한 번씩만 나온다',()=>{
 const d=arrived(),seen=new Set()
 for(const [a,b] of cells()){Object.assign(d,at(a,b));const act=reliefAction35(d);if(!act)continue;const t=act[0]==='find35'?finds35.find(f=>f.id===act[2]):tasks35.find(t=>act[0]==='wait'?t.id==='cast':t.id===act[2]);assert.equal(roomIn35(d).id,t.room,a+' '+b);assert(inRoom({a0:rooms35.find(r=>r.id===t.room).a0-.3,a1:rooms35.find(r=>r.id===t.room).a1+.3,b0:rooms35.find(r=>r.id===t.room).b0-.3,b1:rooms35.find(r=>r.id===t.room).b1+.3},a,b));if(act[0]==='find35')seen.add(act[2])}
 assert.equal(seen.size,finds35.length)
 const spot=f=>{for(const [a,b] of cells()){Object.assign(d,at(a,b));if(reliefAction35(d)?.[0]==='find35'&&reliefAction35(d)[2]===f.id)return at(a,b)}}
 Object.assign(d.run24,{med:0,food:0,health:40});for(const f of finds35){Object.assign(d,spot(f));assert.match(use23(d),new RegExp(f.name));assert.equal(reliefAction35(d)?.[0]==='find35'&&reliefAction35(d)[2]===f.id,false)}
 assert.equal(d.run24.med,2);assert.equal(d.run24.food,3);assert.equal(d.run24.health,70);assert.equal(d.road33.inside.taken.length,6);assert(valid20('road35',copy(d)))
 // 도착하기 전에는 임무가 열리지 않는다.
 const early=arrived(...[tasks35[0].a,-13.4]);early.road33.stage=last35-1;early.road33.arrived=false;assert.equal(reliefAction35(early),null)
})
test('방마다 저장하고 이어할 수 있고 잘못된 실내 기록은 받지 않는다',()=>{
 const store=makeStore(()=>null,true),d=arrived()
 for(const q of rooms35){let n=0;for(const [a,b] of cells())if(inRoom(q,a,b)&&n++%60===0){const c=copy(d);Object.assign(c,at(a,b));c.road33.inside={...empty35(),power:true,seen:[rooms35.indexOf(q)]};assert(store.write('road35',c),q.id);const r=store.get('road35');assert(Math.hypot(r.x-c.x,r.z-c.z)<1e-9&&r.road33.inside.power)}assert(n,q.id)}
 assert(validInside35(undefined));assert(valid20('road35',copy(d)))
 for(const bad of [null,{},{...empty35(),v:2},{...empty35(),power:1},{...empty35(),seen:[99]},{...empty35(),taken:[1,1]},{...empty35(),cast:true},{...empty35(),taken:'x'}]){const c=copy(d);c.road33.inside=bad;assert(!valid20('road35',c),JSON.stringify(bad))}
 const c=copy(d);c.road33.stage=3;c.road33.arrived=false;c.road33.inside=empty35();assert(!valid20('road35',c))
 // 안에서 귀환하면 정문으로 나온다.
 Object.assign(d,at(24.3,-4));tow23(d);assert(Math.hypot(d.x-route35[last35].x,d.z-route35[last35].z)<4&&walkable(d,d.x,d.z))
})
test('처음 들어설 때 지어낸 구조임을 알리고 방을 하나씩 적는다',()=>{
 const d=arrived(-20,-3),first=coastTick(d,0,0,false,false);assert.match(first,/게임 속 건물 내부는 실제와 다르게 구성했습니다/);assert.equal(visited35(d.road33.inside),1)
 Object.assign(d,at(-28,-3));assert.match(coastTick(d,0,0,false,false),/보건실 · 둘러본 곳 2\/11/);assert(!coastTick(d,0,0,false,false));assert.equal(places35Inside,11)
 for(const text of [result35(d),floors35Plan(d),roadPanel33(d,button,true,{},true)])assert.match(text,/게임 속 건물 내부는 실제와 다르게 구성했습니다/)
 assert.match(floors35Plan(d),/본관 1층 가상 안내도, 지금 있는 곳 보건실/);assert.doesNotMatch(roadPanel33(d,button,true,{},true),/NaN|undefined/)
 // 임무 안내는 조용히, 멈춰 있을 때만 나온다.
 const guide=trainer34(),o={guide34:'friendly'},say=()=>guide(d,plan35(d),o,true,false,action23(d)[0],'');assert.equal(say().text,'');for(let t=0;t<330;t++)coastTick(d,0,0,false,false);say();assert(say().text.length>3)
})
test('카메라는 책상 위를 지나고 벽과 책장은 뚫지 않는다',()=>{
 const see=(a,b)=>lens35(at(a,b).x,at(a,b).z);assert(see(-1.35,-5.45));assert(see(-8.9,-6.72));assert(!see(38.5,-7.4));assert(!see(-13.35,-3));assert(!see(0,-7.25));assert(!see(0,-.2));assert(!see(20.02,-5));assert(see(-11.9,-7.25))
})
test('그린 바닥과 벽, 천장이 걷는 규칙과 맞고 문은 뚫려 있다',t=>{
 const old=globalThis.document,ctx=new Proxy({},{get:(o,k)=>o[k]??(()=>({addColorStop(){},data:new Uint8ClampedArray(4)}))})
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 const names='rock stone wall brick rust wood cloth leather roof dirt metal trunk sand road denim skin hair'.split(' ').filter(k=>!textures[k]);for(const k of names)textures[k]=new Texture();makeSurfaces(textures,true)
 t.after(()=>{for(const k of names){textures[k].dispose();delete textures[k]}if(old===undefined)delete globalThis.document;else globalThis.document=old})
 const scene=new Scene(),builder=buildTown35(scene,true);let step=builder.next();while(!step.done)step=builder.next()
 const town=step.value,d=arrived(-20,-3),sky={rain:0,power:1},view=(a,b)=>{Object.assign(d,at(a,b));return town.visit33(d,d,sky,false)},shown=()=>town.tiles.filter(q=>q.inside!==undefined&&q.p?.visible).map(q=>q.inside)
 let out=view(-20,20);for(let i=0;i<900;i++)out=town.visit33(d,d,sky,false)
 assert(town.tiles.every(q=>q.inside===undefined||q.p));assert.equal(out.room.k,0)
 // 보이는 구역: 마당 앞에서는 1층, 멀면 없고 2층에서는 2층이 보인다.
 assert.deepEqual(shown(),[0,1,2,3]);view(-20,90);assert.deepEqual(shown(),[]);view(0,-8.6);assert.deepEqual(shown(),[0,1,2,3]);assert(town.visit33(d,d,sky,false).room.k>.99);view(40,-5);assert(shown().includes(4)&&shown().includes(5)&&!shown().includes(0));view(21,-3);assert(shown().includes(3)&&shown().includes(4))
 scene.updateMatrixWorld(true);const parts=[[],[]];for(const q of town.tiles)if(q.inside!==undefined)q.p.traverse(o=>{if(o.isMesh&&!o.material.transparent)parts[q.floor].push(o)})
 const all=parts.flat(),cast=(a,b,h,v,far)=>{const p=at(a,b);return new Raycaster(new Vector3(p.x,B+h,p.z),v,0,far).intersectObjects(all,false)[0]},down=new Vector3(0,-1,0),up=new Vector3(0,1,0),dir=(a,b)=>new Vector3(a*Math.cos(M.yaw)-b*Math.sin(M.yaw),0,a*Math.sin(M.yaw)+b*Math.cos(M.yaw))
 let n=0;for(const [a,b] of cells()){if(b>-.6||(Math.round(a/H)+Math.round(b/H)*3)%7)continue;const p=at(a,b),y=height35(p.x,p.z)-B,hit=cast(a+.013,b+.017,y+1.2,down,2.4);n++;assert(hit&&Math.abs(hit.point.y-B-y)<.13,'바닥 '+a.toFixed(1)+' '+b.toFixed(1)+' '+(hit?hit.point.y-B-y:'없음'));const top=cast(a+.013,b+.017,y+1.9,up,6);assert(top,'천장 '+a.toFixed(1)+' '+b.toFixed(1));assert(top.point.y-B-y<ceiling35(a,b)+.12&&top.point.y-B-y>2,'천장 높이 '+a.toFixed(1)+' '+b.toFixed(1))}
 assert(n>1000,n)
 // 벽은 막힌 자리에서 보이고 문 높이에서는 시야가 트인다.
 let walls=0;for(const q of rooms35){if(q.id==='stairs')continue;const y=q.floor*3.3+.06;for(let a=q.a0+.7;a<q.a1-.6;a+=.9)for(const [b,s] of [[q.b0+.6,-1],[q.b1-.6,1]]){if(!indoors35(at(a,b).x,at(a,b).z))continue;const gone=indoor35(a,s<0?q.b0-.12:q.b1+.12)>0;if(gone)continue;walls++;assert(cast(a,b,y+2.72,dir(0,s),1.1)||q.id.startsWith('hall')&&indoor35(a,b+s*1)>0,'벽 '+q.id+' '+a.toFixed(1)+' '+s)}}
 assert(walls>150,walls)
 for(const q of doors35){const y=rooms35.find(r=>r.id===q.room).floor*3.3+.06,v=q.turned?[1,0]:[0,1];for(const e of [-.3,0,.3])assert(!cast(q.a-v[0]*.9+(q.turned?0:e),q.b-v[1]*.9+(q.turned?e:0),y+1.6,dir(...v),1.8),'막힌 문 '+q.room)}
 const front=at(entry35.a,3),school=[];for(const q of town.tiles)if(typeof q.k==='string')q.p.traverse(o=>{if(o.isMesh)school.push(o)});for(const e of [-1.3,0,1.3]){const p=at(entry35.a+e,3);assert(!new Raycaster(new Vector3(p.x,B+1.5,p.z),dir(0,-1),0,8).intersectObjects(school,false)[0],'막힌 현관 '+e)}
})
test('계단참 전시 공간은 양쪽 벽과 창가에 있고 지나갈 자리를 남긴다',()=>{
 const table=stuff35.find(q=>q.look==='exhibit'),stair=rooms35.find(q=>q.id==='stairs')
 assert.equal(table.room,'stairs');assert(table.b+table.h<=stair.b1&&table.b-table.h>stair.b1-.6)
 // 책상 앞으로 1.5 m 넘게 비고, 한쪽 계단에서 올라와 다른 쪽으로 돌아 올라갈 수 있다.
 assert(table.b-table.h+3.4>1.5);for(let a=18.4;a<21.7;a+=.1)for(const b of [-1.5,-2.3]){const p=at(a,b);assert(clearance35(p.x,p.z)>=.39,'계단참 '+a.toFixed(1)+' '+b)}
 // 실제로 걸어서 1층 복도에서 2층 복도까지 간다.
 const d=arrived(18.9,-8.65),y0=height35(d.x,d.z);d.road33.inside={...empty35(),power:true};let t=0
 for(const [a,b] of [[18.9,-6.9],[18.9,-1.9],[21.1,-1.9],[21.1,-6.9],[21.1,-8.65]])for(;t<900;t++){const p=at(a,b);if(Math.hypot(p.x-d.x,p.z-d.z)<.3)break;coastTick(d,0,1,false,false,Math.atan2(p.x-d.x,d.z-p.z))}
 assert(t<900,'계단에서 멈춤');assert(Math.abs(height35(d.x,d.z)-y0-3.3)<.02)
})
test('실내 그림판에는 지어낸 글만 있고 칸이 서로 겹치거나 밖으로 나가지 않는다',()=>{
 const source=readFileSync(new URL('../src/inside35.js',import.meta.url),'utf8'),texts=[],seen=[]
 const g=new Proxy({},{get:(o,k)=>k==='fillText'?t=>texts.push(t):o[k]??(()=>{}),set:(o,k,v)=>{o[k]=v;return true}}),old=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>g})};try{insideSigns35()}finally{globalThis.document=old}
 for(const t of ['여수의 어제','여수의 오늘','마을의 발자취','방의 구조와 전시 글은','게임용으로 새로 만들었습니다'])assert(texts.includes(t),t)
 assert(!texts.some(t=>/학년|\d반|선생님|한려초/.test(t)),texts.join())
 for(const [,key,u0,v0,u1,v1] of Object.entries(insidePlates35).map(([k,v])=>[0,k,...v])){assert(u0>=0&&v0>=0&&u1<=1&&v1<=1&&u1>u0&&v1>v0,key);for(const q of seen)assert(u0>=q[3]||u1<=q[1]||v0>=q[4]||v1<=q[2],key+' '+q[0]);seen.push([key,u0,v0,u1,v1])}
 // 그림판에 없는 이름을 붙인 곳이 없다.
 for(const [,key] of source.matchAll(/\['((?:page|scene|memo|title)\d)',/g))assert(insidePlates35[key],key)
})
test('책상이 생기기 전에 계단참 창가에서 저장한 기록도 책상 앞에서 이어진다',()=>{
 let raws=0
 for(let a=18.3;a<=21.8;a+=.35)for(const b of [-1.2,-.95,-.73]){
  const raw=copy(arrived(a,b));raw.road33.inside=empty35();if(!valid20('road35',raw))raws++
  const d=makeStore(()=>({getItem:()=>JSON.stringify(raw)})).get('road35');assert(d&&valid20('road35',d),'잃은 기록 '+a+' '+b)
  const [x,z]=inFrame35(M,d.x,d.z);assert(z<-1.2+.01&&Math.hypot(x-a,z-b)<.8,'옮긴 자리 '+x+' '+z)
 }
 assert(raws>20,raws)
})
