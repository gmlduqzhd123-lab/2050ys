import test from 'node:test'
import assert from 'node:assert/strict'
import {setup} from '../src/journey.js'
import {explore,fieldAI} from '../src/city.js'
import {evasion,clearFrame} from '../src/exposure.js'
import {allowed} from '../src/errands.js'
const noop=()=>{}
function market(){
 const s=setup('normal',1,'A');Object.assign(s,{started:true,energy:100,tick:1})
 explore(s,'G')
 const e=s.fields.G[0];s.fields.G=[e];e.kind=0
 return {s,e}
}
test('9.0 수조 양면 및 모서리 밀치기 100회',()=>{
 for(let i=0;i<100;i++){
  const {s,e}=market(),sign=i%2?1:-1
  s.yaw=sign>0?0:Math.PI
  s.room.x=e.x=2.3+(i%50-24.5)*.061
  s.room.z=3.1+sign*1.85;e.z=3.1+sign*.8
  assert(allowed('G',e.x,e.z)&&allowed('G',s.room.x,s.room.z))
  assert.equal(evasion(s,true),null)
  assert(allowed('G',e.x,e.z));assert(e.braced)
 }
})
test('9.0 외곽 점포 뒤 정지하면 발견되지 않고 소음은 마지막 소리 위치 조사만 유발한다',()=>{
 const {s,e}=market();Object.assign(s.room,{x:9,z:4.4});Object.assign(e,{x:9,z:.5,face:Math.PI})
 assert.equal(clearFrame(s,e),false)
 assert.equal(fieldAI(s,0,noop).alert,0)
 s.noise=9
 assert.equal(fieldAI(s,0,noop).alert,0)
 assert.equal(e.ai,'search')
 const old=e.tx;s.room.x=8.6;s.tick++;s.noise=0;fieldAI(s,0,noop)
 assert.equal(e.tx,old)
})
test('9.0 수조 너머 서 있는 표적은 보이지만 낮게 숨은 인물은 가려진다',()=>{
 const {s,e}=market()
 Object.assign(s.room,{x:2.3,z:4.3});Object.assign(e,{x:2.3,z:2.1,face:Math.PI})
 assert(clearFrame(s,e))
 s.crouch=true
 assert(!clearFrame(s,e));assert.equal(fieldAI(s,0,noop).alert,0)
 assert(evasion(s,true));assert(!e.stun)
})
