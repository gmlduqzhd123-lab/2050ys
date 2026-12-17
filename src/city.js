import {chaseRate,nearMiss,hitContact} from './combat17.js'
import {separated} from './shutters.js'
import {senseField,steer,clearAcross} from './fieldSense.js'
import {goalPost,ready,allowed} from './errands.js'
import {center,angle,dist,clamp,delta} from './rules.js'
import {venues,furnishings} from './story.js'
import {places} from './journey.js'
import {earn,activeBuff} from './satchel.js'
import {prepare} from './exposure.js'

import {detours} from './sideways.js'
// The six transfer points and the six journeys have stable save ids.
export const trips={
 G:['A',7,'얼음창고','새벽 경매실','경매 시간을 맞추면 첫 배의 좌표가 나타난다.','sole','catch','desk'],
 H:['B',3,'유실물 센터','역무실','막차 안내에 숨겨 둔 역장의 신호를 송출한다.','pack','stock','desk'],
 J:['C',1,'탑승 대기실','권상기 제어실','마지막 객차에 남은 일행의 목소리를 잇는다.','star','seat','tower'],
 P:['D',6,'포차 주방','해안 방송부스','끊겼던 야간 방송으로 잔교를 일찍 연다.','pass','dine','desk'],
 L:['E',2,'동백 온실','섬 등대 자료실','바닷새의 귀환 시각에서 조류를 읽는다.','heron','coffee','model'],
 K:['F',0,'교량 관리실','야간 관측소','교각의 신호등으로 귀항하는 배를 이끈다.','ticket','desk','tower']
}
export const districts=Object.keys(trips)
export const line=k=>districts.find(c=>trips[c][0]===k)
export const terminal=k=>{let p=center(k);p.x+=7;p.z+=4;return p}
export const town=c=>places[trips[c][1]]
export const levels={
 A:['물류 창고','야간 휴게실','stock','seat'],B:['다실','장기 투숙실','coffee','bed'],C:['필름 암실','작가의 공방','desk','model'],
 D:['횟집 주방','단체 예약실','catch','dine'],E:['보존 처리실','항해 연구실','model','desk'],F:['장비 창고','관제실','stock','tower']
}
export const interiors={...venues},layouts={...furnishings}
function floor(id,name,a,b,tag,color){
 const spread=(id.charCodeAt(0)+ +id[1])%3
 interiors[id]=[name,tag,'봉인된 '+name+'의 보관함을 열었다.',color]
 layouts[id]=[[a,-3.12,-2.77],[b,2.94,-2.94],[['stock','seat','desk'][spread],-3.14,1.72]]
}
for(const [k,[a,b,f,g]] of Object.entries(levels)){
 floor(k+'0',a,f,'stock',k==='C'?'미현상 필름':'보관함','#4e6453')
 floor(k+'1',b,g,'desk','개인 금고','#774336')
 interiors[k+'2']=[venues[k][0]+' 옥상','비상 물자','옥상에서 해안선을 바라본다.','#425868']
 layouts[k+'2']=[]
}
for(const [c,[home,i,a,b,desc,reward,f,g]] of Object.entries(trips)){
 floor(c+'1',a,f,g,'신호 전지','#265760')
 floor(c+'2',b,g,f,'주파수 기록','#804237')
}
for(const [id,p] of Object.entries(detours)){
 floor(id,p.name,p.look,id==='H3'?'bed':'desk','남겨진 가방','#275e60')
 if(!['J3','C3'].includes(id))layouts[id][1][2]=2.05
 if(id==='H3'){layouts[id][0][2]=-.92;layouts[id][1][2]=3.05}
}
export const fieldDoors=[{x:-9,z:4},{x:9,z:4}]
export function explore(s,c){
 const [home,trip]=trips[c]
 if(s.area!==home||s.room||!s.started)return false
 s.room={field:c,trip,x:0,z:8,origin:s.yaw}
 s.job=null;s.pin=null;s.yaw=s.facing=0;s.pitch=-.13;s.hide=false;s.crouch=false
 s.fields[c]??=s.mode==='free'?[]:[[-5,-1],[5,-1.5],[.6,-2]].slice(0,s.mode==='story'?1:s.mode==='saga'||s.mode==='hard'?3:2).map(([x,z],i)=>({
  x,z,y:0,start:x,area:c,kind:(districts.indexOf(c)+i*3)%8,face:Math.PI,ai:'walk',local:Math.abs(x)*3,reach:0,pace:0,awake:true,suspicion:0}))
 prepare(s);return true
}
export const required=(s,c)=>[1,2].filter(i=>!s.visits.includes(c+i))
export function objective(s){
 const c=s.room.field,need=required(s,c)
 if(s.stamps.includes(c))return {x:0,z:11,name:'귀환 표지'}
 if(!need.length||ready(s,c))return {x:0,z:0,name:'중앙 신호등'}
 return goalPost(s,c)
}
export function transmit(s,c){
 if(!trips[c]||s.room?.field!==c||(required(s,c).length&&!ready(s,c))||s.stamps.includes(c))return false
 s.stamps.push(c);earn(s,50)
 if(c==='P')s.early=true
 if(c==='L')s.beacon=true
 return true
}
// Keep queue order at a narrow door. Opposing actors prefer their own right.
export function separateCrowd(r,list,e,x,z){
 const radius=o=>e.kind===6||o.kind===6?.79:.65
 const free=(a,b)=>list.every(o=>o===e||Math.hypot(a-o.x,b-o.z)+1e-7>=Math.min(radius(o),Math.hypot(x-o.x,z-o.z)))
 if(free(e.x,e.z)){e.yielding=0;return}
 e.yielding=(e.yielding||0)+1
 const dx=e.x-x,dz=e.z-z
 for(const side of [1,-1]){
  const a=x-dz*side,b=z+dx*side
  if(free(a,b)&&allowed(r.field,a,b)&&!separated(r,{z},{z:b})){
   e.x=a;e.z=b;return
  }
 }
 e.x=x;e.z=z
}
export function fieldAI(s,pace,emit){
 let r=s.room,alert=0,pursuer=Infinity,near=99,which=null,audible=[]
 for(const e of s.fields[r.field]){
  e.patrol=(e.patrol??e.local)+1/30
  const d=dist(r,e)
  if(e.stun>s.tick||r.ride){e.pace=0;continue}
  if(d<near){near=d;which=e}
  const quiet=s.crouch||s.skills.quiet||activeBuff(s,'hush')
  const {sees:chasing,ray,search}=senseField(s,e,r,d,pace,quiet)
  if(d<9)audible.push({enemy:e,d,distance:d,muffled:!ray,bearing:delta(angle(e.x-r.x,e.z-r.z),s.yaw),priority:chasing?3:search?2:1,pan:Math.sin(angle(e.x-r.x,e.z-r.z)-s.yaw),strength:(1-d/11)*(ray?1:.36)})
  if(chasing&&e.ai!=='chase')emit('chase',e.kind)
  if(chasing){alert++;pursuer=Math.min(pursuer,d)}
  e.ai=chasing?'chase':search?'search':'walk'
  let target=chasing?r:search?{x:e.tx,z:e.tz}:{x:e.start+1.7*Math.sin(e.patrol*.64),z:-.3+1.33*Math.cos(e.patrol*.71)}
  const {x,z}=chasing||search?steer(r.field,e,{x:target.x,z:target.z},s.tick):target
  let a=angle(x-e.x,z-e.z)
  for(const other of s.fields[r.field]){
   if(other===e)continue
   const gap=dist(e,other)
   if(gap<.79)a+=Math.sign(delta(a,angle(other.x-e.x,other.z-e.z))||1)*(.79-gap)*1.8
  }
  if(e.kind===1&&chasing&&Math.abs(delta(a,e.face))>.9)a=e.face+Math.sign(delta(a,e.face))*.42
  e.face+=clamp(delta(a,e.face),-.19,.19)
  const speed=chasing?(e.kind===7?2.4+.44*Math.sin(e.local*.65):e.kind===1?2.61:e.kind===6?1:1.66):search?1.17:.51
  e.pace=(e.windup>s.tick||dist(target,e)<(chasing?.92:.11))?0:speed*e.tempo*chaseRate(e,s.tick)*(s.mode==='story'||activeBuff(s,'slow')?.55:1)
  const oldX=e.x,oldZ=e.z
  e.x+=Math.sin(a)*e.pace/30;e.z-=Math.cos(a)*e.pace/30
  if(e.z>1.04&&e.z<3.67)e.x=clamp(e.x,-6.66,6.66)
  if(separated(r,{z:oldZ},e))e.z=oldZ
  if(!allowed(r.field,e.x,e.z)){
   if(allowed(r.field,oldX,e.z))e.x=oldX
   else if(allowed(r.field,e.x,oldZ))e.z=oldZ
   else {e.x=oldX;e.z=oldZ}
  }
  separateCrowd(r,s.fields[r.field],e,oldX,oldZ)
  e.pace=30*Math.hypot(e.x-oldX,e.z-oldZ);e.local+=e.pace*3/30
  if(e.reach>7&&(!chasing||d>=1.38))nearMiss(e,s.tick)
  if(!(e.missUntil>s.tick)&&d<1.38&&!separated(r,r,e)&&chasing&&!s.hurt&&clearAcross(r.field,r,e,false,true)){
   if(!e.reach)emit('reach')
   if(++e.reach>16){hitContact(s,e);e.reach=0}
  }else e.reach=0
 }
 return {alert,pursuer,near,which,audible:audible.sort((a,b)=>b.priority-a.priority||a.distance-b.distance)}
}
