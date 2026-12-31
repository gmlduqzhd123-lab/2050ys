import {deploy22,setup22,rescuePoint,canLeave,escortStart,passageTick,traverse22,ropeStart,trailDots,used22,exitName} from './passage22.js'
import {across22,queue22,brace22} from './crowd22.js'
import {goals20,sideAction,rules20,meets20,need20} from './survival20.js'
import {attackTicks,kit19,instant19} from './gear19.js'
import {fieldBag19,award19,stage19,goal19,label19,unlock19,skill19,mentor} from './missions19.js'
import {ids18,sectors,station18,base18,inside18,advance18,line18,path18,types18,shiftNames} from './district18.js'
import {angle,dist,delta,clamp} from './rules.js'
import {maxLife,earn} from './satchel.js'
import {prepare} from './exposure.js'
import {chaseRate,heardRadius,nearMiss,hitContact,prepareWave,reportSound} from './combat17.js'
import {weapons,nearby} from './armory.js'
import {spec} from './supplies18.js'

export function newTrip(s){
 s.expedition18={record:[],crew:[],infection:0,cures:1,cells:1,cleared:false}
 kit19(s)
 s.enemies=[];s.team=[];s.live18=true;s.fields={};s.started=true;s.kits=s.mode==='last'?0:2
 s.finish=null;s.eventAt=1e6
}
export function arrive(s,c){
 const a=s.expedition18,k=ids18.indexOf(c)
 if(!a||k<0||a.record.includes(c))return false
 delete a.pin20;a.care20=a.fed20=a.looted20=false
 if(a.order20==='aid'&&a.crew.length)a.cures++
 a.c=c;a.shift=(a.record.length+(c==='P'?2:0))%3
 delete a.busy;delete s.loading18
 a.cleared=false;a.powered=false;a.aided=false;a.barricade=false;a.safe=true
 s.room={front:true,field:c,trip:k,origin:0,x:0,z:21}
 s.facing=s.yaw=0;s.pitch=({G:.072,K:.15,L:-.075,H:.084,P:-.057,J:.1})[c];s.weather=a.shift===2?'rain':a.shift?'mist':'sun'
 s.lamp=a.shift===2;s.fields={[c]:[]};s.noise=0;s.exposure=null;s.handPose=s.pulse=null;s.crouch=false;s.hurt=0
 s.buff={};s.hp=Math.min(maxLife(s),s.hp+12);s.energy=100;s.charge=100
 const id=sectors[c].weapon
 delete s.swing19
 a.drops=s.mode==='free'||s.loadout.owned.includes(id)||a.case19?.[id]?[]:[{x:0,y:0,z:17,id}]
 stage19(s);rules20(s);setup22(s)
 const index=(s.seed+k*7+a.record.length)%3
 a.crates=[{x:(c==='H'?[-5.83,5.86,-5.67]:[-11,11,-8])[index],z:17},{x:[-4,3,1][index],z:-20}].map((p,i)=>({...p,used:false,loot:(index+i+k)%3}))
 if(s.mode==='free')return true
 const rows=[[-2,12],[7,14],[-6,1],[4,-2],[-6,-10],[2,-13],[-4,-18],[6,-20]]
 const n=s.mode==='story'?3:s.mode==='normal'?5:s.mode==='hard'?7:8
 for(let i=0;i<n;i++){
  let [x,z]=c==='G'&&i===0?[-3.85,11]:rows[i]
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
 return a.cleared?goal19(a):station18(a.c)
}
export function focus18(s){
 const a=s.expedition18,r=s.room
 if(r.side20){const goal={x:0,z:a.looted20?-2.34:1.18};const dest=a.looted20&&r.z> -1.15?{x:1.75,z:r.x<1.61?1.23:-1.28}:goal;return {goal,dest,name:a.looted20?'오른쪽으로 돌아 뒷문':'비상 물자'}}
 const auto=s.daily20&&a.cleared&&!a.task19&&!meets20(s)?['rescue','box'+a.crates.findIndex(v=>!v.used),'gate'][s.daily20.goal]:null
 const marker=(a.pin20||auto)&&goals20(s).find(([k])=>k===(a.pin20||auto))
 if(marker)return {dest:path18(r.field,r,marker[1],a),goal:marker[1],name:marker[3]}
 const q=goal18(s)
 const dest=path18(r.field,r,q,a)
 return {dest,goal:q,name:a.cleared?label19(s):sectors[a.c].job}
}
export function action18(s){
 const a=s.expedition18
 if(s.room.side20)return sideAction(s)
 if(a.busy)return ['work','작업 중']
 const p=nearby(s)[0]
 if(p)return ['collectWeapon',weapons[p.id].name+' 줍기',p.id]
 if(a.c==='G'&&a.cleared&&!a.task19&&!a.line22&&a.items?.rope&&at(s,ropeStart,2.15))return ['install22','밧줄 고정 · 1개']
 if(a.line22&&at(s,ropeStart,2.15))return ['traverse22','밧줄로 하역장 이동']
 if(a.task19&&at(s,a.task19))return ['task19',label19(s)]
 if(a.bolt&&s.stock[a.bolt.id]&&at(s,a.bolt)&&across22(a,s.room,a.bolt))return ['bolt',a.bolt.id===10?'화살 회수':'작살 회수']
 if(!a.cleared&&at(s,station18(a.c)))return ['panel','전원 조작']
 if(!a.aided&&(!a.cold19||a.cleared&&!a.task19)&&at(s,rescuePoint(a)))return ['rescue','생존자 구조']
 if(canLeave(s))return a.cleared&&!a.task19?['evacuate','구역 탈출']:['align','목표 위치 보기']
 const box=a.crates.find(p=>!p.used&&at(s,p))
 if(box)return ['loot','보급함 열기',box]
 if(dist(s.room,base18)<2.65)return ['camp','안전지대']
 return sideAction(s)
}
const perks={G:'응급 처치 · 구급팩 1개',K:'보급 · 모든 탄약 추가',L:'방역 · 치료제 1개',H:'정비 · 예비 전원 1개',P:'식량 · 체력 최대로 회복',J:'수리 · 부품 3개'}
export function collect18(s,action){
 const a=s.expedition18
 if(action==='install22')return deploy22(s,'rope')
 if(action==='traverse22')return traverse22(s)
 if(action==='rescue'&&!a.aided&&(!a.cold19||a.cleared&&!a.task19)&&at(s,rescuePoint(a))){
  a.aided=true;escortStart(a);a.crew.push(a.c);earn(s,65)
  if(a.c==='G')s.kits++
  if(a.c==='K'){for(const [id,o] of Object.entries(s.stock))o.spare+=spec(id).cap;a.cells++}
  if(a.c==='L')a.cures++
  if(a.c==='H')a.cells++
  if(a.c==='P')s.hp=maxLife(s)
  if(a.c==='J')s.parts18+=3
  if(a.escort22)return '구조 성공 · '+exitName(a)+'로 이동하세요.'
  return '구조 · '+perks[a.c]+' · '+skill19(a.c)
 }
 if(action==='bolt'&&a.bolt&&s.stock[a.bolt.id]&&at(s,a.bolt)&&across22(a,s.room,a.bolt)){s.stock[a.bolt.id].spare++;delete a.bolt;return '탄약 회수 +1'}
 if(action==='loot'){
  const q=a.crates.find(p=>!p.used&&at(s,p))
  if(!q)return ''
  q.used=true
   const bonus=award19(s,a.crates.indexOf(q))
   const parts=s.loadout.owned.some(k=>[9,15,16,17].includes(k))?1:2
   s.parts18+=parts
  if(q.loot===0)s.kits++
  if(q.loot===1)a.cells++
  if(q.loot===2)a.cures++
  return bonus+' · 부품 +'+parts+' · '+['구급팩','예비 전원','치료제'][q.loot]+' +1'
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
 const tool=instant19(s)
 if(id==='cell'&&a.cells){a.powered=true;a.cells--;used22(a,'cell')}
 else if(id==='crew'&&a.crew.includes(mentor[a.c])){a.powered=true}
 else if(id==='key'&&a.items?.key){a.items.key--;used22(a,'key')}
 else if(id==='axe'&&tool){s.stock[tool].wear-=10;reportSound(s,20,60);a.barricade=true}
 else return ''
 a.cleared=true;earn(s,40)
 return unlock19(s,id)
}
export function expeditionTick(s){
 const a=s.expedition18
 passageTick(s)
 if(a.pin20){const pin=goals20(s).find(([k])=>k===a.pin20);if(!pin||dist(s.room,pin[1])<1.45)delete a.pin20}
 if(a.order20==='watch'&&s.tick%450===0)a.scan=s.tick+120
 a.safe=dist(s.room,base18)<(a.base20?.light?5:2.65)
 if(a.infection>=60&&s.tick%90===0&&!a.safe)s.hp=Math.max(1,s.hp-3)
 if(!a.busy)return ''
 if(!at(s,station18(a.c))){delete a.busy;return '작업 중단 · 장치로 돌아가세요.'}
 if(a.busy<=s.tick){
  delete a.busy;a.cleared=true;earn(s,35);reportSound(s,11,35)
  return unlock19(s,'manual')
 }
 return ''
}
export function patrol18(s,speed,emit){
 const r=s.room,c=r.field,a=s.expedition18,foes=s.fields[c]
 let alert=0,near=Infinity,pursuer=Infinity,which=null,audible=[]
 for(const [i,e] of foes.entries()){
  const d=dist(e,r),bearing=angle(r.x-e.x,r.z-e.z),ray=line18(c,e,r,.08)&&across22(a,e,r)
  const noise=s.noise&&d<heardRadius(s,ray?13:8)||speed>2.6&&d<(e.kind===2?11:5)*(a.order20==='guide'?.58:1)*(s.daily20?.weather===0?1.4:1)
  const lit=s.lamp&&ray&&d<7&&Math.abs(delta(bearing+Math.PI,s.yaw))<.34
  const see=lit||ray&&d<(s.crouch?3.7:a.shift===2&&!s.lamp?6:10)&&(d<2.5||Math.abs(delta(bearing,e.face))<1.42)
  if(d<near){near=d;which=e}
  if(d<11)audible.push({enemy:e,d,distance:d,bearing:delta(bearing+Math.PI,s.yaw),muffled:!ray,priority:see?3:1,strength:1-d/12,pan:-Math.sin(bearing-s.yaw)})
  if(e.stun>s.tick){e.pace=e.reach=0;continue}
  if(!e.awake){
   if(!lit&&d>(e.kind===4?3.4:5)&&!noise&&!(a.lure?.until>s.tick&&dist(e,a.lure)<14))continue
   e.awake=true;e.riseAt=s.tick;e.windup=s.tick+18;emit('woke',e.kind)
  }
  const decoy=a.lure?.until>s.tick&&dist(e,a.lure)<(across22(a,e,a.lure)?21:5)&&d>2.6&&e.kind!==3
  if(decoy){
   e.tx=a.lure.x;e.tz=a.lure.z;e.until=a.lure.until
  }else if((see||noise)&&!a.safe){
   if(e.ai!=='chase'&&see){e.windup=s.tick+(e.kind===1?14:7);emit('chase',e.kind)}
   e.tx=r.x;e.tz=r.z;e.until=s.tick+121
   if(e.kind===5)for(let o of foes)if(o!==e&&dist(e,o)<9){o.until=s.tick+94;o.tx=r.x;o.tz=r.z}
  }
  e.ai=see&&!a.safe&&!decoy?'chase':e.until>s.tick?'search':'walk'
  const hot=e.ai==='chase',idle=e.ai==='walk'
  if(hot){alert++;pursuer=Math.min(pursuer,d)}
  let q=idle?{x:e.startX+1.44*Math.sin(s.tick/44+i),z:e.startZ}:{x:e.tx,z:e.tz}
  if(hot&&d>3&&(e.kind===5||e.kind===7)){
   const x=q.x+Math.cos(bearing)*(i%2?1.6:-1.6)
   if(inside18(c,x,q.z))q.x=x
  }
  if(!line18(c,e,q,.42)||!across22(a,e,q,.39))q=path18(c,e,q,a)
  if(!idle&&d>1.42&&d<12)q=queue22(a,foes,e,i,q)
  e.brace22=d<7?brace22(c,e):0
  const yaw=angle(q.x-e.x,q.z-e.z)
  if(q!==e)e.face+=clamp(delta(yaw,e.face),-.19,.19)
  const sprint=e.kind===1?3.54:e.kind===6?(hot&&d>2&&d<5?2.95:1.35):e.kind===7?2.74+Math.cos(s.tick/10):2.12
  let v=(idle?.55:hot?sprint:1.31)*chaseRate(e,s.tick)*(s.mode==='story'?.62:1)*(a.shift===2?1.11:1)
  if(e.windup>s.tick||dist(q,e)<.22||hot&&d<1)v=0
  let x=e.x+Math.sin(yaw)*v/30,z=e.z-Math.cos(yaw)*v/30
  const oldX=e.x,oldZ=e.z
  if(dist({x,z},base18)>(a.base20?.light?5.35:3)&&!foes.some(o=>e!==o&&dist({x,z},o)<Math.min(.79,dist(e,o))))advance18(c,e,x-e.x,z-e.z,.39,(r.cold19||a.cover22)?a:null)
  e.pace=Math.hypot(e.x-oldX,e.z-oldZ)*30;e.local+=e.pace*.108
  const ticks=attackTicks[e.kind]||20
  if(e.reach>=ticks*.45&&(!hot||d>1.42))nearMiss(e,s.tick)
  if(hot&&d<1.42&&!(e.missUntil>s.tick)&&!s.hurt&&ray&&across22(a,e,r,.17)){
   if(!e.reach)emit('reach',e)
   if(++e.reach>=ticks){
     hitContact(s,e);a.hit19=angle(e.x-r.x,e.z-r.z);e.reach=0;e.windup=s.tick+13
     if(e.kind===2)s.energy=Math.max(0,s.energy-12)
     if(e.kind===6)advance18(c,r,.67*Math.sin(bearing),-.67*Math.cos(bearing),.41,a)
    }
  }else e.reach=0
 }
 audible.sort((u,v)=>u.d-v.d)
 return {alert,near,pursuer,which,audible}
}
export function sectorMenu(s,b){
 const a=s?.expedition18
 const remaining=ids18.filter(c=>!a?.record.includes(c))
 const last=remaining.length===1
 const end=last&&s.mode!=='free'?'<p><strong>마지막 구역 · 여수의 불빛</strong><br>구조 '+a.crew.length+'/6명　전원 연결 '+(a.gridCount||0)+'/3회 · 남은 기회 각 1회<br>'+(a.crew.length<5||(a.gridCount||0)<2?'구조 인원에 따라 다른 결말로 이어집니다.':(a.gridCount||0)<3?'생존자를 구조한 뒤 예비 전원을 사용하거나 동료에게 도움을 요청하세요.':'남은 생존자 한 명을 구조하세요.')+'</p>':''
 return end+'<p>구역별 장치를 조작하고 파란 표지에서 탈출하세요. 주황색 구조 신호에 응답할수록 결말이 달라집니다. 진행 상황은 본편과 따로 저장합니다.</p><div class="routes18">'+remaining.map(c=>b('visit18:'+c,sectors[c].name,sectors[c].job+' · '+weapons[sectors[c].weapon].name)).join('')+'</div>'
}
export function fieldInfo18(s,b){
 const a=s.expedition18
 return '<section class="bench18"><strong>'+sectors[a.c].name+' · '+shiftNames[a.shift]+' · 구조 '+a.crew.length+'/6</strong><small>전원 '+a.cells+'개　감염 '+a.infection+'%　치료제 '+a.cures+'개</small><div>'+b('tool:map','수색 지도')+b('tool:align','목표 보기')+(a.infection&&a.cures?b('cure18','치료제 사용'):'')+'</div></section>'+fieldBag19(s,b,weapons)
}
export function chart18(s){
 const a=s.expedition18,c=a.c,r=s.room,rows=goals20(s)
 const icons=rows.map(([key,p,symbol,name,color])=>'<g transform="translate('+p.x+' '+p.z+')" data-action="target20:'+key+'"><title>'+name+'</title><circle r="1.49" fill="#08191d" stroke="'+color+'" stroke-width=".19"/><text text-anchor="middle" font-size="2.18" fill="'+color+'" y=".75">'+symbol+'</text></g>').join('')
 const choices=rows.map(([key,p,symbol,name,color],i)=>'<button data-action="target20:'+key+'" aria-pressed="'+((a.pin20||'main')===key)+'"><b style="color:'+color+'">'+symbol+'</b> '+(i?'':'필수 · ')+name+'　'+Math.ceil(dist(r,p))+'m</button>').join('')
 return '<div class="chart20"><svg viewBox="-15 -25 30 50" role="img" aria-label="수색 구역 지도"><rect x="-14" y="-24" width="28" height="48" fill="#152c32"/>'+sectors[c].blocks.map(([x,z,w,d])=>'<rect x="'+(x-w/2)+'" y="'+(z-d/2)+'" width="'+w+'" height="'+d+'" fill="#526260"/>').join('')+
 trailDots(a,s.tick)+icons+(a.scan>s.tick?s.fields[c].map(e=>'<circle cx="'+e.x+'" cy="'+e.z+'" r=".65" fill="#fe564f"/>').join(''):'')+'<path d="M0 -1.55L-1 1 0 .5 1 1Z" transform="translate('+r.x+' '+r.z+') rotate('+(Math.round(s.yaw*180/Math.PI))+')" stroke="#000" stroke-width=".13" fill="white"/></svg><div><small>▲ 내 위치　◆ 임무　'+(a.known22?(a.cleared&&!a.task19?'셔터 열림':'셔터 잠김'):'')+(a.cover22?' · 차단 중':'')+(a.noise22?.until+180>s.tick?' · 주황 원은 소음':'')+'<br>'+(s.daily20?'오늘의 조건 · '+need20[s.daily20.goal]+(meets20(s)?' ✓':'')+'<br>':'')+'목적지를 누르면 경로를 안내합니다.</small>'+choices+'</div></div>'
}
