import test from 'node:test'
import assert from 'node:assert/strict'
import {Raycaster,Scene,Texture,Vector3} from 'three'
import {textures} from '../src/art.js'
import {makeSurfaces} from '../src/batching.js'
import {campus35,yard35,school35,halls35,pitch35,wing35,place35,props35,gate35,gatePath35,places35,houses35,supplies35,boxes35,level35,RISE,field35,facade35,clearance35,ground35,height35,where35,at35,right35} from '../src/street35.js'
import {startRoad35,route35,last35,plan35,goal35,haven35,onCampus35} from '../src/route35.js'
import {newCoast,prepare25,coastTick,walkable,clear23,tow23,use23,action23,drive23} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {valid20,makeStore} from '../src/storage20.js'
import {result35,roadPanel33} from '../src/roadPanels33.js'
import {button} from '../src/panels.js'
import {buildTown35} from '../src/town35.js'

const hill=()=>startRoad35(prepare25(nightShift24(newCoast(),8)))
const copy=d=>JSON.parse(JSON.stringify(d))
const calm=d=>d.foes.forEach(e=>{e.down=1})
const H=.4,key=(i,j)=>i*1e5+j,G=gatePath35.road
const yard=function*(step){for(let x=-3066;x<-2900;x+=step)for(let z=-2880;z<-2724;z+=step)if(campus35(x,z)>0)yield [x,z]}
// 걸을 수 있는 칸을 따라 번져 나간다.
function flood(from,ok){
 const seen=new Set(),queue=[[Math.round(from.x/H),Math.round(from.z/H)]];seen.add(key(...queue[0]))
 while(queue.length){const [i,j]=queue.pop();for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=key(i+a,j+b),x=(i+a)*H,z=(j+b)*H;if(seen.has(k)||!ok(x,z))continue;seen.add(k);queue.push([i+a,j+b])}}
 return seen
}

test('학교 건물과 운동장은 실제 크기이고 실제 방향으로 놓인다',()=>{
 const area=ring=>Math.abs(ring.reduce((m,[a,b],i)=>{const [c,d]=ring[(i+1)%ring.length];return m+a*d-c*b},0))/2
 assert(area(halls35.main.ring)>1500&&area(halls35.main.ring)<3200);assert(area(halls35.hall.ring)>500&&area(halls35.hall.ring)<700)
 assert(Math.abs(wing35.half*2-90)<1.5);assert(Math.abs(pitch35.w*2-71)<2&&Math.abs(pitch35.h*2-37.5)<2)
 assert(area(yard35)>area(school35.yard)*.98&&area(yard35)<=area(school35.yard)+1)
 // 본관은 운동장 북쪽, 한려관은 정문 남쪽에 있고 정문은 여문1로를 본다.
 assert(wing35.z<pitch35.z-20);assert(halls35.hall.box.z>G.at(gate35+15).z);const w=where35(G.at(0).x,G.at(0).z);assert(Math.abs(w.u)<10)
 // 이웃 건물이 늘어도 예전 건물 번호와 자리는 그대로다.
 assert.equal(houses35.length,1242);for(const [i,h] of houses35.entries())assert.equal(h.id,i);assert(halls35.main.id<1211&&halls35.hall.id<1211)
})
test('정문으로 들어가면 운동장 어디든 걸어가고 담장으로는 새어 나가지 못한다',()=>{
 const door=(x,z)=>{const t=G.probe35(x,z),o=G.at(t);return Math.abs(t-gate35)<1.6&&Math.hypot(o.x-x,o.z-z)<4.2}
 const from=G.at(gate35+3),seen=flood(from,(x,z)=>!door(x,z)&&clearance35(x,z)>=.37);let open=0,lost=0
 for(const k of seen){const i=Math.round(k/1e5),x=i*H,z=(k-i*1e5)*H;assert(campus35(x,z)>0,'담장 밖으로 나감 '+x+' '+z)}
 for(let i=Math.ceil(-3066/H);i<-2900/H;i++)for(let j=Math.ceil(-2880/H);j<-2724/H;j++)if(campus35(i*H,j*H)>0&&clearance35(i*H,j*H)>=.37&&!door(i*H,j*H)){open++;if(!seen.has(key(i,j)))lost++}
 assert(open>40000,'넓이 '+open);assert(lost<open*.002,'갈 수 없는 자리 '+lost)
 // 길 쪽에서는 정문으로만 들어온다.
 const out=G.at(3),road=flood(out,(x,z)=>!door(x,z)&&clearance35(x,z)>=.37&&where35(x,z).s>places35.gate-70);for(const k of road){const i=Math.round(k/1e5);assert(campus35(i*H,(k-i*1e5)*H)<1,'길에서 담장 안으로 들어감')}
 // 시설은 모두 담장 안에 있고 건물 벽에 묻히지 않는다. 정문 기둥과 교문은 담장 선에 선다.
 for(const q of props35)if(!['pillar','folded','barricade','bollard'].includes(q.look)){assert(campus35(q.x,q.z)>.3,q.look);assert(facade35(q.x,q.z)>-.05,q.look+' '+facade35(q.x,q.z).toFixed(2))}
})
test('교문은 사람과 오토바이만 지나고 차는 들어가지 못한다',()=>{
 const d=hill();calm(d);d.cars.forEach(v=>{v.x+=900;delete v.model34});const yaw=G.at(gate35).yaw
 const line=(ok)=>{let best=0;for(let u=-3.2;u<=3.2;u+=.1){let t=gate35-1.4;while(t<gate35+1.4&&ok(G.at(t,u)))t+=.1;best=Math.max(best,t)}return best}
 assert(line(p=>walkable(d,p.x,p.z))>=gate35+1.4)
 for(const i of [0,1,2])for(const turn of [-.3,0,.3])assert(line(p=>clear23(d,i,p.x,p.z,yaw+turn))<gate35+.6,'차 '+i)
 d.cars[0].model34='bike';assert(line(p=>clear23(d,0,p.x,p.z,yaw))>=gate35+1.4,'오토바이')
})
test('운동장은 정문 높이로 평평하고 본관 마당은 한 단 높으며 담장에서 길까지 턱 없이 이어진다',()=>{
 for(const [x,z] of yard(1.1)){
  const y=ground35(x,z);if(campus35(x,z)>4){
   const u=x-pitch35.x,w=z-pitch35.z,c=Math.cos(pitch35.yaw),e=Math.sin(pitch35.yaw),a=u*c+w*e,b=w*c-u*e,up=y-level35
   assert(up>-.01&&up<RISE+.01,'높이 '+x+' '+z);if(b>-14||b>-23.4&&Math.abs(a)<35.5)assert(up<.01,'운동장 높이 '+x+' '+z);if(b<-31.2&&campus35(x,z)>15)assert(up>RISE-.01,'본관 마당 높이 '+x+' '+z)
  }
  if(campus35(x,z)>.6&&facade35(x,z)>.6)for(const [a,b] of [[.4,0],[0,.4]])assert(Math.abs(ground35(x+a,z+b)-y)<.2,'턱 '+x.toFixed(1)+' '+z.toFixed(1)+' '+(ground35(x+a,z+b)-y).toFixed(2))
 }
 let last=null;for(let t=0;t<30;t+=.25){const p=G.at(t),y=height35(p.x,p.z);if(last!==null)assert(Math.abs(y-last)<.17,'정문 길 턱 '+t+' '+(y-last));last=y}
 for(let s=places35.gate-34;s<places35.gate+40;s++){const p=at35(s,right35(s)-.1);assert(right35(s)>6.4&&campus35(p.x,p.z)<0,'보도 '+s)}
})
test('학교 안은 모두 안전지대이고 감염자는 들어오지 못한다',()=>{
 for(const [x,z] of yard(4))assert(haven35(x,z))
 const d=hill(),p=place35(pitch35,-20,0);Object.assign(d,p);d.road33.stage=last35-1
 d.foes.forEach((e,i)=>{const q=at35(places35.gate-36-i*2,i%2?3:-3);Object.assign(e,{x:q.x,z:q.z,down:0})})
 for(let t=0;t<900;t++){coastTick(d,0,0,false,false);for(const e of d.foes)assert(campus35(e.x,e.z)<0,'운동장에 들어온 감염자')}
 assert.equal(d.run24.health,100)
})
test('운동장에서도 도착과 저장, 이어하기, 귀환이 이어진다',()=>{
 // 오토바이를 타고 들어온 뒤 깊은 곳에서 내려도 도착으로 친다.
 const d=hill(),q=place35(pitch35,10,3);calm(d);d.road33.stage=last35-1
 Object.assign(d.cars[0],{x:q.x,z:q.z,yaw:1,v:0,model34:'bike'});d.seat=0;d.x=q.x;d.z=q.z
 coastTick(d,0,0,false,false);assert(!d.road33.arrived);assert.match(goal35(d),/내려서/)
 const plan=plan35(d);assert.equal(plan.path.length,2);assert.equal(plan.path[1].x,route35[last35].x);assert(valid20('road35',copy(d)))
 const v=d.cars[0],p=[[1.3,0],[-1.3,0],[0,1.6]].map(([a,b])=>({x:v.x+a,z:v.z+b})).find(p=>walkable({...d,seat:-1},p.x,p.z));d.seat=-1;Object.assign(d,p);coastTick(d,0,0,false,false);assert(d.road33.arrived)
 assert.match(goal35(d),/도착/);assert.match(result35(d),/운동장/);assert.match(result35(d),/본관 현관이 열려.*게임 속 건물 내부는 실제와 다르게 구성했습니다/)
 const store=makeStore(()=>null,true)
 for(const [x,z] of yard(7)){const c=copy(d);c.x=x;c.z=z;if(!walkable(c,x,z))continue;assert(store.write('road35',c),x+' '+z);const r=store.get('road35');assert(Math.hypot(r.x-x,r.z-z)<1e-9&&r.road33.arrived)}
 tow23(d);assert.equal(d.seat,-1);assert(Math.hypot(d.x-route35[last35].x,d.z-route35[last35].z)<4,'정문으로 귀환');assert(onCampus35(d));assert(walkable(d,d.x,d.z))
 // 보급함은 마지막 번호로 학교 안에 있다.
 const box=supplies35.at(-1);assert(campus35(box.x,box.z)>5);const near=[...Array(12).keys()].map(a=>({x:box.x+Math.sin(a*.524)*1.3,z:box.z+Math.cos(a*.524)*1.3})).find(p=>walkable(d,p.x,p.z)&&action23(Object.assign(d,p))[0]==='box');assert(near);use23(d);assert(d.road33.found.includes(27));assert(valid20('road35',copy(d)))
 for(const p of yard35)assert(p[0]>boxes35[0]&&p[0]<boxes35[1]&&p[1]>boxes35[2]&&p[1]<boxes35[3])
 assert.match(roadPanel33(d,button,true,{},true),/학교 겉모습은 실제 사진을 참고했습니다.*임시 구호소는 게임용으로 새롭게 구성했습니다/)
})
test('담장이 생기기 전 자리에 저장한 기록은 가까운 빈 곳으로 옮겨 이어진다',()=>{
 // 34.8.0에서는 보도가 12.4 m까지 넓었고 정문 길에 차를 세울 수 있었다.
 const spots=[at35(places35.gate-20,11),at35(places35.gate+15,11.5),G.at(gate35,1),G.at(gate35,4),G.at(gate35,-2.6),at35(places35.gate-20,8.2)]
 for(const [i,p] of spots.entries())for(const car of [G.at(9,0),G.at(10.5,.5),G.at(12.4),at35(places35.gate-15,9.5),at35(places35.gate+17,10.6)]){
  const d=hill();calm(d);d.road33.stage=last35-1;Object.assign(d,{x:p.x,z:p.z});Object.assign(d.cars[1],{x:car.x,z:car.z,yaw:G.at(9).yaw});const raw=JSON.stringify(d)
  const c=makeStore(()=>({getItem:()=>raw})).get('road35');assert(c&&valid20('road35',c),'잃어버린 기록 '+i);assert(Math.hypot(c.x-p.x,c.z-p.z)<5.2,'너무 멀리 '+i)
  assert(campus35(c.cars[1].x,c.cars[1].z)<0,'교문 안에 갇힌 차')
 }
 // 엉뚱한 자리의 기록은 살리지 않는다.
 for(const bad of [{x:-3100,z:-3400},{x:NaN,z:0}]){const d=hill();Object.assign(d,bad);const raw=JSON.stringify(d);let c=null;try{c=makeStore(()=>({getItem:()=>raw})).get('road35')}catch{}assert(!c||!valid20('road35',c)||Number.isFinite(c.x)&&walkable(c,c.x,c.z))}
})
test('학교 바닥과 시설은 걷는 규칙과 같은 자리에 그려진다',t=>{
 const old=globalThis.document,ctx=new Proxy({}, {get:(o,k)=>o[k]??(()=>({addColorStop(){},data:new Uint8ClampedArray(4)}))})
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 const names='rock stone wall brick rust wood cloth leather roof dirt metal trunk sand road denim skin hair'.split(' ').filter(k=>!textures[k])
 for(const k of names)textures[k]=new Texture()
 makeSurfaces(textures,true)
 t.after(()=>{for(const k of names){textures[k].dispose();delete textures[k]}if(old===undefined)delete globalThis.document;else globalThis.document=old})
 const scene=new Scene(),builder=buildTown35(scene,true);scene.userData.light35={sun:0,sky:0,back:0};let step=builder.next();while(!step.done)step=builder.next()
 const town=step.value,d=hill(),look=(x,z)=>{for(let i=0;i<900;i++)town.visit33(d,{x,z},{rain:0,power:1},false);scene.updateMatrixWorld(true)}
 const middle=place35(pitch35,0,0);look(middle.x,middle.z);const made=town.tiles.filter(q=>q.p);assert(made.filter(q=>q.school>=0).length>4)
 // 운동장 어디에 서 있어도 정문 앞 거리가 사라지지 않는다.
 for(const [a,b] of [[30,-10],[-60,-60],[20,-50]]){const p=place35(pitch35,a,b);look(p.x,p.z);assert(town.tiles.every(q=>typeof q.k==='number'||q.p)&&town.tiles.some(q=>q.p&&typeof q.k==='number'&&q.a<places35.gate&&q.b>places35.gate),'사라진 거리')}
 const list=[];for(const tile of town.tiles)if(typeof tile.k==='string')tile.p.traverse(q=>{if(q.isMesh&&!q.material.transparent)list.push(q)})
 const down=new Vector3(0,-1,0),cast=(o,v,far)=>new Raycaster(o,v,0,far).intersectObjects(list,false)[0];let n=0
 for(const [x,z] of yard(5.3)){if(clearance35(x,z)<.5||field35(x,z)<.5)continue;n++;const y=height35(x,z),hit=cast(new Vector3(x,y+1.6,z),down,4);assert(hit&&Math.abs(hit.point.y-y)<.1,'바닥 '+x.toFixed(1)+' '+z.toFixed(1)+' '+(hit?hit.point.y-y:'없음'))}
 assert(n>250,'살펴본 자리 '+n)
 // 담장과 본관 벽이 보인다. 정문 자리에는 벽이 없다.
 let walls=0;for(const [i,[a,b]] of yard35.entries()){const [c,e]=yard35[(i+1)%yard35.length],l=Math.hypot(c-a,e-b),nx=(e-b)/l,nz=-(c-a)/l
  for(let t=1;t<l-1;t+=3){const x=a+(c-a)*t/l,z=b+(e-b)*t/l,side=campus35(x+nx,z+nz)>0?1:-1,from=new Vector3(x+nx*side*.9,ground35(x,z)+.4,z+nz*side*.9);if(Math.hypot(x-G.at(gate35).x,z-G.at(gate35).z)<4.4||Math.hypot(x-school35.back[0],z-school35.back[1])<3)continue;walls++;assert(cast(from,new Vector3(-nx*side,0,-nz*side),1.4),'담장이 보이지 않는 자리 '+x.toFixed(1)+' '+z.toFixed(1))}}
 assert(walls>120)
 const g=G.at(gate35-2),v=G.at(gate35).yaw;assert(!cast(new Vector3(g.x,height35(g.x,g.z)+1.4,g.z),new Vector3(Math.sin(v),0,-Math.cos(v)),12),'막힌 정문')
 const front=place35(wing35,20,6);assert(cast(new Vector3(front.x,level35+2,front.z),new Vector3(Math.sin(wing35.yaw),0,-Math.cos(wing35.yaw)),8),'본관 벽')
})
test('담장 너머로 내리거나 타지 못하고 담장 모퉁이를 스쳐도 도착이 아니다',()=>{
 const d=hill();calm(d);let exits=0,rides=0
 for(let s=places35.gate-32;s<places35.gate+26;s+=1.5)if(Math.abs(s-places35.gate)>8)for(const back of [.9,1.2,1.6])for(const i of [0,2]){
  const p=at35(s,right35(s)-back);d.cars.forEach((v,k)=>{v.x=p.x+900+k*9});if(!clear23(d,i,p.x,p.z,p.yaw))continue
  Object.assign(d.cars[i],{x:p.x,z:p.z,yaw:p.yaw,v:0});Object.assign(d,{seat:i,x:p.x,z:p.z});use23(d);if(d.seat<0){exits++;assert(campus35(d.x,d.z)<0,'담장을 넘어 내림 '+s+' '+back)}
  // 담장 안쪽에 서서는 길가의 차를 탈 수 없다.
  d.seat=-1;for(const inn of [.5,1.2,2]){const q=at35(s,right35(s)+.22+inn);if(campus35(q.x,q.z)<.37||!walkable(d,q.x,q.z))continue;Object.assign(d,{x:q.x,z:q.z});rides++;assert.notEqual(action23(d)?.[0],'board','담장 너머 탑승 '+s)}
 }
 assert(exits>40&&rides>40,exits+' '+rides)
 for(let s=places35.gate-37;s<places35.gate-30;s+=.1)for(let u=7;u<12;u+=.1){const p=at35(s,u);if(u<=right35(s)&&walkable(d,p.x,p.z))assert(!onCampus35(p),'모퉁이 도착 '+s+' '+u)}
})
