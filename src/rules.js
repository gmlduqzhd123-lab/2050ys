import {post17} from './operation17.js'
import {heardRadius,nearMiss} from './combat17.js'
import {clearStep,bodyClearance} from './clearance.js'
import {activeBuff} from './satchel.js'
import {rangeOf,sunsetStep} from './climate.js'
import {advancePressure,radioTick,drawnByRadio,sensors} from './listening.js'
// World metres. The route graph is shared by the renderer, navigation, AI and chart.
export const sites={
 A:[0,0,0,21,'이순신광장','거북선 앞, 물에 비치지 않는 등불','거북선 옆의 등불을 살핀다.'],
 B:[-31,-98,8,18,'진남관','그림자가 없는 세 번째 기둥','기둥 아래에서 사진의 주인을 만났다.','해진','기록원','기둥을 세어 봐요. 그림자가 하나 모자라요.','우리 사진관이 저 모퉁이에 있었어요.'],
 C:[33,-84,9,16,'고소동 벽화골목','거꾸로 날아가는 나비','낡은 계단 너머 샛길을 기억했다.'],
 D:[106,0,0,20,'종포해양공원','물결을 거슬러 빛나는 흰 조명','낯익은 목소리가 스피커 뒤에서 들린다.','은호','공연 기사','이 소리, 어제 제가 남긴 거예요.','발소리가 한 박자씩 늦게 돌아와요.'],
 E:[183,-64,2,18,'하멜전시관','등대가 비친 작은 창','어두운 창 뒤에서 누군가 손을 흔든다.','소라','전시관 안내원','배에 자리가 있어요. 이름만 적으면 돼요.','다 왔어요. 저 빨간 불이 보이죠?'],
 F:[238,0,0,16,'하멜등대','끊긴 난간 옆 승선대','배가 기다린다. 함께 탈 사람의 이름을 불러 보자.']
}
export const routes=['AB','AC','AD','BC','CD','CE','DE','DF','EF']
export const rescue='BDE',echo={B:'D',D:'E',E:'F'},ids=Object.keys(sites),clamp=(v,l,h)=>Math.min(h,Math.max(l,v))
export const len=(x,z)=>Math.hypot(x,z),dist=(a,b)=>len(a.x-b.x,a.z-b.z),angle=(x,z)=>Math.atan2(x,-z)
export const delta=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b))
export const center=k=>({x:sites[k][0],z:sites[k][1],y:sites[k][2]})
export const targets=Object.fromEntries(ids.map((k,i)=>[k,{...center(k),x:sites[k][0]+[0,0,0,0,0,1][i],z:sites[k][1]+[1,-3,-3,0,-3,4][i]}]))
// The route ends in front of the display. Its solid support is further back.
export const lamps=Object.fromEntries(['A','D','F'].map(k=>[k,{...targets[k],z:targets[k].z-1.41}]))
export const turtleZ=-6
export const roads=routes.map((id,i)=>{
 let [a,b]=id,A=center(a),B=center(b),dx=B.x-A.x,dz=B.z-A.z,L=len(dx,dz),w=[5,4,6,4,4.6,4.5,5,3.4,4][i]
 let ux=dx/L,uz=dz/L,ra=sites[a][3]-2,rb=sites[b][3]-2
 function point(t,v=0){return{x:A.x+ux*t-uz*v,z:A.z+uz*t+ux*v,y:A.y+(B.y-A.y)*clamp((t-ra)/(L-ra-rb),0,1)}}
 function project(x,z){return {t:(x-A.x)*ux+(z-A.z)*uz,v:(z-A.z)*ux-(x-A.x)*uz}}
 return {a,b,id,A,B,L,w,ux,uz,ra,rb,point,project}
})
export const entryPoint=k=>({...center(k),x:sites[k][0]+(k==='F'?11:12),z:sites[k][1]-(k==='B'?1:6)})
export const blocks=[]
export function box(x,z,rx,rz,h=3,y=0){blocks.push({x,z,rx,rz,h,y})}
for(const k of ids){let {x,z,y}=center(k)
 const door=entryPoint(k)
 box(door.x,door.z-1.51,2.31,1.125,'BC'.includes(k)?6:3,y)
 // Keep these solid even on the first tick, before scenery has streamed in.
 if(lamps[k])box(lamps[k].x,lamps[k].z,.51,.53,2.06,y)
 if(k==='A'){
  box(x,z+turtleZ,8.4,3.83,6,y)
  // The row of projecting oars extends past both sides of the hull.
  for(let side of [-1,1])box(x,z+turtleZ+side*4.19,6.14,.49,2.46,y)
 }
 if(k==='B'){box(x,z-9,12.2,3.6,8,y);for(let i=-2;i<=2;i++)box(x+i*4,z-4.6,.36,.36,5,y)}
 if(k==='C'){
  for(let j=1;j<7;j++)box(x-7.99-j*.63,z-4.995+j*.299+.08*j*j,.47,.61,3.58-j*.315,y)
  box(x+7.94,z-3.75,.104,2.88,4.77,y)
  box(x+9.34,z-9.56,2.585,2.56,7.99,y)
  box(x-.12,z-5,7.86,.65,4,y);box(x+10.07,z-3.9,.124,3.21,4.75,y);box(x+4.1,z-8.6,3.78,2,6,y)}
 if(k==='D'){box(x+7.6,z-6.36,2.32,1.58,5.4,y);box(x-4,z-5,5.4,2,2.4,y)}
 if(k==='E')box(x,z-9,10,4.6,8,y)
 if(k==='D')box(x-9.6,z+11.19,3.88,1.02,.92,y)
 if(k==='F'){
  box(x,z-4,2.55,2.55,12,y)
  box(x+2.84,z+5.415,.055,2.925,1.08,y)
  box(x-2.84,z+7.17,.055,1.17,1.08,y)
 }
}
export const obstructions=[]
for(const r of roads){
 for(let j=0;j<(r.L>90?3:2);j++){
  const t=r.ra+(r.L-r.ra-r.rb)*(.22+j*(r.L>90?.28:.54)),v=(j%2?1:-1)*(r.w-1.5)
  let p=r.point(t,v);obstructions.push({...p,kind:j,road:r.id})
  let car=j===0&&!['DF','EF','BC'].includes(r.id)
  box(p.x,p.z,car?1.07+Math.abs(r.ux): .93,car?1.07+Math.abs(r.uz):1.04,car?2:1.2,p.y)
 }
}
export const blocked=(x,z,rad=.32)=>blocks.some(b=>Math.abs(x-b.x)<b.rx+rad&&Math.abs(z-b.z)<b.rz+rad)
export function sight(a,b,eye=1.5,end=1.38,rad=0){
 let dx=b.x-a.x,dz=b.z-a.z
 for(let o of blocks){
  let x=o.x-a.x,z=o.z-a.z,rx=o.rx+rad,rz=o.rz+rad
  let ax=(x-rx)/(dx||1e-8),bx=(x+rx)/(dx||1e-8),az=(z-rz)/(dz||1e-8),bz=(z+rz)/(dz||1e-8)
  let t=Math.max(0,Math.min(ax,bx),Math.min(az,bz))
  if(t>=Math.min(1,Math.max(ax,bx),Math.max(az,bz)))continue
  let y=a.y+eye+(b.y+end-a.y-eye)*t
  if(y<o.y+o.h+rad&&y>o.y-.3)return false
 }return true
}
export const pierOpen=t=>t>=240&&t<480
export const passageOpen=(s,t=s.tick/30)=>!!s.trial||pierOpen(t)||((s.early||s.mode==='saga')&&t*30-s.begin>=3600&&t<480)
export const berth=(z,d)=>1+(z-9.2)*.196+d*(2.38-(z-9.2)*.091)
export function surface(x,z){
 if(z>8.91&&Math.abs(x-238)<16){
  if(z<=17.68&&x-238>berth(z,-1)+.27&&x-238<berth(z,1)-.27)return {area:'F',y:0}
  return null
 }
 const dx=x-sites.C[0],dz=z-sites.C[1]
 if(dx>=8.08&&dx<10.06&&dz<-.81&&dz>=-8.11)return {area:'C',y:sites.C[2]+Math.min(15,Math.floor((-dz-.81)/.36))*.172+.034}
 if(z< -100.96&&z> -102.1&&Math.abs(x-sites.B[0])<1.71)return {area:'B',y:sites.B[2]+.135*(1+Math.min(2,Math.floor((-z-100.96)/.31)))}
 for(let k of ids){let s=sites[k];if((x-s[0])**2+(z-s[1])**2<=(s[3]-.6)**2)return {area:k,y:s[2]}}
 let found=null,best=-1
 for(let r of roads){
  let {t,v}=r.project(x,z),span=r.w-Math.abs(v)
  if(t<0||t>r.L||span<.53||span<=best)continue
  best=span;found={area:r.id,y:r.point(t).y}
 }return found
}
// A player saved inside a newly solid object must be able to resume on foot.
export function recoverFooting(s){
 if(s.room||s.hop||!s.area)return false
 function safe(x,z){
  const b=surface(x,z)
  return b&&b.area===s.area&&Math.abs(s.y-b.y)<.85&&!blocked(x,z)&&!bodyClearance(null,x,z,b.y,s.crouch)&&b
 }
 if(!blocked(s.x,s.z)&&!bodyClearance(null,s.x,s.z,s.y,s.crouch))return false
 for(let r=.1;r<=4;r+=.1)for(let j=0;j<32;j++){
  const x=s.x+r*Math.sin(j*Math.PI/16),z=s.z+r*Math.cos(j*Math.PI/16)
  const b=safe(x,z)
  if(b){Object.assign(s,b,{x,z,trail:[]});return true}
 }
 return false
}
export function move(p,dx,dz,t,skip=false){
 // A long displacement must cross the same obstacles as an ordinary 30 Hz step.
 const n=Math.ceil(len(dx,dz)/.18)
 if(!Number.isFinite(n))return false
 if(n<=1)return step(p,dx,dz,t,skip)
 let gate=false
 for(let i=0;i<n;i++){
  const {x,z}=p
  if(step(p,dx/n,dz/n,t,skip))gate=true
  if(p.x===x&&p.z===z)break
 }
 return gate
}
function step(p,dx,dz,t,skip){
 let gate=false
 for(let [i,j] of [[dx,dz],[dx,0],[0,dz]]){
  if(!i&&!j)continue
  let x=p.x+i,z=p.z+j,b=surface(x,z)
  if(!b||blocked(x,z)||Math.abs(p.y-b.y)>.85)continue
  // Enemies ignore route gates, but not physical scenery. Their room is a district ID.
  if(!clearStep(p,x,z,b.y,null,skip ? .31 : .395))continue
  if(!skip&&p.op17){
   const panel=post17(p)
   if(panel&&Math.abs(panel.y-b.y)<1.28){
    const d=len(x-panel.x,z-panel.z)
    if(d<.74&&d<=dist(panel,p))continue
   }
  }
  if(!skip&&p.closed===b.area&&p.area!==b.area)continue
  if(b.area==='DF'&&p.area!=='DF'&&!passageOpen(p,t)&&!skip&&!['story','free'].includes(p.mode)){gate=true;continue}
  Object.assign(p,b,{x,z});return gate
 }return gate
}
export function goal(s){
 if(!s.started)return 'A'
 if(s.op17&&!s.room){if(s.op17.stage)return 'F';if(s.op17.route==='pier')return s.area==='F'||s.area==='DF'&&s.x>163?'D':'F';return s.op17.route==='shop'?'D':'E'}
 if(s.mayday&&s.rescueStep<3){
  if(!s.rescueStep)return 'D'
  if(s.rescueStep===2)return 'F'
  if(s.detour15||s.closed==='DF'||s.tick>=14400&&s.area!=='DF'&&!passageOpen(s)&&!['story','free'].includes(s.mode))return 'E'
  if(s.area==='F'||s.area==='DF'&&s.x>163)return 'D'
  if(s.area==='D'&&!['story','free'].includes(s.mode)&&!passageOpen(s))return 'D'
  return s.area==='D'||s.area==='DF'?'F':'D'
 }
 if(s.pin)return s.pin
 if(s.mode==='free')return s.area.length===1?s.area:s.area[1]
 if(s.team.length>=(s.mode==='saga'?3:2))return 'F'
 const options=[...rescue].filter(k=>!s.team.includes(k))
 if(s.area.length===1&&options.includes(s.area))return s.area
 return options.sort((a,b)=>dist(s,targets[a])-dist(s,targets[b]))[0]
}
export function cluePoint(s,k){
 const lamp=lamps[k]
 return lamp&&dist(s,targets[k])<3.4?lamp:targets[k]
}
export function approach(s,k){
 const d=dist(s,targets[k]),o=targets[k]
 // A close approach can carry the player past the floor marker, still looking at the lamp.
 const error=p=>Math.abs(delta(s.yaw,angle(p.x-s.x,p.z-s.z)))
 const offset=lamps[k]?Math.min(error(o),error(lamps[k])):error(o)
 return {d,visible:d<=3.1&&sight(s,o,1.4,1.3),aim:offset<.37||d<.72,offset}
}
export function routeTo(s,dest){
 const score={},prev={},pool=new Set(ids)
 for(let k of ids)score[k]=s.area.includes(k)?dist(s,center(k)):Infinity
 while(pool.size){
  let k=[...pool].sort((a,b)=>score[a]-score[b])[0];pool.delete(k)
  for(let r of roads){
   if(!r.id.includes(k)||r.id===s.closed||(r.id==='DF'&&!['story','free'].includes(s.mode)&&!passageOpen(s)&&s.area!=='DF'))continue
   let m=r.a===k?r.b:r.a
   if(score[k]+r.L<score[m]){score[m]=score[k]+r.L;prev[m]=k}
  }
 }
 let path=[dest];while(prev[path[0]])path.unshift(prev[path[0]])
 return path
}
export const has=(s,k)=>s.team.includes(k)
export function fresh(){
 let enemies=roads.map((r,i)=>({...r.point(r.L*.53,1),area:r.id,id:r.id,ai:'walk',dir:i%2?1:-1,face:0,last:0,suspicion:0,reach:0,local:0}))
 return {version:3,x:0,y:0,z:11,yaw:0,facing:0,pitch:-.105,area:'A',started:false,tick:0,team:[],seen:[],shortcut:false,doors:[],enemies,echoes:[],pin:null,crouch:false,lamp:false,trail:[],spoken:[],history:[],contact:0,finish:null}
}
export function arrival(s,k,radio){
 if(has(s,k))return
 s.team.push(k);if(s.pin===k)s.pin=null
 if(radio)s.echoes.push({room:echo[k],start:s.tick+1350,end:s.tick+1950,warn:false,born:false})
}
export function echoTick(s,event){
 for(let e of s.echoes){
  if(s.tick>=e.start-150&&!e.warn){e.warn=true;event('warn',e.room)}
  if(s.tick>=e.start&&!e.born){
   e.born=true;event('echo',e.room)
   let r=roads.find(r=>r.b===e.room&&r.id!=='DF')
   for(let j=0;j<3;j++){
    let p=r.point(r.L-r.rb-6-j*2,(j-1)*1.6)
    if(dist(p,s)<6)p=r.point(r.L-r.rb-17-j*2,(j-1)*1.6)
    s.enemies.push({...p,area:r.id,id:r.id,ai:'walk',dir:1,face:0,last:0,suspicion:0,reach:0,local:0,room:e.room,until:e.end,index:j,kind:5})
   }
  }
 }
 s.echoes=s.echoes.filter(e=>s.tick<e.end)
}
export function ai(s,pace,event){
 radioTick(s,event)
 sunsetStep(s)
 const range=rangeOf(s,pace)
 if(s.mode==='last'&&!s.tide&&s.started&&s.tick-s.begin>=2700){
  s.tide=true;event('tide')
  for(const id of ['AD','DE','DF','EF']){
   const r=roads.find(r=>r.id===id)
   for(let n=0;n<5;n++){
    const p=r.point(r.L*.41+2.8*n,n%2?1.23:-1.23)
    if(dist(p,s)<16||blocked(p.x,p.z))continue
    s.enemies.push({...p,id,area:id,ai:'walk',kind:5,pack:n%3-1,dir:n%2?1:-1,face:0,last:0,suspicion:0,reach:0,local:n})
   }
  }
 }
 if(s.started&&!s.doorman&&!s.drill&&s.mode!=='free'&&s.area==='D'){
  s.doorman=true
  const door=entryPoint('D'),p={...door,x:door.x-1.42,z:door.z+1.85}
  if(dist(p,s)>3.2)s.enemies.push({...p,id:'DE',area:'D',ai:'walk',dir:1,face:-2.46,last:0,suspicion:0,reach:0,local:4,kind:4,awake:false})
 }
 if(s.started&&!s.special&&!s.drill&&s.mode==='normal'&&s.tick-s.begin>1200){
  s.special=true
  for(const [i,k] of [[3,7],[7,6]]){
   let r=roads[i],p=r.point(r.L*.39,-1.76)
   if(dist(p,s)>19)s.enemies.push({...p,id:r.id,area:r.id,ai:'walk',dir:1,face:0,last:0,suspicion:0,reach:0,local:k,kind:k})
  }
 }
 let t=s.tick/30,alert=0,pursuer=Infinity,near=99,which=null,dt=1/30
 for (let e of s.enemies){
  let r=roads.find(r=>r.id===e.id),d=dist(e,s),pos=r.project(e.x,e.z)
  if(!e.kind)e.kind=0
  if(e.stun>s.tick){e.reach=e.pace=0;continue}
  if(!e.awake&&(e.kind===4||e.kind===3)){
   if(d>(e.kind===3?8:5.5)||s.hide||s.room||s.crouch&&d>2.5)continue
   e.awake=true;e.riseAt=s.tick;e.suspicion=.44;event('woke',e.kind)
  }
  if(d<near&&!s.room){near=d;which=e}
  let dest,sp=e.kind===6?.46:e.kind===7?.74:.61,head=angle(s.x-e.x,s.z-e.z)
  const shadow=s.area==='D'&&s.exitPath==='dark'&&!s.lamp&&s.crouch
  const screened=s.hiddenWalk&&s.area==='DF'&&!s.lamp&&pace<2.4&&!s.noise&&s.x<218
  const beacon=s.exitPath==='sound'&&s.lureUntil>s.tick&&e.id==='DF'&&e.x<158&&s.recorder
  let seen=d<range.seen*(shadow?.44:1)&&Math.abs(delta(head,e.face))<1.08
  let heard=(pace>0&&d<range.heard*(e.kind===2?1.65:1))||(s.noise>0&&d<heardRadius(s))
  let clear=d<17&&!s.room&&!s.hide&&sight(e,s,1.43,s.crouch?.88:1.46)
  let horn=s.hornUntil>s.tick&&e.area==='F'&&d>3.2
  let drawn=horn||(beacon&&d>1.6)||drawnByRadio(s,e,d,seen&&clear)
  let aware=!drawn&&clear&&(screened?d<1.05:seen||heard||d<1.7)
  if(screened&&d>1.1&&e.ai==='chase'){e.ai='search';e.last=t-4;e.suspicion=0}
  if(drawn){
   e.ai='listen';e.tx=horn?233:s.recorder.x;e.tz=horn?.6:s.recorder.z;e.last=t;e.suspicion=0;e.reach=0
  }else if(e.ai==='listen'){e.ai='search';e.last=t-3}
  if(!screened&&!aware&&heard&&!clear&&!drawn&&!s.hide&&!s.room&&e.ai==='walk'){
   e.ai='search';e.tx=s.x;e.tz=s.z;e.last=t-3
  }
  if(aware){
   e.suspicion=Math.min(1,e.suspicion+dt*(s.quietUntil>s.tick&&d>4&&!e.room?.61:1));e.last=t;e.tx=s.x;e.tz=s.z
   if(e.ai!=='chase'&&e.suspicion>=.8){e.ai='chase';e.since=t;e.windup=s.tick+(e.kind===1||e.kind===6?12:6);event('chase',e)
    for(let o of s.enemies)if(o.ai==='walk'&&o!==e&&dist(o,e)<5.3&&sight(e,o)&&(o.awake||![3,4].includes(o.kind)))Object.assign(o,{ai:'search',tx:e.x,tz:e.z,last:t-4})}
  }else e.suspicion=Math.max(0,e.suspicion-dt*.85)
  if(e.ai==='chase'){
   if(t-e.last>=3)e.ai='search'
   else {dest={x:e.tx,z:e.tz};sp=(t-e.since>4.2?1.72:e.kind===1?3.86:e.kind===6?2.26:e.kind===7?3.59:3.13)*(s.mode==='story'?.62:s.mode==='hard'||s.mode==='last'?1.06:1);alert++;pursuer=Math.min(pursuer,d)}
  }
  if(e.ai==='listen'){
   let wave=(e.pack||e.index||0)*.54
   dest={x:e.tx+wave,z:e.tz+Math.sin(wave)*.42};sp=e.kind===2?2.73:1.81
  }
  if(e.ai==='search'){
   dest={x:e.tx,z:e.tz};sp=1
   if(dist(dest,e)<.5){
    e.face+=Math.sin((t-e.last)*2.37)*.041;sp=0
   }
   if(t-e.last>=8){e.ai='walk';e.suspicion=0}
  }
  if(e.ai==='walk'){
   if(e.room){
    let c=center(e.room)
    dest={x:c.x+(e.index-1)*3.1,z:c.z+2+Math.sin(e.index*2+t*.75)*2.5};sp=1.95
   }else{
    if(pos.t>r.L*.7)e.dir=-1
    if(pos.t<r.L*.32)e.dir=1
    let aim=clamp(pos.t+r.L*.15*e.dir,r.L*.32,r.L*.7)
    dest=r.point(aim,Math.sin(t*.49+r.L)*1.16)
   }
  }
  if(e.suspicion>0&&e.ai!=='chase'){e.face+=clamp(delta(head,e.face),-.18,.18);sp=0}
  sp*=(e.tempo||1)*(activeBuff(s,'slow')?.52:1)
  if(e.ai==='walk')sp*=.84+.24*Math.cos(e.local*.38+e.kind)
  if(e.kind===7&&e.ai==='chase')sp*=.81+.37*Math.sin(e.local*.61)
  e.pace=0
  if(e.ai==='chase'&&!e.elite){
   const launch=[.79,1.14,.82,.71,.53,1,.6,1.28][e.kind]
   sp*=1+(launch-1)*clamp(1-(t-(e.since??t))/.84,0,1)
  }
  if(e.elite){
   if(e.ai==='walk'){dest={x:189+3*Math.sin(t*.4),z:-.4};sp=.61}
   if(e.ai==='chase'){
    sp=e.life<=2?3.87:2.38
    const phase=s.tick-e.dodgeAt
    if(phase<0)sp=0
    else if(phase<13&&d>1.4){
     // Signal first. Choose a clear shoulder along the pier, then close.
     const side=e.dodgeSide,span=side*clamp(1.74-side*e.z,0,1.68)
     const to={x:e.x+Math.sign(s.x-e.x)*.94,z:e.z+span,y:e.y}
     if(surface(to.x,to.z)&&!blocked(to.x,to.z)&&sight(e,to)){
      dest=to;sp=4.58;e.dodged=true
     }
    }
   }
  }
  if(e.limpUntil>s.tick)sp*=.63
  if(e.missUntil>s.tick)sp*=.09
  if(e.ai==='chase'&&e.elite&&e.life<=2&&s.tick>=(e.surgeAt||0)&&d>2.4&&d<8&&aware){
   e.surgeAt=s.tick+112;e.windup=s.tick+15
  }
  if(e.elite&&e.surgeAt-s.tick>97)sp=0
  else if(e.elite&&e.surgeAt-s.tick>83)sp*=1.32
  if(sp>0&&dest&&dist(dest,e)>.2){
   // A pack approaches from different sides only in sight, then closes in.
   if(e.kind===5&&e.ai==='chase'&&aware&&d>2.8&&e.pack){
    const off=clamp((d-2.8)*.48,0,1.48)*Math.sign(e.pack)
    const x=dest.x+Math.cos(head)*off,z=dest.z+Math.sin(head)*off
    if(surface(x,z)&&!blocked(x,z)&&sight(e,{x,z,y:s.y}))dest={x,z}
   }
   if(e.kind===5&&e.ai==='walk')dest=r.point(clamp(pos.t+10*e.dir,r.L*.32,r.L*.7),(e.pack||0)*1.55)
   let way=pursuitWaypoint(e,dest)
   let vx=way.x-e.x,vz=way.z-e.z,n=Math.max(.05,Math.hypot(vx,vz));vx/=n;vz/=n
   for(let other of s.enemies){
    if(other===e||Math.abs(other.x-e.x)>1.14||Math.abs(other.z-e.z)>1.14)continue
    let gap=dist(other,e)
    if(gap>1.1||gap<.001)continue
    let w=(1.1-gap)*1.54/gap
    vx+=(e.x-other.x)*w;vz+=(e.z-other.z)*w
   }
   let yaw=angle(vx,vz)
   const swivel=e.kind===1&&e.ai==='chase'?.098:e.kind===6?.085:.13
   const evade=e.elite&&e.dodgeAt<=s.tick&&s.tick-e.dodgeAt<13
   e.face+=clamp(delta(evade?head:yaw,e.face),-swivel,swivel)
   if(!evade)sp*=Math.max(.05,Math.cos(delta(yaw,e.face)))
   if(e.reach>0)sp*=.28
   if(clear&&e.ai==='chase')sp=Math.min(sp,Math.max(0,d-.78)/dt)
   if(e.riseAt!==undefined)sp*=clamp((s.tick-e.riseAt)/18,0,1)
   let ox=e.x,oz=e.z
   move(e,Math.sin(yaw)*sp*dt,-Math.cos(yaw)*sp*dt,t,true)
   if(ox===e.x&&oz===e.z){
    let sign=(e.pack||e.dir||1)
    move(e,Math.cos(yaw)*sp*dt*sign,Math.sin(yaw)*sp*dt*sign,t,true)
   }
   if(s.enemies.some(o=>o!==e&&Math.abs(e.x-o.x)<.84&&Math.abs(e.z-o.z)<.84&&dist(o,e)<Math.min(o.kind===6||e.kind===6?.81:.64,Math.hypot(ox-o.x,oz-o.z)))){
    e.x=ox;e.z=oz;e.y=surface(ox,oz)?.y??e.y
   }
   e.pace=Math.hypot(e.x-ox,e.z-oz)/dt
   e.local+=e.pace*dt*3
  }
  if(aware&&d<.61&&e.ai==='chase'){
   let gap=Math.min(.12,.61-d)
   move(e,-Math.sin(head)*gap,Math.cos(head)*gap,t,true)
  }
  if(e.reach>.32&&(!aware||d>=1.18)&&e.ai==='chase')nearMiss(e,s.tick)
  if(e.ai==='chase'&&d<1.18&&aware&&!(e.missUntil>s.tick)){e.reach+=dt;if(e.reach===dt)event('reach',e);if(e.reach>=.8)s.contact=1}
  else e.reach=0
 }
 s.enemies=s.enemies.filter(e=>!e.room||s.tick<e.until||e.ai!=='walk')
 advancePressure(s,alert,near)
 return {alert,pursuer,near,which,audible:sensors(s,s.enemies,sight)}
}

// Navigate to a clear corner of the nearest blocking footprint. Only a short leg
// is cached so a moving player can reverse course without the pursuer oscillating.
export function pursuitWaypoint(e,dest){
 if(e.ai==='walk')return dest
 let end={x:dest.x,z:dest.z,y:e.y}
 if(sight(e,end,.58,.58,.33)){e.detour=null;return dest}
 if(e.detour&&dist(e,e.detour)>.18&&sight(e,e.detour,.6,.6,.31))return e.detour
 if(e.area?.length===1&&surface(end.x,end.z)?.area===e.area){
  const turn=around(e,end)
  if(turn!==end&&dist(turn,e)>.18)return e.detour=turn
 }
 if(e.area?.length===2){
  const turn=laneTurn(e,end)
  if(turn)return e.detour=turn
 }
 let best=null,min=Infinity
 for(let b of blocks){
 if(dist(e,b)>Math.hypot(b.rx,b.rz)+6.2)continue
 for(let a of [-1,1])for(let c of [-1,1]){
 let p={x:b.x+a*(b.rx+.63),z:b.z+c*(b.rz+.63),y:e.y}
 if(dist(p,e)<.2||blocked(p.x,p.z)||!surface(p.x,p.z)||!sight(e,p,.58,.58,.33))continue
 let score=dist(e,p)+dist(p,end)+(sight(p,end,.58,.58,.33)?0:5)
 if(score<min){best=p;min=score}
 }}
 e.detour=best
 return best||dest
}
export const actionTicks=type=>({board:240,radio:240,quiet:720}[type])
export function resolve(s,done){
 const unlimited=['story','free'].includes(s.mode)
 if(done==='board'&&(s.mode!=='saga'||s.team.length===3&&s.stamps.length===6)&&s.team.length>=2&&(unlimited||s.tick<=18000))return 'escape'
 if(!unlimited&&s.tick>=18000)return 'late'
 if(s.contact)return 'caught'
 return null
}
export function clock(t){let v=1200*60+40*60+Math.floor(t/30);return [Math.floor(v/3600),Math.floor(v%3600/60),v%60].map(x=>('0'+x).slice(-2)).join(':')}



// Visibility graph around nearby buildings. Cache static corners but re-evaluate
// the first leg from the player's current side of the obstacle.
const cornerCache={}
export function around(p,end){
 if(p.area.length>1){
  if(p.area==='DF'&&p.guideCall===true&&Math.abs(p.z)>.55&&Math.abs(end.z)>.5&&!sight(p,end,.56,.56,.32)){
   const bend=laneTurn(p,{...end})
   if(bend)return bend
   // Leave space to turn around when starting flush against a crate.
   if(Math.abs(p.z)>.48)return {x:p.x,y:p.y,z:0}
  }
  return end
 }
 const k=p.area,c=center(k),radius=sites[k][3]+.5
 const clear=(a,b)=>sight(a,b,.61,.61,.34)
 if(clear(p,end))return end
 if(!cornerCache[k]){
 let nodes=[]
 for(let b of blocks){
 if(dist(b,c)>radius)continue
 for(let dx of [-1,1])for(let dz of [-1,1]){
 let q={x:b.x+dx*(b.rx+.81),z:b.z+dz*(b.rz+.81),y:c.y}
 if(dist(q,c)<radius-.9&&!blocked(q.x,q.z,.45))nodes.push(q)
 }}
 cornerCache[k]=nodes
 }
 let all=[p,...cornerCache[k],end],cost=all.map(()=>Infinity),prev=[],open=new Set(all.keys())
 cost[0]=0
 while(open.size){
 let i=-1;for(let j of open)if(i===-1||cost[j]<cost[i])i=j
 if(!isFinite(cost[i])||i===all.length-1)break
 open.delete(i)
 for(let j of open){
 let v=cost[i]+dist(all[i],all[j])
 if(v<cost[j]&&clear(all[i],all[j])){cost[j]=v;prev[j]=i}
 }}
 let i=all.length-1;while(prev[i]>0)i=prev[i]
 return all[i]
}

// Each pair of lanes is a strip of triangles. Use the first visible bend
// of the cheapest walkable corridor, not a straight line through a parked car.
const strips=new Map()
export function roadMesh(r){
 if(strips.has(r.id))return strips.get(r.id)
 let count=Math.ceil((r.L-r.ra-r.rb)/2.45),cells=[],nodes=[],edges=[]
 const w=r.w-.81
 for(let i=0;i<=count;i++)for(let j=0;j<5;j++){
  const p=r.point(r.ra+(r.L-r.ra-r.rb)*i/count,(j/2-1)*w),k=nodes.length
  nodes.push(p);edges.push([])
  if(i&&j)for(const tri of [[k-6,k-5,k],[k-6,k-1,k]]){
   if(tri.some((a,i)=>blocked(nodes[a].x,nodes[a].z,.35)||!sight(nodes[a],nodes[tri[(i+1)%3]],.56,.56,.36)))continue
   cells.push(tri)
   for(const a of tri)for(const b of tri)if(a!==b&&!edges[a].includes(b))edges[a].push(b)
  }
 }
 const m={nodes,edges,cells};strips.set(r.id,m);return m
}
function laneTurn(e,end){
 const r=roads.find(r=>r.id===e.area)
 if(!r)return
 const {nodes,edges}=roadMesh(r)
 const q=surface(end.x,end.z)
 if(q)end.y=q.y
 let costs=[],turn=[],open=new Set()
 for(let [i,p] of nodes.entries()){
  costs[i]=Infinity
  if(edges[i].length&&dist(p,e)<6&&dist(p,e)>.31&&sight(e,p,.56,.56,.35)){
   costs[i]=dist(p,e);turn[i]=i;open.add(i)
  }
 }
 while(open.size){
  let i=-1
  for(let k of open)if(i<0||costs[k]+dist(nodes[k],end)<costs[i]+dist(nodes[i],end))i=k
  open.delete(i)
  if(sight(nodes[i],end,.56,.56,.35))return nodes[turn[i]]
  for(let j of edges[i]){
   let d=costs[i]+dist(nodes[i],nodes[j])
   if(d+.0001<costs[j]){costs[j]=d;turn[j]=turn[i];open.add(j)}
  }
 }
}
