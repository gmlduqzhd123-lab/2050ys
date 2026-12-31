import {attackTicks} from './gear19.js'
import {inside18,line18,advance18} from './district18.js'
import {targetPoint} from './target14.js'
import {clearStep} from './clearance.js'
import {indoorAlly} from './followRoom.js'
import {separated} from './shutters.js'
import {clearAcross} from './fieldSense.js'
import {allowed} from './errands.js'
import {angle,clamp,delta,dist,sight,targets,move} from './rules.js'
import {activeBuff,earn} from './satchel.js'
export const actionPlace=s=>s.room?.field||(!s.room?'port':'inside')
export const walker=s=>s.room?.field?{x:s.room.x,z:s.room.z,y:0,yaw:s.yaw}:s
export const population=s=>s.room?.field?(s.fields[s.room.field]||[]):s.room?[]:s.enemies
export const requiredTime=(s,e)=>Math.ceil((s.mode==='story'?18:30)*(s.skills.focus?.8:1)*(activeBuff(s,'lens')?.68:1)*(e.kind===7&&!s.gear.includes('research')?1.28:1)*(e.openUntil>s.tick?.63:1))
export function prepare(s){
 for(let e of population(s)){
  if(!e.uid)e.uid='y'+(++s.serial)
  e.life??=e.kind===6?2:1
  e.tempo??=.88+(Number(e.uid.slice(1))*37%23)*.011
 }
}
export function clearFrame(s,e){return !obstruction(s,e)}
export function obstruction(s,e,request=false){
 const p=walker(s)
 let dx=e.x-p.x,dz=e.z-p.z,d2=dx*dx+dz*dz
 function between(o,r){
  const t=((o.x-p.x)*dx+(o.z-p.z)*dz)/(d2||1)
  return t>.04&&t<.97&&(p.x+dx*t-o.x)**2+(p.z+dz*t-o.z)**2<r*r
 }
 if(s.room){
  for(let i=0;i<s.team.length;i++){
   const person=indoorAlly(s,i)
   if(person&&between(person,.3))return '동료가 가립니다'
  }
  if(s.room.front?!line18(s.room.field,p,e):separated(s.room,p,e)||!clearAcross(s.room.field,p,e,s.crouch||e.kind===3))return '지형에 가려졌습니다'
 }else{
  if(!sight(p,e,s.crouch?.98:1.5,e.awake===false?.68:1.19,.08))return '지형에 가려졌습니다'
  for(const k of 'BDE'){
   const t=targets[k],a=s.team.slice().reverse().indexOf(k)
   const ally=a<0?{x:t.x+1.27,z:t.z+.1}:s.party?.[k]||s.trail[(a+1)*10-1]
   if(ally&&between(ally,.31)){
    if(a<0)return '생존자가 앞에 있습니다'
    if(request&&!s.waiting&&s.party?.[k])s.party[k].yieldUntil=s.tick+22
    return s.waiting?'대기 중인 동료가 가립니다':'동료가 가립니다'
   }
  }
 }
 return population(s).some(o=>o!==e&&between(o,.28))?'다른 감염자에 가려졌습니다':''
}
export function subject(s,locked=null){
 if(s.room?.ride||!s.started||s.hop||s.hide||s.finish||s.mode==='free'||s.room&&!s.room.field)return null
 const p=walker(s)
 let best=Infinity,choice=null
 for(let e of population(s)){
  if(locked&&e.uid!==locked||e.life===0)continue
  const d=dist(e,p),yaw=Math.abs(delta(angle(e.x-p.x,e.z-p.z),p.yaw))
  if(d>13||Math.abs(Math.atan2(e.y-p.y-.32,Math.max(.85,d))-(s.pitch||0))>.69||yaw>(locked?.73:.53)||!clearFrame(s,e)||!targetPoint(s,p,e))continue
  let score=d+11*yaw
  if(score<best){best=score;choice=e}
 }
 return choice
}
export function beginExposure(s){
 prepare(s)
 if(!s.films)return '잔상 필름이 없습니다. 사진관이나 보급품을 확인하세요.'
 let e=subject(s)
 if(!e){
  const p=walker(s)
  let behind=population(s).filter(o=>dist(o,p)<=13&&Math.abs(delta(angle(o.x-p.x,o.z-p.z),p.yaw))<.43).sort((a,b)=>dist(a,p)-dist(b,p))[0]
  return behind&&obstruction(s,behind,true)||'감염자가 화면 가운데 가까이 보일 때 사용하세요.'
 }
 s.facing=s.yaw;s.exposure={uid:e.uid,held:0,need:requiredTime(s,e),rapid:e.openUntil>s.tick}
 return ''
}
export function shutter(s,emit){
 const a=s.exposure
 if(!a)return
 const e=subject(s,a.uid)
 if(!e||!s.films){
  const target=population(s).find(o=>o.uid===a.uid)
  const why=!target?'대상이 사라졌습니다':dist(walker(s),target)>13?'조금 더 가까이 가세요':obstruction(s,target,true)||'대상을 화면 중앙에 맞추세요'
  s.exposure=null;emit('lost',why);return
 }
 if(a.held===a.need-6)emit('focused',e)
 if(++a.held<a.need)return
 s.films--;s.exposure=null;s.noise=18;s.printAt=s.tick
 if(a.rapid){
  s.counters=(s.counters||0)+1;s.counterAt=s.tick
  s.energy=Math.min(100,s.energy+12)
 }
 damageEcho(s,e,1,emit,'print')
}
export function damageEcho(s,e,power,emit,method='wave'){
 e.lastEffect=method
 const list=population(s)
 if(!list.includes(e)||e.life<=0)return
 e.impact=s.tick;e.hitSide=Math.sin(angle(e.x-walker(s).x,e.z-walker(s).z)-e.face)<0?-1:1
 e.life=Math.max(0,e.life-power)
 if(e.life>0){
  e.awake=true;e.reach=0
  if(e.elite){
   const repeated=s.tick<(e.poiseUntil||0)
   e.poiseUntil=s.tick+54
   e.stun=s.tick+(repeated?2:8)
   if(!repeated){
    e.dodgeAt=e.stun+4
    e.dodgeSide=e.z<0?1:-1
    e.windup=e.dodgeAt
   }
   e.ai='chase';e.last=e.since=s.tick/30;e.tx=s.x;e.tz=s.z
  }else e.stun=Math.max(e.stun||0,s.tick+(e.trained&&method==='wave'?(e.kind===6?5:12):63))
  emit('stagger',e);return
 }
 list.splice(list.indexOf(e),1)
 if(s.loadout){
  s.streak=s.comboUntil>=s.tick?1+(s.streak||0):1;s.comboUntil=s.tick+105
  if(s.streak>1)earn(s,Math.min(15,(s.streak-1)*3))
  if(e.elite){s.wardenCleared=true;s.cells++;earn(s,40)}
 }
 s.killLog.push(e.uid);earn(s,e.kind>=6?38:24)
 s.faint=s.faint.filter(f=>s.tick-f.fell<110).slice(-5)
 s.faint.push({...e,pace:0,awake:true,reach:0,ai:'fallen',fell:s.tick,place:actionPlace(s)})
 emit('exposed',e)
}
// Resolve displacement in short, checked steps against the same floor and shutters.
export function waveSpace(s,e){
 if(e.elite||e.life<=0)return
 const p=walker(s),a=angle(e.x-p.x,e.z-p.z)
 const dx=Math.sin(a)*.092,dz=-Math.cos(a)*.092,start={x:e.x,z:e.z}
 for(let j=0;j<(e.kind===6?7:13);j++){
  const to={x:e.x+dx,z:e.z+dz}
  if(population(s).some(o=>o!==e&&dist(o,to)<.64))break
  if(s.room){
   if(s.room.front?!inside18(s.room.field,to.x,to.z):!allowed(s.room.field,to.x,to.z)||separated(s.room,e,to))break
   Object.assign(e,to)
  }else move(e,dx,dz,s.tick/30,true)
 }
 e.pushed={x:start.x-e.x,z:start.z-e.z};e.pushedAt=s.tick
 e.openUntil=s.tick+39
}
export function evasion(s,shove){
 if(!s.started||s.room&&!s.room.field||s.hide||s.hop||s.finish)return ''
 if(s.energy<(s.gear.includes('grip')?14:18)||(s.readyAt??-Infinity)>s.tick)return '잠시 숨을 고르세요.'
 const p=walker(s)
 if(shove){
  const enemies=population(s).filter(e=>dist(p,e)<2.46&&Math.abs(delta(angle(e.x-p.x,e.z-p.z),p.yaw))<1.22&&(s.room?.front?line18(s.room.field,p,e):s.room?!separated(s.room,p,e)&&clearAcross(s.room.field,p,e,false,true):sight(p,e)))
  if(!enemies.length)return '가까이 다가온 감염자가 없습니다.'
  for(const e of enemies){
   const a=angle(e.x-p.x,e.z-p.z)
   const start={x:e.x,z:e.z}
   e.reach=0;e.stun=s.tick+(e.kind===6?22:46);e.pace=0;e.awake=true
   for(let i=0;i<(e.kind===6?5:12);i++){
    const x=.114*Math.sin(a),z=-.114*Math.cos(a)
    if(s.room?.front){advance18(s.room.field,e,x,z)}else if(s.room){
     let nx=clamp(e.x+x,-10.45,10.45),nz=clamp(e.z+z,s.room.field==='G'?-10.96:-2.24,11.7)
     if(!allowed(s.room.field,nx,nz)||separated(s.room,e,{z:nz}))break
     e.x=nx;e.z=nz
    }else move(e,x,z,s.tick/30,true)
   }
   e.pushedAt=s.tick;e.pushed={x:start.x-e.x,z:start.z-e.z}
   e.braced=dist(e,start)<(e.kind===6?.49:1.21)
   if(e.braced){e.stun+=17;e.openUntil=e.stun;e.missUntil=s.tick+26}
  }
  s.shoveAt=s.tick
 }else{
  for(const e of population(s)){
   if(!(e.reach>=(s.room?.front?Math.ceil((attackTicks[e.kind]||20)*.57):s.room?10:.47))||dist(p,e)>1.78||separated(s.room,p,e))continue
   e.reach=0;e.stun=s.tick+26;e.openUntil=s.tick+36;e.missUntil=s.tick+26
   s.riposteAt=s.tick;s.saves=(s.saves||0)+1
  }
  s.dodgeAt=s.tick;s.dodgeYaw=s.yaw+(s.sideStep||1)*Math.PI*.5
 }
 s.energy-=s.gear.includes('grip')?14:18;s.readyAt=s.tick+(s.skills.agility?26:41)
 return null
}
export function combatTick(s,emit){
 prepare(s)
 if(s.exposure)shutter(s,emit)
 if(s.tick-(s.dodgeAt??-Infinity)<9&&!s.hide&&!s.hop){
  const a=s.dodgeYaw,x=.188*Math.sin(a),z=-.188*Math.cos(a)
  if(s.room?.front){advance18(s.room.field,s.room,x,z,.41,s.expedition18)}else if(s.room?.field){
   const nx=clamp(s.room.x+x,-10.45,10.45),nz=clamp(s.room.z+z,s.room.field==='G'?-10.96:-2.24,11.7)
   if(allowed(s.room.field,nx,nz)&&clearStep(s,nx,nz,0)&&!separated(s.room,s.room,{z:nz})){s.room.x=nx;s.room.z=nz}
  }else if(!s.room)move(s,x,z,s.tick/30)
 }
 if(s.faint.length)s.faint=s.faint.filter(e=>s.tick-e.fell<116)
}
export const dodgeActive=s=>s.tick-(s.dodgeAt??-Infinity)<12
export const actionMotion=(s,k,span)=>{let t=(s.tick-(s[k]??-Infinity))/span;return t>=0&&t<1?Math.sin(Math.PI*t):0}
export function training(s){
 s.started=true;s.drill=true;s.doorman=true;s.area='D';s.weather='sun';s.films=3
 Object.assign(s,{x:106,y:0,z:10,yaw:0,facing:0})
 s.enemies=[[-.1,0],[4,1],[-4,4]].map(([x,kind],j)=>({x:106+x,y:0,z:4-j,face:Math.PI,ai:'walk',id:'AD',area:'D',dir:1,kind,awake:true,local:j,suspicion:0,reach:0,pace:0,last:0,stun:s.tick+260}))
 prepare(s)
}
