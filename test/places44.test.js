import test from 'node:test'
import assert from 'node:assert/strict'
import {newCoast,prepare25,walkable,coastTick} from '../src/drive23.js'
import {nightShift24} from '../src/handover24.js'
import {startRoad35,last35,plan35} from '../src/route35.js'
import {wing35,place35,clearance35} from '../src/street35.js'
import {makeStore,valid20} from '../src/storage20.js'
import {stuff35,empty35} from '../src/rooms35.js'
import {reliefAction35} from '../src/relief35.js'
function at(a,b){
 const d=startRoad35(prepare25(nightShift24(newCoast(),8)),0,62623)
 Object.assign(d.road33,{stage:last35,arrived:true,inside:empty35()})
 return Object.assign(d,place35(wing35,a,b))
}
test('44.0 추가된 공간과 겹친 이전 저장도 가까운 열린 자리로 복귀한다',()=>{
 const list=stuff35.filter(q=>q.look.endsWith('44'))
 assert.deepEqual(list.map(t=>t.look).sort(),['alcove44','bench44','bench44','lockers44'])
 for(const f of list){
  const a=f.look==='alcove44'?43.65:f.a,b=f.look==='bench44'?-9.437:f.look==='lockers44'?-6.124:f.b,d=at(a,b)
  assert(clearance35(d.x,d.z)<.31)
  const r=makeStore(()=>({getItem:()=>JSON.stringify(d)})).get('road35')
  assert(r&&valid20('road35',r)&&walkable(r,r.x,r.z),f.look)
  assert(Math.hypot(r.x-d.x,r.z-d.z)<3.8)
 }
})
test('44.0 다락 양쪽과 창가에서 복도로 돌아올 수 있다',()=>{
 for(const [a,b] of [[44,-1],[43.98,-2.76],[42.86,-4.8],[42.02,-3.36],[39.21,-4.55]]){
  const d=at(a,b)
  assert(walkable(d,d.x,d.z),a+' '+b)
  for(let n=0;n<1450&&reliefAction35(d)?.[2]!=='power';n++)coastTick(d,0,1,false,false,plan35(d).theta+d.yaw+(d.look||0))
  assert.equal(reliefAction35(d)?.[2],'power','창가에서 복귀 '+a+' '+b)
 }
})
