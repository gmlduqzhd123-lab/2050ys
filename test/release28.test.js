import test from 'node:test'
import assert from 'node:assert/strict'
import {newCoast,prepare25,wave23,use23,supplies23,barrier27,validCoast,coastTick,traffic23,seaWork} from '../src/drive23.js'
import {nightShift24,useSupplies24} from '../src/handover24.js'
import {begin26} from '../src/rain26.js'
import {stores25,counters27} from '../src/blocks25.js'
import {makeStore,readArchive,prefix} from '../src/storage20.js'
const fresh=()=>begin26(prepare25(nightShift24(newCoast(),8)))
const orders=xs=>xs.length?xs.flatMap(i=>orders(xs.filter(n=>n!==i)).map(a=>[i,...a])):[[]]
const storage=()=>{const m=new Map();return ()=>({getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)})}
test('28.0 붕대 수집 순서 48종, 매 단계 저장과 백업 복원',()=>{
 for(const key of ['rain26','handover24'])for(const order of orders([stores25[3],stores25[8],supplies23[0],supplies23[4]])){
  const d=fresh(),disk=storage()
  if(key==='handover24')delete d.rain26
  for(const p of order){
   Object.assign(d,{x:p.x,z:p.z})
   assert(use23(d))
   assert(makeStore(disk).write(key,d))
   const copy=makeStore(disk)
   assert.deepEqual(copy.get(key),d)
   assert.deepEqual(readArchive(copy.exportFile())[key],d)
  }
  assert.equal(d.run24.spareMed,3)
  for(let n=8;n>0;n--){
   assert.equal(d.run24.med+d.run24.spareMed,n)
   d.run24.health=42;useSupplies24(d,'med');assert(validCoast(d))
  }
 }
})
test('28.0 6~8개 구 기록을 보존하고 증명할 수 없는 수량은 거부',()=>{
 const key='rain26',disk=storage()
 for(const n of [6,7,8]){
  const d=fresh()
  d.run24.med=n;d.found=[0,4];d.field25.taken=[3,8]
  const raw=JSON.stringify(d)
  disk().setItem(prefix+key,raw)
  const a=makeStore(disk)
  assert.equal(a.get(key).run24.spareMed,n-5)
  assert.equal(disk().getItem(prefix+key),raw)
  assert.deepEqual(readArchive(JSON.stringify({format:'ys2050-1',data:{[key]:d}}))[key],a.get(key))
  d.found=[];assert(!a.write(key,d))
  assert.equal(disk().getItem(prefix+key),raw)
 }
})
test('28.0 작업대 앞 공기와 상판·하단·방호벽의 실제 높이',()=>{
 for(const [x,z,w,h] of counters27)for(const pitch of [-.45,0,.25,.45]){
  const d=fresh()
  Object.assign(d,{x:-56,z:z+h*.7,yaw:Math.sign(x+56)*Math.PI/2})
  wave23(d,pitch)
  const p=d.shot24.points[0],dx=Math.abs(p.x+56),edge=Math.abs(x+56)-w-.014
  if(pitch<0){assert.equal(p.material,'metal');assert(dx>=edge&&dx<edge+.1)}
  else assert(dx>edge+.8)
 }
 const d=fresh()
 assert(!barrier27(d,-101,2,1.27));assert.equal(barrier27(d,-101,2,.84),'stone')
 assert(!barrier27(d,d.cars[0].x,1,2.1));assert.equal(barrier27(d,d.cars[0].x,1,.7),'metal')
})
import {joining28} from '../src/meeting28.js'
test('28.1 동행 동작은 손을 먼저 내밀고 일어선 뒤 놓는다',()=>{
 assert.deepEqual(joining28(0),{reach:0,lift:0,step:0,grip:0})
 assert(joining28(.32).reach>0&&joining28(.32).grip===0)
 assert.equal(joining28(.54).grip,1)
 assert.deepEqual(joining28(1),{reach:0,grip:0,lift:1,step:1})
})

test('28.2 마지막 소리 주변을 살피되 단서는 만료되고 벽 반대쪽으로 쓰러진다',()=>{
 const d=fresh(),e=d.foes[0]
 Object.assign(d,{x:0,z:1,seat:-1,clock:240})
 d.rain26.closed=true
 Object.assign(e,{x:-56,z:-14.22,notice:2,face:0,target:{x:-56,z:-14.2,until:279,listen:true}})
 const turns=new Set()
 for(;d.clock<280;d.clock++){traffic23(d);turns.add(e.face)}
 assert.ok(turns.size>10);assert.equal(e.target,undefined)
 Object.assign(e,{down:1,push25:0,hit:279})
 traffic23(d)
 assert.ok(Math.cos(e.fallYaw28)<.25)
 assert.equal(e.fold28,0)
})

import {strike24,issue24,reload24,ready24,charge24} from '../src/arsenal24.js'
test('28.4 쇠파이프 유인 위치와 산탄 중복 피해, 재장전 취소',()=>{
 const d=fresh()
 Object.assign(d,{seat:-1,x:-56,z:-13.8,yaw:0,clock:100,foes:[],kit:issue24(4)})
 d.rain26.closed=true
 assert.match(wave23(d),/유인/)
 assert.equal(d.sound24.lure,true)
 assert.ok(d.sound24.z<d.z)
 const e={x:d.x,z:d.z-2,life:8};d.foes=[e];d.clock+=45
 ready24(d,3);strike24(d,0,()=>false)
 assert.equal(d.shot24.points.length,5);assert.equal(e.life,4)
 reload24(d);charge24(d);ready24(d,5)
 assert.deepEqual([d.kit.clip[3],d.kit.reserve[3],d.kit.reload],[4,5,0])
})

import {salvage23,action23} from '../src/drive23.js'
import {within28,duration28,speed28} from '../src/hoist28.js'
test('28.5 인양 속력 경계와 구조정, 구명조끼, 조명탄 시간',()=>{
 for(const speed of [-2.1,-2,0,2,2.00001,2.1]){
  const d=fresh();d.seat=5;Object.assign(d.cars[5],seaWork[0][2],{v:speed})
  assert.equal(action23(d)[0],within28(speed)?'sea':'slow')
  assert.equal(within28(speed),speed28(speed)<=7.2)
  assert.equal(duration28(d),68)
  d.field25.pack.vest=true;d.flare=60
  salvage23(d)
  if(within28(speed))assert.equal(d.hoist24.span,29)
  else assert.ok(!d.hoist24)
 }
})

import {trace28,path28,install28,recommend28,options28} from '../src/route28.js'
import {gather25} from '../src/scavenge25.js'
test('28.6 입구와 출구를 구분하고 중간 저장 후에도 경로를 보존',()=>{
 for(const x of [-56,-66])for(const end of [-56,-66]){
  const d=fresh()
  Object.assign(d,{x,z:-14,seat:-1});trace28(d)
  const q=JSON.parse(JSON.stringify(d))
  Object.assign(q,{x:end,z:-11});trace28(q)
  assert.match(path28(q.rain26),x===end?/복귀/:/출구/)
  assert.equal(q.rain26.enter28,x===-56?'market':'stairs')
  assert.ok(validCoast(q))
 }
})
test('28.6 퓨즈 획득과 1회 설치, 조명탄 소진 시 대안',()=>{
 for(const key of ['market','dock']){
  const d=fresh(),p=stores25[6]
  Object.assign(d,{seat:-1,x:p.x,z:p.z});d.items.flare=0
  assert.equal(install28(d,key),'')
  assert.match(gather25(d),/방수 퓨즈/)
  assert.match(recommend28(d,k=>k),/light28:market/)
  assert.ok(install28(d,key));assert.equal(install28(d,'dock'),'')
  assert.ok(validCoast(d));d.seat=3
  assert.match(recommend28(d,k=>k),/폐선/);assert.match(options28(d),/인양/)
  d.rain26.circuit28='invalid';assert.ok(!validCoast(d))
 }
})

import {attackPose26,engagement26} from '../src/encounter26.js'
import {drawHud25} from '../src/hud25.js'
test('28.2 여덟 유형이 앞과 옆에서 공격할 때 방향 고정, 회피, 차단, 경직과 회복',()=>{
 for(let kind=0;kind<8;kind++)for(const side of [0,1])for(const act of ['block','hit','evade','stun']){
  const d=fresh(),e=d.foes[kind]
  d.foes.forEach(q=>q.down=30)
  Object.assign(d,{seat:-1,x:0,z:0,clock:24})
  Object.assign(e,{x:side*.62,z:(1-side)*.62,down:0,kind25:kind})
  assert.equal(engagement26(d,()=>true),null)
  const {angle,delay}=e.swing26
  d.clock+=delay-1
  assert.ok(attackPose26(e,d.clock));assert.equal(engagement26(d,()=>true),null)
  if(act==='evade'){d.x=2*e.x;d.z=2*e.z}
  if(act==='stun')e.stun=d.clock+18
  d.clock++
  assert.equal(engagement26(d,()=>act!=='block'),act==='hit'?e:null)
  if(act!=='stun')assert.equal(e.swing26.angle,angle)
  d.clock+=24
  assert.equal(attackPose26(e,d.clock),null)
 }
})
test('28.5 조작 화면의 실제 속도계도 경계값을 넘으면 7.2로 표시하지 않는다',()=>{
 const d=fresh(),text={},el={classList:{toggle(){}},style:{}}
 d.seat=3
 for(const v of [2,2.0001,-2.1]){
  d.cars[3].v=v
  drawHud25(d,{},()=>el,(id,value)=>text[id]=value)
  assert.equal(parseFloat(text.meters23.replace('후진 ',''))<=7.2,within28(v))
 }
})
test('28.6 가득 찬 상점 물자와 조명탄 없는 복합 조건, 퓨즈 설치 직후 백업',()=>{
 const d=fresh(),disk=storage(),store=makeStore(disk)
 for(const site of stores25){
  Object.assign(d,{x:site.x,z:site.z,seat:-1})
  assert.ok(gather25(d))
  d.field25.roof=false
 }
 assert.equal(d.field25.taken.length,9)
 d.items.flare=0
 assert.ok(install28(d,'dock'))
 assert.ok(store.write('rain26',d))
 const archive=readArchive(JSON.stringify({format:'ys2050-1',data:{rain26:d}}))
 assert.deepEqual(archive.rain26.field25.pack,d.field25.pack)
 assert.equal(archive.rain26.rain26.circuit28,'dock')
 assert.equal(install28(archive.rain26,'market'),'')
})
