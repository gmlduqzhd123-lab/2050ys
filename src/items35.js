import {blocks35,supplies35,kits35,where35} from './street35.js'
import {arms24,owned24} from './arsenal24.js'
import {names25} from './scavenge25.js'
// 실제 거리 길의 아이템. 보급함 다섯 종류와 세워진 차, 쓰러진 감염자에게서 얻고
// 던지는 물건 세 가지는 땅에 자리를 만든다. 1초는 30틱이다.
const gap=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
export const throws35=['fire','flash','smoke']
export const remedies35=['med','aid','food','can','water','pain','scope','cell','lure']
export const zones35={
 fire:{name:'화염병',radius:2.3,last:200},
 flash:{name:'손 조명탄',radius:17,last:390},
 smoke:{name:'연막',radius:3.3,last:330}
}
// 보급함 종류. 공구 상자에는 언제나 수리 키트가 있다.
export const crates35={med:'의료 보급함',food:'식량 보급함',police:'경찰 보급함',tool:'공구 상자',rescue:'구조 보급함'}
const kinds={0:'food',2:'med',3:'police',5:'rescue',6:'food',8:'police',9:'med',11:'rescue',12:'food',14:'police',15:'rescue',17:'med',18:'police',20:'rescue',21:'food',23:'med',24:'food',26:'med',27:'med'}
export const box35=i=>kits35.includes(i)?'tool':kinds[i]||'med'
// 같은 종류 가운데 몇 번째 상자인지. 앞뒤로 이어진 상자는 내용이 서로 다르다.
const turn=i=>supplies35.reduce((n,q,j)=>n+(j!==i&&box35(j)===box35(i)&&q.s<supplies35[i].s?1:0),0)
const inside={
 med:[{med:2,aid:1},{med:2,pain:2}],
 food:[{water:2,can:1},{food:1,water:1,can:1}],
 police:[{armor:1,flash:1},{armor:1,smoke:1}],
 tool:[{repair:1,tools:1},{repair:1,fire:1},{repair:1,cell:1}],
 rescue:[{med:1,scope:1,flash:1},{med:1,lure:1,smoke:1},{med:1,aid:1,flash:1}]
}
// 무기가 놓인 자리. 새 게임마다 정해지는 수(luck35)로 자리끼리 돌아가며 바뀐다.
const racks=[
 {at:['box',[3,8,14,18]],slots:[12,3,10,13]},
 {at:['box',[1,5,11,20]],slots:[7,4,9,14]},
 {at:['car',[0,6,11,20]],slots:[6,8,11,5]}
]
export function rack35(d,kind,i){
 for(const {at,slots} of racks)if(at[0]===kind){
  const j=at[1].indexOf(i)
  if(j>=0)return slots[(j+(d.road33.luck35||0))%slots.length]
 }
}
// 길에 세워진 차 가운데 100m 넘게 떨어진 한 대는 뒤질 수 있다.
export const trunks35=[]
for(const q of blocks35.filter(q=>q.kind==='van'||q.kind==='bus').map(q=>({...q,...where35(q.x,q.z)})).sort((a,b)=>a.s-b.s))
 if(q.s<3990&&q.s>=(trunks35.at(-1)?.s??-1e3)+92)trunks35.push({x:q.x,z:q.z,w:q.w,h:q.h,yaw:q.yaw,s:q.s,kind:q.kind,height:q.height})
const cargo=[{water:2},{ammo:1,can:1},{flash:1,cell:1},{fire:1,tools:1},{},{pain:1,water:1},{smoke:1,med:1},{ammo:2},{armor:1},{food:1,can:1}]
export const alarmed35=(d,i)=>(i*7+(d.road33.luck35||0))%6===2&&rack35(d,'car',i)===undefined
// 차 옆면까지의 거리. 몸이 닿는 만큼 다가서야 뒤질 수 있다.
export function beside35(d,q){
 const c=Math.cos(q.yaw),s=Math.sin(q.yaw),dx=d.x-q.x,dz=d.z-q.z
 return Math.hypot(Math.max(0,Math.abs(dx*c+dz*s)-q.w),Math.max(0,Math.abs(dz*c-dx*s)-q.h))
}
export function trunk35(d){
 if(!d.road33?.map||d.seat>=0||d.road33.arrived)return -1
 let best=-1,near=1.05
 for(const [i,q] of trunks35.entries()){
  if(Math.abs(q.x-d.x)+Math.abs(q.z-d.z)>9||d.road33.cars35?.includes(i))continue
  const r=beside35(d,q);if(r<near){near=r;best=i}
 }
 return best
}

// 예비 탄약은 가진 총에만 들어간다.
const rounds={2:6,3:2,5:2,11:3,12:4,13:14,14:2}
function ammo(d,n){
 const list=owned24(d).filter(i=>arms24[i].cap)
 for(const i of list)d.kit.reserve[i]=Math.min(200,d.kit.reserve[i]+rounds[i]*n)
 return list.length?'탄약':''
}
export const pack35Limit=9
// 한 가지를 넣고 실제로 늘어난 만큼 이름을 돌려준다.
export function give35(d,key,n=1){
 if(key==='ammo')return ammo(d,n)
 const a=d.run24,f=d.field25,[bag,max]=key in d.items?[d.items,100]:['med','food','lure'].includes(key)?[a,5]:[f.pack,pack35Limit]
 const had=bag[key]||0,now=Math.min(max,had+n)
 if(now===had)return ''
 bag[key]=now
 return (names25[key]||key)+(now-had>1?' '+(now-had):'')
}
export function arm35(d,slot){
 const own=owned24(d)
 if(!own.includes(slot)){
  // 예전 기록은 갖고 있던 여섯 무기에 새로 찾은 것을 더한다.
  d.road33.own35=[...own,slot]
  const w=arms24[slot]
  if(w.cap){d.kit.clip[slot]=w.cap;d.kit.reserve[slot]=Math.max(d.kit.reserve[slot],rounds[slot]*2)}
  if(d.road33.condition)d.road33.condition[slot]=100
  return '새 무기 '+w.name
 }
 // 이미 가진 무기라면 탄약이나 새것 같은 상태로 바꿔 준다.
 const w=arms24[slot]
 if(w.cap)d.kit.reserve[slot]=Math.min(200,d.kit.reserve[slot]+rounds[slot]*2)
 if(d.road33.condition?.length>slot)d.road33.condition[slot]=100
 return w.name+(w.cap?' 탄약':' 새것으로 교체')
}
function unpack(d,goods,first=[]){
 const got=[...first]
 for(const [key,n] of Object.entries(goods)){const text=give35(d,key,n);if(text)got.push(text)}
 return got
}
export function openBox35(d,i){
 const kind=box35(i),list=inside[kind],slot=rack35(d,'box',i)
 const got=unpack(d,{...list[turn(i)%list.length],fuel:1,ammo:kind==='police'?3:1},slot===undefined?[]:[arm35(d,slot)])
 return crates35[kind]+' · '+(got.length>3?got.slice(0,3).join(' · ')+' 등':got.join(' · '))
}
// 차 뒤지기. 멈춰 서서 잠깐 뒤지고, 움직이거나 맞으면 끊긴다.
export const rummage35=d=>owned24(d).includes(7)&&d.road33.own35?13:24
export function search35(d,i){
 if(d.search35||i!==trunk35(d))return ''
 const q=trunks35[i]
 d.search35={i,at:d.clock}
 d.reach24={x:q.x,z:q.z,start:d.clock}
 return '차를 뒤지는 중'
}
function searching(d,moved){
 const w=d.search35
 if(!w||w.spot||w.scene)return ''
 if(moved||d.seat>=0||d.held35||d.run24?.hurt>=d.clock+30||trunk35(d)!==w.i||d.air29||d.jump25||d.road33.evade){delete d.search35;return ''}
 if(d.clock-w.at<rummage35(d))return ''
 delete d.search35
 const a=d.road33,i=w.i,slot=rack35(d,'car',i)
 ;(a.cars35??=[]).push(i)
 const got=unpack(d,slot===undefined?cargo[(i*3+(a.luck35||0))%cargo.length]:{},slot===undefined?[]:[arm35(d,slot)])
 const quiet=owned24(d).includes(7)&&!!a.own35
 if(alarmed35(d,i)&&!quiet){
  const {x,z}=trunks35[i]
  d.sound24={x,z,until:d.clock+170,radius:24,lure:true};d.alarm35={x,z,at:d.clock,until:d.clock+170}
  return (got.length?got.join(' · ')+' · ':'')+'차량 경보가 울립니다'
 }
 return got.length?got.join(' · ')+' 획득':'빈 차입니다'
}

// 쓰러진 감염자가 떨어뜨린 물건. 걸어서 지나가면 줍는다.
const spoils=['ammo','water','ammo','med','ammo','pain','can','ammo','flash','cell']
export function drop35(d,e,k){
 const a=d.road33
 if(!a.map||d.seat>=0)return
 const n=d.clock*3+k*7+Math.round(Math.abs(e.x)*5)
 if(n%4)return
 const list=a.drops35??=[]
 if(list.length>=6)list.shift()
 list.push({x:e.x,z:e.z,key:spoils[Math.floor(n/4)%spoils.length]})
}
function pick(d){
 const list=d.road33.drops35
 if(!list?.length||d.seat>=0)return ''
 for(const [i,q] of list.entries()){
  const r=gap(q,d)
  if(r>90){list.splice(i,1);return ''}
  if(r>1.15)continue
  const got=give35(d,q.key)
  if(!got)continue
  list.splice(i,1);d.found35=d.clock
  return got+' 주움'
 }
 return ''
}

// 던질 자리. 손에서 떠난 뒤 벽에 닿으면 그 앞에 떨어진다.
export function aim35(d,pitch,blocked){
 const far=clamp(7.4+pitch*13,2.4,13),n=Math.ceil(far/.25)
 let x=d.x,z=d.z,r=0
 for(let j=1;j<=n;j++){
  const u=j/n,q=far*u,nx=d.x+Math.sin(d.yaw)*q,nz=d.z-Math.cos(d.yaw)*q
  if(blocked(nx,nz,1.45*(1-u)+4*u*(1-u)*(.7+far*.09)))break
  x=nx;z=nz;r=q
 }
 return {x,z,r}
}
export function throw35(d,key,pitch,blocked){
 const p=d.field25?.pack
 if(!d.road33?.map||!throws35.includes(key)||d.seat>=0||d.field25.optic||d.air29||d.jump25||d.high29||d.road33.evade||d.toss35||d.ready>d.clock)return ''
 if(!(p?.[key]>0))return names25[key]+' 없음 · 보급함과 차를 뒤져 보세요'
 const {x,z,r}=aim35(d,pitch,blocked)
 p[key]--
 d.toss35={key,x:d.x,z:d.z,tx:x,tz:z,at:d.clock,span:Math.round(9+r*1.5)}
 d.ready=d.clock+20;delete d.search35
 if(d.kit)d.kit.reload=0
 return names25[key]+' 던지기'
}
function land(d){
 const q=d.toss35
 if(!q||d.clock-q.at<q.span)return ''
 delete d.toss35
 const list=d.areas35??=[]
 if(list.length>=4)list.shift()
 const last=zones35[q.key].last*(q.key==='fire'&&d.weather==='rain'?.6:1)
 list.push({key:q.key,x:q.tx,z:q.tz,at:d.clock,until:d.clock+Math.round(last)})
 d.sound24={x:q.tx,z:q.tz,until:d.clock+40,radius:q.key==='fire'?13:9}
 return ''
}
function burn(d){
 let msg=''
 for(const q of d.areas35||[]){
  if(q.key!=='fire'||q.until-d.clock<12)continue
  for(const e of d.foes)if(!e.down&&gap(e,q)<zones35.fire.radius&&(d.clock-q.at)%9===0){
   e.life=(e.life??(d.foes.indexOf(e)===2?4:3))-1
   e.burn35=e.hit=d.clock;e.zone='chest';e.stun=Math.max(e.stun||0,d.clock+5)
   if(e.life<=0){e.down=1;d.marker25=d.clock+7;d.kill25=true}
  }
  const a=d.run24
  if(d.seat<0&&a&&!d.air29&&!d.high29&&gap(d,q)<zones35.fire.radius-.35&&(d.clock-q.at)%14===0){
   a.health=Math.max(1,a.health-6);d.incoming25=Math.atan2(q.x-d.x,d.z-q.z);a.hurt=Math.max(a.hurt||0,d.clock+12)
   msg='불길 · 물러나세요 · 체력 '+a.health
  }
 }
 return msg
}
// 연막에 가리면 서로 보이지 않는다. 바로 앞에서는 가리지 못한다.
export function veiled35(d,e,p,range){
 if(range<1.5)return false
 for(const q of d.areas35||[]){
  if(q.key!=='smoke'||d.clock-q.at<8||q.until-d.clock<25)continue
  const dx=p.x-e.x,dz=p.z-e.z,t=clamp(((q.x-e.x)*dx+(q.z-e.z)*dz)/(range*range||1),0,1)
  if(Math.hypot(e.x+dx*t-q.x,e.z+dz*t-q.z)<zones35.smoke.radius-.4)return true
 }
 return false
}
// 손 조명탄의 빛은 소리처럼 감염자를 부른다.
export function beacon35(d,e){
 let best=null,near=zones35.flash.radius
 for(const q of d.areas35||[])if(q.key==='flash'&&q.until-d.clock>10&&gap(e,q)<near){near=gap(e,q);best={x:q.x,z:q.z,radius:zones35.flash.radius,lure:true,until:q.until}}
 return best
}
// 유인기나 경보가 울리는 동안 난 다른 소리는 그 소리를 지우지 않는다. 작은
// 소리는 묻히고, 더 큰 소리가 그치면 다시 울린다.
function echo(d){
 const now=d.sound24,old=d.echo35
 if(now?.lure&&now.until>d.clock){d.echo35={...now};return}
 if(!old)return
 if(old.until<=d.clock)delete d.echo35
 else if(!(now?.until>d.clock)||now.radius<=old.radius*.6)d.sound24={...old}
}
export function itemTick35(d,moved){
 echo(d)
 if(d.areas35){d.areas35=d.areas35.filter(q=>q.until>d.clock);if(!d.areas35.length)delete d.areas35}
 if(d.alarm35?.until<=d.clock)delete d.alarm35
 return searching(d,moved)||pick(d)||land(d)||burn(d)
}

// 새 게임은 장갑, 쇠파이프, 권총만 갖고 시작한다.
export function pack35New(d,luck=0){
 const many=arms24.length
 d.road33.own35=[0,1,2];d.road33.luck35=luck
 d.kit={slot:2,clip:Array(many).fill(0),reserve:Array(many).fill(0),reload:0}
 d.kit.clip[2]=arms24[2].cap;d.kit.reserve[2]=18
}
// 예전 기록은 갖고 있던 여섯 무기를 그대로 쓴다. 칸 수만 늘린다.
export function settleItems35(d){
 delete d.search35;delete d.areas35;delete d.alarm35;delete d.echo35
 if(d.toss35){const p=d.field25.pack,k=d.toss35.key;p[k]=Math.min(pack35Limit,(p[k]||0)+1);delete d.toss35}
 for(const e of d.foes)delete e.burn35
 if(!d.road33?.map||!d.kit)return
 for(const list of [d.kit.clip,d.kit.reserve])while(list.length<arms24.length)list.push(0)
 if(d.road33.condition)while(d.road33.condition.length<arms24.length)d.road33.condition.push(100)
}
export function validItems35(d){
 const a=d.road33,num=(n,l=-1e6,h=1e10)=>Number.isFinite(n)&&n>=l&&n<=h,list=(v,max,ok)=>v===undefined||Array.isArray(v)&&v.length<=max&&v.every(ok)
 const ids=(v,n)=>v===undefined||Array.isArray(v)&&new Set(v).size===v.length&&v.every(i=>Number.isInteger(i)&&i>=0&&i<n)
 const w=d.search35,t=d.toss35,s=d.alarm35,r=d.echo35
 if(!a?.map)return [w,t,s,r,d.areas35,a?.own35,a?.cars35,a?.drops35,a?.luck35,a?.quick35,a?.sky35,a?.spots35,a?.traps35,a?.scenes35].every(v=>v===undefined)
 return ids(a.own35,arms24.length)&&(a.own35===undefined||a.own35.includes(0)&&a.own35.includes(d.kit?.slot))&&
  (a.luck35===undefined||Number.isInteger(a.luck35)&&num(a.luck35,0,3))&&ids(a.cars35,trunks35.length)&&
  list(a.drops35,6,q=>q&&num(q.x)&&num(q.z)&&spoils.includes(q.key))&&
  (a.quick35===undefined||Array.isArray(a.quick35)&&a.quick35.length===2&&throws35.includes(a.quick35[0])&&remedies35.includes(a.quick35[1]))&&
  list(d.areas35,4,q=>q&&Object.hasOwn(zones35,q.key)&&num(q.x)&&num(q.z)&&num(q.at,0,d.clock)&&num(q.until,0))&&
  (w===undefined||w&&num(w.at,0,d.clock)&&(!!w.spot||!!w.scene||Number.isInteger(w.i)&&w.i>=0&&w.i<trunks35.length))&&
  (t===undefined||t&&throws35.includes(t.key)&&['x','z','tx','tz'].every(k=>num(t[k]))&&num(t.at,0,d.clock)&&num(t.span,1,60))&&
  (r===undefined||r&&r.lure===true&&num(r.x)&&num(r.z)&&num(r.radius,0,99)&&num(r.until,0))&&
  (s===undefined||s&&num(s.x)&&num(s.z)&&num(s.at,0,d.clock)&&num(s.until,0))
}

// 빠른 단추 두 개. 고른 것이 떨어지면 가진 것 가운데 다음 것을 보여 준다.
export function stock35(d,key){return ['med','food','lure'].includes(key)?d.run24?.[key]||0:d.field25?.pack[key]||0}
export function quick35(d,which){
 const all=which?remedies35:throws35,pick=d.road33?.quick35?.[which]??all[0]
 if(stock35(d,pick))return pick
 return all.find(k=>stock35(d,k)&&(!which||!['scope','cell','lure'].includes(k)))??all.find(k=>stock35(d,k))??pick
}
export function choose35(d,key){
 const which=throws35.includes(key)?0:remedies35.includes(key)?1:-1
 if(which<0)return ''
 const now=d.road33.quick35??=[throws35[0],remedies35[0]]
 now[which]=key
 return '빠른 단추 · '+names25[key]
}
// 지금 바꿔 고를 수 있는 물건과, 쓰면 체력이 오르는 물건.
export const spare35=(d,which)=>(which?remedies35:throws35).filter(k=>stock35(d,k))
export const heals35=['med','aid','food','can','water']
export function turn35(d,which){
 const all=spare35(d,which)
 if(all.length<2)return ''
 return choose35(d,all[(all.indexOf(quick35(d,which))+1)%all.length])
}
