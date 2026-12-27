import test from 'node:test'
import assert from 'node:assert/strict'
import {frameBudget35,frameText35} from '../src/frameBudget35.js'

const feed=(m,owner,from,n,delta,cpu=4,cap=60)=>{
 let now=from
 for(let i=0;i<n;i++){
  now+=delta
  m.start(now,owner,cap);m.end(0,1,cpu-1,cpu)
 }
 return now
}
test('35.0 일회성 지연은 기록하고 일시 정지와 탭 전환은 제외한다',()=>{
 const m=frameBudget35(),o={}
 let t=feed(m,o,0,121,1000/60)
 m.start(t+=125,o,60);m.end(0,4,67,70)
 m.start(t+=97,o,60)
 m.pause()
 t=feed(m,o,t+22000,120,1000/60)
 assert.equal(m.level,0)
 const r=m.read()
 assert.equal(r.over,2);assert.equal(r.worst,125);assert.equal(r.spike,'표시 대기')
 assert.equal(r.p95,17);assert(r.low<35)
 assert.match(frameText35(r,1200,800),/FPS .*1% .*1200 × 800/)
 m.start(t+30,{},60)
 assert.equal(m.read(),null)
})
test('35.0 CPU 지연과 장면 표시 대기를 구분하고 충분히 안정된 뒤만 복원한다',()=>{
 for(const busy of [true,false]){
  const m=frameBudget35(),o={}
  let t=feed(m,o,0,75,1000/30,busy?21:4)
  assert.equal(m.level,2);assert.equal(m.cpu,busy)
  t=feed(m,o,t,180,1000/60);assert.equal(m.level,2)
  feed(m,o,t,1800,1000/60)
  assert.equal(m.level,0);assert.equal(m.cpu,false)
  assert.equal(m.read().fps,60);assert.equal(m.read().low,60)
 }
})
test('35.0 절전의 30 FPS와 고주사율의 여유 프레임은 과부하가 아니다',()=>{
 for(const rate of [30,60,90,120,144]){
  const m=frameBudget35()
  const t=feed(m,{},0,300,1000/rate,4,rate===30?30:0)
  assert.equal(m.level,0);assert.equal(m.read().fps,rate)
  assert.equal(m.due(t),true);assert.equal(m.due(t+30),false)
 }
})
