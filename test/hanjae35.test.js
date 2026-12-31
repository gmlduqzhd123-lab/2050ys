import test from 'node:test'
import assert from 'node:assert/strict'
import map from '../src/hanjae35.json' with {type:'json'}
import {readFileSync} from 'node:fs'
import {blocks35,poles35,main35,side35,west35,westPortal35,portal35,trial35,places35,rotary35,plazas35,alleys35,gatePath35,shore35,inStream35,begin35,finish35,fork35,merge35,sidePortal35,at35,where35,far35,field35,facade35,tunnel35,vault35,clearance35,ground35,height35,terrain35,grade35,supplies35,kits35,houses35,left35,right35,asphalt35} from '../src/street35.js'
import {start35,route35,course35,startRoad35,plan35,goal35,camp35,haven35,nests35,last35,refill35,renew35} from '../src/route35.js'
import {plan35Town} from '../src/town35.js'
import {startRoad33,course33,haven33,route33,collect33} from '../src/route33.js'
import {newCoast,prepare25,coastTick,walkable,use23,action23,tow23,drive23,walk23,traffic23,clear23,vault25} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {valid20,makeStore} from '../src/storage20.js'
import {slot26} from '../src/rain26.js'
import {roof34,canSail34} from '../src/services34.js'
import {service34} from '../src/field34.js'
import {assignFleet34,dispatch34} from '../src/fleet34.js'
import {stands35,rides35} from '../src/rides35.js'
import {jamGap35,solved35} from '../src/jam35.js'
import {streetPlan34} from '../src/guideMap34.js'
import {drawHud25} from '../src/hud25.js'
import {trainer34,progress34} from '../src/trainer34.js'
import {roadPanel33,result35} from '../src/roadPanels33.js'
import {menu,button,creditPanel} from '../src/panels.js'

const hill=()=>startRoad35(prepare25(nightShift24(newCoast(),8)))
const city=()=>startRoad33(prepare25(nightShift24(newCoast(),8)))
const copy=d=>JSON.parse(JSON.stringify(d))
const calm=d=>d.foes.forEach(e=>{e.down=1})
const put=(p,s,u=0,turn=0)=>{const q=at35(s,u);return Object.assign(p,{x:q.x,z:q.z,yaw:q.yaw+turn})}

// 여유 폭 r을 지키며 두 자리를 잇는 길을 찾는다. 다시 나타날 차의 자리도 피한다.
const parked=stands35
function passage(r,from,goal,jam35){
 const h=.5,W=1<<16,key=(i,j)=>(i+32768)*W+j+32768,room=new Map(),cost=new Map(),back=new Map()
 const at=(i,j)=>{
  const k=key(i,j);let v=room.get(k);if(v!==undefined)return v
  v=Math.min(clearance35(i*h,j*h),jamGap35({road33:{map:'yeosu',jam35}},i*h,j*h))
  if(v>=r)for(const q of parked){
   const x=i*h-q.x,z=j*h-q.z;if(Math.abs(x)+Math.abs(z)>14)continue
   const c=Math.cos(q.yaw),n=Math.sin(q.yaw),a=Math.abs(x*c+z*n)-rides35[q.kind].radius-.1,b=Math.abs(z*c-x*n)-rides35[q.kind].half-.4;v=Math.min(v,a>0&&b>0?Math.hypot(a,b):Math.max(a,b))
  }
  room.set(k,v);return v
 }
 const first=[Math.round(from.x/h),Math.round(from.z/h)],end=key(Math.round(goal.x/h),Math.round(goal.z/h)),queue=[[first]]
 cost.set(key(...first),0)
 for(let n=0;n<queue.length;n++){
  for(const [i,j] of queue[n]||[]){
   const k=key(i,j),c0=cost.get(k);if(Math.floor(c0*2)<n)continue
   if(k===end){const out=[];for(let q=k;q!==undefined;q=back.get(q))out.push({x:(Math.floor(q/W)-32768)*h,z:(q%W-32768)*h});return out.reverse()}
   for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
    const e=at(i+u,j+v);if(e<r)continue
    const q=key(i+u,j+v),c=c0+Math.hypot(u,v)*(1+Math.max(0,r+1-e)*1.5)
    if(c<(cost.get(q)??1e9)-1e-4){cost.set(q,c);back.set(q,k);(queue[Math.floor(c*2)]??=[]).push([i+u,j+v])}
   }
  }
  queue[n]=null
 }
 return null
}
const names=[...Array(last35+1).keys()]

test('35 광장에서 학교까지의 길과 터널은 실제 길이이며 자료 출처를 남긴다',()=>{
 assert.match(map.source,/OpenStreetMap/);assert.match(map.license,/ODbL/)
 assert(Math.abs(portal35[1]-portal35[0]-203)<6,'터널 길이 '+(portal35[1]-portal35[0]))
 assert(course35.length>3900&&course35.length<4050,'길이 '+course35.length);assert(houses35.length>1100)
 assert.equal(route35.length,16);assert.match(route35[0].name,/이순신광장/);assert.match(route35.at(-1).name,/여수한려초등학교 정문/)
 // 중간 저장이 되는 경유지는 너무 멀리 떨어지지 않는다.
 for(let i=1;i<route35.length;i++){const n=route35[i].s-route35[i-1].s;assert(n>60&&n<420,route35[i].name+' '+n)}
 // 오르막은 도로로 오를 수 있는 만큼만 가파르고 높이가 끊기지 않는다.
 let low=1e9,high=-1e9,last=null
 for(let s=begin35;s<finish35;s+=.5)for(const u of [-3,0,3]){
  const p=at35(s,u),y=height35(p.x,p.z);low=Math.min(low,y);high=Math.max(high,y)
  assert(Math.abs(grade35(p.x,p.z,p.yaw))<.13,'경사 '+s)
  if(u===0){if(last!==null)assert(Math.abs(y-last)<.1,'턱 '+s);last=y}
 }
 assert(high-low>110&&high-low<130,'오르내림 '+(high-low))
})
test('35 바다와 하천, 로터리와 광장은 실제 자리에 있고 물에는 들어가지 못한다',()=>{
 const {quay,bridge}=places35,d=hill();calm(d)
 for(let s=quay[0]+30;s<quay[1]-10;s+=6){const out=shore35(s);assert(out>5,'물가 '+s);const p=at35(s,-out-2);assert(clearance35(p.x,p.z)<0&&!walkable(d,p.x,p.z),'물 위 '+s)}
 // 다리 위는 지나가고 다리 옆 개천은 막힌다.
 for(let s=bridge[0]+2;s<bridge[1]-2;s+=2){
  assert(field35(at35(s,0).x,at35(s,0).z)>5)
  for(const u of [-30,30])if(inStream35(s,u)){const p=at35(s,u);assert(!walkable(d,p.x,p.z))}
 }
 for(const q of rotary35){
  assert(!walkable(d,q.x,q.z),'로터리 가운데 섬')
  // 섬을 한 바퀴 돌 수 있다.
  let open=0;for(let a=0;a<72;a++){const x=q.x+Math.cos(a*Math.PI/36)*(q.island+q.road)/2,z=q.z+Math.sin(a*Math.PI/36)*(q.island+q.road)/2;if(clearance35(x,z)>1)open++}
  assert(open>=68,'로터리에서 막힌 자리 '+(72-open))
 }
 assert.equal(plazas35.length,2);for(const q of plazas35){let open=0,all=0;for(let x=-q.w+2;x<q.w;x+=3)for(let z=-q.h+2;z<q.h;z+=3){all++;if(clearance35(q.x+x,q.z+z)>.4)open++}assert(open/all>.45,'광장 '+open/all)}
})
test('35 갈림길은 모두 막혀 있고 길 밖으로 새어 나갈 틈이 없다',()=>{
 const beside=(q,p)=>alleys35.some(r=>{if(r===q)return false;const t=r.road.probe35(p.x,p.z),o=r.road.at(t);return t<r.to&&Math.hypot(o.x-p.x,o.z-p.z)<r.half})
 for(const q of alleys35)if(q!==gatePath35)for(let u=-q.half;u<=q.half;u+=.5){const p=q.road.at(q.to+1.2,u);assert(field35(p.x,p.z)<0||beside(q,p),(q.name||'골목')+' '+u.toFixed(1)+' '+field35(p.x,p.z).toFixed(2))}
 // 정문은 열려 있어 길 앞에서 학교 안까지 걸어간다.
 for(let t=1;t<=gatePath35.to+1.5;t+=.5){const p=gatePath35.road.at(t);assert(clearance35(p.x,p.z)>.8,'정문 길 '+t)}
 // 건물 안으로 들어가지 못한다.
 const d=hill();for(const h of houses35)if(facade35(h.box.x,h.box.z)<-.6)assert(!walkable(d,h.box.x,h.box.z),'건물 '+h.id)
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
 for(const [k,v] of [['map','other'],['map','hanjae'],['stage',16],['stage',-1],['nest',7],['nest',nests35.length+1],['kills',-1],['found',[0,0]],['found',[supplies35.length]]]){
  const bad=copy(d);bad.road33[k]=v;assert(!valid20('road35',bad),k+' '+v)
 }
 assert(store.write('road33',old));assert(store.write('road35',d));assert(!store.get('road33').road33.map);assert.equal(store.get('road35').road33.map,'yeosu')
 assert.equal(course33(old).last,8);assert.equal(course33(d).last,last35);assert(!canSail34(d))
})
test('35 34.7.0 시험 구간의 저장 기록은 같은 자리에서 이어지고 지워지지 않는다',()=>{
 let moved=0
 for(const [step,stage,u] of [[20,0,1.6],[120,0,-2.4],[180,1,3.1],[400,2,0],[520,3,2.2],[606,4,1.6],[634,5,1.6]]){
  const d=hill(),s=trial35[0]+step;calm(d);put(d,s,u)
  for(const [i,k] of [-6,14,30].entries())put(d.cars[i],s+k,k<0?1.6:-1.6)
  if(!walkable(d,d.x,d.z)||d.cars.slice(0,3).some((v,i)=>!clear23(d,i,v.x,v.z,v.yaw)))continue
  d.items.repair=3;d.run24.health=61;d.road33={...d.road33,map:'hanjae',stage,arrived:stage===5,nest:14,kills:5,found:[1,3]};moved++
  const raw=JSON.stringify(d),store=makeStore(()=>({getItem:k=>/road35/.test(k)?raw:null,setItem(){},removeItem(){}})),v=store.get('road35')
  assert(v,'사라진 기록 '+step);assert(valid20('road35',copy(v)));assert(Math.hypot(v.x-d.x,v.z-d.z)<.4)
  assert.equal(v.road33.map,'yeosu');assert.equal(v.road33.arrived,false);assert.equal(v.items.repair,3);assert.equal(v.run24.health,61);assert.equal(v.road33.kills,5)
  assert(route35[v.road33.stage].s<=s+20&&route35[v.road33.stage+1].s>s-20,'경유지 '+v.road33.stage)
  assert.equal(v.road33.found.length,2);for(const i of v.road33.found)assert(supplies35[i].s>trial35[0]&&supplies35[i].s<trial35[1])
 }
 assert(moved>=4,'옮겨 본 기록 '+moved)
 // 방호벽을 넘거나 보닛에 올라선 채 저장된 기록도 이어진다.
 const wall=blocks35.find(b=>b.kind==='barrier'&&where35(b.x,b.z).s>trial35[0]+60&&where35(b.x,b.z).s<trial35[1]-20),w=where35(wall.x,wall.z)
 for(const kind of ['넘기','보닛']){
  const d=hill();calm(d);put(d,w.s-1.1,w.u);if(kind==='보닛'){put(d,w.s-30,1.6);put(d.cars[0],w.s-26,1.6)}
  const from={x:d.x,z:d.z}
  if(kind==='넘기'){assert.equal(vault25(d),'');d.x=(d.jump25.x+d.jump25.tx)/2;d.z=(d.jump25.z+d.jump25.tz)/2;d.clock+=9}
  else{const v=d.cars[0];d.high29={id:0,...from,tx:v.x,tz:v.z,h:1};d.air29={x:0,z:0,age:9};d.x=v.x;d.z=v.z}
  d.road33={...d.road33,map:'hanjae',stage:1,nest:14}
  const raw=JSON.stringify(d),v=makeStore(()=>({getItem:k=>/road35/.test(k)?raw:null,setItem(){},removeItem(){}})).get('road35')
  assert(v,'사라진 기록 '+kind);const at=v.jump25||v.high29||v;assert(Math.hypot(at.x-from.x,at.z-from.z)<.6);assert(valid20('road35',copy(v)))
 }
 // 알 수 없는 기록은 건드리지 않고 거절한다.
 const odd=hill();odd.road33.map='hanjae';odd.road33.stage=9;assert.equal(renew35(odd),odd);assert(!valid20('road35',copy(odd)))
})
test('35 광장 이름돌과 샛길 바리케이드는 그려진 자리에서 막힌다',()=>{
 const d=hill();calm(d);const stone=blocks35.filter(q=>q.kind==='stone');assert.equal(stone.length,1)
 for(const u of [-2.8,0,2.8])assert(!walkable(d,stone[0].x+u,stone[0].z));assert(walkable(d,stone[0].x,stone[0].z+1.2))
 for(const q of alleys35.filter(q=>q.wide)){const p=q.road.at(q.to+.1);assert(!walkable(d,p.x,p.z),q.name)}
})
test('35 화살표만 따라가도 교문에 닿고 첫 차 옆에서는 배차를 바꾸지 않는다',()=>{
 for(const [s,u] of [[-20,1.6],[-9,8.5],[-3,3],[4,9],[7,-3],[12,2]]){
  const d=hill();calm(d);put(d,places35.gate+s,u);if(!walkable(d,d.x,d.z))continue
  d.road33.stage=last35-1
  let left=1e9,back=0
  for(let t=0;t<600&&!d.road33.arrived;t++){
   const plan=plan35(d),q=plan.path[1];d.yaw=Math.atan2(q.x-d.x,d.z-q.z);coastTick(d,0,1,false,false)
   if(plan.remaining>left+1.5)back++;left=Math.min(left,plan.remaining)
  }
  assert(d.road33.arrived,'닿지 못한 자리 '+s+' '+u);assert.equal(back,0,'되돌아가라는 안내 '+s+' '+u)
 }
 const d=hill();for(let s=start35-8;s<start35+30;s+=.5)for(const u of [-3,-1,0,1,1.5,3,5]){
  put(d,s,u);if(!walkable(d,d.x,d.z)||!dispatch34(d))continue
  assert(assignFleet34(copy(d),0),'눌러도 바뀌지 않는 배차 '+s+' '+u)
 }
})
test('35 꺾는 안내는 모퉁이와 로터리에 닿기 전에 나오고 학교 앞에서는 정문을 알려 준다',()=>{
 const d=hill();calm(d);d.clock=100
 const read=(stage,s)=>{const guide=trainer34();put(d,s,1.6);d.road33.stage=stage;d.road33.found=supplies35.map((_,i)=>i);progress34(d).moved=true;d.cars.forEach(v=>{v.x+=400});d.clock+=3;const t=guide(d,plan35(d),{},true,false,'none','').text;d.cars.forEach(v=>{v.x-=400});return t}
 const {turn,bend}=places35,[a,b]=rotary35
 read(1,turn-60)
 for(const [stage,s,want] of [[1,turn-60,/길 끝까지/],[1,turn-16,/우회전해 충무로로 들어가세요/],[1,turn-4,/우회전해 충무로로 들어가세요/],[2,a.s-a.outer-12,/왼쪽으로 돌아 진남로로 들어가세요/],[2,a.s+9,/왼쪽으로 돌아 진남로로 들어가세요/],[10,b.s-b.outer-12,/왼쪽으로 돌아 여서로로 들어가세요/],[10,b.s-120,/로터리까지/],[11,bend-20,/우회전해 여문1로로 들어가세요/],[11,bend-90,/여서로를 따라/],[14,route35[14].s+30,/학교 정문까지/],[14,camp35-20,/학교 정문까지/]])assert.match(read(stage,s),want,stage+' '+s)
 assert.doesNotMatch(read(11,bend+9),/꺾으세요|우회전해 여문1로/)
})
test('35 걸어서 경유지를 차례로 지나 학교 정문에 도착하고 언제 저장해도 이어진다',()=>{
 const d=hill(),way=passage(.55,d,route35.at(-1)),seen=[0];assert(way,'걸어갈 길이 막힘');calm(d);let i=0
 for(let t=0;t<40000&&!d.road33.arrived;t++){
  while(i<way.length-1&&Math.hypot(way[i].x-d.x,way[i].z-d.z)<1.3)i++
  calm(d);coastTick(d,0,1,false,false,Math.atan2(way[i].x-d.x,d.z-way[i].z))
  if(d.road33.stage!==seen.at(-1))seen.push(d.road33.stage)
  if(t%90===0)assert(valid20('road35',copy(d)),'저장 '+JSON.stringify([d.x,d.z,d.road33]))
 }
 assert(d.road33.arrived);assert.deepEqual(seen,names);assert(haven33(d.x,d.z));assert(valid20('road35',copy(d)))
 assert.match(result35(d),/여수한려초등학교/);assert.match(goal35(d),/도착/);assert.match(streetPlan34(d).title,/학교 정문|본관 현관/)
 assert(d.clock/1800>12&&d.clock/1800<20,'걸린 시간 '+d.clock/1800)
})
test('35 차로 막힘 없이 지나고 정문 앞에서는 내려야 도착한다',()=>{
 const d=hill(),v=d.cars[0];put(v,begin35+34,1.2);const way=passage(1.45,v,at35(places35.gate-22,1),solved35);assert(way,'차가 지날 길이 막힘')
 // 내려서 치우는 일은 jam35.test.js에서 본다. 여기서는 모두 치운 길을 달린다.
 d.road33.jam35=solved35
 for(const k of [1,2])put(d.cars[k],begin35+6,-6+k*4)
 d.seat=0;v.locked=v.flat=false;const hp=v.hp,fuel=v.fuel;let i=0
 for(let t=0;t<16000&&where35(v.x,v.z).s<camp35+8;t++){
  while(i<way.length-1&&Math.hypot(way[i].x-v.x,way[i].z-v.z)<4.6)i++
  let a=Math.atan2(way[i].x-v.x,v.z-way[i].z)-v.yaw;a=Math.atan2(Math.sin(a),Math.cos(a))
  const want=Math.abs(a)>.35?4:11;calm(d)
  coastTick(d,Math.max(-1,Math.min(1,a*2.6)),v.v<want?1:v.v>want+1?-1:0,false,false)
  if(t%90===0)assert(valid20('road35',copy(d)))
 }
 assert(where35(v.x,v.z).s>=camp35+8,'차가 멈춘 곳 '+(where35(v.x,v.z).s-begin35));assert.equal(v.hp,hp);assert(v.fuel>fuel*.25&&v.fuel<fuel*.7,'남은 연료 '+v.fuel)
 put(v,places35.gate-1,1.6);v.v=0;coastTick(d,0,0,true,false);assert(!d.road33.arrived)
 for(let t=0;t<90;t++)coastTick(d,0,0,true,false)
 use23(d);assert.equal(d.seat,-1);Object.assign(d,{x:route35.at(-1).x,z:route35.at(-1).z});for(let t=0;t<4;t++)coastTick(d,0,0,false,false)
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
 for(const p of poles35.filter(p=>p.side>0&&p.s<finish35-6))for(const off of [-.62,-.42,-.3,.3,.42,.62])pass(d,p.s-4,where35(p.x,p.z).u+off,0)
 const car=where35(d.cars[0].x,d.cars[0].z)
 for(const turn of [.21,.28,.35,.42])pass(d,car.s-20*.9,car.u-Math.tan(turn)*(20*.9-2),turn)
 assert(tried>500);assert(stuck<=tried*.02,'멈춤 '+stuck+'/'+tried)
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
  // 실제 거리 길에서는 울기 전에 고개를 젖히는 예고가 있어 조금 더 걸린다.
  for(let i=0;i<(d.road33.map?90:40);i++){d.clock++;traffic23(d)}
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
 for(const i of kits35){Object.assign(d,{x:supplies35[i].x,z:supplies35[i].z});d.items.repair=0;assert.match(course33(d)&&collect33(d,i),/수리 키트/);assert.equal(d.items.repair,1)}
 assert.match(service34(d),/완료/);d.items.repair=0;d.road33.condition[1]=20;assert.equal(service34(d),'수리 키트가 없습니다.')
 assert.equal(course35.length,Math.round(route35[last35].s-start35))
})
test('35 보급함은 모두 닿을 수 있고 한 번만 열린다',()=>{
 const d=hill();calm(d);assert.equal(supplies35.length,28);assert.equal(kits35.length,9)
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
 assert.equal(plan.arrow,'↑');assert(Math.abs(plan.remaining-(route35[1].s-start35))<12,'남은 거리 '+plan.remaining)
 assert(guide(d,plan,{guide34:'friendly'},true,false,'none','').text)
 // 막힌 하행선에 들어가면 갈림길로 되돌려 보낸다.
 const lost=side35.at(sidePortal35-9,0);Object.assign(d,{x:lost.x,z:lost.z,yaw:lost.yaw});d.road33.stage=1
 const back=plan35(d);assert(back.path.length>8);assert(Math.min(...back.path.map(q=>where35(q.x,q.z).s))<fork35)
 for(const q of back.path.slice(1))assert(clearance35(q.x,q.z)>-.6,'안내선이 벽을 지남')
 const panel=roadPanel33(d,button,true,{},true)
 assert.match(panel,/openstreetmap\.org\/copyright/);assert.match(panel,/한재터널/);assert.match(panel,/여문문화의 거리/);assert.doesNotMatch(panel,/NaN|undefined|해상 보급/)
 assert.match(creditPanel({wins:0,max:0}),/OpenStreetMap/)
 tow23(d);assert(walkable(d,d.x,d.z));assert(valid20('road35',copy(d)))
 const home=(old,far)=>menu(null,'normal','','',undefined,false,old,far)
 // 첫 단추는 언제나 실제 거리 길이고, 줄인 도심 경로는 기록과 함께 그 아래에 남는다.
 const actions=html=>[...html.matchAll(/data-action="((?:route|resume)3\d)"/g)].map(m=>m[1])
 assert.deepEqual(actions(home(null,null)),['route35','route33']);assert.match(home(null,null),/새 게임<em>여수한려초까지 약 4 km/)
 assert.deepEqual(actions(home(city(),null)),['route35','route33']);assert.match(home(city(),null),/도심 단축 코스<em>이어하기 \d\/8/)
 assert.deepEqual(actions(home(city(),d)),['resume35','route35','route33']);assert.match(home(city(),d),/학교 가는 길 이어하기<em>학교 \d\.\d km/)
 const there=copy(d);there.road33.arrived=true;assert.match(home(null,there),/data-action="resume35">학교 둘러보기<em>여수한려초등학교/)
 assert.match(home({return34:{road33:{stage:3}}},null),/도심 단축 코스<em>해상 보급 중/)
 // 기록을 덮어쓰는 단추가 있는 창은 무엇이 지워지는지 먼저 알린다.
 const source=readFileSync(new URL('../src/game.js',import.meta.url),'utf8'),pane=c=>source.split("if(c==='"+c+"'&&a){")[1].split(';return\n')[0]
 assert.match(pane('route33'),/기록'[\s\S]*지워집니다[\s\S]*'resume33'[\s\S]*'home'[\s\S]*'launch33'/);assert.match(pane('route35'),/학교 가는 길의 현재 위치와 아이템이 초기화됩니다[\s\S]*'home'[\s\S]*'launch35'/)
})
test('35 처치 수는 감염자가 다시 나타나도 줄지 않는다',()=>{
 const d=hill(),els={},$=k=>els[k]??={hidden:false,classList:{toggle(){}},children:[{},{},{},{}],style:{},setAttribute(){},getAttribute(){}}
 const read=()=>{drawHud25(d,{goal:'',where:'',action:''},$,(k,v)=>{$(k).t=v});return +$('coastKills31').t.match(/\d+/)[0]}
 d.foes.slice(0,3).forEach(e=>{e.down=30});assert.equal(read(),3)
 for(let s=begin35+20;s<begin35+160;s+=1){put(d,s,1.6);d.clock=Math.round(s)*12;refill35(d,walkable);assert.equal(read(),3)}
 assert.equal(d.road33.kills,3);assert.match(result35(d),/처치<\/span><b>3</)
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
