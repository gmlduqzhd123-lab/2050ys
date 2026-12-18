import test from 'node:test'
import assert from 'node:assert/strict'
import {Group,Mesh,BoxGeometry} from 'three'
import {setup} from '../src/journey.js'
import {arm,lockList,attack,equip,weaponTick} from '../src/armory.js'
import {provision} from '../src/supplies18.js'
import {arrive,newTrip,expeditionTick,collect18,action18,patrol18,work18,focus18,chart18} from '../src/campaign18.js'
import {use19} from '../src/gear19.js'
import {read20} from '../src/storage20.js'
import {path18,advance18,station18,rescue18,inside18,ids18,exit18,line18} from '../src/district18.js'
import {resolveTask19} from '../src/missions19.js'
import {canLeave,exitPoint,ropeStart,rescuePoint} from '../src/passage22.js'
import {recordPose,regionsAt,snap22,closest22} from '../src/hits22.js'
import {registerScenery,resetGeometry} from '../src/clearance.js'
import {across22,movingLimit} from '../src/crowd22.js'
import {rememberCamera} from '../src/target14.js'
import {beamGain,exposureGain} from '../src/atmosphere22.js'
import {contactStep,footPhase} from '../src/gait.js'
const noop=()=>{}
function trip(c='G',daily){
 const s=setup('normal',11,'D')
 arm(s);newTrip(s);s.daily20=daily;arrive(s,c)
 return s
}
function runTo(s,q){
 const r=s.room,a=s.expedition18
 for(let i=0;i<810;i++){
  if(Math.hypot(r.x-q.x,r.z-q.z)<1.45&&line18(a.c,r,q,.1))return
  const p=path18(a.c,r,q,a),yaw=Math.atan2(p.x-r.x,r.z-p.z)
  advance18(a.c,r,.135*Math.sin(yaw),-.135*Math.cos(yaw),.41,a)
  s.tick++;expeditionTick(s)
  assert(inside18(a.c,r.x,r.z,.41))
 }
 assert.fail('도착 불가 '+JSON.stringify([q,r.x,r.z]))
}
function unlock(s,kind){
 runTo(s,station18('G'))
 if(kind==='rear')assert(use19(s,'bait'))
 assert(work18(s,kind==='center'?'cell':'manual'))
 if(kind!=='center'){
  s.tick+=90;assert(expeditionTick(s))
  runTo(s,s.expedition18.task19)
  assert(resolveTask19(s,kind==='rear'?'fix':'open'))
 }
}
for(const route of ['center','pier','rear'])test('창고 구조 후 '+route+' 출구와 1회 소비, 저장 복구',()=>{
 let s=trip()
 unlock(s,route)
 runTo(s,rescue18)
 assert.equal(action18(s)[0],'rescue');assert(collect18(s,'rescue'))
 assert(!collect18(s,'rescue'))
 assert.equal(s.expedition18.route22,route)
 const saved=JSON.stringify(s)
 s=read20(JSON.parse(saved),true)
 const a=s.expedition18
 assert.equal(a.cells,route==='center'?0:1)
 if(route==='rear'){
  assert(a.fixed22);assert.equal(a.items.bait,0);assert.equal(a.items.tool,0)
  assert(!resolveTask19(s,'fix'))
 }
 assert.deepEqual(focus18(s).goal,exitPoint(a))
 assert(chart18(s).includes('셔터 열림'))
 runTo(s,exitPoint(a));assert(canLeave(s));assert.equal(action18(s)[0],'evacuate')
 assert(inside18('G',a.escort22.x,a.escort22.z,.32))
 assert(Math.hypot(a.escort22.x-s.room.x,a.escort22.z-s.room.z)<3.8)
 assert(arrive(s,'H'));assert(!a.escort22&&!a.route22)
})
test('필수 물자 없이 중앙 출구까지 복구 가능',()=>{
 const s=trip(),a=s.expedition18
 a.cells=0;a.items={}
 unlock(s,'pier');runTo(s,exit18);assert(canLeave(s))
})
test('밧줄 고정과 사용은 서로 다른 동작',()=>{
 const s=trip(),a=s.expedition18
 assert.match(use19(s,'rope'),/시장/);assert.equal(a.items.rope,1)
 unlock(s,'center');runTo(s,ropeStart)
 assert.equal(action18(s)[0],'install22');assert(collect18(s,'install22'))
 assert.equal(a.items.rope,0);assert(!collect18(s,'install22'))
 assert.equal(action18(s)[0],'traverse22');assert(collect18(s,'traverse22'))
 assert(s.room.z< -18);assert(!collect18(s,'traverse22'))
})
test('바리케이드는 12초 동안 이동과 공격을 가리고 조명은 한 번만 설치',()=>{
 const s=trip(),a=s.expedition18
 s.room.z=16;s.fields.G=[]
 assert(use19(s,'lamp'));assert(!use19(s,'lamp'))
 assert(use19(s,'rail'));assert(!use19(s,'rail'));assert(a.cover22)
 const p={x:s.room.x,z:13}
 assert(!across22(a,s.room,p))
 advance18('G',s.room,0,-3,.41,a);assert(s.room.z>15)
 s.tick+=359;expeditionTick(s);assert(a.cover22)
 s.tick++;expeditionTick(s);assert(!a.cover22);assert(across22(a,s.room,p))
})
test('보관 파일의 잘못된 안내 경로와 위치 거부, 21.0 선택 필드 생략 허용',()=>{
 const s=trip()
 for(const k of ['lamp','rail','rope'])delete s.expedition18.items[k]
 assert(read20(structuredClone(s),true))
 for(const invalid of [{route22:'__proto__'},{items:{bait:-1}},{cover22:{x:1,z:1}},{beacon22:{x:4096,z:0}},{escort22:{x:0,z:0}}]){
  const sample=structuredClone(s);Object.assign(sample.expedition18,invalid)
  assert.equal(read20(sample,true),null)
 }
})
test('매일 변하는 구조 지점은 같은 시드에서 동일하고 도달 가능',()=>{
 for(const c of ids18)for(let seed=0;seed<6;seed++){
  const daily={seed,goal:0,weather:seed%3},s=trip(c,daily),b=trip(c,daily)
  const q=rescuePoint(s.expedition18)
  assert.deepEqual(q,rescuePoint(b.expedition18))
  assert.equal(s.expedition18.blackout22,b.expedition18.blackout22)
  if(c==='G')unlock(s,'pier')
  runTo(s,q);assert(collect18(s,'rescue'))
 }
})
test('셔터 앞 군집 접근 30회, 서로 겹치거나 닫힌 셔터 너머로 공격하지 않음',()=>{
 for(let run=0;run<30;run++){
  const s=trip(),a=s.expedition18,r=s.room
  Object.assign(r,{x:6.81,z:-9.88})
  const base=s.fields.G[0],n=3+run%4
  s.fields.G=Array.from({length:n},(_,i)=>({...base,kind:(run+i)%8,uid:'z'+i,awake:true,x:5.1+i%3*1.66,z:-8.35+Math.floor(i/3)*1.05,face:0,reach:0,tx:r.x,tz:r.z,until:s.tick+90}))
  for(let j=0;j<60;j++){
   s.tick++;patrol18(s,0,noop)
   assert(!s.contact)
   for(const e of s.fields.G){
    assert(inside18(a.c,e.x,e.z,.38))
    for(const f of s.fields.G)if(e!==f)assert(Math.hypot(e.x-f.x,e.z-f.z)>=.768)
   }
  }
  assert(!across22(a,r,{x:6.81,z:-8.91}))
  s.room.cold19=false;a.cleared=true
  assert(across22(a,r,{x:6.81,z:-8.91}))
 }
})
test('거리별 배광과 진입·이탈 보간',()=>{
 const gain=d=>beamGain(null,{x:0,z:0},1.5,{x:0,y:0,z:-1},[{x:0,z:-d,y:0,life:1}])
 assert(gain(2)<.2&&gain(5)===1&&gain(10)===1)
 assert(exposureGain(1,.1,.03)<1-exposureGain(0,.9,.03))
})
test('같은 거리의 발 디딤은 속도에 맞게 유지',()=>{
 for(const speed of [1.05,2.25,4.3]){
  const s={crouch:speed===1.05}
  let n=0
  for(let j=0;j<90;j++)n+=Number(contactStep(s,speed))
  assert(Math.abs(n-footPhase(s)/Math.PI)<1)
 }
})
function rig(s,e,low){
 const root=new Group()
 function bone(x,y){const b=new Group();root.add(b);b.position.set(x,y,0);return b}
 root.position.set(e.x,e.y,e.z);root.scale.setScalar(low?.87:1)
 const puppet={body:bone(0,.935),head:bone(0,low?1.21:1.53),parts:[-1,1].map(d=>({d,arm:bone(d*.22,1.32),elbow:bone(d*.27,1),wrist:bone(d*.24,.81),hip:bone(d*.11,.88),knee:bone(d*.14,.46),ankle:bone(d*.11,.09)}))}
 recordPose(s,e,{rig:root,puppet,skin:{visible:true}})
 return regionsAt(s,e)
}
function combat(){
 const s=setup('normal',11,'A')
 s.started=s.live18=true;arm(s);s.yaw=s.pitch=0;s.loadout.owned.push(8);provision(s,8);equip(s,8)
 const e={x:s.x,z:s.z-4,y:0,life:12,awake:true,kind:1,id:'AD',area:'A',face:Math.PI}
 s.enemies=[e];s.bodyCam=true
 rememberCamera(s,()=>({left:50,top:50,inside:true}),{x:s.x,y:1.35,z:s.z-.18})
 return [s,e]
}
test('문틀·낮은 자세·전후 겹침·단차 각 25회, 조준 표시와 피해 부위 동기화',()=>{
 for(let scene=0;scene<4;scene++)for(let i=0;i<25;i++){
  resetGeometry()
  const [s,e]=combat()
  e.z-=i*.021
  if(scene===0){
   const wall=new Mesh(new BoxGeometry(.4,2.4,.23));wall.position.set(s.x,1.2,s.z-1.07)
   registerScenery(wall);rig(s,e,false);attack(s,noop);assert.equal(e.life,12);continue
  }
  if(scene===3)e.y=.14+.021*i
  const low=scene===1
  if(scene===2){
   const back={...e,z:e.z-1.3}
   s.enemies.unshift(back);rig(s,back,false)
  }
  const y=e.y+(low?1.31*.87:1.63)
  s.pitch=Math.atan2(y-1.52,s.z-e.z)
  rememberCamera(s,()=>({left:50,top:50,inside:true}),{x:s.x,y:1.35,z:s.z-.18})
  const shapes=rig(s,e,low)
  assert.equal(shapes.length,12)
  const marker=lockList(s)[0];assert.equal(marker.e,e);assert.equal(marker.zone,'head')
  const prev=e.life;attack(s,noop);assert.equal(e.zone,marker.zone)
  assert.deepEqual(s.pulse.at22,marker.at);assert(e.life<prev)
  for(let i=0;i<12;i++)weaponTick(s,noop)
  assert.equal(e.life,prev-3)
  if(scene===2)assert.equal(s.enemies[0].life,12)
  s.tick+=4;assert(!regionsAt(s,s.enemies[0]))
 }
 resetGeometry()
})
test('총구가 막히면 탄약을 아끼고 발사 반응을 차단',()=>{
 const [s,e]=combat(),wall=new Mesh(new BoxGeometry(1,2,.1))
 wall.position.set(s.x,1,s.z-.38);registerScenery(wall)
 try{const n=s.stock[8].ammo;assert(attack(s,noop).blocked);assert.equal(s.stock[8].ammo,n);assert.equal(e.life,12)}finally{resetGeometry()}
})
test('캡슐 양끝과 구체에도 유한한 좌표 반환',()=>{
 const dir={x:0,y:0,z:-1},eye={x:0,y:1.5,z:0},p={x:0,y:1.5,z:-3}
 const c={a:p,b:p,r:.1,zone:'head'}
 assert(closest22(eye,dir,6,c).dist<0);assert.equal(snap22(eye,dir,[c],6).at.z,-2.9)
})

test('카메라는 닫힌 셔터와 낮은 차단물 앞에서 멈추고 개방 뒤 시야를 회복',()=>{
 const a={c:'G',cold19:true},p={x:523.88,y:1.56,z:-103},q={...p,z:-105}
 assert.ok(movingLimit(a,p,q)<.5)
 assert.ok(movingLimit(a,q,p)<.5)
 a.cleared=true
 assert.equal(movingLimit(a,p,q),1)
 a.cover22={x:6.88,z:-9}
 assert.equal(movingLimit(a,p,q),1)
 assert.ok(movingLimit(a,{...p,y:1},{...q,y:1})<.5)
 delete a.cover22
 assert.equal(movingLimit(a,p,q),1)
})
