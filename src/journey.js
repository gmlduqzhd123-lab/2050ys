import {weight} from './supplies18.js'
import {allowed} from './errands.js'
import {boardSeconds} from './crossing.js'
import {equipment,goods,skills,activeBuff,maxLife} from './satchel.js'
import {dodgeActive} from './exposure.js'
import {onboard} from './story.js'
// Simulation values are integral 30 Hz ticks. Timed chapters share the 20:50 departure.
import {actionTicks,sites,ids,targets,roads,center,dist,clamp,clock,routeTo,fresh,approach,surface,entryPoint,blocked} from './rules.js'
export const modes={
 story:['이야기',0,'시간 제한 없이 단서를 찾습니다. 위협이 느려지고 자동 회복합니다.'],
 saga:['항구 원정',2400,'40분간 여섯 외곽 구역에서 신호를 되찾고 세 동료와 승선하세요.'],
 normal:['생존',600,'세 사람 중 둘 이상과 등대에 도착하세요.'],
 hard:['악몽',420,'더 빠른 감염자와 부족한 보급품. 생존자의 위치가 바뀝니다.'],
 last:['마지막 밤',300,'폭우와 통제 구간을 지나세요. 90초 뒤 밀물이 들면 무리가 늘어납니다.'],
 free:['자유 탐험',0,'감염자와 제한 시간 없이 모든 구역을 둘러봅니다.']
}
export const places=['돌산대교','해상케이블카','오동도','여수엑스포역','엑스포해양공원','만성리해수욕장','낭만포차거리','여수수산시장','여수국가산업단지']
export const verses=['다리의 불빛이 모두 꺼진 날에도 아버지는 반대편에서 손전등을 흔들었다.','마지막 칸의 창문에 누군가 입김으로 하트를 그렸다.','섬까지 걷는 동안 동백꽃을 한 송이씩 세었다.','막차가 떠난 뒤, 보관함에 돌아오지 않은 짐이 남았다.','바다에 떠 있던 큰 원을 통해 내일을 볼 수 있다고 믿었다.','검은 돌이 구르며 내는 소리. 녹음기의 마지막 트랙이다.','먼저 온 사람이 바다 쪽 의자를 맡아 두기로 했다.','새벽 첫 손님에게 제일 좋은 것을 내주던 엄마의 목소리.','저 불빛이 별처럼 보인다고 말했던 밤이 있었다.']
export const names={B:'해진',D:'은호',E:'소라'}
export const memories={A:'등불을 들던 사람은 해가 지기 전에 돌아오겠다고 했다.',B:'기둥 아래서 발견한 사진 뒷면에 내일 날짜가 적혀 있다.',C:'날개를 뒤집자 아무도 쓰지 않던 샛길의 이름이 드러났다.',D:'꺼져 있던 스피커에서 내 발소리가 한 박자 늦게 흘러나왔다.',E:'등대가 창에 비친 순간, 승선 명단의 빈칸에 이름이 나타났다.',F:'모두의 발자국이 끊긴 자리에서 작은 배가 기다리고 있었다.'}
export const finales={B:'해진이 젖은 사진을 폈다. 사진 안에는 이제 우리도 보인다.',D:'은호가 테이프를 되감았다. 한 박자 늦던 발소리가 멎었다.',E:'소라가 승선부를 덮었다. 첫 장에서 사라졌던 내 이름이 돌아왔다.'}
export const enemyNames=['배회자','질주자','메아리 감염자','침수 감염자','정지 감염자','군집 감염자','중증 감염자','변이 감염자']
export const homeOf=(s,k)=>s.cast?.[k]||k
export const who=(s,k)=>names[homeOf(s,k)]
export const unlimited=s=>s.mode==='story'||s.mode==='free'
export const remaining=s=>unlimited(s)?Infinity:Math.max(0,(18000-s.tick)/30)
export function duration(v){let x=Math.max(0,Math.ceil(v));return isFinite(x)?String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0'):'∞'}
export const stamp=s=>clock(unlimited(s)?Math.min(s.tick,17999):s.tick)
export const distanceText=d=>Math.round(d)+' m'
export const safeField=(k)=>({...center(k),x:sites[k][0]+(k==='F'?9:11),z:sites[k][1]+7})
export const findBox=k=>({...center(k),x:sites[k][0]-7,z:sites[k][1]+8})
export const doorAt=entryPoint
export const journalSpot=i=>{let k='ADBECFDCB'[i];return {...center(k),k,x:sites[k][0]+(i>5?-10:5),z:sites[k][1]+(i>5?1:k==='F'?7:10)}}
export function setup(mode='normal',seed=0,chapter='A',weather='auto'){
 const s=equipment(fresh()),hard=['last','hard'].includes(mode)
 const duration=modes[mode][1],start=duration?18000-duration*30:0
 let shuffle=hard?['DEB','EBD'][seed%2]:'BDE'
 Object.assign(s,{mode,seed,chapter,begin:start,tick:start,team:[],hp:100,energy:100,charge:hard?45:100,kits:hard?0:1,cells:hard?0:1,
 evidence:[],grid:false,rewind:false,beacon:false,afterglow:0,loot:[],notes:[],friendTalk:[],events:[],room:null,hide:false,hurt:0,hop:0,noise:0,lookAt:null,
 weather:weather==='auto'?(mode==='last'?'storm':['mist','rain','sun'][seed%3]):weather,
 cast:{B:shuffle[0],D:shuffle[1],E:shuffle[2]},closed:hard?['AC','CE','AB','BC'][seed%4]:null,
 eventAt:30*(40+seed%33),eventId:seed%3})
 if(mode==='free'||chapter!=='A'){
 Object.assign(s,center(chapter),{area:chapter,started:true,z:sites[chapter][1]+9,seen:['A'],history:['A']})
 if(chapter==='F'&&mode!=='free')s.team=['D','E']
 }
 if(mode==='free'){s.enemies=[];s.seen=[];s.history=[]}
 else {
 for(let [i,e] of s.enemies.entries()){
 e.kind=[0,4,0,2,1,5,3,3,2][i]
 if(e.kind===5)for(let n of [-1,1]){let r=roads[i];s.enemies.push({...e,...r.point(r.L*.53+n*3.5,n*1.3),dir:e.dir,pack:n})}
 if(i===8)break
 }
 if(hard||mode==='saga')for(const [i,kind] of [[1,6],[3,7]])s.enemies.push({...s.enemies[i],...roads[i].point(roads[i].L*.4,-2.2),kind})
 if(hard)for(let i of [0,2,8])s.enemies.push({...s.enemies[i],...roads[i].point(roads[i].L*.68,-1),kind:1})
 }
 onboard(s)
 return s
}
export function restore(old){
 const base=setup(old.mode||'normal',old.seed||0,old.chapter||'A')
 Object.assign(base,old,{air29:undefined,hop:0,contact:0,hide:false})
 if(!base.room&&base.area==='F'&&!surface(base.x,base.z))Object.assign(base,targets.F)
 if(base.room?.trip<0)base.room.unit||=base.area
 if(base.area?.length===1&&sites[base.area]&&blocked(base.x,base.z)){
  const door=entryPoint(base.area)
  if(dist(door,base)<4)Object.assign(base,door,{z:door.z+.94})
 }
 if(base.room?.field&&!base.room.front&&!allowed(base.room.field,base.room.x,base.room.z))Object.assign(base.room,{x:0,z:8})
 for(const [c,crowd] of Object.entries(base.fields||{}))if(Array.isArray(crowd))for(const e of crowd){
  if(!base.room?.front&&!allowed(c,e.x,e.z)){e.x=e.start||0;e.z=-1.5}
 }
 for(let room=base.room;room;room=room.parent){
  if(!Number.isInteger(room.scan)||room.scan>45||room.scan<1)delete room.scan
  const f=room.formation
  const point=p=>p&&[p.x,p.z,p.t].every(Number.isFinite)&&Math.abs(p.x)<15&&Math.abs(p.z)<15
  if(f&&(!Array.isArray(f.people)||f.people.length>3||!Array.isArray(f.path)||!f.path.length||f.path.length>1400||!f.path.every(point)||!f.people.every(p=>!p||point(p)&&[p.pace,p.face,p.phase].every(Number.isFinite))))delete room.formation
 }
 base.exposure=null
 onboard(base)
 if(base.restored)base.grid=true
 if(!['B','D','E'].includes(base.deliveryPin))base.deliveryPin=null
 return base
}
export function routeInfo(s,dest){
 let path=routeTo(s,dest),d=0,p=s
 for(let id of path){let q=id===dest?targets[id]:center(id);d+=dist(p,q);p=q}
 return {path,d,eta:Math.ceil(d/2.25),safe:remaining(s)>=d/2.25+(dest==='F'?boardSeconds(s):0)}
}
// Optimistic travel floor prevents replacing a viable checkpoint with a doomed one.
export function viable(s){
 if(!s?.started||s.finish||s.contact||s.hp<=0)return false
 if(unlimited(s))return true
 const want=Math.max(0,(s.mode==='saga'?3:2)-s.team.length)
 const joinSeconds=Math.min(actionTicks('quiet'),actionTicks('radio'))/30
 function cost(p,ks,n){
 if(!n)return Math.max(0,dist(p,targets.F)-2.25)/4.3+boardSeconds(s)
 return Math.min(...ks.map(k=>Math.max(0,dist(p,targets[k])-2.25)/4.3+joinSeconds+cost(targets[k],ks.filter(x=>x!==k),n-1)))
 }
 return remaining(s)>=(s.mode==='saga'?(6-s.stamps.length)*13:0)+cost(s,[...'BDE'].filter(k=>!s.team.includes(k)),want)+3
}
export function rotate(s,list){
 if(!viable(s))return list
 let copy=JSON.parse(JSON.stringify(s));copy.trail=copy.trail.slice(0,36)
 return [copy,...list.filter(x=>x.area!==s.area&&viable(x))].slice(0,3)
}
export function hydrate(v){
 try{return validateSave(v)}catch{return null}
}
function validateSave(v){
 const pt=p=>p&&[p.x,p.z].every(Number.isFinite)
 if(!pt(v)||!Object.hasOwn(sites,v.area)&&!roads.some(r=>r.id===v.area)||!Number.isFinite(v.yaw)||!Number.isFinite(v.pitch))return null
 if(v.mode&&!Object.hasOwn(modes,v.mode)||v.chapter&&!Object.hasOwn(sites,v.chapter))return null
 for(const [field,list] of Object.entries(v.fields||{}))if(!/^[GKLPHJ]$/.test(field)||!Array.isArray(list)||!list.every(pt))return null
 if(v.room&&!pt(v.room)||v.enemies?.some(e=>!pt(e))||v.trail?.some(p=>!pt(p)))return null
 for(const k of ['events','killLog','friendTalk','notes','loot','evidence'])if(v[k]!=null&&!Array.isArray(v[k]))return null
 if(!v||v.version!==3||!Number.isInteger(v.tick)||v.tick<(v.mode==='saga'?-54000:0)||(!unlimited(v)&&v.tick>=18000)||v.finish||v.contact)return null
 if(!Array.isArray(v.enemies)||!Array.isArray(v.team)||!Array.isArray(v.history)||!Array.isArray(v.echoes)||!Array.isArray(v.seen)||!Array.isArray(v.trail)||!Array.isArray(v.spoken)||!Array.isArray(v.doors)||v.team.some(x=>!names[x])||v.enemies.some(e=>!roads.some(r=>r.id===e?.id))||!surface(v.x,v.z)&&!(v.area==='F'&&dist(v,center('F'))<=15.41)||v.mode&&!modes[v.mode])return null
 // v3 did not carry an inventory or annex ids. Reject invalid new fields before opening the bag.
 for(const k of ['gear','folio','discovered'])if(v[k]!==undefined&&(!Array.isArray(v[k])||v[k].some(id=>!Object.hasOwn(goods,id))))return null
 for(const [k,dict] of [['bag',goods],['skills',skills]])if(v[k]!==undefined&&(!v[k]||typeof v[k]!=='object'||Object.entries(v[k]).some(([key,n])=>!Object.hasOwn(dict,key)||!Number.isSafeInteger(n)||n<1)))return null
 if(v.errands&&Object.entries(v.errands).some(([k,n])=>!/^([GHJPLK])$/.test(k)||!Number.isInteger(n)||n<0||n>3))return null
 if(v.party&&Object.entries(v.party).some(([k,p])=>!names[k]||![p?.x,p?.y,p?.z,p?.travel,p?.face,p?.pace].every(Number.isFinite)))return null
 if(v.station!==undefined&&(!Number.isInteger(v.station)||v.station<0||v.station>2))return null
 if(v.lockers&&Object.entries(v.lockers).some(([k,box])=>!/^([A-FGHJPLK])$/.test(k)||!box||Object.entries(box).some(([id,n])=>!Object.hasOwn(goods,id)||!Number.isSafeInteger(n)||n<1)))return null
 if(v.quick&&!Object.hasOwn(goods,v.quick))return null
 if(v.room?.field&&!/^[GHJPLK]$/.test(v.room.field))return null
 if(v.room?.unit&&!/^([A-F][012]?|M|[GHJPLK][123]|C3)$/.test(v.room.unit))return null
 if(v.room?.unit?.length>1&&!v.room?.parent)return null
 if(v.links&&(!Array.isArray(v.links)||v.links.some(k=>!/^([GHJPLK]|C)3$/.test(k))))return null
 if(v.job&&!/^[GHJPLK]$/.test(v.job))return null
 const loaded=restore(v)
 if(loaded.rescueRun&&!loaded.callDone&&loaded.guideCall==null)loaded.guideCall=true
 return loaded
}
export function survival(s,pace,emit){
 if(s.hurt>0)s.hurt--
 if(s.hop>0)s.hop--
 if(s.noise>0)s.noise--
 if(s.mode==='free'){s.charge=s.energy=s.hp=100;return}
 if(s.lamp){
 s.charge=Math.max(0,s.charge-1/(s.gear?.includes('bulb')?84:42))
 if(!s.charge){s.lamp=false;emit('empty')}
 }
 if(pace>3&&!activeBuff(s,'stamina')){s.energy=Math.max(0,s.energy-(s.mode==='last'?.184:.115)*(1+Math.min(.34,Math.max(0,weight(s)-4)*.05))*(s.area==='C'&&s.y>9?1.36:1)*(s.skills?.stamina?.76:1)*(s.gear?.includes('coat')&&['rain','storm'].includes(s.weather)?.72:1));if(s.energy<.2)s.tired=true}
 else{s.energy=clamp(s.energy+(s.gear?.includes('heron')?.28:.19),0,100);if(s.energy>24)s.tired=false}
 if(s.mode==='story'&&!s.hurt)s.hp=Math.min(maxLife(s),s.hp+.1)
 if(s.mode!=='free'&&s.tick-s.begin>=s.eventAt&&!s.events.length){s.events.push(s.eventId);s.eventUntil=s.tick+540;emit('event',s.eventId)}
}
export function damage(s,emit){
 if(!s.contact||s.mode==='free')return
 const weakened=s.armGuard;s.armGuard=false
 if(dodgeActive(s)){s.contact=0;return}
 if(!s.hurt){
  const a=s.expedition18,guard=a?.plate>0
  if(guard){a.plate--;a.protected19=s.tick}
  s.hp=Math.max(0,s.hp-Math.round((guard?.45:1)*(weakened?.5:1)*(s.mode==='last'?65:s.mode==='hard'?53:36)));s.hurt=105;emit('hurt')}
 if(!s.hp&&s.gear?.includes('charm')&&!s.revived){s.revived=true;s.hp=30;emit('revived')}
 if(s.hp>0){s.contact=0;for(let e of s.enemies)e.reach=0}
}
export const clueAngles={A:'등불 아래 물웅덩이',B:'가운데 기둥의 발치',C:'거꾸로 된 날개',D:'물결 위의 흰 빛',E:'창에 들어온 붉은 형상',F:'난간 끝의 승선대'}
export function alignClue(s,k){
 const {d,visible,offset}=approach(s,k)
 return visible&&(offset<.26||d<.74)&&Math.abs(s.pitch+.11)<.34
}
export const boxIds='ABCDEF'
