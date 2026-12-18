import {inside18,line18,path18,advance18,exit18,rescue18,station18} from './district18.js'
import {across22} from './crowd22.js'
const distance=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
export const ropeStart={x:12.45,z:-10},ropeEnd={x:12.45,z:-18.9}
const paths={pier:{x:11.8,z:-21.6},rear:{x:-11.5,z:-21.6}}
export const routeName={pier:'하역장',rear:'뒷문',center:'매대 통로'}
export const exitPoint=a=>a.aided&&a.c==='G'&&paths[a.route22]||exit18
export const exitName=a=>exitPoint(a)===exit18?'탈출 표지':routeName[a.route22]+' 탈출'
export const rescuePoint=a=>a.rescue22||rescue18
export function canLeave(s){
 const r=s.room,a=s.expedition18
 return [exitPoint(a),exit18].some(q=>distance(r,q)<2.9&&line18(a.c,r,q))
}
export function setup22(s){
 const a=s.expedition18
 for(const k of ['cover22','escort22','rescue22','route22','fixed22','used22','noise22','known22','beacon22','line22','divert22','blackout22'])delete a[k]
 if(s.mode==='free')return
 if(!a.record.length){
  Object.assign(a.items,{lamp:1,rail:1,rope:1,tool:Math.max(1,a.items.tool||0)})
 }
 if(s.daily20){
  // One seed per day keeps the same rescue and blackout for retries.
  const sign=s.daily20.seed%2?1:-1
  const p={x:7+sign*.88,z:-11.65}
  if(inside18(a.c,p.x,p.z,.63)&&line18(a.c,rescue18,p,.38))a.rescue22=p
  a.blackout22=(s.daily20.seed>>2)%2===1
 }
}
export function used22(a,key){
 a.used22??={}
 a.used22[key]=(a.used22[key]||0)+1
}
export const gearHints={lamp:'여기에 조명 설치',rail:'앞쪽을 12초간 차단',rope:'시장 하역장 고리에 연결',bait:'현재 위치로 7초간 유인',tool:'지금 부품 +3 · 창고에선 셔터 고정'}
export function deploy22(s,id){
 const a=s.expedition18,r=s.room
 if(!r.front||!(a.items[id]>0))return ''
 if(id==='lamp'){
  if(a.beacon22)return '이 구역에 이미 조명이 있습니다.'
  a.beacon22={x:r.x,z:r.z}
 }else if(id==='rail'){
  const q={x:r.x+1.46*Math.sin(s.yaw),z:r.z-1.46*Math.cos(s.yaw)}
  if(a.cover22||!inside18(a.c,q.x,q.z,1)||!line18(a.c,r,q,.39)||!across22(a,r,q,.52)||
   [station18(a.c),exitPoint(a),rescuePoint(a),...a.crates,...s.fields[a.c]].some(p=>distance(q,p)<1.3))return '앞쪽에 빈 공간이 필요합니다. 자리를 바꿔 보세요.'
  a.cover22={...q,until:s.tick+360}
 }else if(id==='rope'){
  if(a.c!=='G'||!a.cleared||a.task19||distance(r,ropeStart)>2.15||a.line22)return '시장 창고를 연 뒤 지도에서 하역장 고리를 찾으세요.'
  a.line22=true
 }else return ''
 a.items[id]--;used22(a,id)
 return {lamp:'휴대용 조명 설치 · 지도에 표시',rail:'12초간 통로 차단',rope:'고정 완료 · 상호작용으로 하역장 이동'}[id]
}
export function traverse22(s){
 const a=s.expedition18,r=s.room
 if(!a.line22||a.c!=='G'||!r.front||distance(r,ropeStart)>2.15)return ''
 if(a.cover22&&distance(ropeEnd,a.cover22)<1.25)return '바리케이드가 걷히면 다시 이용하세요.'
 r.x=ropeEnd.x;r.z=ropeEnd.z
 s.yaw=s.facing=0
 if(a.escort22){a.escort22.x=r.x;a.escort22.z=r.z+.92}
 return '밧줄을 타고 하역장 아래로 이동했습니다.'
}
export function escortStart(a){
 if(a.c!=='G'||!a.cold19)return
 const p=rescuePoint(a)
 a.escort22={x:p.x+.39,z:p.z,phase:0,pace:0,face:0}
 a.route22=a.divert22?'rear':a.source19==='manual'||a.source19==='axe'?'pier':'center'
}
export function passageTick(s){
 const a=s.expedition18,r=s.room
 if(a.cover22&&s.tick>=a.cover22.until)delete a.cover22
 if(a.c==='G'&&distance(r,{x:6.88,z:-9.14})<5.5)a.known22=true
 if(s.noise&&s.pulseSound?.until>s.tick&&s.pulseSound.until!==a.noise22?.until)a.noise22={x:r.x,z:r.z,until:s.pulseSound.until}
 const p=a.escort22
 if(!p||!r.front)return
 const d=distance(p,r)
 p.pace=0
 if(d<1.35)return
 const q=line18(a.c,p,r,.38)&&across22(a,p,r,.38)?r:path18(a.c,p,r,a)
 const angle=Math.atan2(q.x-p.x,p.z-q.z),v=Math.min(4.7,d*1.56)/30
 const x=p.x,z=p.z
 advance18(a.c,p,v*Math.sin(angle),-v*Math.cos(angle),.34,a)
 p.pace=Math.hypot(p.x-x,p.z-z)*30;p.phase+=p.pace*.099;p.face=angle
 p.stuck=p.pace<.15?(p.stuck||0)+1:0
 if(d>8||p.stuck>60){
  // Restore at a clear point on the player's side of a portal after changing rooms.
  for(let i=0;i<12;i++){
   const u=s.yaw+i*.524,c={x:r.x-Math.sin(u)*1.16,z:r.z+Math.cos(u)*1.16}
   if(line18(a.c,r,c,.35)&&inside18(a.c,c.x,c.z,.36)&&across22(a,r,c,.36)){
    Object.assign(p,c,{stuck:0,pace:0});break
   }
  }
 }
}
export function trailDots(a,tick){
 const mark=(p,color,r)=>p?'<circle cx="'+p.x+'" cy="'+p.z+'" r="'+r+'" fill="none" stroke="'+color+'" stroke-width=".24"/>':''
 return mark(a.beacon22,'#fcffbf',1.1)+mark(a.cover22,'#ff795c',.72)+mark(a.escort22,'#94ffd6',.7)+
  mark(a.noise22?.until+180>tick?a.noise22:null,'#ffbf6e',2.24)+
  (a.known22?'<path d="M4.2 -9.14h5.4" stroke="'+(a.cleared&&!a.task19?'#7ef9c8':'#ff7651')+'" stroke-width=".4"/>':'')
}
export function log22(a,names){
 const used=Object.entries(a.used22||{}).filter(([id])=>Object.hasOwn(names,id)||id==='cell').map(([id,n])=>(id==='cell'?'예비 전원':names[id])+' × '+n)
 return '<p>이번 구역 · '+(routeName[a.route22]||'기본 경로')+'<br>사용한 물품　'+(used.join(' · ')||'없음')+'</p>'
}
