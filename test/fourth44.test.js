import test from 'node:test'
import assert from 'node:assert/strict'
import {valid20,makeStore,prefix,readArchive} from '../src/storage20.js'
import {openLots43,lots43} from '../src/mobility43.js'
import {visitStart44,visitHome44} from '../src/visit44.js'
import {group20} from '../src/menus20.js'
import {present44} from '../src/weather44.js'
import {newCoast,prepare25,coastTick,action23,use23} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {startRoad35,route35,last35,plan35} from '../src/route35.js'
import {wing35,inFrame35,place35,clearance35,places35,gatePath35} from '../src/street35.js'
import {floors35Plan} from '../src/roadPanels33.js'
import {button,pane} from '../src/panels.js'
import {newCampus43} from '../src/campus43.js'
import {paths44,sites44,target44,act44,campusLabel44} from '../src/guide44.js'
import {begin44,tag44,respond44,park44,validFourth44,track44,channel44,answer44,crest44} from '../src/fourth44.js'
import {aerial44,noClock44,expired44,limit44,lowered44,moved44} from '../src/storm44.js'
import {people35} from '../src/ending35.js'
import {mission44} from '../src/weather44.js'
import {locks44,leftRecord44} from '../src/aftermath44.js'
import {invite44,epilogue44,page44} from '../src/panel44.js'

const copy=d=>JSON.parse(JSON.stringify(d))
function gate(seed=2050,mode='start'){
 const d=startRoad35(prepare25(nightShift24(newCoast(),8)),seed%4,seed)
 Object.assign(d,{x:route35[last35].x,z:route35[last35].z})
 d.road33.stage=last35;d.road33.arrived=true;d.road33.stroll35=true
 assert(begin44(d,mode));return d
}
function walk(d,limit=2200){
 const t=target44(d.road33)
 assert(t,'다음 목표 누락')
 for(let i=0;i<limit;i++){
  if(action23(d)[0]==='signal44')return i
  const g=plan35(d),p=g.path.find((q,j)=>j&&(j===g.path.length-1||Math.hypot(q.x-d.x,q.z-d.z)>.44))
  assert(p,t.id+' 경로')
  coastTick(d,0,1,false,false,Math.atan2(p.x-d.x,d.z-p.z))
  if(i%100===0)assert(valid20('road35',copy(d)),t.id+' 진행 '+i)
 }
 assert.fail(t.id+' 정체 '+inFrame35(wing35,d.x,d.z)+' → '+JSON.stringify(plan35(d).path.slice(1,4).map(p=>inFrame35(wing35,p.x,p.z))))
}
function request(d,key){
 const c=mission44(d.road33),k=tag44(c,key)
 assert(act44(d))
 assert.match(page44(d,button,pane),/chapter44/)
 assert.match(floors35Plan(d),/네 번째 신호/)
 const r=respond44(d,k)
 assert(r,'응답 '+key)
 assert(!respond44(d,k),'두 번 선택')
 assert(valid20('road35',copy(d)),'저장 검증 '+key)
 return r
}
function house(d,grid='hall'){
 const c=d.road33.fourth44
 for(const key of ['receive',grid,'pause'+track44(c),'capture','drawer','raise','trace','slot'+channel44(c),'send','band'+answer44(c)]){
  walk(d);request(d,key)
 }
 assert.equal(c.step,5)
}
test('학교의 회전축·계단·처마·가구를 지나가는 안내선이 보행 폭을 지킨다',()=>{
 for(const path of paths44)for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i],n=Math.ceil(Math.hypot(a.x-b.x,a.z-b.z)/.05)
  for(let k=0;k<=n;k++)assert(clearance35(a.x+(b.x-a.x)*k/n,a.z+(b.z-a.z)*k/n)>.4)
 }
 for(const t of Object.values(sites44))assert(clearance35(t.x,t.z)>.4,t.id)
})
test('정문에서 방송실까지 직접 이동해 현관과 복도, 두 칸의 쉼터와 응답을 차례로 푼다',()=>{
 for(const [i,grid] of ['hall','radio','gym'].entries()){
  const d=gate(2104+i,i===2?'free':'start')
  house(d,grid)
  assert.equal(d.road33.fourth44.grid,grid)
 }
})
test('영상 전후 탐색과 오답·다시 도전, 불러오기, 쉬운 진행을 구분한다',()=>{
 let d=gate(),c=d.road33.fourth44
 walk(d);request(d,'receive')
 walk(d);request(d,'radio')
 walk(d);request(d,'pause'+((track44(c)+1)%4))
 assert(request(d,'capture').wrong)
 assert(request(d,'capture').wrong)
 assert.match(page44(d,button,pane),/번째 장면/)
 request(d,'before')
 assert.equal(crest44(c)[c.film],0)
 d=copy(d);c=d.road33.fourth44
 request(d,'capture')
 walk(d);request(d,'aid')
 assert(c.assist);assert(!respond44(d,tag44(c,'aid')))
 assert.equal(c.cell,5400)
 assert.equal(c.miss,2)
})
test('이전 구조 작전은 보관되고 장면·전지·시간이 바뀌지 않은 채로 교대할 수 있다',()=>{
 const d=gate(),a=d.road33
 assert(newCampus43(d));const old=copy(a.campus43)
 walk(d);request(d,'receive')
 assert(park44(d));const saved=copy(a.fourth44)
 assert(!mission44(a));assert(!begin44(d,'start'))
 for(let i=0;i<40;i++)coastTick(d,0,0,false,false,d.yaw)
 assert.deepEqual(a.fourth44,saved)
 assert(begin44(d,'back'));assert.deepEqual(a.campus43,old)
 assert.equal(mission44(a).step,1)
 for(const [k,n] of Object.entries({step:11,part:2,assist:1,cell:-1,seq:1.1,grid:'x',phase:1e6,ending:0})){
  const bad=copy(d);bad.road33.fourth44[k]=n
  assert(!validFourth44(bad),k);assert(!valid20('road35',bad),k)
 }
})

function setup(d,first=0,second=2){
 const c=d.road33.fourth44
 const seq=['fold','table','water','dinner']
 while(c.step===5){walk(d);request(d,seq[c.part])}
 assert.equal(c.base,3)
 for(const id of [first,second]){
  walk(d);request(d,'call'+id)
  walk(d);const before=c.served
  assert(request(d,'kit'+(id+1)%3).wrong);assert.equal(c.served,before)
  request(d,'kit'+id)
 }
}
test('한려관의 의자·급수대·세 구조팀과 보건실·구호 교실·급식실 왕복',()=>{
 for(let i=0;i<3;i++){
  const d=gate(9213+i),a=d.road33,c=a.fourth44
  house(d,['gym','hall','radio'][i]);setup(d,(i+1)%3,(i+2)%3)
  const rest=copy(d);request(rest,'share');assert.equal(rest.road33.fourth44.step,7)
  assert.equal(rest.road33.fourth44.served,7-(1<<i))
  request(d,'house');walk(d);request(d,'pack');walk(d);request(d,'kit'+i)
  assert.equal(c.step,7);assert.equal(c.served,7)
  assert(!a.inside.cast);assert.equal(a.cast35,undefined)
 }
})

function bridge(d,way){
 const c=d.road33.fourth44
 request(d,way)
 if(way==='road'){
  walk(d,3000);request(d,'cargo')
  walk(d,3200);request(d,'kit1')
 }
 assert.equal(c.step,7)
 walk(d)
 if(c.grid!=='radio'){
  assert(request(d,'fix').wrong)
  while(c.dial!==aerial44(c))request(d,'cw')
 }
 request(d,'fix')
 walk(d);request(d,'launch')
 assert.equal(c.step,8)
}
function landing(d){
 const c=d.road33.fourth44
 for(let i=0;i<3;i++){
  walk(d)
  assert.equal(c.part,i)
  request(d,'ignite')
 }
 assert.equal(c.step,9);assert.equal(c.lights,7)
 assert(c.remaining>0)
 assert(!respond44(d,tag44(c,'unseal')))
 walk(d)
 while(c.phase<lowered44)coastTick(d,0,0,false,false,d.yaw)
 request(d,'unseal')
 walk(d)
 assert.equal(target44(d.road33).id,'answer')
}
test('비상 보급을 도보로 왕복해 세 등과 헬기를 만나고 한려관에 돌아온다',()=>{
 const d=gate(44311)
 house(d,'radio');setup(d)
 const c=d.road33.fourth44
 assert.equal(people35(d,d.clock+360).length,3)
 bridge(d,'road');assert(!moved44(c))
 landing(d)
})
test('시간 초과 때 중간 점등을 잃지 않고 90초 또는 무제한으로 다시 도전',()=>{
 const d=gate(44317)
 house(d);setup(d);bridge(d,'share')
 walk(d);request(d,'ignite')
 for(let i=0;i<limit44;i++)coastTick(d,0,0,false,false,d.yaw)
 const c=d.road33.fourth44
 assert(expired44(c));assert.equal(c.part,1);assert.equal(c.lights,1)
 assert(!respond44(d,tag44(c,'ignite')))
 assert(valid20('road35',copy(d)))
 for(const key of ['untimed','retry']){
  const back=copy(d),s=back.road33.fourth44
  assert(respond44(back,tag44(s,key)))
  assert(!respond44(back,tag44(s,key)))
  assert.equal(noClock44(s),key==='untimed')
  assert.equal(s.remaining,limit44)
  assert.equal(s.part,1);assert.equal(s.retries,1)
  walk(back);request(back,'ignite')
  walk(back);request(back,'ignite')
  assert.equal(s.step,9)
  assert.equal(s.remaining===limit44,key==='untimed')
 }
})
test('재난 방송 경로와 유도등의 순서가 달라도 같은 세 개를 모두 켠다',()=>{
 for(const n of [4477,4498]){
  const d=gate(n,n%2?'start':'free')
  house(d,'gym');setup(d,1,0);bridge(d,'share')
  landing(d)
 }
})

test('답신 5종, 곁가지 기록 3건, 이전 수집품과 새 게임의 결말 보존',()=>{
 const base=gate(45601,'free')
 house(base,'gym');setup(base);bridge(base,'road');landing(base)
 for(let n=0;n<5;n++){
  const d=copy(base),a=d.road33,c=a.fourth44
  if(n===4){
   assert(locks44(a)[4]);assert(!respond44(d,tag44(c,'end4')))
   request(d,'trace')
   for(let i=0;i<3;i++){
    const [id]=leftRecord44(a)
    walk(d);request(d,'read')
    assert(a.inside.taken.includes(id))
   }
   walk(d)
  }
  if(n===2){
   assert(locks44(a)[2]);request(d,'verify')
   assert(request(d,'either').wrong)
   request(d,'match')
  }
  assert(!locks44(a)[n])
  assert(request(d,'end'+n).complete)
  assert.equal(c.ending,n);assert.equal(c.step,10);assert(!mission44(a))
  assert.match(epilogue44(d,button,pane),/결말 1개 발견/)
  assert(valid20('best',{endings44:[n]}))
  assert(!valid20('best',{endings44:[n,n]}))
  assert(!valid20('best',{endings44:[5]}))
  const kept=copy(a.inside)
  assert(begin44(d,'start'))
  assert.deepEqual(a.inside,kept);assert.equal(a.fourth44.endings,1<<n)
  assert(valid20('road35',copy(d)))
 }
})
test('나눠 쓴 경우 닫힌 결말로 단계 건너뛰기 불가',()=>{
 const d=gate(51532)
 house(d);setup(d);bridge(d,'share');landing(d)
 const c=d.road33.fourth44
 for(const id of [1,2,3,4,5]){
  assert(!respond44(d,tag44(c,'end'+id)))
  assert.equal(c.step,9)
 }
 assert(request(d,'end0').complete)
})

test('회전한 복도의 옆문과 정문 경계에서 안내선이 돌아서지 않는다',()=>{
 const d=gate(),c=d.road33.fourth44
 for(const k of ['receive','hall','pause'+track44(c),'capture','drawer']){walk(d);request(d,k)}
 for(const [x,z] of [[5.17,-7.772],[5.53,-7.678],[5.65,-7.645],[6.097,-7.59]]){
  const q=Object.assign(copy(d),place35(wing35,x,z)),p=plan35(q).path[1]
  const [a,b]=inFrame35(wing35,p.x,p.z)
  assert(a>x&&a<x+3&&b<z,'벽에서 앞쪽 중심선으로 '+a+' '+b)
 }
 // 카메라가 북쪽에 고정돼 있을 때 직진과 대각선의 8방향 키 입력을 섞는다.
 d.yaw=0
 for(let i=0;i<300&&!act44(d);i++){
  const p=plan35(d).path.find((q,j)=>j&&Math.hypot(q.x-d.x,q.z-d.z)>.43)
  const theta=Math.round(Math.atan2(p.x-d.x,d.z-p.z)*4/Math.PI)*Math.PI/4
  for(let j=0;j<3&&!act44(d);j++)coastTick(d,Math.sin(theta),Math.cos(theta),false,false,0)
 }
 assert.equal(act44(d)?.[2],'blinds')
 const road=gate()
 house(road);setup(road);request(road,'road')
 for(const t of [9.55,9.13,8.95,8,7.41,5.2]){
  const point=gatePath35.road.at(t)
  Object.assign(road,{x:point.x,z:point.z})
  const next=plan35(road).path[1]
  assert(gatePath35.road.probe35(next.x,next.z)<t,'교문 안으로 돌아가는 화살표 '+t)
 }
})
test('실제 탑승 및 제동 과정을 거쳐 오토바이 보급 보너스를 받고 하차한다',()=>{
 const d=gate(),a=d.road33,c=a.fourth44
 house(d);setup(d);request(d,'road')
 openLots43(d)
 const bike=lots43.find(l=>l.model34==='sport'&&Math.abs(l.s-places35.gate)<140)
 Object.assign(d,{x:bike.exit.x,z:bike.exit.z,yaw:bike.yaw})
 assert.deepEqual(action23(d).slice(0,3),['lot43','스포츠 바이크 탑승',bike.id])
 assert.match(use23(d),/탑승/)
 assert(d.seat>=0)
 const seatMenu=invite44(d,button)
 assert.match(seatMenu,/data-action="resume"/)
 assert.doesNotMatch(seatMenu,/signal44:info/)
 for(let i=0;i<30;i++)coastTick(d,0,0,false,true)
 assert(!moved44(c))
 for(let i=0;i<59;i++)coastTick(d,0,1,false,true)
 assert(moved44(c));assert.equal(action23(d)[0],'wait')
 assert(!act44(d));assert.equal(c.step,6)
 for(let i=0;i<180&&Math.abs(d.cars[d.seat].v)>.01;i++)coastTick(d,0,0,true,true)
 assert.equal(action23(d)[0],'exit')
 use23(d);assert.equal(d.seat,-1)
 assert(valid20('road35',copy(d)))
})
test('새 이야기 저장·복원, 손상된 결말 가져오기 거부, 두 탭 충돌과 체험판의 저장 분리',()=>{
 const disk=new Map(),driver={getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,v),removeItem:k=>disk.delete(k)}
 const local=makeStore(()=>driver),other=makeStore(()=>driver),guest=makeStore(()=>driver,true)
 const d=gate(44412)
 house(d,'gym');setup(d);bridge(d,'share')
 assert(local.write('road35',d))
 assert(local.write('best',{endings43:[0,3],endings44:[2,4]}))
 const archive=local.exportFile(),back=readArchive(archive)
 assert.deepEqual(back.road35.road33.fourth44,copy(d.road33.fourth44))
 assert.deepEqual(back.best,{endings43:[0,3],endings44:[2,4]})
 const bad=JSON.parse(archive);bad.data.road35.road33.fourth44.lights=4
 assert.throws(()=>readArchive(JSON.stringify(bad)))
 assert.equal(local.replace(bad.data),false)
 assert.deepEqual(local.get('road35'),back.road35)
 assert.equal(guest.get('road35'),null)
 const tour=visitStart44(prepare25(nightShift24(newCoast(),8)),'free',767)
 assert(guest.write('road35',tour));assert(guest.get('road35').road33.fourth44.free)
 assert.deepEqual(local.get('road35'),back.road35)
 local.hold('road35');coastTick(d,0,0,false,false,d.yaw)
 assert(other.write('road35',d));assert.equal(local.write('road35',back.road35),'stale')
 assert.deepEqual(JSON.parse(disk.get(prefix+'road35')).road33.fourth44,d.road33.fourth44)
 assert(local.replace(back));assert.deepEqual(local.get('road35'),back.road35)
})
test('체험판 앞마당에서 정면으로 현관에 들어가고 구조팀, 헬기 도착 전에 버튼이 열리지 않는다',()=>{
 const d=visitStart44(prepare25(nightShift24(newCoast(),8)),'start',18443),c=d.road33.fourth44
 assert(valid20('road35',copy(d)))
 for(let i=0;i<120&&!act44(d);i++)coastTick(d,0,1,false,false,d.yaw)
 assert.equal(act44(d)?.[2],'glass')
 house(d,'radio')
 for(const k of ['fold','table','water','dinner','call1']){walk(d);request(d,k)}
 const t=target44(d.road33)
 Object.assign(d,{x:t.x,z:t.z})
 assert.equal(action23(d)[0],'wait');assert.match(action23(d)[2],/공원팀 도착/)
 walk(d);assert.equal(action23(d)[0],'signal44')
 for(const k of ['kit1','call0','kit0']){walk(d);request(d,k)}
 bridge(d,'share')
 for(let i=0;i<3;i++){walk(d);request(d,'ignite')}
 const {x,z}=sites44.drop;Object.assign(d,{x,z})
 assert.equal(action23(d)[0],'wait');assert.match(action23(d)[2],/착지까지 14초/)
 for(let i=0;i<lowered44;i++)coastTick(d,0,0,false,false,d.yaw)
 assert.equal(action23(d)[1],'상자 열기')
 request(d,'unseal');walk(d);request(d,'end0')
 assert.equal(present44(d.road33),c)
 assert(newCampus43(d))
 assert.equal(present44(d.road33),null)
 assert.equal(people35(d).length,0)
 assert(valid20('road35',copy(d)))
})

test('공용 기기에서 학교 체험을 들른 뒤에도 본편의 개인 저장에 들어가지 않는다',()=>{
 assert.match(group20('exp'),/href="\?hallyeo=1"/)
 assert.match(group20('exp',true),/href="\?hallyeo=1&amp;guest=1"/)
 const page=guest=>visitHome44(null,button,'조사','assets/signal44.webp',true,guest)
 assert.match(page(true),/href="\?guest=1"/)
 assert.match(page(false),/href="\?"/)
 assert.doesNotMatch(visitHome44(null,button,'조사','',false,true),/href=/)
})

test('운동장 옆 통로에서 키보드로 따라가도 한려관과 본관 사이를 왕복하지 않는다',()=>{
 const campus=gate()
 house(campus,'radio')
 for(const offset of [0,9,18,27,36]){
  const d=copy(campus),yaw=wing35.yaw-Math.PI/2+offset*Math.PI/180
  Object.assign(d,place35(wing35,-37.8116,41.36),{yaw})
  for(let i=0;i<175&&!act44(d);i++){
   const {path}=plan35(d),to=path.find((p,j)=>j&&(j===path.length-1||Math.hypot(p.x-d.x,p.z-d.z)>.43))
   const a=Math.round((Math.atan2(to.x-d.x,d.z-to.z)-yaw)*4/Math.PI)*Math.PI/4
   for(let j=0;j<3&&!act44(d);j++)coastTick(d,Math.sin(a),Math.cos(a),false,false,yaw)
  }
  assert.equal(act44(d)?.[2],'beds','카메라 기준 '+offset+'도')
 }
})

test('한려초 위치는 목표와 독립적이며 현관과 실내 층, 운동장, 정문 밖을 구분한다',()=>{
 const d=gate()
 for(const [id,title]of Object.entries({glass:'1층 중앙 현관',fuse:'1층 전기실',screen:'1층 교실',bench:'1층 복도',blinds:'2층 도서실',answer:'한려관',drop:'운동장',depot:'정문 밖 수송 지점'})){
  const {x,z}=sites44[id];Object.assign(d,{x,z})
  assert.equal(campusLabel44(d),title,id)
 }
 d.road33.arrived=false
 assert.equal(campusLabel44(d),'')
 assert.equal(campusLabel44({}),'')
})
