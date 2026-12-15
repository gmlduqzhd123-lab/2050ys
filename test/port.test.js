import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Scene} from 'three'
import {ai,arrival,blocked,roads,roadMesh,sight,dist,targets,surface} from '../src/rules.js'
import {hydrate,setup,doorAt} from '../src/journey.js'
import {backRoom,canWalkIn,conclusion,endings,onboard,venues} from '../src/story.js'
import {rangeOf,sunsetStep} from '../src/climate.js'
import {supportArm} from '../src/gait.js'
import {procession} from '../src/procession.js'
import {evening,lightState,lightCycle} from '../src/evening.js'

test('the actor file is a self-contained binary glTF with coat, limbs and heads',()=>{
 const b=readFileSync('assets/cast.glb')
 assert.equal(b.toString('ascii',0,4),'glTF')
 assert.equal(b.readUInt32LE(8),b.length)
 const gltf=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)))
 assert(gltf.buffers.every(b=>!b.uri))
 for(const part of ['shell','trousers','sleeve'])assert(gltf.nodes.some(n=>n.name===part))
 assert(gltf.meshes.length>=5)
})
test('hand bracing follows the ledge through the reachable part of the arc',()=>{
 for(let forward of [-.24,-.11,0,.23,.37]){
  const {shoulder:a,elbow:b,palm:c}=supportArm(forward,.36)
  assert(Math.abs(.302*Math.sin(a)+.262*Math.sin(a+b)-forward)<1e-5)
  assert(Math.abs(.302*Math.cos(a)+.262*Math.cos(a+b)-.36)<1e-5)
  assert(Math.abs(a+b+c-Math.PI/2)<1e-5)
 }
})
test('mist, rain, gusts, torch and blackout have distinct consequences',()=>{
 const s=setup('normal',0)
 s.weather='sun';const bright=rangeOf(s,2)
 s.weather='rain';assert(rangeOf(s,2).heard<bright.heard);assert(rangeOf(s,4).heard>bright.heard)
 s.weather='mist';assert(rangeOf(s,2).seen<bright.seen)
 s.weather='storm';const storm=rangeOf(s,2);assert(storm.heard<bright.heard)
 s.lamp=true;assert(rangeOf(s,2).seen>storm.seen)
 s.lamp=false;s.eventUntil=70;assert(rangeOf(s,2).seen<storm.seen)
 s.grid=true;assert.equal(rangeOf(s,2).seen,storm.seen)
})
test('recruiting each survivor changes lighting gradually and manual overrides still work',()=>{
 const s=setup();s.started=true;arrival(s,'B',false)
 sunsetStep(s);assert(evening(s)>0&&evening(s)<.1)
 for(let i=0;i<500;i++)sunsetStep(s)
 assert.equal(evening(s),.43);assert.equal(evening(s,false,'sunset'),0)
 arrival(s,'D',false);s.eventUntil=30;onboard(s);lightState(s,1,false)
 assert.equal(lightCycle.power.value,1)
})
test('all roads have a navigable triangle strip with clear edges',()=>{
 for(const r of roads){
  const {cells,nodes,edges}=roadMesh(r)
  assert(cells.length>20)
  let seen=new Set([2])
  for(const i of seen)for(const j of edges[i]){
   assert(!blocked(nodes[j].x,nodes[j].z,.35))
   assert(sight(nodes[i],nodes[j],.56,.56,.36))
   seen.add(j)
  }
  assert(seen.has(nodes.length-3),r.id)
 }
})
test('late surge is finite, avoids the player and does not repeat on a reload',()=>{
 let s=setup('last',7),warn=0
 s.started=true;s.tick+=2700
 const old=s.enemies.length
 ai(s,0,t=>{if(t==='tide')warn++})
 const count=s.enemies.length
 assert(count>=30);assert(s.enemies.slice(old).every(e=>dist(e,s)>15))
 s=hydrate(JSON.parse(JSON.stringify(s)))
 ai(s,0,t=>{if(t==='tide')warn++})
 assert.equal(s.enemies.length,count);assert.equal(warn,1)
})
test('thirty distant articulated figures share a single instance buffer and are culled on exit',()=>{
 const scene=new Scene(),draw=procession(scene)
 let all=Array.from({length:30},(_,i)=>({x:i,y:0,z:11,kind:i%6,face:0,local:i,pace:.7}))
 assert.equal(draw(all,1),30*13)
 assert.equal(scene.children.length,1);assert(scene.children[0].visible)
 const buf=scene.children[0].instanceMatrix.array
 assert(buf.every(Number.isFinite))
 draw([],2);assert(!scene.children[0].visible)
})
test('all six street entrances and exit points are reachable and remain on their own plaza',()=>{
 for(let k in targets){
  const p=doorAt(k)
  for(let z of [0,1.8,2]){
   assert.equal(surface(p.x,p.z+z)?.area,k,k)
   assert(!blocked(p.x,p.z+z),k)
  }
 }
})
test('every room admits a path around the table to both the rear panel and window',()=>{
 for(let k in venues){
  let seen=new Set(['0,13'])
  for(let pt of seen){
   const [a,b]=pt.split(',').map(Number)
   for(let [x,z] of [[a+1,b],[a-1,b],[a,b+1],[a,b-1]]){
    if(Math.abs(x)<=17&&z>=-15&&z<=16&&canWalkIn(k,x/4,z/4))seen.add([x,z].join(','))
   }
  }
  assert(seen.has('0,-12')&&seen.has('14,0')&&seen.has('0,5'),k)
  assert(!canWalkIn(k,0,0))
 }
})
test('legacy saves inside a room restore its site, field notes and the correct crew skills',()=>{
 const s=setup('hard',1)
 s.team=['D','B','E'];s.room={trip:-1,x:0,z:3.25};delete s.evidence
 let r=hydrate(JSON.parse(JSON.stringify(s)))
 assert.equal(r.room.unit,'A');assert.deepEqual(r.evidence,[])
 assert(r.grid&&r.archivist);assert.deepEqual(r.doors,['D','E','F'])
 assert.equal(backRoom(r)[0],'through')
})
test('the six endings can be selected by actual companion, ledger and switch states',()=>{
 const s=setup();s.team=['B','D'];onboard(s)
 let results=[conclusion(s)];s.team.push('E');onboard(s);results.push(conclusion(s))
 s.evidence=['B','A','M'];results.push(conclusion(s))
 s.room={unit:'F'};s[backRoom(s)[0]]=true;results.push(conclusion(s))
 s.evidence=Object.keys(venues);results.push(conclusion(s));s[backRoom(s)[0]]=true;results.push(conclusion(s))
 assert.deepEqual(results,[0,1,2,3,4,5]);assert.equal(new Set(endings.map(v=>v[0])).size,6)
})
