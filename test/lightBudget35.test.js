import test from 'node:test'
import assert from 'node:assert/strict'
import {lightBudget35,distant35} from '../src/lightBudget35.js'
import {Pen35} from '../src/pen35.js'

test('그림자 두 장은 최초·상태 전환 때 함께, 이후에는 낮은 주사율에서도 번갈아 갱신한다',()=>{
 for(const hz of [18,30,60,120]){
  const sun={shadow:{map:{},intensity:.7},castShadow:true},beam={shadow:{map:{}},intensity:2}
  const tick=lightBudget35(sun,beam),renderer={shadowMap:{enabled:true}},d={}
  const frame=(i,g=0,w=d)=>tick(renderer,w,i/hz,g,true,true,true)
  frame(0)
  assert(sun.shadow.needsUpdate&&beam.shadow.needsUpdate)
  let n=0,m=0
  for(let i=1;i<=hz;i++){
   frame(i)
   assert(!sun.shadow.needsUpdate||!beam.shadow.needsUpdate)
   assert.equal(renderer.shadowMap.needsUpdate,sun.shadow.needsUpdate||beam.shadow.needsUpdate)
   if(sun.shadow.needsUpdate)n++
   if(beam.shadow.needsUpdate)m++
  }
  assert(n>=Math.min(hz/2,30)-1&&m>=Math.min(hz/2,30)-1)
  assert.equal(sun.shadow.intensity,.7)
  beam.intensity=0;frame(hz+1);assert(!beam.shadow.needsUpdate)
  frame(hz+2,3);frame(hz+3,3);assert(!renderer.shadowMap.needsUpdate)
  assert.equal(sun.shadow.intensity,0)
  frame(0,0,{});assert(renderer.shadowMap.needsUpdate)
 }
})
test('건물의 원경 전환은 문턱 근처에서 반복되지 않는다',()=>{
 assert(!distant35(103,false,false))
 assert(distant35(106,false,false))
 assert(distant35(98,true,false))
 assert(!distant35(90,true,false))
 assert(distant35(69,false,true))
 assert(!distant35(54,true,true))
})
test('가까운 건물의 모든 삼각형을 보존하며 먼 곳에서만 작은 부속을 생략한다',()=>{
 const pen=new Pen35(16,true),ref=new Pen35(16)
 for(const p of [pen,ref]){
  p.box(0xabcdef,0,1,2,.2,.1,.1)
  p.box(0x123456,1,1,1,4,2,5)
  p.tube(0xffffff,1,2,3,.07,.08,1,8)
  p.box(0x345678,1,1,1,2,3,5)
 }
 const g=pen.geometry(),all=ref.geometry()
 const tris=g=>Array.from({length:g.index.count/3},(_,i)=>g.index.array.slice(i*3,i*3+3).join()).sort()
 assert.deepEqual(tris(g),tris(all))
 assert.equal(g.userData.far35,60)
 assert.equal(g.index.count,90+8*9)
 assert.equal(Math.max(...g.index.array)<g.attributes.position.count,true)
 pen.clear();pen.box(0xfffffa,0,0,0,2,2,2)
 assert.equal(pen.geometry().userData.far35,undefined)
})
