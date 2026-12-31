import {bodyClearance} from './clearance.js'
import {followRoom} from './followRoom.js'
import {blocked,sight,surface,dist,clamp,angle,targets} from './rules.js'
import {follow,dispatch} from './escort.js'
import {signal} from './listening.js'
import {acquire,earn} from './satchel.js'

// World positions are integrated at 30 Hz. Rendering and line-of-sight use the same bodies.
export function escortGoal(s,index){
 const sign=index%2?-1:1, side=Math.max(1.26,1.8-index*.19)
 const away=1.22+index*.81,x=Math.sin(s.facing),z=-Math.cos(s.facing)
 const foot=s.trail[Math.min(s.trail.length-1,6+index*5)]
 const base=foot&&dist(foot,s)>.54&&dist(foot,s)<6?foot:{x:s.x-away*x,z:s.z-away*z,y:s.y}
 const narrow=Math.abs(s.y-base.y)>.12||s.area==='C'&&Math.abs(s.z+86)<9
 for(const step of narrow?[.12,0,.34,-.34]:[side,.96,-side,.44,0]){
  const q={x:base.x-z*sign*step,z:base.z+x*sign*step}
  const ground=surface(q.x,q.z)
  if(!ground||blocked(q.x,q.z,.31)||bodyClearance(null,q.x,q.z,ground.y,false,.29))continue
  q.y=ground.y
  if(Math.abs(q.y-base.y)<.73&&sight(base,q,.76,.76,.25))return q
 }
 return foot||{x:s.x,y:s.y,z:s.z}
}
export function order(s){
 if(!s.team.length||s.room?.ride||s.hide||s.finish)return ''
 s.waiting=!s.waiting
 return s.waiting?'여기서 기다려요. 다시 부르면 따라옵니다.':'같이 가요. 동료가 따라옵니다.'
}
export function accompany(s){
 const leaving=followRoom(s)
 if(!s.team.length||s.room)return
 const group=s.party??={}
 for(let i=0;i<s.team.length;i++){
  const k=s.team[s.team.length-1-i],p=group[k]
  if(p&&s.waiting){p.pace=0;continue}
  const q=escortGoal(s,i)
  if(!p||leaving&&dist(p,s)>4){group[k]={...q,face:s.facing,pace:0,travel:0,phase:0};continue}
  const courier=s.exitPath==='film'&&!s.listReady&&k===(s.runner||s.team.at(-1))
  let lane=null
  if(!courier&&p.yieldUntil>s.tick){
   const side=(p.x-s.x)*Math.cos(s.yaw)+(p.z-s.z)*Math.sin(s.yaw)>=0?1:-1
   for(const n of [side,-side]){
    const x=p.x+n*Math.cos(s.yaw)*.87,z=p.z+n*Math.sin(s.yaw)*.87,h=surface(x,z)
    if(h&&!blocked(x,z,.34)&&Math.abs(h.y-p.y)<.35&&sight(p,{x,z,y:h.y},.8,.8,.26)){
     lane={x,z,y:h.y};break
    }
   }
   if(Math.abs((p.x-s.x)*Math.cos(s.yaw)+(p.z-s.z)*Math.sin(s.yaw))>.78){p.yieldUntil=0;lane=null}
  }
  follow(p,courier?dispatch:lane||q,s,i)
 }
}
export function cameraBlocked(cam,dir,ally){
 const dx=ally.x-cam.x,dz=ally.z-cam.z
 const depth=dx*dir.x+dz*dir.z,side=Math.abs(dx*dir.z-dz*dir.x)
 return Math.hypot(dx,dz)<1.09||depth>0&&depth<2.35&&side<.44+depth*.13
}
export function startTrial(s){
 Object.assign(s,{trial:true,tick:15300,begin:15300,team:['B','E'],pin:'F',films:2,
  weather:'rain',seen:['A','B','E'],history:['A','B','E'],special:true,party:{},eventId:1,eventAt:1380})
 s.enemies=s.enemies.filter(e=>['DE','DF','EF'].includes(e.id))
 const source=s.enemies[0]
 for(const [x,z,kind,face,stun] of [[109.5,6.3,0,-1,74],[119.7,1.4,4,-1.4,0],[150.5,1.2,3,-1.3,0],[217,-1.6,1,-1.3,0]]){
  const e={...source,x,y:0,z,area:x<126?'D':'DF',id:'DF',kind,face,local:x/9,stun:15300+stun,awake:kind!==3&&kind!==4,life:1}
  delete e.uid;delete e.tempo;s.enemies.push(e)
 }
 s.yaw=s.facing=angle(3.5,-2.7)
 accompany(s)
}
export const switchBox={x:113.7,y:0,z:-3.5}
export function opportunity(s){
 return !s.exitPath&&s.area==='D'&&!s.room&&s.started&&s.team.length&&!s.drill&&dist(s,switchBox)<2.5
}
export function routeChoice(s,how,e){
 if(s.exitPath||s.area!=='D'||!s.team.length||s.room||s.drill||s.mode==='free')return ''
 if(how==='film'){
  if(!e||dist(e,{x:111,z:1})>12||s.waiting)return ''
  s.runner=s.team.at(-1);s.passage=true
  if(!s.doors.includes('D'))s.doors.push('D')
 }else if(how==='dark'){
  if(!opportunity(s)||!s.crouch)return ''
  s.lamp=false;s.noise=0;s.buff.hush=Math.max(s.buff.hush??s.tick,s.tick+780)
  if(!acquire(s,'paper'))s.paperCache=true
 }else if(how==='sound'){
  if(signal(s).state!=='playing'||dist(s.recorder,targets.D)>18)return ''
  s.lureUntil=s.tick+360;s.buff.stamina=Math.max(s.buff.stamina??s.tick,s.tick+420)
 }else return ''
 s.exitPath=how;s.pathAt=s.tick;earn(s,15)
 return how==='film'?'동료가 횟집 후문으로 갑니다. 도착하면 명단을 받습니다':
 how==='sound'?'해안길이 열렸습니다. 14초 동안 기력 소모 없음':
 '주방 소등 · 26초간 발소리 감소 · '+(s.paperCache?'인화지는 스위치 옆에 보관':'인화지 획득 · 스위치를 다시 조사해 비밀 통로 찾기')
}
export function crossingTick(s){
 if(s.trial&&!s.op17&&s.area==='DF'&&!s.siren&&!s.exitPath&&s.x>128){
  s.siren=true
  for(const e of s.enemies)if(e.id==='DF'&&dist(s,e)<39){
   e.awake=true;e.ai='search';e.last=s.tick/30;e.tx=s.x;e.tz=s.z;e.suspicion=.52
  }
  return '잔교 경보 · 승선 전 안전 확인 3초 추가. 녹음기로 추격을 끊으세요.'
 }
 if(s.exitPath==='film'&&!s.listReady&&!s.waiting&&s.tick-s.pathAt>=120&&dist(s.party?.[s.runner||s.team.at(-1)]||s,dispatch)<.65&&s.party?.[s.runner||s.team.at(-1)]){
  s.listReady=true;return '동료가 명단을 보냈습니다. 등대에서 바로 승선할 수 있습니다.'
 }
 if(!s.exitPath&&s.recorder)return routeChoice(s,'sound')
 return ''
}
export const checked=(s,classic=false)=>!!s.listReady||!!s.checkedIn&&!classic
export const boardSeconds=(s,classic=false)=>(checked(s,classic)?0:s.siren?6:3)+(s.gear?.includes('ticket')?3:5)-(s.team.length===3?1:0)
export function confirmBoarding(s,act,classic=false){
 if(act.type!=='board'||act.elapsed!==(s.siren?180:90)||checked(s,classic)||classic)return false
 s.checkedIn=true;return true
}
export const retreatText=(s,classic=false)=>(checked(s,classic)?'명단 확인 완료 · ':'')+'추격 중입니다. 난간 끝으로 빠져 거리를 벌린 뒤 다시 승선하세요.'
export function pathHint(s){
 const until=Math.max(1,Math.ceil((s.pathAt+120-s.tick)/30),Math.ceil(dist(s.party?.[s.runner||s.team.at(-1)]||s,dispatch)/5.5))
 return s.waiting?'동료 대기 중 · 다시 불러 주세요':s.exitPath==='film'?s.listReady?'명단 확보 · 바로 승선 가능':'후문을 여는 중 · '+until+'초':
 s.exitPath==='dark'?s.hiddenWalk?'조명을 끄고 걷기 · 달리면 들킵니다':'주방 소등 · 스위치에서 인화지 사용 가능':s.exitPath==='sound'?'유인 성공 · 잔교로 이동':'잔상 필름으로 처치 / 녹음기 유인 / 횟집 창가에서 소등'
}
