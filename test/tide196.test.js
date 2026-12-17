import * as T from 'three'
import {restoreKit} from '../src/kit14.js'
import {bagPanel} from '../src/panels.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {setup,hydrate,damage} from '../src/journey.js'
import {arm,attack,equip,collectWeapon,lockList,weaponTick} from '../src/armory.js'
import {provision} from '../src/supplies18.js'
import {ids18,relocate19,advance18,inside18,line18,path18,station18,exit18,rescue18} from '../src/district18.js'
import {arrive,newTrip,sectorMenu,expeditionTick,patrol18,collect18,action18,work18} from '../src/campaign18.js'
const noop=()=>{}
function fresh(mode='normal'){
 const s=setup(mode,1,'A')
 s.started=true;s.live18=true;arm(s);s.yaw=s.pitch=0
 s.enemies=[]
 return s
}
function supply(s,id){
 s.loadout.owned.push(id);provision(s,id);equip(s,id)
}
function enemy(s,x,d){
 const e={x:s.x+x,z:s.z-d,y:0,life:9,kind:0,awake:true,area:'A',id:'AD',face:Math.PI}
 s.enemies.push(e);return e
}
import {registerScenery,resetGeometry,segmentLimit} from '../src/clearance.js'
import {rememberCamera} from '../src/target14.js'
import {gearLab} from '../src/kit14.js'
import {blades,contactTick,attackTicks,kit19,use19,stow19} from '../src/gear19.js'
import {resolveTask19,goal19,mentor,brakeWindow} from '../src/missions19.js'
import {warning} from '../src/gestures.js'

function* orders(rest){
 if(!rest.length)yield []
 for(let id of rest)for(let path of orders(rest.filter(x=>x!==id)))yield [id,...path]
}
function trip(c='G'){
 const s=fresh();newTrip(s);arrive(s,c);restoreKit(s)
 return s
}
function place(s,p){s.room.x=p.x;s.room.z=p.z}
function follow(s,q){
 const r=s.room,a=s.expedition18
 for(let n=0;n<660;n++){
  if(Math.hypot(q.x-r.x,q.z-r.z)<1.81&&line18(a.c,r,q,.1))return n
  const target=path18(a.c,r,q,a),theta=Math.atan2(target.z-r.z,target.x-r.x)
  advance18(a.c,r,.14*Math.cos(theta),.14*Math.sin(theta),.41,a)
  assert(inside18(a.c,r.x,r.z))
 }
 assert.fail(a.c+JSON.stringify([r,q]))
}
test('All 720 orders permit unarmed manual evacuation without helpers or power cells',()=>{
 let count=0
 for(const order of orders(ids18)){
  const s=fresh()
  s.seed=count%3;newTrip(s)
  const a=s.expedition18;a.cells=0
  for(const c of order){
   assert(arrive(s,c));follow(s,station18(c))
   assert.equal(action18(s)[0],'panel')
   assert(work18(s,'manual'));s.tick+=90;assert(expeditionTick(s))
   assert(a.cleared);assert(a.task19)
   follow(s,goal19(a))
   assert.equal(action18(s)[0],'task19')
   assert(resolveTask19(s,({H:String(a.track19),J:'force',P:'lamp',L:'cut'})[c]||'open'))
   follow(s,exit18)
   assert.equal(action18(s)[0],'evacuate')
   assert.equal(a.cells>=0,true)
   a.record.push(c)
  }
  assert.deepEqual(s.loadout.owned,[0]);count++
 }
 assert.equal(count,720)
})
test('All seven salvage weapons accessible, one starter per entrance, all reachable in under 10 s',()=>{
 const seen=new Set([0])
 for(let seed=0;seed<3;seed++)for(let c of ids18){
  const s=trip(c),a=s.expedition18;s.seed=seed;arrive(s,c)
  assert.equal(a.drops.length,3)
  assert.equal(a.drops.filter(p=>p.z>=14).length,1)
  const list=a.drops.slice()
  for(const [i,q] of list.entries()){
   const n=follow(s,q)
   assert(i||n<300)
   assert(collectWeapon(s,q.id),c+' '+q.id)
   assert(!collectWeapon(s,q.id));seen.add(q.id)
  }
  assert(!a.drops.length)
 }
 assert.equal(seen.size,18)
})
test('Alternate solutions and rescue shortcuts persist, station errors can be retried',()=>{
 for(let c of ids18){
  const s=trip(c),a=s.expedition18
  place(s,station18(c))
  assert(!work18(s,'crew'))
  a.crew.push(mentor[c]);assert(work18(s,'crew'));assert(!a.task19)
  arrive(s,c);place(s,station18(c));assert(work18(s,'cell'))
  if(c==='H'){
   assert(resolveTask19(s,'0')==='');place(s,a.task19)
   assert.match(resolveTask19(s,'0'),/다른/);assert(a.task19)
   assert(resolveTask19(s,String(a.track19)))
  }
  if(c==='J'){
   place(s,a.task19);s.tick+=41;assert(!brakeWindow(s))
   assert(resolveTask19(s,'brake'));assert(a.task19);s.tick+=49
   assert(brakeWindow(s));assert(resolveTask19(s,'brake'));assert(!a.task19)
  }
  if(c==='L'){
   place(s,a.task19);s.crouch=true;s.lamp=false
   const count=a.cures;assert(resolveTask19(s,'cut'));assert.equal(a.cures,count+1)
  }
  if(c==='P'){place(s,a.task19);assert(resolveTask19(s,'speaker'));assert(a.lure.until>s.tick)}
  assert(!a.task19)
 }
})
test('Each melee contact resolves once during the swing, switching before it cancels damage',()=>{
 for(let id of blades){
  for(let cancel of [false,true]){
   const s=fresh();supply(s,id);const e=enemy(s,0,1.29)
   e.life=80;let events=0
   assert(attack(s,noop).pending);assert.equal(e.life,80)
   if(cancel)equip(s,0)
   for(let i=1;i<18;i++){
    s.tick++;weaponTick(s,t=>{if(t==='stagger')events++})
    if(i<contactTick(id)-1)assert.equal(e.life,80)
   }
   assert.equal(events,cancel?0:1)
   if(!cancel)assert(Math.abs(s.pulse.touched-contactTick(id))<=1)
  }
 }
})
test('300 occluded attacks against door jamb, counter and vehicle plus a gun at a low sill',()=>{
 for(let [width,height,depth] of [[.134,2.15,.29],[2.22,1.817,.42],[3.02,1.87,1.16]]){
  resetGeometry()
  const block=new T.Mesh(new T.BoxGeometry(width,height,depth))
  const root=new T.Group();root.add(block)
  for(let n=0;n<100;n++){
   const s=fresh();supply(s,[4,8,9,11,12,13,14,15,16,17][n%10])
   const dx=width*.33*Math.sin(n*6.13)
   block.position.set(s.x+dx,s.y+height/2,s.z-1.03)
   resetGeometry();registerScenery(root)
   const e=enemy(s,0,depth>1?2.13:1.47);e.life=34
   attack(s,noop)
   for(let i=0;i<13;i++)weaponTick(s,noop)
   assert.equal(e.life,34)
  }
 }
 resetGeometry()
 const s=fresh();supply(s,8);enemy(s,0,4)
 const w=new T.Mesh(new T.BoxGeometry(1,.43,.121))
 w.position.set(s.x,s.y+.97,s.z-.34);registerScenery(w)
 assert(lockList(s).length)
 rememberCamera(s,()=>({inside:true,left:50}),{x:s.x,y:s.y+.98,z:s.z})
 assert.equal(lockList(s).length,0);resetGeometry()
})
test('All eight telegraphs reach contact on their own fixed tick',()=>{
 for(let [kind,ticks] of attackTicks.entries()){
  const s=trip()
  s.room.z=15
  const e=s.fields.G[0];s.fields.G=[e]
  Object.assign(e,{x:0,z:14.04,kind,awake:true,ai:'chase',face:Math.PI,reach:0})
  expeditionTick(s)
  for(let i=1;i<ticks;i++){
   s.tick++;patrol18(s,0,noop)
   assert.equal(warning(e,s.room),i/ticks)
   assert(!s.contact)
  }
  s.tick++;patrol18(s,0,noop);assert(s.contact)
 }
})
test('Store, reload and retrieve preserve wear and ammunition, including zero',()=>{
 const s=trip();supply(s,14);s.stock[14].ammo=0;s.stock[14].wear=11
 assert(!stow19(s,0));assert(stow19(s,14));assert.equal(s.loadout.selected,0)
 const b=hydrate(JSON.parse(JSON.stringify(s)));arm(b);kit19(b)
 assert(stow19(b,14,true));assert.equal(b.stock[14].ammo,0);assert.equal(b.stock[14].wear,11)
 assert(!stow19(b,14,true));assert(!stow19(b,999))
 const o=b.expedition18.items
 for(let k of ['armor','helmet','meal','radio','tool','bait','water','rag']){
  b.hp=38;o[k]=1;assert(use19(b,k));assert(!use19(b,k));assert.equal(o[k],0)
 }
 assert.equal(b.expedition18.plate,3)
 assert.match(bagPanel(b),/보관함/)
 for(let i=0;i<18;i++){b.inspectSlot=i;assert.doesNotMatch(gearLab(b),/undefined|NaN/)}
})
test('Point-of-view bearing and stereo pan agree on both sides of the survivor',()=>{
 for(const side of [-1,1]){
  const s=trip()
  s.room.z=15;s.yaw=0
  expeditionTick(s)
  const e=s.fields.G[0];s.fields.G=[e];e.x=side*2;e.z=15
  const audible=patrol18(s,0,noop).audible[0]
  assert.equal(Math.sign(audible.bearing),side)
  assert.equal(Math.sign(audible.pan),side)
 }
})
test('Only the last departure shows ending conditions and remaining opportunities',()=>{
 const s=trip();s.expedition18.record=ids18.slice(0,4)
 assert.doesNotMatch(sectorMenu(s,noop),/여수의 불빛/)
 s.expedition18.record.push(ids18[4])
 assert.match(sectorMenu(s,noop),/여수의 불빛/)
})
test('Cold store blocks movement and visibility before power, then releases the survivor',()=>{
 const s=trip(),a=s.expedition18,r=s.room
 const gate=()=>segmentLimit(r,{x:7,z:-8,y:1.3},{x:7,z:-11,y:1.3})
 place(s,{x:7,z:-8})
 assert(gate()<1)
 advance18('G',r,0,-3,.41,a)
 assert(r.z> -9);assert(!collect18(s,'rescue'))
 place(s,station18('G'));work18(s,'manual');s.tick+=90;expeditionTick(s)
 assert(gate()<1);follow(s,a.task19);assert(resolveTask19(s,'open'))
 assert.equal(gate(),1);follow(s,rescue18);assert(collect18(s,'rescue'))
})
test('Bolt recovery is single use, body armour applies before lethal damage',()=>{
 const s=trip()
 s.yaw=s.pitch=0
 const e=s.fields.G[0];e.x=0;e.z=18
 supply(s,17)
 const reserve=s.stock[17].spare
 assert.equal(attack(s,noop).count,1)
 const a=s.expedition18
 assert(a.bolt);place(s,a.bolt)
 assert(collect18(s,'bolt'));assert(!collect18(s,'bolt'));assert.equal(s.stock[17].spare,reserve+1)
 a.plate=1;s.hp=20;s.contact=1;damage(s,noop)
 assert.equal(s.hp,4);assert.equal(a.plate,0);assert.equal(s.contact,0)
})
test('2,160 order and supply combinations cannot collect the full arsenal from entrances',()=>{
 for(let i=0;i<3;i++){
  for(const order of orders(ids18)){
   const s=fresh();s.seed=i;newTrip(s)
   for(let c of order.slice(0,4)){
    arrive(s,c);s.room.z=17
    const item=action18(s)
    assert.equal(item[0],'collectWeapon')
    assert(collectWeapon(s,item[2]))
    assert(!action18(s));s.expedition18.record.push(c)
   }
   assert.equal(s.loadout.owned.length,5)
  }
 }
})
test('A displaced 18.6 save can resume next to the new wall without losing its inventory',()=>{
 for(let [c,x,z] of [['G',3.95,-11],['P',-3,9]]){
  const s=trip(c);supply(s,8);s.stock[8].ammo=0
  const a=s.expedition18;delete a.items;delete a.case19;delete a.cold19
  place(s,{x,z});assert(!inside18(c,x,z))
  relocate19(s);const b=hydrate(JSON.parse(JSON.stringify(s)))
  arm(b);kit19(b)
  assert(inside18(c,b.room.x,b.room.z));assert.equal(b.stock[8].ammo,0)
  assert.equal(b.loadout.selected,8)
  const at={...b.room};relocate19(b);assert.deepEqual(b.room,at)
  b.room.x=20;relocate19(b);assert(!inside18(c,b.room.x,b.room.z))
 }
})
test('Dolsan stay cable does not cast a solid wall underneath it',()=>{
 resetGeometry()
 const cable=new T.Mesh(new T.CylinderGeometry(.062,.062,12,8))
 cable.position.set(0,5.5,0);cable.rotation.z=-Math.PI/4
 registerScenery(cable)
 const ray=y=>segmentLimit(null,{x:0,y,z:1},{x:0,y,z:-1},.13)
 assert.equal(ray(1.17),1);assert(ray(5.5)<1)
 resetGeometry()
})
