import test from 'node:test'
import assert from 'node:assert/strict'
import {PerspectiveCamera,Scene} from 'three'
import {skySea} from '../src/art.js'
import {newCoast,prepare25,coastTick,validCoast,walkable} from '../src/drive23.js'
import {startRoad33,open33,route33,safe33} from '../src/route33.js'
import {nightShift24} from '../src/handover24.js'
import {shops34,roof34} from '../src/services34.js'
import {echo25} from '../src/tide25.js'
import {valid20} from '../src/storage20.js'

const coast=()=>prepare25(nightShift24(newCoast(),8))
const city=()=>startRoad33(coast())
const inside=q=>({x:q.x+q.side*3,z:q.z})

test('34.6.2 도심 거리에는 비가 계속 내리고 상점과 시장 지붕 아래에서만 그친다',t=>{
 const old=globalThis.document
 const ctx=new Proxy({}, {get:(o,k)=>o[k]??(()=>({addColorStop(){}}))})
 globalThis.document={createElement:()=>({getContext:()=>ctx})}
 t.after(()=>{if(old===undefined)delete globalThis.document;else globalThis.document=old})
 const scene=new Scene(),before=new Set(scene.children),sky=skySea(scene,false),cam=new PerspectiveCamera()
 const lines=scene.children.filter(o=>o.isLineSegments&&!before.has(o))
 assert.equal(lines.length,1)
 let time=0
 const raining=(d,p,weather='rain')=>{
  if(p)Object.assign(d.cars[d.seat]||d,p)
  sky(cam,time+=.03,{weather,harbor23:d,area:'A',grid:true,eventUntil:0,tick:0},false,null,false,false)
  return lines[0].visible
 }
 for(const seat of [-1,0]){
  const d=city();d.seat=seat
  for(const p of [{x:0,z:-11.9},{x:0,z:-12.1},...route33.filter(p=>!roof34(p))]){
   assert(raining(d,{x:p.x,z:p.z}),seat+' '+p.x+' '+p.z)
   assert(!raining(d,null,'sun'))
  }
  // The roof mesh reaches the shop fronts, but not past its two entrances.
  for(const [x,z] of [[-43,-68],[-28.7,-58.9],[-28.7,-77.3],[-19.5,-68],[-67.8,-68]])assert(!raining(d,{x,z}),'시장 지붕 '+x)
  for(const [x,z] of [[-18.5,-68],[-69,-68],[-43,-84]])assert(raining(d,{x,z}),'시장 밖 '+x)
 }
 for(const q of shops34)assert(!raining(city(),inside(q)),q.name)
 const d=coast()
 assert(raining(d,{x:-56,z:2}));assert(!raining(d,{x:-56,z:-16}));assert(raining(d,{x:-76,z:-14}))
 d.seat=0;assert(raining(d))
})

test('34.6.2 감염자는 광장 남쪽 끝까지 쫓아오고 학교 앞 안전지대에는 들어가지 않는다',()=>{
 for(const [z,from] of [[6,1],[9.6,1],[11.9,1],[14.5,1],[14.5,9.2],[2,11]]){
  const d=city(),e=d.foes[3],hp=d.run24.health
  d.foes.forEach(q=>{if(q!==e)q.down=1})
  Object.assign(d,{x:0,z});Object.assign(e,{x:0,z:from,face:z>from?Math.PI:0,notice:-20,target:{x:0,z,until:1e5}})
  for(let i=0;i<400&&d.run24.health===hp;i++){
   coastTick(d,0,0,false,false)
   assert(walkable(d,e.x,e.z));assert(valid20('road33',d),z+' '+i)
  }
  assert(d.run24.health<hp,z+'에서 '+from+' 감염자 '+e.z)
 }
 const d=city(),e=d.foes[7]
 Object.assign(d,{x:-148,z:-325});Object.assign(e,{x:-148,z:-314,face:0,notice:-20,target:{x:-148,z:-325,until:1e5}})
 for(let i=0;i<300;i++)coastTick(d,0,0,false,false)
 assert(!safe33(e.z)&&d.run24.health===city().run24.health)
 // The coast quay keeps its own edge.
 const c=coast(),q=c.foes[3]
 c.foes.forEach(o=>{if(o!==q)o.down=1})
 Object.assign(c,{x:-132,z:12});Object.assign(q,{x:-132,z:4,face:Math.PI,notice:-20,target:{x:-132,z:12,until:1e5}})
 for(let i=0;i<300;i++)coastTick(c,0,0,false,false)
 assert(q.z>7&&q.z<=8.35)
})

test('34.6.2 감염자가 걸을 수 있는 곳 어디에서 쓰러져도 저장된다',()=>{
 const d=city();let south=0
 for(let x=-18.5;x<=18.5;x+=.5)for(let z=-16;z<=16;z+=.25){
  if(!open33(x,z))continue
  Object.assign(d.foes[2],{x,z,down:1});if(z>10)south++
  assert(valid20('road33',d),x+' '+z)
 }
 assert(south>100)
 Object.assign(d.foes[2],{x:0,z:17});assert(!valid20('road33',d))
 const c=coast()
 for(let z=6;z<20;z+=.25){
  if(!walkable(c,-132,z))continue
  Object.assign(c.foes[2],{x:-132,z,down:1});assert(validCoast(c),'부두 '+z)
 }
})

test('34.6.2 공격 잔향은 시장과 상점 안에서만 난다',()=>{
 const d=city()
 for(const p of route33.filter(p=>!roof34(p))){Object.assign(d,{x:p.x,z:p.z});assert.equal(echo25(d),'',p.name)}
 for(const x of [-60,-56,-52,-30]){Object.assign(d,{x,z:-68});assert.equal(echo25(d),'hall')}
 for(const q of shops34){Object.assign(d,inside(q));assert.equal(echo25(d),'shop',q.name)}
 const c=coast()
 for(const [x,z,tail] of [[-56,2,''],[-56,-16,'hall'],[-16,-14,'shop']]){Object.assign(c,{x,z});assert.equal(echo25(c),tail)}
})
