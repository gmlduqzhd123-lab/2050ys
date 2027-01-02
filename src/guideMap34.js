import {mission44,percent44} from './weather44.js'
import {seconds44,noClock44,wind44,urgentLights44} from './storm44.js'
import {gardens43,promenade43} from './garden43.js'
import {court43,tables43} from './court43.js'
import {pads43} from './airspace43.js'
import {lots43,onLot43} from './mobility43.js'
import {shops34,interior34,buoy34} from './services34.js'
import {route33,blocks33,course33} from './route33.js'
import {plan35,remain35} from './route35.js'
import {roomIn35,nextSchool35} from './relief35.js'
import {rooms35,doors35,finds35} from './rooms35.js'
import {trace35,side35,west35,alleys35,houses35,plazas35,rotary35,portal35,sidePortal35,westPortal35,blocks35,at35,where35,split35,asphalt35,yard35,school35,wing35,halls35,inGym43,inFrame35} from './street35.js'
import {islands,docks,position23,nearestDock,towns,supplies23,gap,seaWork,openSight27} from './drive23.js'
import {curve24} from './shore24.js'
import {trunks35,zones35} from './items35.js'
import {spots35,spotOpen35} from './spots35.js'
import {scenesOf35,live35} from './scenes35.js'
import {jams35,cleared35Jam} from './jam35.js'
import {people35} from './ending35.js'

const gold='#ffd080',mint='#81ffe2',dark='#091b20'
const alley=[{x:-18,z:-68},{x:-18,z:-84},{x:-69,z:-84},{x:-69,z:-68}]
const short=['광장','중앙동','서시장 길목','서시장','여서동','문화의 거리','여문1로','횡단보도','학교 정문']
const limit=(v,a,b)=>Math.max(a,Math.min(v,b))
export function streetPlan34(d){
 if(d.road33.map)return plan35(d)
 const p=position23(d),a=d.road33,stage=a.stage,goal=route33[stage+1]
 if(!goal)return {path:[p],title:'도착 · 탐험',remaining:0}
 // Recover the same path on backtracking. The rear aisle joins at its two ends.
 const path=[p]
 const shop=interior34(p.x,p.z)
 if(shop)path.push({x:shop.x-shop.side*2,z:shop.z})
 if(p.z< -77.5&&p.z>=-87&&p.x>=-72&&p.x<=-16){
  const end=p.x> -22&&p.z> -82?alley[0]:alley[3]
  if(end===alley[3])path.push(alley[2])
  path.push(end)
 }
 const start=path.at(-1)
 let best=Infinity,seg=0
 for(let i=0;i<=stage;i++){
  const q=route33[i],r=route33[i+1]
  const distance=Math.hypot(start.x-limit(start.x,r.x,q.x),start.z-limit(start.z,r.z,q.z))
  if(distance<=best){seg=i;best=distance}
 }
 for(let i=seg+1;i<=stage;i++)if(gap(path.at(-1),route33[i])>3.5)path.push(route33[i])
 path.push(goal)
 const remaining=path.slice(1).reduce((m,q,i)=>m+gap(path[i],q),0)
 const next=path[1],theta=Math.atan2(next.x-p.x,p.z-next.z)-p.yaw-(d.look||0)
 const arrow='↑↗→↘↓↙←↖'[(Math.round(theta*4/Math.PI)%8+8)%8]
 return {path,remaining,theta,arrow,title:short[stage+1]+' '+Math.max(1,Math.round(remaining))+' m'}
}
export function sensed34(d,e){
 const p=position23(d),r=gap(e,p)
 if(e.down||r>17)return false
 if(r<5.5&&e.target&&e.pace>.2)return true
 const a=p.yaw+(d.look||0)
 return Math.cos(a-Math.atan2(e.x-p.x,p.z-e.z))>.67&&openSight27(d,e,p,r,d.seat>=0)
}
// 거리순으로 정렬된 도로에서 미니맵에 들어갈 범위만 읽는다.
function trackBetween(lo,hi){
 let a=0,b=trace35.length
 while(a<b){
  const c=(a+b)>>>1
  if(trace35[c].s<=lo)a=c+1
  else b=c
 }
 let end=a
 while(end<trace35.length&&trace35[end].s<hi)end++
 return trace35.slice(a,end)
}
function stroke(c,path,color,width,dash=[]){
 c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash)
 c.beginPath()
 path.forEach((p,i)=>i?c.lineTo(p.x,p.z):c.moveTo(p.x,p.z))
 c.stroke();c.setLineDash([])
}
function dot(c,x,z,r,fill){
 c.fillStyle=fill;c.beginPath();c.arc(x,z,r,0,Math.PI*2);c.fill()
}
// 실제 도로와 건물 윤곽으로 그린 밑그림. 길이 4km라 한 장으로 두지 않고
// 내 위치 둘레만 그려 두었다가 가장자리에 가까워지면 다시 그린다.
const WINDOW=380,windowed={bitmap:null,ox:0,oz:0,x:1e9,z:1e9}
const spans=houses35.map(({ring})=>{const x=ring.map(p=>p[0]),z=ring.map(p=>p[1]);return [Math.min(...x),Math.max(...x),Math.min(...z),Math.max(...z)]})
const line=(road,a,b)=>{const out=[];for(let s=a;s<b;s+=4)out.push(road.at(s,0));out.push(road.at(b,0));return out}
export function hillMap(p){
 const w=windowed,half=WINDOW*.5
 if(Math.max(Math.abs(p.x-w.x),Math.abs(p.z-w.z))<70)return w
 w.x=p.x;w.z=p.z;w.ox=half-p.x;w.oz=half-p.z
 if(!w.bitmap){w.bitmap=document.createElement('canvas');w.bitmap.width=w.bitmap.height=WINDOW*2}
 const c=w.bitmap.getContext('2d'),s=where35(p.x,p.z).s,near=(x,z,r=0)=>Math.abs(x-p.x)<half+r&&Math.abs(z-p.z)<half+r
 c.setTransform(2,0,0,2,2*w.ox,2*w.oz);c.fillStyle='#1c3a2f';c.fillRect(p.x-half,p.z-half,WINDOW,WINDOW)
 c.lineJoin='round'
 if(p.z>-1300&&p.x>-600){c.fillStyle='#1c4a5c';c.beginPath();for(const [x,z] of [[190,-840],[150,-906],[-17,-935],[-119,-955],[-274,-963],[-278,-840]])c.lineTo(x,z);c.fill()}
 // 본래 막힌 담장이던 구간을 지상과 같은 경계로 그린다. 두 마당 사이의 골목은 그대로 둔다.
 for(const {a,b,play} of gardens43){
  const p=at35((a+b)/2,-24)
  if(!near(p.x,p.z,24))continue
  c.fillStyle=play?'#457853':'#4b716c';c.beginPath()
  for(const [s,u]of [[a,-8],[a,-38.4],[b,-38.4],[b,-8]]){
   const q=at35(s,u);c.lineTo(q.x,q.z)
  }
  c.closePath();c.fill()
  const route=[]
  for(let i=0;i<=12;i++){const s=a+(b-a)*i/12;route.push(at35(s,promenade43(a,s)))}
  stroke(c,route,'#aa7762',2.9)
  if(!play)stroke(c,[at35(3774.35,-23.5),at35(3774.35,-32.6)],'#88bed2',2.8)
 }
 // 학교 마당과 운동장, 안쪽 길.
 if(near(school35.pitch[0][0],school35.pitch[0][1],150)){
  const area=(ring,fill)=>{c.fillStyle=fill;c.beginPath();ring.forEach(([x,z],k)=>k?c.lineTo(x,z):c.moveTo(x,z));c.fill()},road=(list,w)=>stroke(c,list.map(([x,z])=>({x,z})),'#5d7a70',w)
  for(const q of school35.streets)road(q.points,q.half*2)
  area(yard35,'#35523d');area(school35.pitch,'#8d7f5c')
  for(const l of school35.drives)road(l,4)
  road(school35.path,5.4)
 }
 c.fillStyle='#3d5a55'
 for(const [i,{ring}] of houses35.entries()){
  const [x0,x1,z0,z1]=spans[i];if(x1<p.x-half||x0>p.x+half||z1<p.z-half||z0>p.z+half)continue
  c.beginPath();ring.forEach(([x,z],k)=>k?c.lineTo(x,z):c.moveTo(x,z));c.fill()
 }
 c.fillStyle='#54706b';for(const q of plazas35)c.fillRect(q.x-q.w,q.z-q.h,q.w*2,q.h*2)
 for(const q of alleys35)if(near(q.road.seg[0].x,q.road.seg[0].z,45))stroke(c,line(q.road,0,q.to),'#54706b',q.half*2)
 if(near(side35.seg[0].x,side35.seg[0].z,1200))stroke(c,line(side35,0,sidePortal35),'#567270',8)
 if(near(west35.seg[0].x,west35.seg[0].z,500))stroke(c,line(west35,0,westPortal35),'#567270',8)
 const [P0,P1]=portal35
 // 구간마다 차도 폭이 다르므로 토막으로 나눠 그린다.
 const part=trackBetween(s-half*1.6,s+half*1.6)
 for(let i=1;i<part.length;i++)if(part[i].s<=P0||part[i-1].s>=P1)stroke(c,[part[i-1],part[i]],'#56726f',(split35(part[i].s)?3.86:asphalt35(part[i].s,1))*2)
 for(const q of rotary35)if(near(q.x,q.z,30)){c.lineWidth=q.road-q.island;c.strokeStyle='#56726f';c.beginPath();c.arc(q.x,q.z,(q.road+q.island)*.5,0,Math.PI*2);c.stroke();dot(c,q.x,q.z,q.island,'#2f5a41')}
 const tube=part.filter(q=>q.s>=P0-2&&q.s<=P1+2)
 if(tube.length>1){stroke(c,tube,'#10201c',11);stroke(c,tube,'#7f9a92',11,[2,3]);stroke(c,tube,'#2c4640',8)}
 for(const q of blocks35)if(near(q.x,q.z)&&['van','bus','barrier','crate','stall','garden43'].includes(q.kind)){c.save();c.translate(q.x,q.z);c.rotate(q.yaw);c.fillStyle='#223137';c.fillRect(-q.w,-q.h,q.w*2,q.h*2);c.restore()}
 return w
}
// 본관 안에서는 지금 있는 층의 방과 문을 그린다. 게임에서 지어낸 배치다.
function floorMap(c,d,up,k){
 const q=d.road33.inside,task=nextSchool35(d.road33),on=r=>r.floor===up||r.id==='stairs',at=id=>rooms35.find(r=>r.id===id)
 c.save();c.translate(wing35.x,wing35.z);c.rotate(wing35.yaw)
 c.fillStyle='#14292a';c.fillRect(-46,-18,92,18.4);c.lineWidth=.24;c.strokeStyle='#b9d2c9'
 for(const r of rooms35)if(on(r)){c.fillStyle=r.id.startsWith('hall')||r.id==='stairs'?'#5a7a74':'#3a5d57';c.fillRect(r.a0,r.b0,r.a1-r.a0,r.b1-r.b0);c.strokeRect(r.a0,r.b0,r.a1-r.a0,r.b1-r.b0)}
 c.fillStyle='#f2dfa8';for(const r of doors35)if(on(at(r.room)))r.turned?c.fillRect(r.a-.22,r.b-r.wide/2,.44,r.wide):c.fillRect(r.a-r.wide/2,r.b-.22,r.wide,.44)
 for(const f of finds35)if(on(at(f.room))&&!q?.taken.includes(f.id)){c.fillStyle=mint;c.fillRect(f.a-3/k,f.b-3/k,6/k,6/k)}
 if(task&&at(task.room)&&on(at(task.room)))dot(c,task.a,task.b,4.5/k,gold)
 c.restore()
}
function baseMap(road){
 const bitmap=document.createElement('canvas')
 bitmap.width=road?480:900;bitmap.height=road?780:600
 const c=bitmap.getContext('2d'),ox=road?190:188,oz=road?360:62
 c.scale(2,2);c.translate(ox,oz)
 c.fillStyle=road?'#172e31':'#15485d';c.fillRect(-ox,-oz,bitmap.width/2,bitmap.height/2)
 if(road){
  c.fillStyle='#243d3c'
  for(let x=-170;x<28;x+=21)for(let z=-340;z<24;z+=26)c.fillRect(x,z,19,24)
  c.fillStyle='#466466';c.fillRect(-19,-17,38,33)
  for(const q of shops34){c.fillStyle='#356c73';c.fillRect(q.x-(q.side<0?6:0),q.z-4,6,8)}
  c.lineJoin='round';c.lineCap='square'
  stroke(c,route33,'#486465',20);stroke(c,alley,'#43615d',5);stroke(c,alley,'#e7f4e5',1,[2,3])
  for(const [x,z,w,h] of blocks33)if(w>.5){c.fillStyle='#223137';c.fillRect(x-w,z-h,w*2,h*2)}
  c.fillStyle='#4b9f85';c.fillRect(-158,-341,20,23)
 }else{
  const coast=Array.from({length:65},(_,i)=>({x:i*5-140,z:curve24(i*5-140)}))
  stroke(c,coast,'#496664',22)
  for(const [x,z,r] of islands)dot(c,x,z,r,'#57766a')
  for(const x of docks){c.fillStyle='#b4cbbc';c.fillRect(x-2,curve24(x),4,18)}
  stroke(c,[{x:54,z:78},{x:246,z:78}],'#96a2aa',2,[6,4])
 }
 return {bitmap,ox,oz}
}
// 마지막 10초에는 목표 줄로 시간을 옮기고 미니맵에는 바람 방향을 남긴다.
export function lightsLabel44(c){
 if(urgentLights44(c))return wind44(c)
 return (noClock44(c)?wind44(c):seconds44(c)+'초')+' · '+c.part+'/3'
}
export function miniMap34($,text){
 const c=$('map34').getContext('2d'),bases=[]
 let north
 let last,clock,prevSeat,plan,stage,visible,px,pz,yaw,jam,inside,found,arrived,task
 return (d,o)=>{
  const road=!!d.road33,p=position23(d),i=d.seat,level=d.road33?.stage
  const button=$('radar34')
  const show=o.map34!==false&&!d.field25?.optic&&!d.field25?.roof
  if(button.hidden===show)button.hidden=!show
  const angle=p.yaw+(d.look||0),route=d.road33
  // 한 장 안에서도 목표가 여러 번 바뀐다. 정지한 채 조사를 마쳐도 이전 위치를 가리키지 않는다.
  const next=nextSchool35(route)
  const reset=last!==d||visible!==show||i!==prevSeat||level!==stage||task!==next||jam!==route?.jam35||
   inside!==route?.inside?.cast||found!==route?.found?.length||arrived!==route?.arrived
  if(!reset&&d.clock>=clock){
   if(d.clock-clock<3)return plan
   // 한 픽셀도 이동하지 않은 경우에만 더 기다린다. 근접 교전은 기존 주기를 유지한다.
   if(d.clock-clock<6&&route?.map&&i<0&&!inside&&Math.abs(angle-yaw)<.012&&
    (p.x-px)**2+(p.z-pz)**2<.085&&!d.held35&&!d.areas35?.length&&!d.foes.some(e=>!e.down&&gap(e,p)<18))return plan
  }
  px=p.x;pz=p.z;yaw=angle;jam=route?.jam35;inside=route?.inside?.cast
  found=route?.found?.length;arrived=route?.arrived
  visible=show;task=next
  last=d;clock=d.clock;prevSeat=i;stage=level
  plan=road?streetPlan34(d):null
  if(!show||!c)return plan
  const room=d.road33?.map?roomIn35(d):null,gym=d.road33?.map&&i<0&&inGym43(p.x,p.z),k=room||gym?3.3:road?(i>=0?.91:1.55):i>=3?.55:i>=0?.85:1.42
  const y=q=>q.z+(road?0:curve24(q.x,q.z)),a=p.yaw+(d.look||0)
  const title=gym&&!plan?.task?'한려관 · 급수대':road?plan.title:d.return34?(d.lift34?'도심 복귀':'부표 '+Math.ceil(gap(p,buoy34))+' m'):i>=3?'해상 · '+d.done.length+'/3':towns[nearestDock(p)]
  text('dist34',title.replace(/(\d) m$/,'$1\u00a0m'))
  // 다음 경유지 아래에 학교까지 남은 거리를 늘 보여 준다.
  const signal=mission44(d.road33),extra=signal&&signal.step>0&&signal.step<9
  const left=!!extra||road&&d.road33.map==='yeosu'&&!d.road33.arrived,row=$('left35')
  if(row){
   if(row.hidden===left)row.hidden=!left
   if(left)text('left35',!extra?'한려초 '+remain35(d):signal.step===8?
    lightsLabel44(signal):
    (signal.step+1)+'/10　'+(d.lights?'전지 ':'충전 ')+percent44(signal)+'%')
  }
  const label='미니맵 · '+title+' · 전체 경로 열기'
  if(button.getAttribute('aria-label')!==label)button.setAttribute('aria-label',label)
  const hill=!!d.road33?.map,base=hill?hillMap(p):bases[road?1:0]??=baseMap(road)
  c.setTransform(2,0,0,2,0,0);c.fillStyle=road?'#172e31':'#15485d';c.fillRect(0,0,160,116)
  c.translate(80,58);c.scale(k,k);c.translate(-p.x,-y(p))
  if(hill){
   // 보이는 사각형만 원본에서 복사한다. 노면 좌표와 해상도는 유지한다.
   const w=80/k,h=58/k,x=p.x-w,z=p.z-h
   c.drawImage(base.bitmap,2*(x+base.ox),2*(z+base.oz),4*w,4*h,x,z,2*w,2*h)
  }else c.drawImage(base.bitmap,-base.ox,-base.oz,base.bitmap.width/2,base.bitmap.height/2)
  if(gym){
   const q=halls35.hall.box,{w,h,door,half,edge}=court43
   c.save();c.translate(q.x,q.z);c.rotate(q.yaw)
   c.fillStyle='#517269';c.fillRect(-w,-h,w*2,h*2);c.fillRect(door-half,h,half*2,edge-h)
   c.fillStyle='#1d393c'
   for(const [x,z,a,b] of tables43)c.fillRect(x-a,z-b,2*a,2*b)
   dot(c,-8.3,6.4,4/k,mint);c.restore()
  }
  if(room)floorMap(c,d,room.id==='stairs'?+(inFrame35(wing35,p.x,p.z)[0]>20.025):room.floor,k)
  if(road){
   c.lineJoin='round'
   const passed=plan.done?[]:hill?trackBetween(plan.s-200,plan.s):route33.slice(0,stage+1)
   const later=hill?trackBetween(plan.goal??1e9,plan.s+260):route33.slice(stage+2)
   stroke(c,[...passed,p],mint,2/k,[3/k,3/k])
   stroke(c,[...plan.path,...later],gold,3/k)
   if(plan.path.length>1){
    const dest=plan.path[1],dx=dest.x-p.x,dz=dest.z-p.z
    const n=Math.max(1,Math.abs(dx*k)/71,Math.abs(dz*k)/48)
    c.save();c.translate(p.x+dx/n,p.z+dz/n);c.rotate(Math.PI/4)
    c.fillStyle=gold;c.fillRect(-4/k,-4/k,8/k,8/k);c.restore()
   }
  }else if(d.return34){
   if(!d.lift34){stroke(c,[{x:p.x,z:y(p)},{x:buoy34.x,z:y(buoy34)}],gold,2/k,[5/k,4/k]);dot(c,buoy34.x,y(buoy34),5/k,gold)}
  }else for(const [name,,q] of seaWork)if(!d.done.includes(name))dot(c,q.x,y(q),5/k,gold)
  if(road)for(const q of shops34){
   if(gap(q,p)>54||d.road33.visited?.includes(q.id))continue
   c.save();c.translate(q.x,q.z);c.scale(1/k,1/k)
   c.fillStyle='#a9efff';c.fillRect(-4,-3,8,7)
   c.beginPath();c.moveTo(-6,-3);c.lineTo(0,-8);c.lineTo(6,-3);c.fill()
   c.fillStyle=dark;c.fillRect(-1,0,2,4);c.restore()
  }
  const boxes=road?course33(d).supplies:supplies23
  for(let j=0;j<boxes.length;j++){
   const q=boxes[j]
   if(!(road?d.road33:d).found.includes(j)&&gap(q,p)<42){c.fillStyle=mint;c.fillRect(q.x-3/k,y(q)-3/k,6/k,6/k)}
  }
  // 뒤질 수 있는 차는 속이 빈 네모, 불과 연막과 조명탄은 둥근 자리로 나타낸다.
  if(road&&d.road33.map){
   c.lineWidth=1.6/k;c.strokeStyle=mint
   for(const [j,q] of trunks35.entries())if(gap(q,p)<54&&!d.road33.cars35?.includes(j))c.strokeRect(q.x-3.4/k,q.z-2.6/k,6.8/k,5.2/k)
   // 들를 곳은 마름모, 벌어지고 있는 사건은 금색 고리다.
   if(d.road33.map==='yeosu'){
    c.fillStyle=mint;for(const [j,q] of spots35.entries())if(gap(q,p)<70&&q.kind!=='hut'&&spotOpen35(d,j)){const r=2.9/k;c.beginPath();c.moveTo(q.x,q.z-r);c.lineTo(q.x+r,q.z);c.lineTo(q.x,q.z+r);c.lineTo(q.x-r,q.z);c.fill()}
    if(d.road33.scenes35){const w=c.lineWidth,l=c.strokeStyle;c.strokeStyle=gold;c.lineWidth=2/k;const all=scenesOf35(d);for(const j in all)if(live35(d,j)&&gap(all[j].at,p)<220){c.beginPath();c.arc(all[j].at.x,all[j].at.z,6/k,0,7);c.stroke()}c.lineWidth=w;c.strokeStyle=l}
    // 차가 막히는 자리는 주황 가위표다.
    for(const [j,q] of jams35.entries())if(!cleared35Jam(d,j)&&gap(q,p)<220){const w=c.lineWidth,l=c.strokeStyle,r=3.6/k;c.strokeStyle='#ff9a6b';c.lineWidth=2.4/k;c.beginPath();c.moveTo(q.x-r,q.z-r);c.lineTo(q.x+r,q.z+r);c.moveTo(q.x+r,q.z-r);c.lineTo(q.x-r,q.z+r);c.stroke();c.lineWidth=w;c.strokeStyle=l}
    if(d.road33.arrived)for(const q of people35(d))if(q.far<90)dot(c,q.x,q.z,3.2/k,'#bfe9ff')
   }
   for(const q of d.areas35||[])if(gap(q,p)<70){c.fillStyle=q.key==='fire'?'#ff8a3c88':q.key==='flash'?'#ff5a4866':'#cfd8d488';c.beginPath();c.arc(q.x,q.z,q.key==='flash'?5:zones35[q.key].radius,0,7);c.fill()}
  }
  if(d.road33?.lots43){
   // 북쪽이 고정된 지도에서 H도 바로 선다. 화면 밖 표시는 그리거나 글꼴을 조합하지 않는다.
   const rx=88/k,rz=66/k
   for(const {gate:q}of pads43)if(Math.abs(q.x-p.x)<rx&&Math.abs(q.z-p.z)<rz){
    dot(c,q.x,q.z,7.6/k,'#123342')
    c.fillStyle='#9affd7'
    for(const x of [-4,2])c.fillRect(q.x+x/k,q.z-4.5/k,2/k,9/k)
    c.fillRect(q.x-2/k,q.z-1/k,4/k,2/k)
   }
   for(const q of lots43)if(Math.abs(q.x-p.x)<rx&&Math.abs(q.z-p.z)<rz&&onLot43(d,q)){
    c.fillStyle=q.spec.open?'#91ebff':'#ffd381'
    const w=(q.spec.open?2.1:4.4)/k
    c.fillRect(q.x-w,q.z-3/k,w*2,6/k)
   }
  }
  d.cars.forEach((v,j)=>{
   if(j===i||road&&j>=3||gap(v,p)>(road?46:135))return
   c.fillStyle=j>=3?'#87ddff':'#fff8da'
   c.fillRect(v.x-4/k,y(v)-2.5/k,8/k,5/k)
  })
  if(o.coach!==false&&o.guide34!=='survival')for(const e of d.foes)if(sensed34(d,e))dot(c,e.x,y(e),3.1/k,'#ff755f')
  c.setTransform(2,0,0,2,160,116);c.rotate(a)
  c.fillStyle='#98fff332';c.beginPath();c.moveTo(0,0);c.arc(0,0,32,-2.15,-.99);c.fill()
  c.beginPath();c.moveTo(0,-11);c.lineTo(8,8);c.lineTo(0,5);c.lineTo(-8,8);c.closePath()
  c.fillStyle=mint;c.strokeStyle=dark;c.lineWidth=1.8;c.fill();c.stroke()
  c.setTransform(2,0,0,2,0,0)
  north??=compass34()
  c.drawImage(north,130,2,28,28)
  return plan
 }
}
// 고정된 북쪽 표시는 지도를 움직일 때마다 글꼴을 다시 해석하지 않도록 한 번만 그린다.
function compass34(){
 const badge=document.createElement('canvas')
 badge.width=badge.height=56
 const c=badge.getContext('2d')
 c.scale(2,2)
 dot(c,14,14,12,'#091b20de')
 c.fillStyle='#f5eed2';c.font='bold 13px sans-serif';c.textAlign='center';c.fillText('N',14,19)
 return badge
}
