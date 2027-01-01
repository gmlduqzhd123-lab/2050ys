import test from 'node:test'
import assert from 'node:assert/strict'
import {court43} from '../src/court43.js'
import {current43,newCampus43} from '../src/campus43.js'
import {planInside35,roomIn35,calm35,useRelief35} from '../src/relief35.js'
import {startRoad35,last35,plan35} from '../src/route35.js'
import {wing35,place35,inFrame35,halls35,clearance35,inGym43,height35,level35} from '../src/street35.js'
import {makeStore,valid20} from '../src/storage20.js'
import {nightShift24} from '../src/handover24.js'
import {prepare25,newCoast,action23,walkable,coastTick,use23,clear23} from '../src/drive23.js'
const H=halls35.hall.box,at=(a,b)=>place35(H,a,b)
const make=(p=at(1.45,14))=>{
 const d=startRoad35(prepare25(nightShift24(newCoast(),8)))
 d.road33.stage=last35;d.road33.arrived=true
 return Object.assign(d,{x:p.x,z:p.z})
}
const restore=d=>makeStore(()=>({getItem:()=>JSON.stringify(d)})).get('road35')
test('43.5 한려관 중앙 통로와 옆 벽, 농구대, 접이식 의자, 급수대',()=>{
 const d=make()
 for(let z=14;z>0;z-=.05){
  const p=at(court43.door,z),q=at(court43.door,z+.05)
  assert(walkable(d,p.x,p.z))
  assert(Math.abs(height35(p.x,p.z)-height35(q.x,q.z))<.01)
 }
 for(const [a,b]of [[3,10],[2.65,8],[1,-6.4],[13.4,0],[-13.3,0],[-8.2,6.8],[-4,-8.5],[12,7.4]]){
  const p=at(a,b);assert(!walkable(d,p.x,p.z),a+' '+b)
 }
 const p=at(-8.3,5.17);Object.assign(d,p);d.run24.health=50;d.stamina25=68
 assert.equal(roomIn35(d),null);assert(calm35(d));assert(inGym43(p.x,p.z))
 assert(Math.abs(height35(p.x,p.z)-level35-court43.level)<.007)
 assert.equal(action23(d)[0],'water43');assert.match(use23(d),/회복/)
 assert.equal(d.run24.health,100);assert.equal(d.stamina25,100)
 assert.equal(action23(d)[0],'wait')
 assert.equal(useRelief35(d,'water43'),'')
 const old=restore(d)
 assert(old&&valid20('road35',old)&&inGym43(old.x,old.z))
 assert(!d.road33.inside)
 d.cars[0].model34='sport'
 const q=at(0,0);assert(!clear23(d,0,q.x,q.z,H.yaw))
 Object.assign(d,at(1.45,3.6));d.run24.health=45
 assert.equal(useRelief35(d,'water43'),'');assert.equal(d.run24.health,45)
})
test('43.5 한려관에서 출구를 지나 본관의 다음 임무까지 미니맵으로 복귀',()=>{
 for(const [x,z] of [[-12,-3.7],[12,-4.37],[1.45,8.52],[1.45,13.31],[-8.3,5.33],[.68,-5.3],[12.55,5.83],[-12.6,6.39]]){
  const d=make(at(x,z))
  newCampus43(d)
  assert(planInside35(d).task===current43(d.road33))
  for(let i=0;i<1330&&action23(d)[0]!=='campus43';i++){
   const path=plan35(d).path
   const goal=path.find((p,k)=>k&&(k===path.length-1||Math.hypot(p.x-d.x,p.z-d.z)>.47))
   coastTick(d,0,1,false,false,Math.atan2(goal.x-d.x,d.z-goal.z))
  }
  assert.equal(action23(d)[0],'campus43','출발 '+[x,z]+' 정지 '+inFrame35(H,d.x,d.z))
 }
})
test('43.5 예전 저장 위치가 새 가구, 벤치, 그늘막 기둥과 겹쳐도 이어진다',()=>{
 for(const [a,b]of [[-28.62,5.18],[-25.9,4.38],[-23.06,6.72],[40,-1.16],[42.29,-.8]]){
  const p=place35(wing35,a,b),d=make(p)
  assert(clearance35(d.x,d.z)<.15)
  const r=restore(d)
  assert(r&&valid20('road35',r)&&walkable(r,r.x,r.z),'이어하기 '+[a,b])
  assert(Math.hypot(r.x-p.x,r.z-p.z)<3.8)
  const start=prepare25(r);assert(walkable(start,start.x,start.z))
 }
})
