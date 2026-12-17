import {test} from 'node:test'
import assert from 'node:assert/strict'
import {move} from '../src/rules.js'
import {setup} from '../src/journey.js'
import {arm,attack,equip,pickups,collectWeapon,weaponTick} from '../src/armory.js'
import {restoreKit,swapSlots} from '../src/kit14.js'
import {startTrial,order,accompany,boardSeconds} from '../src/crossing.js'
import {gathering} from '../src/escort.js'
import {wind,nearMiss,heardRadius,transferForce} from '../src/combat17.js'
import {operation17,post17,near17,usePost17,operationTick17,reroute17,restorePrint17,report17,flooded17} from '../src/operation17.js'

function sortie(route){
 const s=setup('normal',1,'D')
 arm(s);restoreKit(s);startTrial(s)
 assert.ok(operation17(s,route))
 assert.equal(s.bag.power,1)
 assert.equal(boardSeconds(s),8)
 return s
}
function approach(s){
 const p=post17(s)
 Object.assign(s,{x:p.x,y:p.y,z:p.z+1,area:p.area})
 assert.ok(near17(s))
}
function range(id,life=6){
 const s=setup('normal',1,'A')
 arm(s);s.started=true;s.yaw=s.pitch=0
 s.loadout.owned=[0,1,2,3];equip(s,id)
 const e={x:s.x,z:s.z-3,y:s.y,life,kind:0,awake:true,area:'A',id:'AD',face:Math.PI}
 s.enemies=[e]
 return {s,e}
}
test('one input produces one immediate hit, each weapon has its own audible radius',()=>{
 for(const [id,radius] of [5,17,12,7].entries()){
  const {s,e}=range(id)
  assert.equal(attack(s,()=>{}).count,1)
  assert.equal(e.impact,s.tick);assert.equal(s.pulse.age,0)
  assert.equal(heardRadius(s),radius)
  const hp=e.life
  assert.equal(attack(s,()=>{}),null);assert.equal(e.life,hp)
  equip(s,0);assert.equal(attack(s,()=>{}),null)
  for(let n=0;n<2;n++)weaponTick(s)
  assert.equal(wind(s.pulse.age),1)
  s.tick+=20;assert.equal(heardRadius(s),13)
 }
})
test('an ally in front blocks every attack and no-hit pulses still play',()=>{
 for(const id of [0,1,2,3]){
  const {s,e}=range(id)
  s.party={B:{x:s.x,z:s.z-1.5,y:s.y}};s.team=['B']
  assert.equal(attack(s,()=>{}).count,0)
  assert.equal(e.life,6);assert.equal(s.pulse.hit,false)
 }
})
test('hook interrupts reach, leg strikes slow, a missed swing exposes the shoulder to an orb',()=>{
 const {s,e}=range(3)
 e.reach=.8;s.pitch=-.34;attack(s,()=>{})
 assert.equal(e.reach,0);assert.equal(e.zone,'leg')
 assert.ok(e.limpUntil>s.tick&&e.openUntil>s.tick)
 for(let t=0;t<24;t++){s.tick++;weaponTick(s)}
 nearMiss(e,s.tick);assert.ok(e.missUntil>s.tick)
 s.pitch=0;equip(s,1);attack(s,()=>{})
 assert.equal(s.pulse.weak,true);assert.equal(e.life,2)
})
test('secondary stagger transfers to the closest clear neighbour without damage or wall penetration',()=>{
 const {s,e}=range(2),b={...e,z:e.z-1},c={...e,z:e.z-1.18}
 transferForce(s,s,e,[e,b,c],()=>false)
 assert.equal(b.stun,undefined)
 transferForce(s,s,e,[e,b,c],()=>true)
 assert.ok(b.stun>s.tick);assert.equal(c.stun,undefined);assert.equal(b.life,6)
})
test('existing slot order survives collecting a fourth weapon and a round trip through save data',()=>{
 const s=sortie('shop')
 s.loadout.owned=[0,1,2];restoreKit(s)
 assert.ok(swapSlots(s,0,1))
 const p=pickups(s).find(p=>p.id===3)
 s.x=p.x;s.z=p.z+1
 assert.ok(collectWeapon(s,3));assert.equal(collectWeapon(s,3),false)
 assert.equal(s.handPose.y,p.y+.91)
 const copy=JSON.parse(JSON.stringify(s));arm(copy);restoreKit(copy)
 assert.deepEqual(copy.slots,[1,0,2,3]);assert.equal(copy.loadout.selected,3)
 approach(copy);assert.ok(usePost17(copy,'hook'))
 assert.equal(copy.bag.power,1);assert.equal(copy.room.unit,'D0');assert.ok(copy.room.secret)
 assert.equal(reroute17(copy,'pier'),false)
})
test('cell is consumed once, manual fallback can be interrupted and restarted at either post',()=>{
 for(const path of ['pier','museum']){
  const s=sortie(path);approach(s)
  assert.ok(usePost17(s,'cell'));assert.equal(s.op17.stage,1)
  assert.equal(!!s.op17.survivor,path==='museum')
  approach(s);assert.equal(usePost17(s,'cell'),'')
  assert.ok(usePost17(s,'manual'));s.x-=5;s.tick++
  assert.match(operationTick17(s),/중단/)
  assert.equal(s.op17.stage,1);approach(s);usePost17(s,'manual')
  s.tick+=119;assert.equal(operationTick17(s),'')
  s.tick++;assert.ok(operationTick17(s));assert.equal(s.op17.stage,2)
  assert.equal(post17(s),null);assert.ok(s.callDone)
  assert.equal(s.op17.saved,4);assert.match(report17(s),/송신 완료/)
 }
})
test('photo shows the tide window and reduces manual time while preserving reserve power',()=>{
 const s=sortie('museum')
 assert.ok(reroute17(s,'pier'));approach(s)
 assert.equal(flooded17(s),true);s.tick+=360;assert.equal(flooded17(s),false)
 s.tick+=180;assert.equal(flooded17(s),true)
 assert.ok(restorePrint17(s));assert.equal(restorePrint17(s),'')
 assert.ok(usePost17(s,'manual'));assert.equal(reroute17(s,'museum'),false)
 s.tick+=30;assert.ok(operationTick17(s));assert.equal(s.op17.saved,3)
 approach(s);assert.equal(usePost17(s,'orb'),'')
 s.loadout.owned.push(1);assert.ok(usePost17(s,'orb'))
 assert.equal(heardRadius(s),17);assert.equal(s.bag.power,1)
 assert.equal(s.op17.saved,7);assert.match(report17(s),/사진 복원 완료/)
})
test('companions can regroup at the lighthouse railing after being told to wait',()=>{
 const s=sortie('shop')
 Object.assign(s,{area:'F',x:237.79,z:3.15,y:0,facing:1.14,trail:[]})
 s.party={B:{x:234.42,z:-3.51,y:0},E:{x:234.77,z:1.16,y:0}}
 order(s);accompany(s);assert.ok(gathering(s)>6)
 order(s)
 for(let i=0;i<120;i++){s.tick++;accompany(s)}
 assert.ok(gathering(s)<=6)
})
test('a running player cannot cross an active receiver and can back away',()=>{
 const s=sortie('pier');approach(s)
 const p=post17(s);s.z=p.z-1
 move(s,0,3,s.tick/30)
 assert.ok(p.z-s.z>=.739&&near17(s))
 move(s,0,-.35,s.tick/30)
 assert.ok(p.z-s.z>1)
})
