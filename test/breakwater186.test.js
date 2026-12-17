import {actionText} from '../src/field16.js'
import {restoreKit} from '../src/kit14.js'
import {bagPanel} from '../src/panels.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import {setup,hydrate} from '../src/journey.js'
import {arm,attack,equip,collectWeapon,lockList,weaponTick,pickups} from '../src/armory.js'
import {prepareWave,strikeZone} from '../src/combat17.js'
import {spec,service,provision,weight,kitOrder} from '../src/supplies18.js'
import {ids18,advance18,inside18,line18,path18,station18,exit18,rescue18,base18} from '../src/district18.js'
import {arrive,newTrip,expeditionTick,patrol18,collect18,action18,work18} from '../src/campaign18.js'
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
test('Five aim zones at the same distance',()=>{
 const s=fresh()
 for(const [x,pitch,zone] of [[0,.13,'head'],[0,0,'shoulder'],[.25,-.08,'arm'],[0,-.12,'body'],[0,-.24,'leg']]){
  s.pitch=pitch
  assert.equal(strikeZone(s,s,enemy(s,x,4),4),zone)
 }
})
test('Crosshair beats nearer off-centre target, ammo spent once per shot',()=>{
 const s=fresh();supply(s,8)
 const center=enemy(s,0,5.8),side=enemy(s,1.25,2.7)
 assert.equal(lockList(s)[0].e,center)
 assert.equal(attack(s,noop).count,1);assert.equal(attack(s,noop),null)
 assert.equal(side.life,9);assert(center.life<9);assert.equal(s.stock[8].ammo,7)
})
test('Reload timing, cancelling, dry fire, wear, repair and spare parts',()=>{
 for(let id of [8,9,10]){
  const s=fresh();supply(s,id)
  const o=s.stock[id],w=spec(id)
  o.ammo=0;const spare=o.spare
  assert.equal(attack(s,noop),null);assert.equal(s.loading18.left,w.load)
  equip(s,0);assert(!s.loading18);equip(s,id)
  assert(service(s,id,'reload'))
  for(let n=1;n<w.load;n++)weaponTick(s)
  assert.equal(o.ammo,0);weaponTick(s)
  assert.equal(o.ammo,w.cap);assert.equal(o.spare,spare-w.cap)
  o.wear=0;assert.equal(attack(s,noop),null)
  assert(service(s,id,'repair'));assert.equal(o.wear,55)
  assert(service(s,id,'supply'));assert.equal(s.parts18,0)
  assert(!service(s,id,'supply'))
 }
})
test('Stun baton and bat respect attack limits, falloff changes shotgun damage',()=>{
 for(let id of [4,5,6,7,9]){
  const s=fresh();supply(s,id)
  for(let x of [0,.23,-.43,.67])enemy(s,x,1.9)
  const e=s.enemies[0],r=attack(s,noop)
  if(r.pending){
   assert.equal(e.life,9)
   for(let tick=0;tick<12;tick++)weaponTick(s,noop)
   assert.equal(s.enemies.filter(enemy=>enemy.life<9).length,spec(id).max)
  }else assert.equal(r.count,spec(id).max)
  if(id===7)assert(e.stun>=s.tick+78)
  if(id===9){
   const far=fresh();supply(far,9);const v=enemy(far,0,7.2);attack(far,noop)
   assert(e.life<v.life)
  }
 }
})
test('Saved empty ammo and broken tools stay empty, slots and weight preserved',()=>{
 const s=fresh()
 for(let i=4;i<11;i++)supply(s,i)
 s.slots=[8,10,4,7,1,0,2,6,9,5]
 s.stock[8].ammo=s.stock[5].wear=0
 arm(s)
 assert.equal(s.stock[8].ammo,0);assert.equal(s.stock[5].wear,0)
 assert.deepEqual(kitOrder(s),s.slots.filter(i=>s.loadout.owned.includes(i)));assert(weight(s)>4)
})
test('Wave setup is idempotent, tougher infected survive initial hit',()=>{
 const s=fresh(),e=enemy(s,0,3)
 e.kind=6;prepareWave(s);assert.equal(e.life,6);e.life=1
 prepareWave(s);assert.equal(e.life,1)
})
test('Every ordered district allows access to panel, rescue, loot and exit',()=>{
 for(let seed=0;seed<3;seed++){
  const s=fresh();newTrip(s);s.seed=seed
  for(const c of ids18){
   assert(arrive(s,c));const a=s.expedition18,r=s.room
   for(const p of [a.drops[0],a.crates[0],station18(c),rescue18,a.crates[1],exit18]){
    if(!p)continue
    for(let n=0;n<540&&Math.hypot(r.x-p.x,r.z-p.z)>1.75;n++){
     const q=path18(c,r,p),angle=Math.atan2(q.z-r.z,q.x-r.x)
     advance18(c,r,.16*Math.cos(angle),.16*Math.sin(angle),.41,s.expedition18)
     assert(inside18(c,r.x,r.z))
    }
    assert(Math.hypot(r.x-p.x,r.z-p.z)<1.81&&line18(c,r,p),c+' '+JSON.stringify(p))
    if(p===rescue18)a.aided=true
    if(p.z===-3)a.cleared=true
    if('used' in p)p.used=true
   }
   a.record.push(c);assert(!arrive(s,c))
  }
 }
})
test('Running and dodge cannot cross a stall or the boundary',()=>{
 const q={x:-8,z:18}
 advance18('G',q,0,-28)
 assert(q.z>=11.9);assert(!line18('G',q,{x:-8,z:1}))
 advance18('G',q,-30,0);assert(q.x>=-13.6)
})
test('Loot and rescue only pay once, reloading a trip preserves inventory',()=>{
 const s=fresh();newTrip(s);arrive(s,'G')
 const a=s.expedition18,r=s.room
 r.z=17;assert.equal(action18(s)[0],'collectWeapon')
 assert(collectWeapon(s,4));assert(!collectWeapon(s,4))
 Object.assign(r,rescue18);assert(!collect18(s,'rescue'))
 Object.assign(r,station18('G'));assert(work18(s,'cell'))
 Object.assign(r,rescue18);assert(collect18(s,'rescue'));assert(!collect18(s,'rescue'))
 const parts=s.parts18;Object.assign(r,{x:a.crates[0].x,z:17})
 assert(collect18(s,'loot'));assert(!collect18(s,'loot'));assert.equal(s.parts18,parts+2)
 const v=hydrate(JSON.parse(JSON.stringify(s)));assert(v)
 arm(v);assert.equal(v.loadout.selected,4);assert.deepEqual(v.expedition18.crew,['G'])
})
test('Manual generator cancels on leaving, completes at 90 ticks, cell and axe are mutually exclusive',()=>{
 for(let mode of ['manual','cell','axe']){
  const s=fresh();newTrip(s);arrive(s,'J');supply(s,5)
  const a=s.expedition18
  Object.assign(s.room,station18('J'));assert(work18(s,mode))
  if(mode==='manual'){
   Object.assign(s.room,base18);s.tick++;expeditionTick(s);assert(!a.busy)
   Object.assign(s.room,station18('J'));work18(s,mode);s.tick+=89;expeditionTick(s);assert(!a.cleared)
   s.tick++;expeditionTick(s)
  }
  assert(a.cleared);assert(!work18(s,'cell'))
  assert.equal(a.cells,mode==='cell'?0:1);assert.equal(s.stock[5].wear,mode==='axe'?90:100)
 }
})
test('Night and day patrols respect safe area, antidotes and safe rest',()=>{
 for(const mode of ['free','story','normal','hard','last']){
  const s=fresh(mode);newTrip(s);arrive(s,'P')
  assert.equal(s.fields.P.length,({free:0,story:3,normal:5,hard:7,last:8})[mode])
  if(mode==='free')assert.equal(pickups(s).length,0)
  const a=s.expedition18;a.infection=78;s.tick=90;const hp=s.hp
  expeditionTick(s);assert.equal(s.hp,hp);assert(!patrol18(s,4,noop).alert)
  assert(collect18(s,'cure'));assert.equal(a.infection,0)
  a.infection=65;s.room.z=13;expeditionTick(s);assert.equal(s.hp,hp-3)
  assert(!collect18(s,'rest'));s.room.z=21;assert(collect18(s,'rest'));assert.equal(a.infection,0)
 }
})
test('Restore uses campaign coordinates for the actor and every enemy across all six sectors',()=>{
 for(const c of ids18){
  const s=fresh();newTrip(s);arrive(s,c)
  for(const pos of [base18,rescue18,exit18,station18(c)]){
   Object.assign(s.room,pos)
   const q=hydrate(JSON.parse(JSON.stringify(s)))
   assert.deepEqual([q.room.x,q.room.z],[pos.x,pos.z])
   assert.deepEqual(q.fields[c].map(e=>[e.x,e.z]),s.fields[c].map(e=>[e.x,e.z]))
  }
 }
})
test('Dodge cannot tunnel through live generator, opened route removes it',()=>{
 const s=fresh();newTrip(s);arrive(s,'K')
 const p=station18('K');Object.assign(s.room,{x:p.x,z:p.z+2})
 advance18('K',s.room,0,-5,.41,s.expedition18)
 assert(s.room.z>p.z+.69)
 assert(work18(s,'cell'))
 advance18('K',s.room,0,-3,.41,s.expedition18)
 assert(s.room.z<p.z-1)
})
test('Inventory uses three companions in the port and six rescues on the expedition',()=>{
 const s=fresh()
 restoreKit(s);s.bagTab=2
 assert.match(bagPanel(s),/구조 0\/3<\/span>/)
 newTrip(s);arrive(s,'G')
 Object.assign(s.room,station18('G'));work18(s,'cell')
 Object.assign(s.room,rescue18)
 collect18(s,'rescue')
 for(let tab of [0,1,2,3,4]){
  s.bagTab=tab
  assert.match(bagPanel(s),/구조 1\/6<\/span>/)
 }
})
test('Touch pickup labels distinguish the hook from the axe and identify all seven new weapons',()=>{
 assert.equal(actionText('collectWeapon','구조용 갈고리 줍기'),'갈고리 줍기')
 for(const [i,word] of ['파이프','도끼','방망이','충격봉','권총','산탄총','석궁'].entries()){
  assert.equal(actionText('collectWeapon',spec(4+i).name+' 줍기'),word+' 줍기')
 }
})
