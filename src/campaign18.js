import {ids18,sectors,station18,rescue18,exit18,base18,inside18,advance18,line18,path18,types18,shiftNames} from './district18.js'
import {angle,dist,delta,clamp} from './rules.js'
import {maxLife,earn} from './satchel.js'
import {prepare} from './exposure.js'
import {chaseRate,heardRadius,nearMiss,hitContact,prepareWave,reportSound} from './combat17.js'
import {weapons,nearby} from './armory.js'
import {spec} from './supplies18.js'

export function newTrip(s){
 s.expedition18={record:[],crew:[],infection:0,cures:1,cells:1,cleared:false}
 s.enemies=[];s.team=[];s.live18=true;s.fields={};s.started=true;s.kits=s.mode==='last'?0:2
 s.finish=null;s.eventAt=1e6
}
export function arrive(s,c){
 const a=s.expedition18,k=ids18.indexOf(c)
 if(!a||k<0||a.record.includes(c))return false
 a.c=c;a.shift=(a.record.length+(c==='P'?2:0))%3
 delete a.busy;delete s.loading18
 a.cleared=false;a.powered=false;a.aided=false;a.barricade=false;a.safe=true
 s.room={front:true,field:c,trip:k,origin:0,x:0,z:21}
 s.facing=s.yaw=0;s.pitch=-.065;s.weather=a.shift===2?'rain':a.shift?'mist':'sun'
 s.lamp=a.shift===2;s.fields={[c]:[]};s.noise=0;s.exposure=null;s.handPose=s.pulse=null;s.crouch=false;s.hurt=0
 s.buff={};s.hp=Math.min(maxLife(s),s.hp+12);s.energy=100;s.charge=100
 const pool=[sectors[c].weapon,7,3,1,2,8,5,10,9,6,4]
 a.drops=[]
 for(let id of s.mode==='free'?[]:pool){
  if(s.loadout.owned.includes(id)||a.drops.some(p=>p.id===id))continue
  const x=[0,3.6,-4][a.drops.length]
  a.drops.push({x,y:0,z:17,id})
  if(a.drops.length===3)break
 }
 const index=(s.seed+k*7+a.record.length)%3
 a.crates=[{x:(c==='H'?[-5.83,5.86,-5.67]:[-11,11,-8])[index],z:17},{x:[-4,3,1][index],z:-20}].map((p,i)=>({...p,used:false,loot:(index+i+k)%3}))
 if(s.mode==='free')return true
 const rows=[[-2,12],[7,14],[-6,1],[4,-2],[-6,-10],[2,-13],[-4,-18],[6,-20]]
 const n=s.mode==='story'?3:s.mode==='normal'?5:s.mode==='hard'?7:8
 for(let i=0;i<n;i++){
  let [x,z]=rows[i]
  while(!inside18(c,x,z,.7)){x++;if(x>13){x=-12;z--}if(z< -23){x=0;z=-20}}
  const kind=(k+i*3)%8
  s.fields[c].push({x,z,y:0,kind,id:'AD',area:c,face:Math.PI,pace:0,reach:0,ai:'walk',local:i*5,awake:kind!==4&&kind!==3,startX:x,startZ:z,suspicion:0})
 }
 prepare(s);prepareWave(s)
 return true
}
const at=(s,q,d=2.24)=>dist(s.room,q)<d&&line18(s.room.field,s.room,q,.1)
export function goal18(s){
 const a=s.expedition18
 return a.cleared?exit18:station18(a.c)
}
export function focus18(s){
 const a=s.expedition18,r=s.room,q=goal18(s)
 const dest=path18(r.field,r,q)
 return {dest,goal:q,name:a.cleared?'탈출 표지':sectors[a.c].job}
}
export function action18(s){
 const a=s.expedition18
 if(a.busy)return ['work','작업 중']
 const p=nearby(s)[0]
 if(p)return ['collectWeapon',weapons[p.id].name+' 줍기',p.id]
 if(!a.cleared&&at(s,station18(a.c)))return ['panel','전원 조작']
 if(!a.aided&&at(s,rescue18))return ['rescue','생존자 구조']
 if(at(s,exit18,2.9))return a.cleared?['evacuate','구역 탈출']:['align','전원 위치 보기']
 const box=a.crates.find(p=>!p.used&&at(s,p))
 if(box)return ['loot','보급함 열기',box]
 if(dist(s.room,base18)<2.65)return ['camp','안전지대']
 return null
}
const perks={G:'응급 처치 · 구급팩 1개',K:'보급 · 모든 탄약 추가',L:'방역 · 해독제 1개',H:'정비 · 예비 전원 1개',P:'식량 · 체력 최대로 회복',J:'수리 · 부품 3개'}
export function collect18(s,action){
 const a=s.expedition18
 if(action==='rescue'&&!a.aided&&at(s,rescue18)){
  a.aided=true;a.crew.push(a.c);earn(s,65)
  if(a.c==='G')s.kits++
  if(a.c==='K'){for(const [id,o] of Object.entries(s.stock))o.spare+=spec(id).cap;a.cells++}
  if(a.c==='L')a.cures++
  if(a.c==='H')a.cells++
  if(a.c==='P')s.hp=maxLife(s)
  if(a.c==='J')s.parts18+=3
  return '안전지대로 이송 · '+perks[a.c]
 }
 if(action==='loot'){
  const q=a.crates.find(p=>!p.used&&at(s,p))
  if(!q)return ''
  q.used=true;s.parts18++
  if(q.loot===0)s.kits++
  if(q.loot===1)a.cells++
  if(q.loot===2)a.cures++
  return '수리 부품 +1 · '+['구급팩','예비 전원','치료제'][q.loot]+' +1'
 }
 if(action==='cure'&&a.infection&&a.cures){a.cures--;a.infection=0;return '치료제 사용 · 감염 해소'}
 if(action==='rest'&&dist(s.room,base18)<2.65&&s.parts18>0&&(a.infection||s.hp<maxLife(s))){
  s.parts18--;a.infection=0;s.hp=maxLife(s);return '거점 치료 완료'
 }
 return ''
}
export function work18(s,id){
 const a=s.expedition18
 if(a.busy||a.cleared||!at(s,station18(a.c)))return ''
 if(id==='manual'){a.busy=s.tick+90;return '수동 복구 · 3초간 장치 옆에 머무르세요.'}
 if(id==='cell'&&a.cells){a.powered=true;a.cells--}
 else if(id==='axe'&&s.stock[5]?.wear>=10){s.stock[5].wear-=10;reportSound(s,20,60);a.barricade=true}
 else return ''
 a.cleared=true;earn(s,40)
 return id==='cell'?'비상 전원 연결 · 탈출로 개방':'잠금장치 파괴 · 소리를 들은 감염자 주의'
}
export function expeditionTick(s){
 const a=s.expedition18
 a.safe=dist(s.room,base18)<2.65
 if(a.infection>=60&&s.tick%90===0&&!a.safe)s.hp=Math.max(1,s.hp-3)
 if(!a.busy)return ''
 if(!at(s,station18(a.c))){delete a.busy;return '작업 중단 · 장치로 돌아가세요.'}
 if(a.busy<=s.tick){
  delete a.busy;a.cleared=true;earn(s,35);reportSound(s,11,35)
  return '수동 복구 완료 · 탈출 표지로 이동하세요.'
 }
 return ''
}
export function patrol18(s,speed,emit){
 const r=s.room,c=r.field,a=s.expedition18,foes=s.fields[c]
 let alert=0,near=Infinity,pursuer=Infinity,which=null,audible=[]
 for(const [i,e] of foes.entries()){
  const d=dist(e,r),bearing=angle(r.x-e.x,r.z-e.z),ray=line18(c,e,r,.08)
  const noise=s.noise&&d<heardRadius(s,ray?13:8)||speed>2.6&&d<(e.kind===2?11:5)
  const see=ray&&d<(s.crouch?3.7:a.shift===2&&!s.lamp?6:10)&&(d<2.5||Math.abs(delta(bearing,e.face))<1.42)
  if(d<near){near=d;which=e}
  if(d<11)audible.push({enemy:e,d,distance:d,bearing:delta(bearing,s.yaw),muffled:!ray,priority:see?3:1,strength:1-d/12,pan:Math.sin(bearing-s.yaw)})
  if(e.stun>s.tick){e.pace=e.reach=0;continue}
  if(!e.awake){
   if(d>(e.kind===4?3.4:5)&&!noise)continue
   e.awake=true;e.riseAt=s.tick;e.windup=s.tick+18;emit('woke',e.kind)
  }
  if((see||noise)&&!a.safe){
   if(e.ai!=='chase'&&see){e.windup=s.tick+(e.kind===1?14:7);emit('chase',e.kind)}
   e.tx=r.x;e.tz=r.z;e.until=s.tick+121
   if(e.kind===5)for(let o of foes)if(o!==e&&dist(e,o)<9){o.until=s.tick+94;o.tx=r.x;o.tz=r.z}
  }
  e.ai=see&&!a.safe?'chase':e.until>s.tick?'search':'walk'
  const hot=e.ai==='chase',idle=e.ai==='walk'
  if(hot){alert++;pursuer=Math.min(pursuer,d)}
  let q=idle?{x:e.startX+1.44*Math.sin(s.tick/44+i),z:e.startZ}:{x:e.tx,z:e.tz}
  if(hot&&d>3&&(e.kind===5||e.kind===7)){
   const x=q.x+Math.cos(bearing)*(i%2?1.6:-1.6)
   if(inside18(c,x,q.z))q.x=x
  }
  if(!line18(c,e,q,.42))q=path18(c,e,q)
  const yaw=angle(q.x-e.x,q.z-e.z)
  e.face+=clamp(delta(yaw,e.face),-.19,.19)
  const sprint=e.kind===1?3.54:e.kind===6?1.35:e.kind===7?2.74+Math.cos(s.tick/10):2.12
  let v=(idle?.55:hot?sprint:1.31)*chaseRate(e,s.tick)*(s.mode==='story'?.62:1)*(a.shift===2?1.11:1)
  if(e.windup>s.tick||dist(q,e)<.22||hot&&d<1)v=0
  let x=e.x+Math.sin(yaw)*v/30,z=e.z-Math.cos(yaw)*v/30
  const oldX=e.x,oldZ=e.z
  if(dist({x,z},base18)>3&&!foes.some(o=>e!==o&&dist({x,z},o)<Math.min(.79,dist(e,o))))advance18(c,e,x-e.x,z-e.z,.39)
  e.pace=Math.hypot(e.x-oldX,e.z-oldZ)*30;e.local+=e.pace*.108
  if(e.reach>8&&(!hot||d>1.42))nearMiss(e,s.tick)
  if(hot&&d<1.42&&!(e.missUntil>s.tick)&&!s.hurt&&ray){
   if(!e.reach)emit('reach',e)
   if(++e.reach>=20){hitContact(s,e);e.reach=0}
  }else e.reach=0
 }
 audible.sort((u,v)=>u.d-v.d)
 return {alert,near,pursuer,which,audible}
}
export function sectorMenu(s,b){
 const a=s?.expedition18
 return '<p>발전기를 복구하고 탈출 표지까지 이동하세요. 주황색 구조 신호에 응답할수록 결말이 달라집니다. 진행 상황은 본편과 따로 저장합니다.</p><div class="routes18">'+ids18.filter(c=>!a?.record.includes(c)).map(c=>b('visit18:'+c,sectors[c].name,sectors[c].job+' · '+weapons[sectors[c].weapon].name)).join('')+'</div>'
}
export function fieldInfo18(s,b){
 const a=s.expedition18
 return '<section class="bench18"><strong>'+sectors[a.c].name+' · '+shiftNames[a.shift]+' · 구조 '+a.crew.length+'/6</strong><small>전원 '+a.cells+'개　감염 '+a.infection+'%　치료제 '+a.cures+'개</small><div>'+b('tool:map','수색 지도')+b('tool:align','목표 보기')+(a.infection&&a.cures?b('cure18','치료제 사용'):'')+'</div></section>'
}
export function chart18(s){
 const a=s.expedition18,c=a.c,r=s.room
 function dot(p,color){return '<circle cx="'+p.x+'" cy="'+p.z+'" r=".92" fill="'+color+'"/>'}
 return '<div class="map18"><svg viewBox="-15 -25 30 50" role="img" aria-label="수색 구역 지도"><rect x="-14" y="-24" width="28" height="48" fill="#152c32"/>'+sectors[c].blocks.map(([x,z,w,d])=>'<rect x="'+(x-w/2)+'" y="'+(z-d/2)+'" width="'+w+'" height="'+d+'" fill="#526260"/>').join('')+
 dot(base18,'#a3f7b6')+dot(exit18,'#72d7fa')+(a.cleared?'':dot(station18(c),'#ffdc73'))+(a.aided?'':dot(rescue18,'#ff9149'))+a.crates.filter(p=>!p.used).map(p=>dot(p,'#c3a2df')).join('')+a.drops.filter(p=>!s.loadout.owned.includes(p.id)).map(p=>dot(p,'#a9e0df')).join('')+'<path d="M0 -1.55L-1 1 0 .5 1 1Z" transform="translate('+r.x+' '+r.z+') rotate('+(radians(s.yaw))+')" fill="white"/></svg><p>▲ 내 위치<br><span style="color:#ffdc73">● 발전기</span><br><span style="color:#72d7fa">● 탈출</span><br><span style="color:#ff9149">● 구조</span><br><span style="color:#c3a2df">● 보급함</span><br><span style="color:#a9e0df">● 장비</span><br><span style="color:#a3f7b6">● 거점</span></p></div>'
}
const radians=yaw=>Math.round(yaw*180/Math.PI)
