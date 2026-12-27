import test from 'node:test'
import assert from 'node:assert/strict'
import {validPrefs} from '../src/storage20.js'
import {kinds35,quality35,eco35,plan35,rate35,ratio35,tip35,gate35} from '../src/pace35.js'
import {options25} from '../src/hud25.js'
import {initLayout,remap31} from '../src/input31.js'
import {keyLabels} from '../src/panels.js'
test('성능 설정만 저장한 표준형은 E·R·K를 보존하고 직접 고른 키는 바꾸지 않는다',()=>{
 for(const keys of [{},undefined,{KeyE:'KeyY'}]){
  const o={quality:'mobile',layout31:'standard',keys}
  initLayout(o,keyLabels,true)
  if(keys?.KeyE){assert.equal(remap31(o,keyLabels,'KeyY'),'KeyE');continue}
  assert.equal(remap31(o,keyLabels,'KeyE'),'KeyS')
  assert.equal(remap31(o,keyLabels,'KeyR'),'KeyE')
  assert.equal(remap31(o,keyLabels,'KeyK'),'KeyA')
 }
})
test('추가 성능 모드에서 절전을 켰다가 끄면 직전 화질로 복귀한다',()=>{
 for(const k of ['performance','mobile','ultra']){
  const p={quality:'auto',stats:true}
  quality35(p,k);eco35(p);assert(validPrefs(p));assert.equal(p.before35,k)
  eco35(p);assert.equal(p.quality,k);assert(validPrefs(p))
  const html=options25(p,()=>'',(a,b,body)=>body,false,true,'60 FPS')
  assert(html.includes('value="'+k+'" selected'))
  assert(html.includes('60 FPS')&&html.includes(tip35(k)))
 }
 assert(!validPrefs({before35:'eco'}));assert(!validPrefs({quality:'untrusted'}))
})
test('성능 우선은 최대 60장, 모바일 안정·초저사양은 30장이며 회전에 따라 총 픽셀 수가 바뀌지 않는다',()=>{
 for(const q of kinds35)for(const wide of [true,false]){
  const plan=plan35(q,wide)
  for(let j=0;j<4;j++){
   const size=ratio35(plan,j,844,390,3)
   assert.equal(size,ratio35(plan,j,390,844,3));assert(size>0&&size<=1.66)
   if(j)assert(size<ratio35(plan,j-1,844,390,3))
  }
 }
 for(const q of ['performance','mobile','ultra'])for(const hz of [60,90,100,120,144,165]){
  const g=gate35(),target=rate35(q,true,false)
  assert.equal(target,q==='performance'?60:30)
  let n=0
  for(let j=0;j<15*hz;j++)if(g(j*1000/hz,target))n++
  assert(Math.abs(n/15-target)<1)
 }
})
