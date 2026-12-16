import {angle,dist,delta,sites} from './rules.js'
import {population,walker,prepare,clearFrame,damageEcho,actionPlace} from './exposure.js'
import {segmentLimit} from './clearance.js'

export const weapons=[
 {name:'파동 장갑',tint:'#7df2d6',shape:'M3 12h4l3-9 4 18 3-9h4',range:9,delay:15,power:1,max:1,arc:.84,detail:'가까운 감염자 하나를 빠르게 타격합니다.'},
 {name:'번개 구슬',tint:'#ffcf77',shape:'M14 2 4 14h7l-1 8L20 9h-7Z',range:15,delay:30,power:2,max:1,arc:.68,detail:'멀리 있는 감염자나 중증 감염자를 한 번에 처치합니다.'},
 {name:'해일의 고리',tint:'#c6a6ff',shape:'M2 14q4-12 10 0t10 0M2 19q4-12 10 0t10 0M4 7q8-9 16 0',range:6,delay:39,power:1,max:4,arc:1.58,detail:'전방의 감염자를 최대 네 명까지 동시에 공격합니다.'}
]
export const emblem=w=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+w.shape+'"/></svg>'
export function arm(s){
 const old=s.loadout||{},owned=[0]
 for(let n of [1,2])if(Array.isArray(old.owned)&&old.owned.includes(n))owned.push(n)
 s.loadout={owned,selected:owned.includes(old.selected)?old.selected:0,cooldown:Number.isInteger(old.cooldown)&&old.cooldown>0&&old.cooldown<40?old.cooldown:0}
 delete s.pulse
}
export function equip(s,n){
 if(!s.loadout.owned.includes(n))return false
 s.loadout.selected=n;s.exposure=null
 return true
}
export function pickups(s){
 if(s.room||s.hide||!s.loadout||!sites[s.area]||s.mode==='free')return []
 const [a,b,y]=sites[s.area]
 const spots=s.area==='F'?[[-1.6,11],[1.6,11]]:s.area==='D'?[[.3,6.2],[3.15,9.3]]:[[-1.85,s.area==='A'?8.1:6.6],[1.85,s.area==='A'?8.1:6.6]]
 return spots.map(([x,z],i)=>({id:i+1,x:x+a,z:z+b,y})).filter(p=>!s.loadout.owned.includes(p.id))
}
export function nearby(s){
 return pickups(s).filter(p=>dist(p,s)<=2.12&&segmentLimit(null,{...s,y:s.y+1.3},{...p,y:p.y+.85})===1).sort((a,b)=>dist(a,s)-dist(b,s))
}
export function collectWeapon(s,id){
 if(!nearby(s).some(p=>p.id===id))return false
 s.loadout.owned.push(id)
 return equip(s,id)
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
  const offset=Math.abs(delta(angle(e.x-p.x,e.z-p.z),s.yaw))
  if(d>1.65&&offset>w.arc)continue
  if(!clearFrame(s,e)||segmentLimit(s.room,{x:p.x,y:p.y+(s.crouch?1.12:1.4),z:p.z},{x:e.x,y:e.y+1.18,z:e.z},.09)<1)continue
  hits.push({e,d,score:d+offset*5.25})
 }
 return hits.sort((a,b)=>a.score-b.score).slice(0,w.max)
}
export function weaponTick(s){
 if(!s.loadout)return
 if(s.loadout.cooldown>0)s.loadout.cooldown--
 if(s.pulse&&++s.pulse.age>=16)delete s.pulse
 if(!s.started){
  for(let f of s.faint)f.fell--
  s.faint=s.faint.filter(f=>s.tick-f.fell<116)
  if(s.lastHit!=null)s.lastHit--
 }
}
// Resolve on press, independently of film and camera shutter timing.
export function attack(s,emit){
 if(!canAttack(s)||s.loadout.cooldown)return null
 prepare(s)
 const id=s.loadout.selected,w=weapons[id],targets=lockList(s),p=walker(s)
 s.exposure=null;s.loadout.cooldown=w.delay
 const points=targets.map(({e})=>({x:e.x,y:e.y+1.15,z:e.z}))
 if(!points.length){
  const origin={x:p.x,y:p.y+1.26,z:p.z},range=w.range*Math.cos(s.pitch)
  const end={x:p.x+Math.sin(s.yaw)*range,z:p.z-Math.cos(s.yaw)*range,y:origin.y+Math.sin(s.pitch)*w.range}
  const u=segmentLimit(s.room,origin,end)
  for(let key of ['x','y','z'])end[key]=origin[key]+(end[key]-origin[key])*u
  points.push(end)
 }
 const before=s.killLog.length
 const target=targets[0]?.e
 s.facing=target?angle(target.x-p.x,target.z-p.z):s.yaw
 s.pulse={age:0,points,id,hit:!!target,place:actionPlace(s)}
 if(s.started)s.noise=12
 for(let {e} of targets)damageEcho(s,e,w.power,emit)
 return {count:targets.length,kills:s.killLog.length-before}
}

export function weaponPanel(s){
 if(!s.loadout||s.mode==='free')return ''
 const close=nearby(s),list=pickups(s),used=s.loadout.selected
 return '<section class="armory"><div class="rackHead"><strong>무기</strong><span>자동 충전 · 필름 소모 없음</span></div><div class="rack">'+weapons.map((w,i)=>{
   const own=s.loadout.owned.includes(i),here=close.some(p=>p.id===i),sel=used===i,p=list.find(p=>p.id===i)
   const label=sel?'장착 중':own?'교체':here?'줍고 장착':p?'바닥 장비 · '+Math.ceil(dist(s,p))+' m':'광장과 거리에서 획득'
   return '<button class="slot" style="--tint:'+w.tint+'" '+(sel?'aria-pressed="true" ':'')+(own||here?'data-action="'+(own?'equip:':'pickup:')+i+'"':'disabled')+'><span class="glyph">'+emblem(w)+'</span><strong><kbd>'+(i+1)+'</kbd> '+w.name+'</strong><small>'+w.range+' m · '+w.delay/30+'초</small><em>'+label+'</em></button>'
 }).join('')+'</div><p>'+weapons[used].detail+'　1·2·3으로 교체 · E로 줍기</p></section>'
}
