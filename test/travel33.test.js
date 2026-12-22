import test from 'node:test'
import assert from 'node:assert/strict'
import {travelCamera,cameraDefaults,initialCamera33,setMode30} from '../src/follow25.js'
import {validPrefs} from '../src/storage20.js'
import {warmGhost33} from '../src/camera23.js'
import {delta} from '../src/rules.js'
import {travelPose} from '../src/motion14.js'

function setup(){
 const o=initialCamera33({...cameraDefaults},false)
 const s={yaw:0,facing:0},c=travelCamera(o)
 function step(x,z,lock=false,stick=false,can=true){
  const a=c.plan(s,x,z,lock,false,stick)
  if(x||z)travelPose(s,a,4,4,c.backing,c.reverse)
  c.advance(s,can)
  return a
 }
 return {s,c,o,step}
}
const close=(a,b)=>assert(Math.abs(delta(a,b))<1e-5,'angle '+a+' vs '+b)
test('33.0 키보드와 스틱 8방향 모두 몸과 시선이 일치하며 한 방향을 눌러도 한 번만 회전',()=>{
 for(const stick of [false,true])for(let i=0;i<8;i++){
  const {s,c,step}=setup(),a=i*Math.PI/4
  for(let t=0;t<150;t++){
   const prev=s.yaw
   close(step(Math.sin(a),Math.cos(a),false,stick),a)
   assert(Math.abs(s.yaw-prev)<.20)
   assert(!s.backstep&&!c.reverse&&!c.side)
   if(t>=28)close(s.yaw,a)
  }
  close(s.facing,a);close(s.yaw,a)
 }
})
test('33.1 대각선 조합과 뒤돌기 중 손떨림, 짧은 입력, 벽에 막힌 상태',()=>{
 const {s,step}=setup()
 step(1,0);step(0,0);close(s.yaw,0)
 step(1,0)
 for(let i=0;i<18;i++)step(1,1)
 close(s.yaw,Math.PI/4)
 step(0,0)
 for(let i=0;i<40;i++)step(1,0,false,false,false)
 close(s.yaw,Math.PI/4);step(0,0)
 for(let i=0;i<35;i++)step(i%2?.043:-.042,-1,false,true)
 close(s.yaw,Math.PI*1.25)
})
test('33.2 전투는 횡이동과 후퇴, 마우스 우선, 점프 중에는 진행 방향과 수평선 유지',()=>{
 const {s,c,step}=setup()
 for(let t=0;t<40;t++){step(-1,0,true);assert(c.side<-.95)}
 step(0,-1,true);assert(s.backstep);close(s.yaw,0)
 step(0,0);step(1,0);step(1,0);step(1,0)
 const base=s.yaw;s.air29={age:1}
 for(let t=0;t<22;t++){close(step(1,0),Math.PI/2);close(s.yaw,base)}
 delete s.air29;step(0,0)
 c.manual();s.yaw=.91
 for(let i=0;i<100;i++){step(0,1);close(s.yaw,.91)}
})
test('33.2 저장된 고정형 유지, 처음 시작 시 추적, 애니메이션 감소 설정 존중',()=>{
 const {o}=setup();assert.equal(o.controls30,'travel');assert(validPrefs(o))
 setMode30(o,'fixed');initialCamera33(o,true);assert.equal(o.controls30,'fixed')
 assert.equal(initialCamera33({reduced:true},false).controls30,'fixed')
})

test('33.3 첫 가림에 필요한 반투명 재질을 미리 컴파일하고 실패 시에도 원래 재질과 가시성을 복원한다',async()=>{
 const m={clone(){return {}}},node={isMesh:true,material:m},rig={visible:false,traverse(cb){cb(node)}}
 let compiled=0
 const renderer={async compileAsync(actor){assert.equal(actor,rig);assert(rig.visible);assert(node.material.transparent);compiled++}}
 await warmGhost33(renderer,{},null,rig,()=>assert.equal(node.material.opacity,.18))
 assert.equal(compiled,1);assert.equal(node.material,m);assert(!rig.visible)
 assert.throws(()=>warmGhost33(renderer,{},null,rig,()=>{throw Error('context lost')}),/context lost/)
 assert.equal(node.material,m);assert(!rig.visible)
})
