import test from 'node:test'
import assert from 'node:assert/strict'
import {contact26} from '../src/encounter26.js'
import {newCoast,prepare25,coastTick,walkable} from "../src/drive23.js"
import {nightShift24} from "../src/handover24.js"
import {strike24,arms24} from "../src/arsenal24.js"
const simulate=()=>{
 const d=newCoast();prepare25(d);nightShift24(d,8)
 Object.assign(d,{x:-120,z:4,yaw:0,clock:20})
 for(const e of d.foes)e.down=1
 return d
}

test('26.0 기절, 팔 부상, 거리와 순서를 바꾸어도 같은 공격자',()=>{
 for(const side of [1,-1])for(const other of [{down:1},{stun:99},{arm:true},{}])for(const reverse of [true,false]){
  const d=simulate(),[p,q]=d.foes
  Object.assign(p,{x:-120-.8*side,z:4,down:0},other)
  Object.assign(q,{x:-120+.7*side,z:4,down:0})
  if(reverse)d.foes.reverse()
  assert.equal(contact26(d),q)
 }
})

import {pavement26} from '../src/contact26.js'
import {curve24} from '../src/shore24.js'
test('26.1 해안 굴곡과 계단 높이를 지지 발마다 따로 적용',()=>{
 for(const z of [-16,-17,-18,-19]){
  const foot=pavement26(-76,z+curve24(-76))
  assert.ok(Math.abs(foot.y-.004-Math.max(0,-16.9-z)*.572)<1e-6)
 }
})

import {engagement26} from '../src/encounter26.js'
import {validCoast} from '../src/drive23.js'
test('26.2 준비 → 회피, 차단, 기절, 접촉, 회복. 중복 피격 없음',()=>{
 for(const act of ['evade','block','stun','hit','turn']){
  const d=simulate(),[e,q]=d.foes
  Object.assign(e,{x:-119.3,z:4,down:0})
  Object.assign(q,{x:-120.8,z:4,down:0,arm:true})
  const hit=()=>engagement26(d,()=>act!=='block'||d.clock<32)
  assert.equal(hit(),null)
  for(let i=0;i<11;i++){d.clock++;assert.equal(hit(),null)}
  if(act==='evade')d.z+=1
  if(act==='turn')d.x=e.x+.2
  if(act==='stun')e.stun=45
  d.clock++
  assert.equal(hit(),act==='hit'?e:null)
  assert.ok(validCoast(JSON.parse(JSON.stringify(d))))
  d.clock++;assert.equal(hit(),null)
 }
})
test('26.2 실제 피격과 표시 방향 일치 및 기절 취소',()=>{
 const d=simulate(),[e,q]=d.foes
 Object.assign(e,{x:-119.3,z:4,down:0})
 Object.assign(q,{x:-120.8,z:4,down:0,stun:91})
 for(let i=0;i<12;i++)coastTick(d,0,0,false,false)
 assert.equal(d.run24.health,100)
 coastTick(d,0,0,false,false)
 assert.equal(d.run24.health,78)
 assert.equal(d.incoming25,Math.PI/2)
})

import {range26} from '../src/arsenal24.js'
import {PerspectiveCamera,Vector3} from 'three'
test('26.4 조준한 표적의 탄착 투영 오차가 화면 폭의 0.5% 이내',()=>{
 for(const r of [1.4,3,6,12,20])for(const ratio of [320/640,844/390,16/9])for(const first of [false,true]){
  const d=simulate(),e=d.foes[0]
  Object.assign(e,{x:d.x+.08,z:d.z-r,down:0})
  const focus=range26(d,0)
  const cam=new PerspectiveCamera(first?56:45,ratio,.03,200)
  cam.position.set(d.x+(first?0:.57),first?1.61:1.7,d.z+curve24(d.x)+(first?0:3.8))
  cam.lookAt(d.x,1.27,d.z+curve24(d.x)-focus);cam.updateMatrixWorld()
  strike24(d,0,()=>false)
  assert.equal(e.zone,'chest')
  const p=d.shot24.points[0],ndc=new Vector3(p.x,p.y,p.z+curve24(p.x)).project(cam)
  assert.ok(Math.hypot(ndc.x,ndc.y/ratio)/2<.005)
 }
})

import {drive23,drift26} from '../src/drive23.js'
test('26.5 동일 속력 제동과 선회 6종, 자동 정박 구간 횡류 없음',()=>{
 const stops=new Set(),turns=new Set()
 for(let i=0;i<6;i++){
  const d=prepare25(newCoast()),v=d.cars[i]
  d.seat=i
  const reset=()=>Object.assign(v,{x:-122,z:i>=3?90:1,steer:0,yaw:Math.PI/2,v:8,locked:false,flat:false})
  reset()
  for(let n=0;n<90;n++)drive23(d,0,0,true,false)
  assert.equal(v.v,0)
  stops.add((v.x+122).toFixed(2))
  reset();drive23(d,1,1,false,false)
  turns.add(v.yaw)
  assert.equal(drift26({...v,z:16},i,true),0)
  assert.equal(drift26({...v,v:0},i,true),0)
 }
 assert.equal(stops.size,6);assert.equal(turns.size,6)
})

import {action23,use23,walk23,supplies24,item23,wave23} from '../src/drive23.js'
import {makeStore,valid20,readArchive} from '../src/storage20.js'
import {begin26,engine26} from '../src/rain26.js'
const wait26=(d,n)=>{for(let i=0;i<n;i++)coastTick(d,0,0,false,true)}
test('26.3 시장 매대 충돌, 유리 판정, 셔터 양면과 벽화 계단 통행',()=>{
 const d=begin26(simulate())
 Object.assign(d,{x:-56,z:-13.8,yaw:Math.PI/2})
 wave23(d,0);assert.equal(d.shot24.material,'glass')
 for(let i=0;i<50;i++)walk23(d,.1,0)
 assert.ok(d.x<=-53.52)
 d.x=-56
 use23(d);use23(d)
 assert.ok(d.rain26.closed)
 for(let i=0;i<50;i++)walk23(d,0,-.1)
 assert.ok(d.z>-15)
 wait26(d,26);use23(d);assert.equal(d.rain26.closed,false)
 for(let i=0;i<22;i++)walk23(d,0,-.1)
 wait26(d,26);use23(d);assert.ok(d.rain26.closed)
 const walk=(x,z,n)=>{for(let i=0;i<n;i++){walk23(d,x,z);assert(walkable(d,d.x,d.z))}}
 walk(0,-.1,84)
 assert.equal(action23(d)[0],'winch');use23(d)
 walk(-.1,0,100);wait26(d,1);assert.ok(d.rain26.alley)
 walk(0,.1,170)
 assert.ok(d.z> -10)
 walk(0,-.1,170);walk(.1,0,100)
 assert.ok(Math.abs(d.x+56)<.05&&d.z< -24)
 assert(valid20('rain26',d))
})
test('26.6 구버전 저장 격리, 중간 인양 복원, 물자 소진·직행·시장 구조와 인계',()=>{
 for(const market of [false,true])for(const flare of [false,true]){
  const db=new Map(),store=makeStore(()=>({getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v),removeItem:k=>db.delete(k)}))
  const old=simulate()
  let d=begin26(simulate())
  assert(store.write('handover24',old))
  if(market){
   Object.assign(d,{x:-56,z:-23});use23(d);assert.equal(d.run24.winch,-1)
  }
  Object.assign(d,{x:-132,z:16});use23(d);assert.equal(d.seat,3)
  const move=(x,z)=>Object.assign(d.cars[3],{x,z})
  move(-112,49)
  if(flare)item23(d,'flare')
  use23(d);wait26(d,10)
  assert.ok(d.hoist24.left>0)
  assert.equal(d.hoist24.span,flare?Math.ceil((market?38:124)*.55):market?38:124)
  assert(store.write('rain26',d))
  const archive=readArchive(store.exportFile())
  assert.deepEqual(archive.handover24,old)
  assert.deepEqual(archive.rain26,d)
  assert(!valid20('handover24',d))
  d=archive.rain26
  wait26(d,126);assert.equal(d.passengers24,market?2:1)
  supplies24(d,'med')
  move(19,111);use23(d)
  wait26(d,360);move(98,89);use23(d);use23(d);wait26(d,92)
  move(186,16);use23(d)
  assert.equal(d.finish,true)
  assert.equal(d.run24.reward,market?225:125)
  use23(d);use23(d)
  assert.equal(d.run24.reward,market?225:125)
  assert(valid20('rain26',d))
  d.rain26.safe=9;assert(!valid20('rain26',d))
 }
})
test('26.6 화물차 시동, 소음, 연료 및 안전 지점 복귀',()=>{
 const d=begin26(simulate())
 d.seat=2;engine26(d);d.seat=-1
 Object.assign(d,{x:32,z:7})
 wait26(d,30)
 assert.equal(d.rain26.safe,2)
 assert(d.cars[2].fuel<100&&d.rain26.noise>1)
 Object.assign(d,{x:-120,z:4})
 d.run24.health=2
 Object.assign(d.foes[0],{x:-120.7,z:4,down:0})
 wait26(d,13);assert.equal(d.x,32);assert.equal(d.run24.health,65)
})

import {Group} from 'three'
import {footwork} from '../src/animation.js'
import {advance,support} from '../src/gait.js'
test('26.1 곡선 도로, 벽화 계단 후진과 90도 회전에서 지지 발 수평 오차 5 cm 이내',()=>{
 for(const route of ['up','back','turn']){
  const root=new Group(),waist=new Group(),parts=[]
  root.add(waist)
  for(const d of [-1,1]){
   const hip=new Group(),knee=new Group(),ankle=new Group()
   hip.position.x=d*.103;knee.position.y=-.435;ankle.position.y=-.394
   waist.add(hip);hip.add(knee);knee.add(ankle);parts.push({d,hip,knee,ankle})
  }
  const actor={root,waist,parts,blend:{}},errors=[]
  for(let i=0;i<240;i++){
   const turning=route==='turn',dz=(route==='back'?-1:1)*i*.028
   const z=(turning?-9:route==='back'?-19-dz:-11.7-dz)+curve24(-66)
   root.position.set(-66,pavement26(-66,z).y+.014,z)
   root.rotation.y=turning?Math.min(i/24,1)*Math.PI/2:0
   waist.position.y=.911
   const phase=advance(dz,0,0)
   footwork(actor,root,{world:true,twist:turning&&i<24?.52:0},turning?0:1,0,0,phase,1/60,pavement26)
   for(const leg of parts){
    const ref=turning?leg.lock:leg.stance
    if(!ref||!turning&&support(phase,leg.d,0,0).weight<.99)continue
    const p=leg.ankle.getWorldPosition(new Vector3())
    errors.push(Math.hypot(p.x-ref.x,p.z-ref.z))
   }
  }
  console.log(route,'contact samples',errors.length,'max cm',Math.max(...errors)*100)
  assert.ok(errors.length>80)
  assert.ok(Math.max(...errors)<.05)
 }
})
