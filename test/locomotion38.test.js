import test from 'node:test'
import assert from 'node:assert/strict'
import {support38,stops38,wall38} from './measure38.js'
import {skeleton} from './strideRig.js'
import {jumpPose29} from '../src/leap29.js'

test('38.1 느린 스틱의 전진·후진 속도마다 100걸음 이상, 발을 딛는 동안 2cm 이내',()=>{
 for(const hz of [30,60,90,120])for(const speed of [.3,.55,.8,.9,1,1.25,-.3,-.55,-.8,-1]){
  const r=support38(hz,speed,80)
  assert(r.steps>=100&&r.frames>r.steps&&r.missing===0&&r.drift<.02,JSON.stringify({hz,...r}))
 }
})

test('38.1 경사로와 작은 턱에서 양발의 높이와 경사를 독립적으로 읽는다',()=>{
 const surface=(x,z)=>({y:.004+.06*z+(x>0?.035:0)})
 const r=skeleton(60,surface)
 let samples=0
 for(let i=0;i<480;i++){
  r.root.position.y=surface(0,r.root.position.z).y+.014
  const q=r.frame(0,-.01)
  if(i>60&&q.every(a=>a.plant)){
   assert(q[1].pos.y-q[0].pos.y>.01)
   assert(r.parts.every(a=>a.foot37.slope<.05))
   samples++
  }
 }
 assert(samples>10)
})

test('38.2 첫 감속 프레임부터 전진·후진 각각 200회 정지, 무릎·발목·정지 거리 확인',()=>{
 for(const hz of [30,60,90,120])for(const v of [1,-.7]){
  const s=stops38(hz,v)
  assert(s.early*hz<460&&s.late<5&&s.foot<.01,JSON.stringify({hz,...s}))
  assert(s.locked===200&&s.rest<.13&&s.lock<=.2)
 }
})

test('38.2 이동 방향 전환 200회, 저속 재출발과 연속 반전 중 발 겹침·관절 단절 방지',()=>{
 for(const hz of [30,60,120]){
  const r=skeleton(hz)
  let q
  for(let i=0;i<200;i++){
   const z=i%2?-.7:1,x=i%4<2?0:.25
   for(let j=0;j<16;j++)for(const next of r.tick(x,j===0?z*.2:z)){
    if(q)for(let k=0;k<2;k++)assert(Math.abs(next[k].angle-q[k].angle)*hz<14)
    assert(next[0].pos.x<next[1].pos.x)
    q=next
   }
   assert.equal(r.stride.ground.back,z>0?0:1)
  }
 }
})

test('38.3 벽에 등을 대고 물러날 때 카메라 전후 반전과 벽 통과 방지',()=>{
 for(const hz of [30,45,60,90,120,144]){
  const w=wall38(hz)
  assert(w.n>20&&w.flips===0&&w.margin>.05&&w.peak*hz<.85,JSON.stringify(w))
 }
})

test('38.6 이동 점프 100회, 착지 후 관절·시점의 복귀 및 긴 프레임 뒤 무릎 변화 제한',()=>{
 for(const hz of [30,60]){
  const r=skeleton(hz)
  const motion={time:t=>t}
  let prev
  for(let j=0;j<100;j++){
   const v=j%2?3.57:-5.1,ui={steadyView:j%3>0,reduced:j%4===0}
   let peak=0
   for(let i=0;i<1.2*hz;i++){
    const age=i*30/hz
    const pose=jumpPose29({air29:age<27?{age}:null},motion,ui)
    r.state.air29=pose.air
    r.root.position.y=.018+pose.rise
    const q=r.frame(0,v/hz)
    if(prev)for(let k=0;k<2;k++)assert(Math.abs(q[k].angle-prev[k].angle)*hz<13.61)
    if(age<=2||age>=22)assert.equal(pose.cameraRise,0)
    peak=Math.max(peak,pose.cameraRise)
    prev=q
   }
   assert(peak>0&&peak<=.4)
  }
 }
 const r=skeleton(10)
 let prev=r.frame(0,0)
 for(let i=0;i<200;i++){
  const q=r.frame(0,i%4===0?0:i%9<4?.35:-.51)
  for(let j=0;j<2;j++)assert(Math.abs(q[j].angle-prev[j].angle)<.454)
  prev=q
 }
})
