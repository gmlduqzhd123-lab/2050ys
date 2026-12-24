import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {newCoast,prepare25,jumpCoast29,coastTick,cameraClear29,walkable,clear23,validCoast} from '../src/drive23.js'
import {startRoad33,open33,route33} from '../src/route33.js'
import {nightShift24} from '../src/handover24.js'

const city=()=>startRoad33(prepare25(nightShift24(newCoast(),8)))
const hidden=.67 // bay23.js hides the hero below this distance.
// Step back from the player the way the follow camera does.
function arm(d,yaw,limit=3.85){
 for(let k=.15;k<limit+.14;k+=.14){
  const r=Math.min(k,limit)
  if(!cameraClear29(d,d.x-Math.sin(yaw)*r,d.z+Math.cos(yaw)*r))return k-.14
 }
 return limit
}
const around=Array.from({length:16},(_,i)=>i*Math.PI/8)
// Stand beside the front wheel and leap to the hood with the real command.
function climb(d,id){
 const v=d.cars[id],nose=id===2?-1.59:1.27
 const hood=[v.x+Math.sin(v.yaw)*nose,v.z-Math.cos(v.yaw)*nose]
 for(let i=0;i<48;i++)for(const r of [1.7,1.9,2.1,2.25]){
  const a=i*Math.PI/24,x=hood[0]+Math.sin(a)*r,z=hood[1]-Math.cos(a)*r
  if(!walkable(d,x,z))continue
  Object.assign(d,{x,z,yaw:Math.atan2(hood[0]-x,z-hood[1])})
  jumpCoast29(d)
  if(d.high29)return true
  delete d.air29;delete d.jump25
 }
 return false
}
test('34.6.1 도심 어디서나 보닛에 오르고 내리는 동안 카메라가 몸에 붙지 않는다',()=>{
 const spots=[null,...route33.slice(0,-1)]
 for(const model of [undefined,'medic'])for(const p of spots)for(const id of [0,1,2]){
  if(model&&id!==1)continue
  const d=city(),v=d.cars[id]
  d.foes.forEach(e=>e.down=1)
  if(model)v.model34=model
  if(p)Object.assign(v,{x:p.x,z:p.z,yaw:.6})
  if(p&&!clear23(d,id,v.x,v.z,v.yaw))continue
  const name=(p?.name||'주차 위치')+' '+id
  assert(climb(d,id),name+' 도약')
  for(const down of [false,true]){
   if(down)jumpCoast29(d)
   for(let n=0;n<27;n++){
    coastTick(d,0,0,false,false)
    if(d.high29)for(const yaw of around)assert(arm(d,yaw)>hidden,name+' '+n+' '+yaw.toFixed(1)+' '+arm(d,yaw))
   }
   if(!down){
    assert(d.high29&&!d.air29,name);assert(validCoast(d),name)
    assert(around.some(yaw=>arm(d,yaw)===3.85),name+' 뒤에서 따라가는 거리')
   }
  }
  assert(!d.high29,name)
 }
})
test('34.6.1 보닛 위에서도 카메라는 건물과 장애물을 통과하지 않는다',()=>{
 const d=city(),v=d.cars[0]
 Object.assign(v,{x:-86,z:-130,yaw:0})
 // Park as close to the shop fronts as the car can go.
 while(clear23(d,0,v.x+.05,v.z,0))v.x+=.05
 assert(climb(d,0))
 for(let n=0;n<27;n++)coastTick(d,0,0,false,false)
 let blocked=0
 for(let x=-2.2;x<=2.2;x+=.1)for(let z=-2.2;z<=2.2;z+=.1){
  const px=d.x+x,pz=d.z+z
  if(open33(px,pz,.13))continue
  blocked++;assert(!cameraClear29(d,px,pz))
 }
 assert(blocked>0)
 assert(arm(d,-Math.PI/2)<1)
 // Only the car underfoot is ignored. Its cab end and other cars still block.
 const other=d.cars[1]
 Object.assign(other,{x:d.x-4,z:d.z,yaw:0})
 for(const [x,z] of [[other.x,other.z],[v.x,v.z+1.5]]){
  assert(open33(x,z,.13)&&Math.hypot(x-d.x,z-d.z)>2.24)
  assert(!cameraClear29(d,x,z))
 }
})
test('34.6.1 화면 카메라가 검사한 판정을 그대로 쓴다',()=>{
 const view=readFileSync(new URL('../src/bay23.js',import.meta.url),'utf8')
 assert.match(view,/const clear29=\(x,z\)=>cameraClear29\(d,x,z\)/)
 assert.doesNotMatch(view,/\bonLand\b/)
})
test('34.6.1 해안 임무의 보닛 카메라는 이전과 같고 땅에서는 차를 통과하지 않는다',()=>{
 const d=prepare25(newCoast()),v=d.cars[0]
 assert(climb(d,0))
 for(let n=0;n<27;n++)coastTick(d,0,0,false,false)
 for(const yaw of around)assert(arm(d,yaw)>hidden)
 assert(!cameraClear29(d,d.x,-40))
 for(const q of [prepare25(newCoast()),city()])assert(!cameraClear29(q,q.cars[0].x,q.cars[0].z))
})
