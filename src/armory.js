import {materialAt23} from './clearance.js'
import {across22} from './crowd22.js'
import {melee,ranged,contactTick} from './gear19.js'
import {line18} from './district18.js'
import {interrupt32,tools18,spec,kitOrder,provision,stockUp,loadText,spend,tickMagazine,streetGear} from './supplies18.js'
import {reportSound,strikeZone,transferForce} from './combat17.js'
import {targetPoint,muzzleBlocked} from './target14.js'
import {angle,dist,delta,sites} from './rules.js'
import {population,walker,prepare,clearFrame,damageEcho,actionPlace,waveSpace} from './exposure.js'
import {segmentLimit} from './clearance.js'

const chargeTicks=(w,perk,mod)=>Math.ceil((perk==='fast'?Math.round(w.delay*.8):w.delay)*(mod==='speed'?.85:1))
export const chargeText=(w,perk,mod)=>Math.round(chargeTicks(w,perk,mod)*100/30)/100
export const weapons=[
 {name:'파동 장갑',tint:'#7df2d6',shape:'M3 12h4l3-9 4 18 3-9h4',range:9,delay:15,power:1,max:1,arc:.84,detail:'사거리 9m · 5m 안에서 명중하면 소음이 줄어듭니다.'},
 {name:'번개 구슬',tint:'#ffcf77',shape:'M14 2 4 14h7l-1 8L20 9h-7Z',range:15,delay:30,power:2,max:1,arc:.68,detail:'먼 거리의 감염자에게 피해 2를 주고 7초 동안 장비 위치를 밝힙니다.'},
 {name:'해일의 고리',tint:'#c6a6ff',shape:'M2 14q4-12 10 0t10 0M2 19q4-12 10 0t10 0M4 7q8-9 16 0',range:6,delay:39,power:1,max:4,arc:1.58,detail:'전방 최대 4명을 멈추고 남은 감염자를 밀어냅니다. 뒤쪽 적은 균형을 잃습니다.'},
 {name:'구조용 갈고리',tint:'#f69875',shape:'M12 6v10a5 5 0 1 0 10 0v-3l-4 4 M12 6a2 2 0 1 0 0-4a2 2 0 0 0 0 4 M7 9h10',range:3.6,delay:24,power:1,max:1,arc:1.04,detail:'가까운 적을 쳐서 균형을 무너뜨립니다. 종포 구조 작전에서 셔터를 조용히 엽니다.'}
 ,...tools18
]
export const emblem=w=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+w.shape+'"/></svg>'
export function arm(s){
 const old=s.loadout||{},owned=[0]
 for(let n=1;n<weapons.length;n++)if(Array.isArray(old.owned)&&old.owned.includes(n)&&(n<4||s.stock?.[n]))owned.push(n)
 s.loadout={owned,selected:owned.includes(old.selected)?old.selected:0,cooldown:Number.isInteger(old.cooldown)&&old.cooldown>0&&old.cooldown<40?old.cooldown:0}
 stockUp(s)
 delete s.pulse;delete s.swing19
 delete s.handPose
 s.recharge=Math.max(s.loadout.cooldown,[15,30,39,12,24,31].includes(s.recharge)?s.recharge:weapons[s.loadout.selected].delay)
 s.attunement=weapons.map((_,i)=>['fast','heart'].includes(s.attunement?.[i])?s.attunement[i]:'')
 s.streak=0;delete s.comboUntil
}
export function equip(s,n){
 if(!s.loadout.owned.includes(n))return false
 if(s.loadout.selected!==n){interrupt32(s);delete s.loading18;if(s.swing19&&!s.pulse?.hit)delete s.pulse;delete s.swing19}
 s.loadout.selected=n;s.exposure=null;s.handPose={age:0,loot:false}
 return true
}
export function pickups(s){
 if(s.mode==='free')return []
 if(s.expedition18&&s.room?.front)return s.expedition18.drops.filter(p=>!s.loadout.owned.includes(p.id)&&!s.expedition18.case19?.[p.id])
 if(s.room||s.hide||!s.loadout||!sites[s.area]||s.mode==='free')return []
 const [a,b,y]=sites[s.area]
 const spots=s.area==='D'&&s.trial?[[-1.75,5.74],[5.94,9.1]]:s.area==='F'?[[-1.6,11],[1.6,11]]:s.area==='D'?[[.3,6.2],[3.15,9.3]]:[[-1.85,s.area==='A'?8.1:6.6],[1.85,s.area==='A'?8.1:6.6]]
 if(s.area==='D'||s.area==='A'&&s.started||s.area==='F')spots.push(s.area==='D'?[2.3,7.1]:s.area==='F'?[4.3,8]:[4.9,7.2])
 return spots.map(([x,z],i)=>({id:i+1,x:x+a,z:z+b,y})).concat(s.started&&s.live18?(streetGear[s.area]||[]).map(([id,x,z])=>({id,x:x+a,z:z+b,y})):[]).filter(p=>!s.loadout.owned.includes(p.id))
}
export function nearby(s){
 const q=walker(s)
 const list=pickups(s).filter(p=>dist(p,q)<=2.12&&segmentLimit(s.room,{...q,y:q.y+1.3},{...p,y:p.y+.85})===1)
 const score=p=>dist(p,q)-.82*Math.cos(delta(angle(p.x-q.x,p.z-q.z),s.yaw))-(s.aimedDrop===p.id?.12:0)
 return list.sort((a,b)=>score(a)-score(b))
}
export function collectWeapon(s,id){
 const p=nearby(s).find(p=>p.id===id)
 if(!p)return false
 if(s.expedition18)s.expedition18.drops=s.expedition18.drops.filter(o=>o.id!==id)
 s.loadout.owned.push(id)
 provision(s,id);s.slots=kitOrder(s)
 const q=walker(s)
 equip(s,id)
 Object.assign(s.handPose,{loot:true,id,x:p.x,y:p.y+.91,z:p.z,turn:delta(angle(p.x-q.x,p.z-q.z),s.facing),distance:dist(q,p)})
 s.aimedDrop=null;return true
}
export function canAttack(s){
 return !!s.loadout&&!s.finish&&!s.hide&&!s.hop&&s.mode!=='free'&&!s.room?.ride&&(!s.room||!!s.room.field)
}
export function lockList(s){
 if(!canAttack(s))return []
 const w=weapons[s.loadout.selected],p=walker(s),hits=[]
 for(const e of population(s)){
  const d=dist(e,p)
  if(e.life===0||d>w.range||Math.abs(e.y-p.y)>3.2)continue
  const aim=targetPoint(s,p,e)
  if(!aim||aim.offset>(d<1.65?Math.max(1,w.arc):w.arc)||!clearFrame(s,e))continue
  hits.push({e,d,...aim,score:aim.offset*22+d*.38+(aim.marker?Math.abs(aim.marker.left-50)*.105:0)})
 }
 return hits.sort((a,b)=>a.score-b.score).slice(0,w.max)
}
export function weaponTick(s,emit=()=>{}){
 if(!s.loadout)return
 tickMagazine(s)
 s.aimedDrop=nearby(s)[0]?.id??null
 if(s.handPose&&++s.handPose.age>=18)delete s.handPose
 if(!s.started&&s.comboUntil!=null)s.comboUntil--
 if(s.loadout.cooldown>0)s.loadout.cooldown--
 if(s.pulse&&++s.pulse.age>=20)delete s.pulse
 if(s.swing19)sweep19(s,emit)
 if(!s.started){
  for(let f of s.faint)f.fell--
  for(let e of s.enemies)if(e.impact!=null)e.impact--
  s.faint=s.faint.filter(f=>s.tick-f.fell<116)
  if(s.lastHit!=null)s.lastHit--
 }
}
// A melee press starts the animation. Collision is sampled on subsequent fixed ticks.
export function attack(s,emit){
 if(!canAttack(s)||s.loadout.cooldown)return null
 prepare(s)
 const id=s.loadout.selected,w=weapons[id],targets=lockList(s),p=walker(s)
 if(ranged(id)&&muzzleBlocked(s,p)){
  s.pulse={age:0,id,points:[],blocked:true,hit:false,place:actionPlace(s)}
  s.recharge=s.loadout.cooldown=5;return {count:0,kills:0,blocked:true}
 }
 if(!spend(s,id))return null
 s.exposure=null;s.recharge=s.loadout.cooldown=chargeTicks(w,s.attunement[id],s.expedition18?.mods20?.[id])
 if(melee(id)){
  const h=p.y+(s.crouch?.97:1.25)
  const narrow=id===4&&[-1,1].some(side=>{
   const angle=s.yaw+side*.82
   const tip={x:p.x+Math.sin(angle)*1.38,y:h,z:p.z-Math.cos(angle)*1.38}
   return segmentLimit(s.room,{x:p.x,y:h,z:p.z},tip,.09)<1||s.room?.front&&!line18(s.room.field,p,tip,.07)
  })
  const lag=narrow?3:contactTick(id)
  s.swing19={id,lag,narrow,yaw:s.yaw,landed:[],place:actionPlace(s)}
  s.pulse={age:0,points:[],id,narrow,hit:false,place:actionPlace(s),windup:lag}
  return {pending:true,count:0,kills:0}
 }
 return resolve19(s,targets,emit)
}
function sweep19(s,emit){
 const a=s.swing19,f=s.pulse
 if(!f||!canAttack(s)||a.place!==actionPlace(s)||a.id!==s.loadout.selected){delete s.swing19;return}
 const t=f.age-a.lag,w=weapons[a.id]
 if(t< -1)return
 const p=walker(s),src={x:p.x,y:p.y+(s.crouch?.97:1.25),z:p.z}
 const arc=w.arc*(a.narrow?.26:a.id===11?.39:.92)
 const reach=a.narrow?Math.min(1.54,w.range):w.range
 let live=lockList(s).filter(q=>!a.landed.includes(q.e.uid))
 for(let i=0;i<=10;i++){
  const a0=a.yaw+arc*((t+1+i/10)/1.5-1)
  const tip={x:p.x+Math.sin(a0)*reach,y:src.y-.088,z:p.z-Math.cos(a0)*reach}
  const u=segmentLimit(s.room,src,tip,.068)
  const contact=live.filter(({e,d})=>{
   const along=Math.cos(a0)*(p.z-e.z)+Math.sin(a0)*(e.x-p.x)
   const side=Math.abs(Math.cos(a0)*(e.x-p.x)+Math.sin(a0)*(e.z-p.z))
   return along>0&&side<.355&&d<=u*reach+.035&&(!s.room?.front||across22(s.expedition18,p,e))
  }).sort((x,y)=>x.d-y.d).slice(0,w.max-a.landed.length)
  if(contact.length){
   for(const q of contact)a.landed.push(q.e.uid)
   resolve19(s,contact,emit,true)
   if(a.landed.length>=w.max){delete s.swing19;break}
   live=live.filter(q=>!a.landed.includes(q.e.uid))
  }
  if(u<1||s.room?.front&&!line18(s.room.field,p,tip,.07)){
   const wall={x:src.x+(tip.x-src.x)*u,y:src.y,z:src.z+(tip.z-src.z)*u}
   f.material=materialAt23(s.room,wall)||'metal';f.points.push(wall)
   f.blocked=true;f.rebound=f.age;f.windup=0
   emit('clang19',a.id);reportSound(s,w.sound,12);delete s.swing19;break
  }
 }
 if(t>=1&&s.swing19){
  if(!a.landed.length){reportSound(s,w.sound,10);f.whiff=true;emit('miss19',a.id)}
  f.windup=0;delete s.swing19
 }
}
function resolve19(s,targets,emit,contact=false){
 const id=s.loadout.selected,w=weapons[id],p=walker(s)
 const counter=s.riposteAt!=null&&s.tick-s.riposteAt<36&&s.counterSpent!==s.riposteAt&&targets.length>0
 if(counter)s.counterSpent=s.riposteAt
 if(!contact)s.exposure=null
 const points=targets.map(({at})=>at)
 let material
 if(!points.length){
  const origin={x:p.x,y:p.y+1.26,z:p.z},range=w.range*Math.cos(s.pitch)
  const end={x:p.x+Math.sin(s.yaw)*range,z:p.z-Math.cos(s.yaw)*range,y:origin.y+Math.sin(s.pitch)*w.range}
  let u=segmentLimit(s.room,origin,end)
  const floor=p.y+.02
  if(end.y<floor&&(origin.y-floor)/(origin.y-end.y)<u){u=(origin.y-floor)/(origin.y-end.y);material=!s.room&&['rain','storm'].includes(s.weather)?'water':'stone'}
  for(let key of ['x','y','z'])end[key]=origin[key]+(end[key]-origin[key])*u
  if(u<1)material??=materialAt23(s.room,end)||'stone'
  points.push(end)
 }
 const before=s.killLog.length
 const target=targets[0]?.e
 s.facing=target?angle(target.x-p.x,target.z-p.z):s.yaw
 if(contact){s.pulse.points.push(...points);s.pulse.windup=0;s.pulse.hit=true;s.pulse.touched=s.pulse.age}
 else s.pulse={age:0,points,id,hit:!!target,place:actionPlace(s),material}
 if((id===10||id===17)&&target&&s.expedition18){
  const q=points[0]
  s.expedition18.bolt={x:q.x,z:q.z,id,y:Math.max(.08,Math.min(2,q.y)),yaw:s.yaw}
 }
 if(target)s.pulse.at22=targets[0].at
 reportSound(s,s.expedition18?.mods20?.[id]==='quiet'?w.sound*.6:w.sound??(id===0?(targets[0]?.d<=5?5:10):[0,17,12,7][id]),[8,18,13,9,9,13,13,10,26,35,6,6,11,17,22,14,30,8][id])
 if(target&&s.attunement[id]==='heart')s.energy=Math.min(100,s.energy+5)
 if(id===1)s.revealUntil=Math.max(s.revealUntil||0,s.tick+210)
 s.pulse.counter=!!counter
 for(let {e,d,zone,cover,side} of targets){
  e.struck22=side||0
  e.zone=zone||strikeZone(s,p,e,d)
  if(e===target)s.pulse.zone=e.zone
  if(e.zone==='arm')e.numbUntil=s.tick+113
  if(id===2)transferForce(s,p,e,population(s),(u,v)=>segmentLimit(s.room,{...u,y:u.y+.88},{...v,y:v.y+.88},.08)===1)
  if(id===3){e.offBalance=s.tick;e.openUntil=s.tick+44;e.reach=0}
  if(e.zone==='leg'){e.limpUntil=s.tick+92;if(counter)e.stun=s.tick+48}
  if(contact&&e===target){s.chain20=s.until20>s.tick?(s.chain20||0)%3+1:1;s.until20=s.tick+47;if(s.chain20===3){e.stun=s.tick+32;e.reach=0;s.pulse.chain20=true}}
  const weak=id===1&&e.zone==='shoulder'&&e.openUntil>s.tick
  if(weak)s.pulse.weak=true
  if(id===4||id===12)e.reach=0
  if(id===7)e.stun=Math.max(e.stun||0,s.tick+78)
  if(id===2){e.stun=Math.max(e.stun||0,s.tick+31);e.reach=0}
  if(s.started&&s.mode!=='story'&&!s.drill&&e.kind===7&&e.life===1&&!e.shellSpent&&id===0&&!counter&&s.area!=='A'){
   e.shellSpent=true;e.life=2
  }
  damageEcho(s,e,(id===9?(d>6?1:Math.max(1,Math.round(w.power*cover))):w.power)+(e.zone==='head'?Math.max(1,w.power-1):0)+Number(weak)+(counter&&e===target?1:0),emit)
  if(id===2||id===6||id===13||id===17||id===9&&d<4)waveSpace(s,e)
 }
 return {count:targets.length,kills:s.killLog.length-before}
}

export function weaponPanel(s,interact='S'){
 if(!s.loadout||s.mode==='free')return ''
 const close=nearby(s),list=pickups(s),used=s.loadout.selected
 return '<section class="armory"><div class="rackHead"><strong>무기</strong><span>필름 소모 없음</span></div><div class="rack">'+[...new Set([...kitOrder(s),...list.map(p=>p.id)])].map((i,n)=>{
   const w=weapons[i],own=s.loadout.owned.includes(i),here=close.some(p=>p.id===i),sel=used===i,p=list.find(p=>p.id===i)
   const label=sel?loadText(s,i)||'장착 중':own?'교체':here?'줍고 장착':p?'바닥 장비 · '+Math.ceil(dist(walker(s),p))+' m':i===3?'광장 · 종포 · 등대':'광장과 거리에서 획득'
   return '<button class="slot" style="--tint:'+w.tint+'" '+(sel?'aria-pressed="true" ':'')+(own||here?'data-action="'+(own?'equip:':'pickup:')+i+'"':'disabled')+'><span class="glyph">'+emblem(w)+'</span><strong><kbd>'+(n<4&&own?n+1:'')+'</kbd> '+w.name+'</strong><small>'+w.range+' m · '+chargeText(w,s.attunement?.[i],s.expedition18?.mods20?.[i])+'초</small><em>'+label+'</em></button>'
 }).join('')+'</div><p>'+weapons[used].detail+'<span class="pcHint">　'+(kitOrder(s).slice(0,4).map((_,i)=>i+1).join('·'))+'으로 교체 · '+interact+'로 줍기</span></p></section>'
}
