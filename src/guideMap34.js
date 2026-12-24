import {shops34,interior34,buoy34} from './services34.js'
import {route33,blocks33,course33} from './route33.js'
import {plan35} from './route35.js'
import {trace35,side35,alleys35,houses35,portal35,sidePortal35,boxes35,blocks35} from './street35.js'
import {islands,docks,position23,nearestDock,towns,supplies23,gap,seaWork,openSight27} from './drive23.js'
import {curve24} from './shore24.js'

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
function stroke(c,path,color,width,dash=[]){
 c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash)
 c.beginPath()
 path.forEach((p,i)=>i?c.lineTo(p.x,p.z):c.moveTo(p.x,p.z))
 c.stroke();c.setLineDash([])
}
function dot(c,x,z,r,fill){
 c.fillStyle=fill;c.beginPath();c.arc(x,z,r,0,Math.PI*2);c.fill()
}
// 실제 도로와 건물 윤곽으로 그린 밑그림.
function hillMap(){
 const [x0,x1,z0,z1]=boxes35,bitmap=document.createElement('canvas')
 bitmap.width=Math.ceil(x1-x0)*2;bitmap.height=Math.ceil(z1-z0)*2
 const c=bitmap.getContext('2d'),ox=-x0,oz=-z0
 c.scale(2,2);c.translate(ox,oz);c.fillStyle='#1c3a2f';c.fillRect(x0,z0,x1-x0,z1-z0)
 c.lineJoin='round'
 const line=(road,a,b)=>{const out=[];for(let s=a;s<b;s+=4)out.push(road.at(s,0));out.push(road.at(b,0));return out}
 c.fillStyle='#3d5a55'
 for(const {ring} of houses35){c.beginPath();ring.forEach(([x,z],i)=>i?c.lineTo(x,z):c.moveTo(x,z));c.fill()}
 for(const q of alleys35)stroke(c,line(q.road,0,q.to),'#54706b',q.half*2)
 stroke(c,line(side35,0,sidePortal35),'#567270',9)
 stroke(c,trace35.filter(q=>q.s<=portal35[0]),'#56726f',10)
 stroke(c,trace35.filter(q=>q.s>=portal35[1]),'#56726f',12)
 const tube=trace35.filter(q=>q.s>=portal35[0]-2&&q.s<=portal35[1]+2)
 stroke(c,tube,'#10201c',11);stroke(c,tube,'#7f9a92',11,[2,3]);stroke(c,tube,'#2c4640',8)
 for(const q of blocks35)if(['van','bus','barrier','crate'].includes(q.kind)){c.save();c.translate(q.x,q.z);c.rotate(q.yaw);c.fillStyle='#223137';c.fillRect(-q.w,-q.h,q.w*2,q.h*2);c.restore()}
 return {bitmap,ox,oz}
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
export function miniMap34($,text){
 const c=$('map34').getContext('2d'),bases=[]
 let last,clock,prevSeat,plan,stage
 return (d,o)=>{
  const road=!!d.road33,p=position23(d),i=d.seat,level=d.road33?.stage
  const button=$('radar34')
  const show=o.map34!==false&&!d.field25?.optic&&!d.field25?.roof
  if(button.hidden===show)button.hidden=!show
  if(last===d&&d.clock>=clock&&d.clock-clock<3&&i===prevSeat&&level===stage)return plan
  last=d;clock=d.clock;prevSeat=i;stage=level
  plan=road?streetPlan34(d):null
  if(!show||!c)return plan
  const k=road?(i>=0?.91:1.55):i>=3?.55:i>=0?.85:1.42
  const y=q=>q.z+(road?0:curve24(q.x,q.z)),a=p.yaw+(d.look||0)
  const title=road?plan.title:d.return34?(d.lift34?'도심 복귀':'부표 '+Math.ceil(gap(p,buoy34))+' m'):i>=3?'해상 · '+d.done.length+'/3':towns[nearestDock(p)]
  text('dist34',title)
  const label='미니맵 · '+title+' · 전체 경로 열기'
  if(button.getAttribute('aria-label')!==label)button.setAttribute('aria-label',label)
  const hill=!!d.road33?.map,key=hill?2:road?1:0,base=bases[key]??=hill?hillMap():baseMap(road)
  c.setTransform(2,0,0,2,0,0);c.fillStyle=road?'#172e31':'#15485d';c.fillRect(0,0,160,116)
  c.translate(80,58);c.scale(k,k);c.translate(-p.x,-y(p))
  c.drawImage(base.bitmap,-base.ox,-base.oz,base.bitmap.width/2,base.bitmap.height/2)
  if(road){
   c.lineJoin='round'
   const passed=hill?trace35.filter(q=>q.s<plan.s):route33.slice(0,stage+1)
   const later=hill?trace35.filter(q=>q.s>(plan.goal??1e9)):route33.slice(stage+2)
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
  dot(c,144,16,12,'#091b20de')
  c.fillStyle='#f5eed2';c.font='bold 13px sans-serif';c.textAlign='center';c.fillText('N',144,21)
  return plan
 }
}
