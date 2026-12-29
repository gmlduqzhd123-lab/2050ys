import test from 'node:test'
import assert from 'node:assert/strict'
import {displayRate38,gate35,mobilePace37} from '../src/pace35.js'
import {hudClock35} from '../src/hud25.js'
import {movementStick} from '../src/stick317.js'

test('38.5 자동 모드에서 고주사율 감지, 균일한 표시 간격과 회전 후 재적응',()=>{
 const rate=displayRate38()
 let now=0
 for(const [hz,expected] of [[90,45],[120,60],[144,48],[165,55],[100,50],[60,60]]){
  let prev
  const gate=gate35(),pace=mobilePace37()
  for(let i=0;i<10*hz;i++){
   now+=1000/hz
   const target=rate(now,true)
   if(i<100)continue
   assert.equal(target,expected)
   if(!gate(now,target))continue
   if(prev)assert(Math.abs(now-prev-1000/target)<.01)
   assert.equal(pace(now,true,true,target),60)
   prev=now
  }
  assert(prev)
 }
 assert.equal(rate(now+1000,false),60)
})

test('38.5 느린 화면이 자주 섞이면 안정 모드, 단발성 정지는 무시한다',()=>{
 const pace=mobilePace37()
 let now=0
 for(let i=0;i<250;i++)assert.equal(pace(now+=i===45?160:16.67,true,true),60)
 for(let i=0;i<270;i++)pace(now+=i%4?16.67:33.33,true,true)
 assert.equal(pace(now+33.33,true,true),30)
})

test('38.5 천천히 전진할 때의 스틱 떨림만 무시하고 반전과 손 떼기는 즉시 반영한다',()=>{
 const p=movementStick()
 p.begin(9);p.move(9,0,-.225)
 for(let i=0;i<200;i++){
  p.move(9,Math.cos(i)*.018,-.225);p.tick()
  assert.equal(p.x,0)
 }
 p.move(9,0,.225);p.tick()
 assert(p.z>0)
 p.release(9);assert.equal(p.z,0)
})

test('38.4 부하 중에도 HUD 체력·장전·위협·단계가 바뀌면 바로 갱신한다',()=>{
 const h=hudClock35(),ui={mode:'play',pressure35:2}
 const d={clock:1,seat:-1,kit:{slot:1},run24:{health:100},road33:{map:'yeosu',stage:1}}
 const draw=()=>h.due(d,ui,false)
 assert(draw());d.clock++;assert(!draw());d.clock++;assert(draw())
 for(const act of [()=>d.run24.health--,()=>d.kit.reload=3,()=>d.air29={},()=>delete d.air29,()=>d.held35={},()=>delete d.held35,()=>d.road33.stage++,()=>ui.sight36={e:{}}]){
  d.clock++;act();assert(draw())
 }
})

test('38.4 무기 금속과 발광 부품을 합쳐도 색·삼각형·독립적으로 움직이는 탄창을 보존한다',async()=>{
 const {Group,Texture,MeshBasicMaterial,MeshStandardMaterial,Box3}=await import('three')
 const {batch,box,group}=await import('../src/art.js')
 const root=new Group(),map=new Texture()
 const colors={metal:new MeshStandardMaterial({map,vertexColors:true}),light:new MeshBasicMaterial({vertexColors:true})}
 const parts=[]
 for(const side of [-1,1]){
  const group38=group(root,side*.2,0,0)
  const metal=new MeshStandardMaterial({map,color:side===1?0x22a355:0xf7cd99})
  const light=new MeshBasicMaterial({color:side===1?0xff4455:0x22ccaa})
  parts.push(box(group38,metal,0,.3,0,.18,.41,.12),box(group38,light,0,.6,0,.03,.03,.05))
 }
 const mag=box(root,parts[0].material,0,-.24,0,.09,.34,.12)
 mag.userData.keep=true
 const before=new Box3().setFromObject(root,true)
 batch(root,false,colors)
 assert.equal(mag.parent,root)
 const after=new Box3().setFromObject(root,true)
 assert(after.min.distanceTo(before.min)<1e-5&&after.max.distanceTo(before.max)<1e-5)
 for(const [j,m] of [colors.metal,colors.light].entries()){
  const meshes=root.children.filter(q=>q.material===m)
  assert.equal(meshes.length,1)
  const g=meshes[0].geometry,c=g.attributes.color
  assert.equal(g.index.count,parts[j].geometry.index.count+parts[j+2].geometry.index.count)
  for(const [k,vertex] of [[j,0],[j+2,c.count-1]]){
   const rgb=parts[k].material.color
   assert(Math.abs(c.getX(vertex)-rgb.r)+Math.abs(c.getY(vertex)-rgb.g)+Math.abs(c.getZ(vertex)-rgb.b)<1e-5)
  }
 }
})
