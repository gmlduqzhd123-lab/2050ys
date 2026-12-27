import test from 'node:test'
import assert from 'node:assert/strict'
import {ray27} from '../src/arsenal24.js'
import {hudClock35,hidden35} from '../src/hud25.js'
import {quietCar35} from '../src/models35.js'
test('주차장 원경은 온전하고 비어 있는 정차 차량에만 쓴다',()=>{
 const v={hp:100,v:0}
 assert(quietCar35(v,30**2,false,false))
 assert(!quietCar35(v,20**2,false,false));assert(quietCar35(v,20**2,true,false))
 assert(!quietCar35(v,10**2,true,true))
 for(const key of ['v','brake','siren35','loaded24','cargo','glass','damage25','hp'])
  assert(!quietCar35({...v,[key]:1},36**2,false,false))
})
test('같은 게임 틱에서도 공격·안내·메뉴와 즉시 입력은 HUD에 반영한다',()=>{
 const d={clock:70,seat:-1,kit:{slot:1}},ui={mode:'play'}
 const h=hudClock35(),draw=()=>h.due(d,ui,false)
 assert(draw());assert(!draw());h.invalidate();assert(draw());assert(!draw())
 for(const act of [()=>d.clock++,()=>d.kit.slot++,()=>d.seat++,()=>d.shot24={},()=>ui.aim23=true,()=>ui.throw35=true,()=>ui.mode='pause']){
  act();assert(draw());assert(!draw())
 }
 assert(h.due(d,ui,true))
 let n=0
 const el={get hidden(){return true},set hidden(v){n++}}
 hidden35(el,true);assert.equal(n,0);hidden35(el,false);assert.equal(n,1)
})
test('등 뒤·사선 밖의 적을 제외한 뒤에도 벽, 근거리, 관통 대상 순서가 같다',()=>{
 for(let i=0;i<90;i++){
  const a=i*Math.PI/45,point=(r,u=0)=>({x:r*Math.sin(a)+u*Math.cos(a),z:-r*Math.cos(a)+u*Math.sin(a),face:a,down:0})
  const front=point(4),rear=point(9),d={x:0,z:0,road33:{},foes:[point(-3),point(1,1),rear,front]}
  assert.equal(ray27(d,0,a,27).e,front)
  assert.equal(ray27(d,0,a,27,null,0,false,new Set([front])).e,rear)
  assert.equal(ray27(d,0,a,27,(x,z)=>Math.hypot(x,z)>2?'metal':false).material,'metal')
  assert(ray27(d,0,a,3).miss)
 }
})
