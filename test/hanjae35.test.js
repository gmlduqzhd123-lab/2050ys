import test from 'node:test'
import assert from 'node:assert/strict'
import {Raycaster,Scene,Texture,Vector3} from 'three'
import {textures} from '../src/art.js'
import {makeSurfaces} from '../src/batching.js'
import map from '../src/hanjae35.json' with {type:'json'}
import {blocks35,poles35,main35,side35,portal35,begin35,finish35,fork35,sidePortal35,camp35,at35,where35,far35,tunnel35,vault35,clearance35,ground35,height35,terrain35,grade35,supplies35,houses35,boxes35,left35,right35} from '../src/street35.js'
import {start35,route35,course35,startRoad35,plan35,haven35,nests35,last35,refill35} from '../src/route35.js'
import {buildTown35,plan35Town} from '../src/town35.js'
import {startRoad33,course33,haven33,route33,collect33} from '../src/route33.js'
import {newCoast,prepare25,coastTick,walkable,use23,action23,tow23,drive23,walk23,traffic23,clear23} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {valid20,makeStore} from '../src/storage20.js'
import {slot26} from '../src/rain26.js'
import {roof34,canSail34} from '../src/services34.js'
import {service34,kits35} from '../src/field34.js'
import {assignFleet34,dispatch34} from '../src/fleet34.js'
import {streetPlan34} from '../src/guideMap34.js'
import {drawHud25} from '../src/hud25.js'
import {trainer34} from '../src/trainer34.js'
import {roadPanel33,result35} from '../src/roadPanels33.js'
import {menu,button,creditPanel} from '../src/panels.js'

const hill=()=>startRoad35(prepare25(nightShift24(newCoast(),8)))
const city=()=>startRoad33(prepare25(nightShift24(newCoast(),8)))
const copy=d=>JSON.parse(JSON.stringify(d))
const calm=d=>d.foes.forEach(e=>{e.down=1})
const put=(p,s,u=0,turn=0)=>{const q=at35(s,u);return Object.assign(p,{x:q.x,z:q.z,yaw:q.yaw+turn})}

// 여유 폭 r을 지키며 시작에서 끝까지 이어지는 길을 찾는다.
function passage(r,from=at35(begin35+14,1.6)){
 const h=.5,[x0,x1,z0,z1]=boxes35,W=Math.ceil((x1-x0)/h),H=Math.ceil((z1-z0)/h)
 const room=new Float32Array(W*H).fill(-2),cost=new Float32Array(W*H).fill(1e9),back=new Int32Array(W*H).fill(-1)
 const at=(i,j)=>{const k=i+j*W;return room[k]===-2?room[k]=clearance35(x0+i*h,z0+j*h):room[k]}
 const cell=p=>Math.round((p.x-x0)/h)+Math.round((p.z-z0)/h)*W
 const goal=cell(at35(finish35-9,1.6)),queue=[[cell(from)]];cost[cell(from)]=0
 for(let n=0;n<queue.length;n++)for(const k of queue[n]||[]){
  if(Math.floor(cost[k]*2)<n)continue
  const i=k%W,j=(k-i)/W
  for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
   const e=at(i+u,j+v);if(e<r)continue
   const q=i+u+(j+v)*W,c=cost[k]+Math.hypot(u,v)*(1+Math.max(0,r+1-e)*1.5)
   if(c<cost[q]-1e-4){cost[q]=c;back[q]=k;(queue[Math.floor(c*2)]??=[]).push(q)}
  }
 }
 if(cost[goal]>1e8)return null
 const out=[];for(let k=goal;k>=0;k=back[k])out.push({x:x0+k%W*h,z:z0+Math.floor(k/W)*h})
 return out.reverse()
}

test('35 시험 구간의 길과 터널은 실제 길이이며 자료 출처를 남긴다',()=>{
 assert.match(map.source,/OpenStreetMap/);assert.match(map.license,/ODbL/)
 assert(Math.abs(portal35[1]-portal35[0]-203)<6,'터널 길이 '+(portal35[1]-portal35[0]))
 assert(course35.length>600&&course35.length<700);assert(houses35.length>100)
 // 오르막은 도로로 오를 수 있는 만큼만 가파르고 높이가 끊기지 않는다.
 let low=1e9,high=-1e9,last=null
 for(let s=begin35;s<finish35;s+=.5)for(const u of [-3,0,3]){
  const p=at35(s,u),y=height35(p.x,p.z);low=Math.min(low,y);high=Math.max(high,y)
  assert(Math.abs(grade35(p.x,p.z,p.yaw))<.13,'경사 '+s)
  if(u===0){if(last!==null)assert(Math.abs(y-last)<.1,'턱 '+s);last=y}
 }
 assert(high-low>18,'오르내림 '+(high-low))
})
test('35 예전 도심과 새 구간의 좌표와 저장 기록은 섞이지 않는다',()=>{
 const old=city(),d=hill(),store=makeStore(()=>null,true)
 for(const p of route33){assert(!far35(p.z));assert.equal(tunnel35(p.x,p.z),0)}
 for(const p of route35)assert(far35(p.z))
 assert.equal(slot26(old),'road33');assert.equal(slot26(d),'road35')
 assert(valid20('road33',copy(old)));assert(valid20('road35',copy(d)))
 assert(!valid20('road35',copy(old)));assert(!valid20('road33',copy(d)));assert(!valid20('handover24',copy(d)))
 // 한쪽 기록에 다른 쪽 위치가 들어오면 거절한다.
 for(const [k,a,b] of [['road33',old,d],['road35',d,old]]){
  const mixed=copy(a);Object.assign(mixed,{x:b.x,z:b.z});assert(!valid20(k,mixed),k)
 }
 for(const [k,v] of [['map','other'],['stage',9],['stage',-1],['nest',7],['nest',nests35.length+1],['kills',-1],['found',[0,0]],['found',[9]]]){
  const bad=copy(d);bad.road33[k]=v;assert(!valid20('road35',bad),k+' '+v)
 }
 assert(store.write('road33',old));assert(store.write('road35',d));assert(!store.get('road33').road33.map);assert.equal(store.get('road35').road33.map,'hanjae')
 assert.equal(course33(old).last,8);assert.equal(course33(d).last,last35);assert(!canSail34(d))
})
test('35 걸어서 여섯 경유지를 차례로 지나 초소에 도착하고 언제 저장해도 이어진다',()=>{
 const way=passage(.7);assert(way,'걸어갈 길이 막힘')
 const d=hill(),seen=[0];calm(d);let i=0
 for(let t=0;t<6000&&!d.road33.arrived;t++){
  while(i<way.length-1&&Math.hypot(way[i].x-d.x,way[i].z-d.z)<1.3)i++
  calm(d);coastTick(d,0,1,false,false,Math.atan2(way[i].x-d.x,d.z-way[i].z))
  if(d.road33.stage!==seen.at(-1))seen.push(d.road33.stage)
  if(t%90===0)assert(valid20('road35',copy(d)),'저장 '+JSON.stringify([d.x,d.z,d.road33]))
 }
 assert(d.road33.arrived);assert.deepEqual(seen,[0,1,2,3,4,5]);assert(haven33(d.x,d.z));assert(valid20('road35',copy(d)))
 assert.match(result35(d),/한재터널/);assert.match(streetPlan34(d).title,/도착/)
})
test('35 차로 막힘 없이 지나고 초소에서는 내려야 도착한다',()=>{
 const d=hill(),v=d.cars[0],way=passage(1.45,v);assert(way,'차가 지날 길이 막힘')
 for(const k of [1,2])put(d.cars[k],begin35+5,-9+k*4)
 d.seat=0;v.locked=v.flat=false;const hp=v.hp,fuel=v.fuel;let i=0
 for(let t=0;t<4500&&where35(v.x,v.z).s<camp35+8;t++){
  while(i<way.length-1&&Math.hypot(way[i].x-v.x,way[i].z-v.z)<4.6)i++
  let a=Math.atan2(way[i].x-v.x,v.z-way[i].z)-v.yaw;a=Math.atan2(Math.sin(a),Math.cos(a))
  const want=Math.abs(a)>.35?4:8;calm(d)
  coastTick(d,Math.max(-1,Math.min(1,a*2.6)),v.v<want?1:v.v>want+1?-1:0,false,false)
  if(t%90===0)assert(valid20('road35',copy(d)))
 }
 assert(where35(v.x,v.z).s>=camp35+8,'차가 멈춘 곳 '+(where35(v.x,v.z).s-begin35));assert.equal(v.hp,hp);assert(v.fuel>fuel*.6)
 put(v,finish35-6);v.v=0;coastTick(d,0,0,true,false);assert(!d.road33.arrived)
 for(let t=0;t<90;t++)coastTick(d,0,0,true,false)
 use23(d);assert.equal(d.seat,-1);put(d,finish35-7);for(let t=0;t<4;t++)coastTick(d,0,0,false,false)
 assert(d.road33.arrived)
})
test('35 담장에 비스듬히 부딪혀도 멈추지 않고 벽을 따라 걷는다',()=>{
 for(const [s,side] of [[begin35+110,1],[portal35[0]+60,-1],[fork35+70,1]]){
  const d=hill();calm(d);const edge=side>0?right35(s):left35(s);put(d,s,side*(edge-1))
  const start=where35(d.x,d.z).s,yaw=at35(s).yaw+side*.6
  for(let t=0;t<60;t++){calm(d);coastTick(d,0,1,false,false,yaw)}
  assert(where35(d.x,d.z).s-start>5,'벽에 붙음 '+(where35(d.x,d.z).s-start));assert(walkable(d,d.x,d.z))
 }
})
test('35 기둥과 차 모서리에 비스듬히 닿아도 돌아서 지나간다',()=>{
 let tried=0,stuck=0
 const pass=(d,s,u,turn)=>{
  put(d,s,u,turn);if(!walkable(d,d.x,d.z))return
  const step=.17;tried++
  for(let i=0;i<60;i++){const x=d.x,z=d.z;walk23(d,Math.sin(d.yaw)*step,-Math.cos(d.yaw)*step);assert(walkable(d,d.x,d.z));if(Math.hypot(d.x-x,d.z-z)<.004){stuck++;return}}
 }
 const d=hill();calm(d)
 for(const p of poles35.filter(p=>p.side>0&&p.s<portal35[0]-30))for(const off of [-.42,-.3,.3,.42])pass(d,p.s-4,4.05+off,0)
 const car=where35(d.cars[0].x,d.cars[0].z)
 for(const turn of [.21,.28,.35,.42])pass(d,car.s-20*.9,car.u-Math.tan(turn)*(20*.9-2),turn)
 assert(tried>40);assert(stuck<=tried*.04,'멈춤 '+stuck+'/'+tried)
})
test('35 터널 안에는 보이지 않는 벽이 없다',()=>{
 for(let s=portal35[0]+1;s<portal35[1]-1;s+=.5)for(const q of blocks35)if(q.kind==='house'){
  const p=at35(s,0);assert(Math.hypot(q.x-p.x,q.z-p.z)>Math.hypot(q.w,q.h)+4.7||Math.abs(where35(q.x,q.z).u)>4.7+Math.hypot(q.w,q.h),'터널 속 건물 벽 '+q.x+' '+q.z)
 }
 const d=hill();calm(d);put(d,portal35[0]+100,3.2)
 for(let i=0;i<60;i++)walk23(d,Math.sin(at35(where35(d.x,d.z).s).yaw)*.17,-Math.cos(at35(where35(d.x,d.z).s).yaw)*.17)
 const w=where35(d.x,d.z).s;assert(w>portal35[0]+108,'멈춘 자리 '+(w-portal35[0]))
})
test('35 벽을 긁으며 달려도 감염자와 부딪히고 연료를 쓴다',()=>{
 for(const ahead of [9,12,16])for(const turn of [.08,.12,.2])for(const side of [1,-1]){
  const d=hill(),v=d.cars[0],e=d.foes[0],s=portal35[0]+146;calm(d);put(v,s,side*3.2);v.v=9;d.seat=0;d.x=v.x;d.z=v.z
  e.down=0;put(e,s+ahead,side*4.25)
  const fuel=v.fuel
  for(let i=0;i<90&&!e.down;i++)drive23(d,1,side*turn,false,false)
  assert(e.down,'지나친 감염자 '+[ahead,turn,side]);assert(v.fuel<fuel)
 }
})
test('35 차는 무엇을 정면으로 받아도 멈추고 부서지며 길 밖으로 나가지 않는다',()=>{
 const van=blocks35.find(q=>q.kind==='van'),pole=poles35.find(p=>p.side>0&&p.s>begin35+100),end=where35(van.x,van.z)
 const cases=[['승합차',end.s-9,end.u,0,1],['기둥',pole.s-7,4.05,0,1],['오른쪽 벽',portal35[0]-60,0,Math.PI/2,1],['터널 벽',portal35[0]+100,0,-Math.PI/3,1],['왼쪽 집',begin35+60,0,-Math.PI/2,1],['시작 바리케이드',begin35+9,0,Math.PI,1],['초소 바리케이드',finish35-12,0,0,1],['후진',portal35[0]-60,0,Math.PI/2,-1]]
 for(const [name,s,u,turn,way] of cases){
  const d=hill(),v=d.cars[0];calm(d);put(v,s,u,turn);d.seat=0;d.x=v.x;d.z=v.z
  assert(clear23(d,0,v.x,v.z,v.yaw),name+' 시작 자리')
  let hit=false
  for(let i=0;i<120;i++){drive23(d,way,0,false,false);assert(clear23(d,0,v.x,v.z,v.yaw),name+'에 파고듦');hit||=v.hp<100;d.x=v.x;d.z=v.z}
  assert(hit,name+' 충돌 없음');assert(valid20('road35',copy(d)),name)
 }
 // 다른 차를 들이받아도 겹치지 않는다. 첫 차는 똑바로 출발할 수 있다.
 const d=hill();calm(d);const w=where35(d.cars[1].x,d.cars[1].z);put(d.cars[0],w.s-10,w.u);d.seat=0
 for(let i=0;i<120;i++){drive23(d,1,0,false,false);assert(clear23(d,0,d.cars[0].x,d.cars[0].z,d.cars[0].yaw))}
 assert(d.cars[0].hp<100)
 const f=hill();calm(f);f.seat=0;for(let i=0;i<60;i++)drive23(f,1,0,false,false);assert.equal(f.cars[0].hp,100)
})
test('35 구석이나 충격 흡수통 옆에서 튀거나 떨지 않는다',()=>{
 let shake=0,walks=0
 for(const [s,u] of [[fork35+2,-6.5],[fork35+4.5,-6.5],[portal35[1]+1.4,5.9],[portal35[0]-1.4,5.9]])for(let a=0;a<6.28;a+=.13){
  const d=hill();calm(d);const p=at35(s,u);d.x=p.x-Math.sin(a)*3;d.z=p.z+Math.cos(a)*3;if(!walkable(d,d.x,d.z))continue
  walks++;const path=[]
  for(let i=0;i<70;i++){const x=d.x,z=d.z;walk23(d,Math.sin(a)*.17,-Math.cos(a)*.17);const n=Math.hypot(d.x-x,d.z-z);assert(n<.2126,'한 걸음 '+n);path.push([d.x,d.z,n])}
  const [q,r]=[path.at(-1),path.at(-7)];if(Math.hypot(q[0]-r[0],q[1]-r[1])<.05&&path.slice(-6).every(v=>v[2]>.01))shake++
 }
 assert(walks>80);assert.equal(shake,0)
})
test('35 울음을 듣고 온 감염자도 소리 난 쪽으로 돌아선다',()=>{
 for(const make of [city,hill]){
  const d=make();if(d.road33.map)put(d,begin35+120)
  const [a,b]=[d.foes[5],d.foes[1]],fx=Math.sin(d.yaw),fz=-Math.cos(d.yaw);calm(d)
  // 5번은 정면에서 보고 울고, 1번은 등을 돌린 채 그 소리를 듣는다.
  Object.assign(a,{x:d.x+fx*5,z:d.z+fz*5,down:0,face:d.yaw+Math.PI});Object.assign(b,{x:d.x+fx*9,z:d.z+fz*9,down:0,face:d.yaw})
  for(const e of [a,b]){assert(walkable(d,e.x,e.z));delete e.notice;delete e.target}
  d.clock=600;d.moving24=true
  for(let i=0;i<40;i++){d.clock++;traffic23(d)}
  for(const e of [a,b]){
   assert(e.target&&Number.isFinite(e.notice)&&Number.isFinite(e.x),'깨어난 때가 없는 감염자')
   const to=Math.atan2(e.target.x-e.x,e.z-e.target.z)-e.face;assert(Math.cos(to)>.6,'등을 돌린 감염자')
  }
 }
})
test('35 첫 차는 바꿔 탈 수 있는 구역 밖에 있고 수리 키트는 보급함에서 나온다',()=>{
 const d=hill();calm(d)
 for(let s=begin35+2;s<begin35+30;s+=1)for(let u=-6;u<6;u+=1){
  const t=hill();put(t,s,u);if(!walkable(t,t.x,t.z)||!dispatch34(t))continue
  assert(assignFleet34(t,0),'바꿀 수 없는 자리 '+s+' '+u)
 }
 d.kit.slot=1;d.road33.condition=[100,20,100,100,100,100];d.items.repair=0
 assert.match(service34(d),/보급함/);assert.doesNotMatch(service34(d),/한려/)
 for(const i of kits35){Object.assign(d,{x:supplies35[i].x,z:supplies35[i].z});assert.match(course33(d)&&collect33(d,i),/수리 키트/)}
 assert.equal(d.items.repair,kits35.length);assert.match(service34(d),/완료/);d.items.repair=0;d.road33.condition[1]=20;assert.equal(service34(d),'수리 키트가 없습니다.')
 assert.equal(course35.length,Math.round(route35[last35].s-start35))
})
test('35 보급함 여섯 개는 모두 닿을 수 있고 한 번만 열린다',()=>{
 const d=hill();calm(d);assert.equal(supplies35.length,6)
 for(const [i,q] of supplies35.entries()){
  const near=[];for(let a=0;a<12;a++)near.push({x:q.x+Math.sin(a*.524)*1.3,z:q.z+Math.cos(a*.524)*1.3})
  const spot=near.find(p=>walkable(d,p.x,p.z)&&action23(Object.assign(d,p))[0]==='box');assert(spot,'보급함 '+i)
  assert(!walkable(d,q.x,q.z));assert.equal(action23(d)[0],'box');use23(d);assert.equal(d.road33.found.length,i+1);assert.notEqual(action23(d)[0],'box')
 }
 assert(valid20('road35',copy(d)))
})
test('35 보급함 앞에서는 어디에 서도 열기 단추가 보인다',()=>{
 for(const [i,q] of supplies35.entries())for(let a=0;a<6.28;a+=.2)for(let r=.8;r<2.2;r+=.15){
  const d=hill();calm(d);d.x=q.x+Math.cos(a)*r;d.z=q.z+Math.sin(a)*r;d.yaw=0
  if(!walkable(d,d.x,d.z))continue
  const between=[.35,.5,.65,.8,.95].some(t=>{const x=q.x+(d.x-q.x)*t,z=q.z+(d.z-q.z)*t;return Math.hypot(x-q.x,z-q.z)>.8&&clearance35(x,z)<.06})
  if(!between)assert.equal(action23(d)[0],'box','보급함 '+i+' 거리 '+r.toFixed(2))
 }
})
test('35 감염자는 길 위 앞쪽에서만 다시 나타나고 초소에는 없다',()=>{
 const d=hill()
 for(const q of nests35){assert(walkable({...d,foes:[]},q.x,q.z));assert(!haven35(q.x,q.z))}
 for(let i=1;i<nests35.length;i++)assert(nests35[i].s>=nests35[i-1].s)
 put(d,begin35+150,1);d.run24.health=100;let fresh=0
 const known=new Set(d.foes.map(e=>e.x+','+e.z))
 for(let t=0;t<240;t++){coastTick(d,0,0,false,false);d.run24.health=100;for(const e of d.foes)if(e.kind25!==undefined&&!e.target&&!known.has(e.x+','+e.z)&&Math.hypot(e.x-d.x,e.z-d.z)>40)fresh++}
 assert(fresh>0);assert(d.road33.nest>8);assert(valid20('road35',copy(d)))
})
test('35 길 안내는 화면 글과 지도, 되돌아가는 길을 함께 맞춘다',()=>{
 const d=hill(),guide=trainer34(),plan=streetPlan34(d)
 assert.equal(plan.arrow,'↑');assert(Math.abs(plan.remaining-149)<8,'남은 거리 '+plan.remaining)
 assert(guide(d,plan,{guide34:'friendly'},true,false,'none','').text)
 // 막힌 하행선에 들어가면 갈림길로 되돌려 보낸다.
 const lost=side35.at(sidePortal35-9,0);Object.assign(d,{x:lost.x,z:lost.z,yaw:lost.yaw});d.road33.stage=1
 const back=plan35(d);assert(back.path.length>8);assert(Math.min(...back.path.map(q=>where35(q.x,q.z).s))<fork35)
 for(const q of back.path.slice(1))assert(clearance35(q.x,q.z)>-.6,'안내선이 벽을 지남')
 const panel=roadPanel33(d,button,true,{},true)
 assert.match(panel,/openstreetmap\.org\/copyright/);assert.match(panel,/한재터널/);assert.doesNotMatch(panel,/NaN|undefined|해상 보급/)
 assert.match(creditPanel({wins:0,max:0}),/OpenStreetMap/)
 tow23(d);assert(walkable(d,d.x,d.z));assert(valid20('road35',copy(d)))
 const home=(old,far)=>menu(null,'normal','','',undefined,false,old,far)
 assert.match(home(null,null),/data-action="route33"[\s\S]*data-action="route35"/);assert.match(home(city(),d),/한재터널 · 1\/5/)
})
test('35 처치 수는 감염자가 다시 나타나도 줄지 않는다',()=>{
 const d=hill(),els={},$=k=>els[k]??={hidden:false,classList:{toggle(){}},children:[{},{},{},{}],style:{},setAttribute(){},getAttribute(){}}
 const read=()=>{drawHud25(d,{goal:'',where:'',action:''},$,(k,v)=>{$(k).t=v});return +$('coastKills31').t.match(/\d+/)[0]}
 d.foes.slice(0,3).forEach(e=>{e.down=30});assert.equal(read(),3)
 for(let s=begin35+20;s<begin35+160;s+=1){put(d,s,1.6);d.clock=Math.round(s)*12;refill35(d,walkable);assert.equal(read(),3)}
 assert.equal(d.road33.kills,3);assert.match(result35(d),/처치 3/)
})
test('35 터널 안은 지붕이 있고 건물이나 산이 안으로 튀어나오지 않는다',()=>{
 for(let s=portal35[0]+2;s<portal35[1]-2;s+=3){
  const p=at35(s,0);assert.equal(roof34(p),'tunnel');assert(terrain35(p.x,p.z)-ground35(p.x,p.z)>vault35(0),'얕은 산 '+s)
 }
 for(const s of [portal35[0]-4,portal35[1]+4]){const p=at35(s,0);assert.notEqual(roof34(p),'tunnel')}
 for(const q of plan35Town.design)for(const [x,z] of q.ring){
  const {s,u}=where35(x,z);if(s<portal35[0]||s>portal35[1]||Math.abs(u)>9)continue
  const p=at35(s,0);assert(q.low-1.2>ground35(p.x,p.z)+vault35(0),'건물 '+q.id)
 }
})
const paint=t=>{
 const old=globalThis.document,ctx=new Proxy({}, {get:(o,k)=>o[k]??(()=>({addColorStop(){},data:new Uint8ClampedArray(4)}))})
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 const names='rock stone wall brick rust wood cloth leather roof dirt metal trunk sand road denim skin hair'.split(' ').filter(k=>!textures[k])
 for(const k of names)textures[k]=new Texture()
 makeSurfaces(textures,true)
 t.after(()=>{for(const k of names){textures[k].dispose();delete textures[k]}if(old===undefined)delete globalThis.document;else globalThis.document=old})
}
test('35 그려진 도로, 터널, 벽은 걷는 규칙과 같은 자리에 있고 지나온 거리는 치운다',t=>{
 paint(t)
 const scene=new Scene(),builder=buildTown35(scene,true);scene.userData.light35={sun:0,sky:0,back:0}
 let step=builder.next();while(!step.done)step=builder.next()
 const town=step.value,d=hill(),sky={rain:0,power:1},down=new Vector3(0,-1,0),up=new Vector3(0,1,0)
 const cast=(o,v,far)=>{const list=[];scene.traverse(q=>{if(q.isMesh&&!q.material.transparent)list.push(q)});return new Raycaster(o,v,0,far).intersectObjects(list,false)[0]}
 let most=0
 for(let s=begin35+20;s<finish35-12;s+=24){
  const p=put({},s);for(let i=0;i<400;i++)town.visit33(d,p,sky,false)
  scene.updateMatrixWorld(true);most=Math.max(most,town.tiles.filter(t=>t.p).length)
  for(const u of [-2.6,0,2.6]){
   const q=at35(s,u);if(clearance35(q.x,q.z)<.4)continue
   const y=height35(q.x,q.z),hit=cast(new Vector3(q.x,y+1.6,q.z),down,4)
   assert(hit&&Math.abs(hit.point.y-y)<.05,'바닥 '+s+' '+u+' '+(hit?hit.point.y-y:'없음'))
   const roof=cast(new Vector3(q.x,y+1.6,q.z),up,30)
   if(tunnel35(q.x,q.z)>2)assert(roof&&roof.distance>2.6&&roof.distance<6,'천장 '+s);else if(!tunnel35(q.x,q.z))assert(!roof||roof.distance>2.9,'표지판과 전선보다 낮게 길을 덮은 것 '+s)
  }
  if(tunnel35(p.x,p.z)>2)for(const side of [-1,1]){
   const v=new Vector3(Math.cos(p.yaw)*side,0,Math.sin(p.yaw)*side),hit=cast(new Vector3(p.x,height35(p.x,p.z)+1.5,p.z),v,9)
   assert(hit&&hit.distance<4.85,'터널 벽 '+s)
  }
 }
 assert(most<=12);assert(town.stats.removed>3)
 // 두 입구는 산이나 벽에 가려지지 않고 열려 있다.
 for(const [s,turn] of [[portal35[0]-8,0],[portal35[1]+8,Math.PI]])for(const u of [-1,1])for(const h of [2.4,4.4]){
  const p=at35(s,u);for(let i=0;i<400;i++)town.visit33(d,p,sky,false);scene.updateMatrixWorld(true)
  const yaw=p.yaw+turn,hit=cast(new Vector3(p.x,height35(p.x,p.z)+h,p.z),new Vector3(Math.sin(yaw),0,-Math.cos(yaw)),16);assert(!hit,'막힌 입구 '+s)
 }
})
