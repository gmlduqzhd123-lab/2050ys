import test from 'node:test'
import assert from 'node:assert/strict'
import {newCoast,prepare25,validCoast,coastTick,walkable,action23,use23,wave23,roadblocks,vault25,cover25,mission23,traffic23,drive23,item23} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {ready24} from '../src/arsenal24.js'
import {stores25,rubble25} from '../src/blocks25.js'
import {deck23,engineUI} from '../src/bridge23.js'
import {conditions25,radio25,hear25} from '../src/tide25.js'
import {gather25,consume25} from '../src/scavenge25.js'
import {readArchive} from '../src/storage20.js'
const fresh=()=>prepare25(nightShift24(newCoast()))
const restore=d=>readArchive(JSON.stringify({format:'ys2050-1',data:{handover24:d}})).handover24
const b=(id,title)=>id+' '+title
function walk(d,x,z){
 for(let i=0;i<400;i++){
  if(Math.hypot(x-d.x,z-d.z)<.18)return
  d.yaw=Math.atan2(x-d.x,d.z-z)
  coastTick(d,0,1,false,true)
 }
 assert.fail('도달 실패 '+[d.x,d.z,x,z])
}
test('25.0 상호작용 가능한 경우에만 버튼을 노출하고 지도와 배낭을 구분한다',()=>{
 const d=fresh()
 Object.assign(d,{x:0,z:0})
 assert.equal(action23(d)[0],'none')
 assert.equal(engineUI(d,true).action,'')
 assert.equal(use23(d),'')
 assert.match(deck23(d,b,true),/해안도로/)
 assert(!deck23(d,b,true).includes('kit24:'))
 assert(deck23(d,b,false).includes('kit24:5'))
 assert(!deck23(d,b,false).includes('<svg'))
 d.seat=3
 Object.assign(d.cars[3],{v:9.72,z:37})
 assert.equal(engineUI(d,true).action,'')
 assert.match(use23(d),/정지/)
 d.cars[3].v=0
 assert.match(use23(d),/선착장/)
 Object.assign(d.cars[3],{x:-112,z:49,v:4})
 assert.match(engineUI(d,false).goal,/감속/)
 assert.equal(engineUI(d,true).action,'')
 d.cars[3].v=0
 assert.equal(action23(d)[0],'sea')
})
test('25.1 아홉 곳의 문, 선반 충돌과 수색 후 귀환',()=>{
 for(const p of stores25){
  const d=fresh()
  d.foes.forEach(e=>e.down=30)
  Object.assign(d,{x:p.x,z:-6});walk(d,p.x,-16)
  assert.equal(action23(d)[0],'search25',p.name)
  assert(!walkable(d,p.x+3.45,-16))
  assert(!walkable(d,p.x,-20))
  assert(!walkable(d,p.x+2.4,-12))
  assert(use23(d))
  const after=restore(d)
  assert.deepEqual(after.field25.taken,[p.id])
  if(p.kind==='roof')use23(after)
  else assert.equal(gather25(after),'')
  walk(after,p.x,-7)
  assert(validCoast(after))
 }
})
test('25.1 기존 저장과 보행자·차량이 새 장애물과 겹칠 때 복원',()=>{
 for(const [x,z] of rubble25){
  const d=nightShift24(newCoast())
  Object.assign(d,{x,z})
  const before=structuredClone(d)
  assert(validCoast(d))
  assert.deepEqual(d,before)
  assert(!walkable(d,x,z))
  const restored=prepare25(restore(d))
  assert(walkable(restored,restored.x,restored.z))
  assert(validCoast(restored))
 }
 const d=nightShift24(newCoast())
 Object.assign(d.cars[0],{x:-89,z:-9.9})
 assert(validCoast(d));prepare25(d);assert(validCoast(d));assert.notEqual(d.cars[0].z,-9.9)
})
test('25.2 엄폐와 네 개의 방호벽 넘기 · 도중 저장 복원',()=>{
 for(const [x,z,w,h] of roadblocks){
  const d=fresh()
  d.foes.forEach(e=>e.down=30)
  Object.assign(d,{x,z:z+h+.56})
  assert(cover25(d));assert.equal(vault25(d),'')
  for(let i=0;i<24;i++){
   coastTick(d,0,0,false,false)
   assert(validCoast(d))
   const from=prepare25(restore(d));assert(walkable(from,from.x,from.z))
  }
  assert(d.z<z-h)
 }
})
test('25.2 비명형 무리 호출, 갑옷 방어와 부상 후 밀림',()=>{
 const d=fresh();Object.assign(d,{x:90,z:-3})
 traffic23(d)
 assert.equal(d.howl25,0)
 assert(d.foes[4].target)
 Object.assign(d,{x:-37,z:1,yaw:Math.PI/2})
 const e=d.foes[2];e.face=-Math.PI/2
 ready24(d,5);wave23(d)
 assert.equal(e.down,0);assert.equal(e.life,3)
 traffic23(d);assert(e.x> -33)
})
test('25.3 장거리 표적과 재사용 대기, 실제 벽 재질 구분',()=>{
 const d=fresh()
 Object.assign(d,{x:-23,z:-3,yaw:Math.PI/2})
 ready24(d,5)
 assert.match(wave23(d),/처치/)
 assert.equal(d.foes[3].down,1)
 assert.equal(wave23(d),'');assert.equal(d.kit.clip[5],4)
 Object.assign(d,{x:-16,z:-16,yaw:0,clock:60})
 wave23(d);assert.equal(d.shot24.material,'stone')
})
test('25.4 충돌한 부위 기록 및 수리',()=>{
 const d=fresh()
 d.seat=0
 const v=d.cars[0]
 Object.assign(v,{x:-105,z:2,v:10,yaw:Math.PI/2})
 for(let i=0;i<4;i++)drive23(d,1,0,false,false)
 assert.equal(v.damage25,'front')
 assert(item23(d,'repair'))
 assert.equal(v.damage25,undefined)
})
test('25.5 물자 자동 정리와 과잉 사용 방지, 정찰 복원',()=>{
 const d=fresh()
 for(const p of stores25){
  Object.assign(d,{x:p.x,z:p.z})
  assert(gather25(d))
  if(d.field25.roof)use23(d)
 }
 assert(d.field25.recon)
 const r=prepare25(restore(d))
 assert.equal(r.field25.pack.aid,2)
 consume25(r,'aid');assert.equal(r.field25.pack.aid,2)
 r.run24.health=5;consume25(r,'aid')
 assert.equal(r.run24.health,100);assert.equal(r.field25.pack.aid,1)
 assert.match(consume25(r,'scope'),/쌍안경/);use23(r);assert(!r.field25.optic)
})
test('25.5 잘못된 저장 데이터 거부',()=>{
 for(const patch of [{taken:[0,0]},{taken:[-1]},{pin:9},{pack:{scope:-1}},{pack:{extra:1}},{pack:{cell:'1'}},{roof:true},{optic:true},{signal:10}]){
  const d=fresh();Object.assign(d.field25,patch)
  assert(!validCoast(d));assert.throws(()=>restore(d))
 }
})
test('25.6 정전과 발전기, 방향별 소리, 추가 구조 신호 보상은 한 번만',()=>{
 const d=fresh();d.clock=2700
 assert(conditions25(d).cut)
 d.run24.power=true;assert(!conditions25(d).cut)
 const notes=[]
 Object.assign(d,{x:-35,z:1,yaw:0})
 hear25(d,(...a)=>notes.push(a),()=>{})
 assert(notes.length>0);assert(notes[0][5]>.95)
 d.yaw=Math.PI;hear25(d,(...a)=>notes.push(a),()=>{})
 assert(notes.at(-1)[5]<-.95)
 assert(radio25(d));assert.equal(radio25(d),'')
 const p=stores25[d.field25.signal-1]
 Object.assign(d,{x:p.x,z:p.z})
 assert.match(gather25(d),/구조 신호/)
 assert.equal(gather25(d),'')
 assert(restore(d).field25.heard)
})

import {Scene,Texture} from 'three'
import {shop25,debris25} from '../src/street25.js'
import {textures} from '../src/art.js'
test('25.1 상점 전체와 거리 잔해의 3D 모형 생성',()=>{
 const prev=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorStop(){}}),fillRect(){},drawImage(){},fillText(){},strokeRect(){}})})}
 try{
  for(const k of ['wood','brick','stone','metal','rust'])textures[k]=new Texture()
  const scene=new Scene()
  stores25.forEach(p=>shop25(scene,p,p.x,10,'brick:564432'))
  debris25(scene);scene.updateMatrixWorld(true)
  assert(scene.children.length>=stores25.length+rubble25.length)
  scene.traverse(o=>assert(o.matrixWorld.elements.every(Number.isFinite)))
 }finally{globalThis.document=prev}
})
