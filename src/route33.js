import {validField34} from './field34.js'
import {interior34,shops34,fixtures34} from './services34.js'
import {far35,wall35} from './street35.js'
import {openBox35,validItems35} from './items35.js'
import {validDeal35} from './deal35.js'
import {course35,goal35,roadTick35,behind35,validRoad35,haven35,inside35} from './route35.js'
function validLessons34(v){
 return v===undefined||!!v&&Number.isInteger(v.deaths)&&v.deaths>=0&&v.deaths<=99&&
 ['moved','attacked','healed','looted','rides'].every(name=>typeof v[name]==='boolean')
}
// A walkable, compressed version of the city. Geometry, collision, save
// validation, the map and the HUD all use the same local metre coordinates.
export const route33=[
 ['이순신광장',0,8],['중앙동 상가',0,-38],['서시장 방면',0,-68],['서교동 서시장',-86,-68],
 ['여서동 진입로',-86,-144],['여문문화의 거리',-86,-210],['여문1로',-148,-210],
 ['학교 앞 횡단보도',-148,-295],['여수한려초등학교 정문',-148,-338]
].map(([name,x,z])=>({name,x,z}))
export const last33=route33.length-1
export const supplies33=[[-3.4,-21],[-58,-74.8],[-93,-164],[-141.6,-262]].map(([x,z])=>({x,z}))
export const photo33={x:-2.2,z:7}
const city33={name:'여수한려초등학교까지',route:route33,last:last33,supplies:supplies33,safe:'정문 앞은 안전지대입니다.',title:'한려초까지 가는 길'}
export const course33=d=>d.road33?.map?course35:city33
export const safe33=z=>z<=-317
// 안전지대는 좌표 한 줄이 아니라 장소로 판단한다.
export const haven33=(x,z)=>far35(z)?haven35(x,z):safe33(z)
const distance=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
const position=d=>d.cars[d.seat]||d
export const lanes33=[
 // origin, direction (0 north / 1 west), length, half width, district
 [0,-16,0,52,10,0],[0,-68,1,86,10,1],[-86,-68,0,142,11,2],
 [-86,-210,1,62,10,3],[-148,-210,0,128,11,4]
]
export const blocks33=[
 // middle x,z, half extents, height and model
 [-12,-3,5,10,6,'ship'],
 [7.5,-8,1.6,4.6,3.2,'bus'],[4.9,-50,1.9,.52,1,'barrier'],
 [-23,-62.2,2.6,1,1.8,'van'],[-43,-72.7,.6,1.75,1,'barrier'],
 [-80,-102,1.5,4.6,3.1,'bus'],[-90,-129,1.9,.48,1,'barrier'],
 [-92,-175,1,2.45,1.8,'van'],[-109,-204,2.4,1,1.8,'van'],
 [-142,-246,1.52,4.6,3.2,'bus'],[-153,-284,1.9,.52,1,'barrier'],
 [-155.5,-338,4.4,.4,2,'gate'],[-140.5,-338,4.4,.4,2,'gate']
]
// Physical fixtures use the same footprint in camera, body and projectile checks.
blocks33.push([photo33.x,photo33.z,.56,.1,1.55,'board'])
for(const p of supplies33)blocks33.push([p.x,p.z,.52,.39,.92,'supply'])
for(const [x,z] of [[5.55,-52.6],[-5.55,-52.6],[-80.45,-191.6],[-91.55,-191.6],[-129.6,-215.55],[-129.6,-204.45],[-142.45,-297.6],[-153.55,-297.6]])blocks33.push([x,z,.125,.125,4,'light'])
for(let i=0;i<7;i++)for(const sign of [-1,1])blocks33.push([-25.6-i*6.2,-68-sign*(i===5?8.9:9.3),1.48,.6,1.22,'stall'])
export const roadside33=[]
for(const [x,z,west,len,w,area] of lanes33){
 for(const side of [-1,1])for(let t=area===0?6:15;t<len-11;t+=area===3?9:14){
  const a=side*(w-3.1),X=west?x-t:x+a,Z=west?z+a:z-t
  if(blocks33.some(([u,v,r,s])=>Math.abs(u-X)<r+1.6&&Math.abs(v-Z)<s+1.6))continue
  const kind=(t+side)%4===0||area===1?'lamp':'tree'
  roadside33.push([X,Z,kind,area,side,west])
  blocks33.push([X,Z,.28,.28,4,kind])
 }
}
for(const q of shops34)for(const [side,v,u,w,h] of fixtures34)blocks33.push([q.x+q.side*u,q.z+side*v,h,w,1.95,'shelf'])
const buckets=new Map()
const cell=(x,z)=>Math.floor(x/16)*128+Math.floor(z/16)
for(const b of blocks33){
 const [x,z,w,h]=b
 for(let i=Math.floor((x-w-2)/16);i<=Math.floor((x+w+2)/16);i++)
  for(let j=Math.floor((z-h-2)/16);j<=Math.floor((z+h+2)/16);j++){
   const key=i*128+j
   if(!buckets.has(key))buckets.set(key,[])
   buckets.get(key).push(b)
  }
}
export function street33(x,z,r=0){
 return Math.abs(x)<=19-r&&z<=16-r&&z>=-17+r
  ||Math.abs(x)<=10-r&&z<=-12-r&&z>=-78+r
  ||x<=10-r&&x>=-97+r&&Math.abs(z+68)<=10-r
  ||Math.abs(x+86)<=11-r&&z<=-58-r&&z>=-220+r
  ||x<=-75-r&&x>=-159+r&&Math.abs(z+210)<=10-r
  ||Math.abs(x+148)<=11-r&&z<=-200-r&&z>=-342+r
  // Service alley behind the covered stalls and its two access lanes.
  ||x<=-16-r&&x>=-72+r&&z<=-76-r&&z>=-87+r&&(x>=-21+r||x<=-67-r||z<=-82-r)
  ||!!interior34(x,z,r)
}
export function wall33(x,z,r=0,y=0){
 if(far35(z))return wall35(x,z,r,y)
 if(!street33(x,z,r))return 'stone'
 const list=buckets.get(cell(x,z))
 if(list)for(let i=0;i<list.length;i++){
  const b=list[i]
  if(y<b[4]&&Math.abs(x-b[0])<b[2]+r&&Math.abs(z-b[1])<b[3]+r)return b[5]==='ship'||b[5]==='tree'?'wood':'metal'
 }
 return false
}
export const open33=(x,z,r=.37)=>!wall33(x,z,r)
export function startRoad33(d){
 const start=route33[0]
 Object.assign(d,{x:start.x,z:start.z,yaw:0,night:false,weather:'sun',road33:{v:1,stage:0,photo:false,found:[],arrived:false}})
 d.field25.auto=false
 ;[[3.45,-13],[-89.4,-82],[-144.5,-226]].forEach(([x,z],i)=>Object.assign(d.cars[i],{x,z,yaw:0}))
 ;[[2.3,-41],[-29,-65],[-67,-70],[-85,-115],[-83,-157],[-111,-212],[-150,-256],[-146,-299]].forEach(([x,z],i)=>Object.assign(d.foes[i],{x,z,face:Math.PI}))
 return d
}
export function validRoad33(d){
 const a=d.road33,{last,supplies}=course33(d)
 return !!a&&(a.map===undefined?a.nest===undefined&&a.kills===undefined&&!far35(position(d).z):validRoad35(a))&&(d.seat>=0||a.map===undefined||inside35(d))&&validField34(d)&&validItems35(d)&&validDeal35(a)&&(a.visited===undefined||Array.isArray(a.visited)&&new Set(a.visited).size===a.visited.length&&a.visited.every(i=>Number.isInteger(i)&&!!shops34[i]))&&validLessons34(a.lessons)&&a.v===1&&Number.isInteger(a.stage)&&a.stage>=0&&a.stage<=last&&
  Array.isArray(a.found)&&a.found.length===new Set(a.found).size&&a.found.every(i=>Number.isInteger(i)&&i>=0&&i<supplies.length)&&
  typeof a.photo==='boolean'&&a.arrived===(a.stage===last)&&d.seat<3&&d.run24?.winch===-2&&!!d.field25&&!d.field25.roof&&!d.signal32&&!d.rain26&&!d.finish&&!d.hoist24
}
export function goal33(d){
 if(d.road33.map)return goal35(d)
 const p=position(d),a=d.road33
 if(a.arrived)return '도착 · 여수한려초등학교'
 if(safe33(p.z)&&d.seat>=0)return '정차 후 내려서 정문까지 걸어가세요'
 const next=route33[a.stage+1],angle=Math.atan2(next.x-p.x,p.z-next.z)-p.yaw-(d.look||0)
 const arrow='↑↗→↘↓↙←↖'[(Math.round(angle*4/Math.PI)%8+8)%8]
 return arrow+' '+next.name+' · '+Math.max(1,Math.round(distance(p,next)))+' m'
}
export function roadTick33(d,easy){
 if(d.road33.map)return roadTick35(d,easy)
 const p=position(d),a=d.road33
 if(a.arrived)return ''
 const gate=route33[last33]
 if(d.seat<0&&!d.air29&&!d.high29&&Math.abs(p.x-gate.x)<=3&&p.z<=gate.z+3.5){
  a.stage=last33;a.arrived=true
  return '여수한려초등학교 정문 도착'
 }
 // A player can cut across a junction or take the alley instead of walking
 // exactly over a marker. Count a passed turn as well as a near approach.
 for(let i=last33-1;i>a.stage;i--){
  const q=route33[i],next=route33[i+1]
  const corner=route33[i-1].x===q.x?next.x!==q.x:next.z!==q.z
  const approach=corner?(next.x<q.x?Math.abs(p.z-q.z):Math.abs(p.x-q.x)):distance(p,q)
  if(approach<=(corner?3.2:8)&&distance(p,q)<12||(next.x<q.x?p.x<=q.x-2&&Math.abs(p.z-q.z)<=20:p.z<=q.z-2&&Math.abs(p.x-q.x)<=12)){
   a.stage=i
   return q.name+' · 경유지 통과'
  }
 }
 return ''
}
// back이 있으면 경유지까지 가지 않고 그만큼만 뒤로 물러난 길 위에서 일어난다.
export function respawn33(d,walkable,back=0){
 const {route,last}=course33(d),near=back?behind35(d,(x,z)=>walkable(d,x,z),back):null
 // 실제 거리 경로에서 도착한 뒤에는 교문으로 돌아온다.
 const home=d.road33.map&&d.road33.arrived,q=route[home?last:Math.min(last-1,d.road33.stage)],next=home?course33(d).supplies.at(-1):route[Math.min(last,d.road33.stage+1)]
 delete d.road33.evade
 if(d.seat>=0)d.cars[d.seat].v=0
 d.seat=-1;d.cab=false;d.look=0;d.moveX25=d.moveZ25=0
 d.yaw=Math.atan2(next.x-q.x,q.z-next.z)
 delete d.entry24;delete d.exit25
 if(near){d.x=near.x;d.z=near.z;d.yaw=near.yaw;d.run24.hurt=d.clock+60;return}
 for(let r=0;r<=9;r+=.8)for(let j=0;j<16;j++){
  const x=q.x+r*Math.cos(j*Math.PI/8),z=q.z+r*Math.sin(j*Math.PI/8)
  if(walkable(d,x,z)&&!d.foes.some(e=>!e.down&&Math.hypot(x-e.x,z-e.z)<2)){
   d.x=x;d.z=z;d.run24.hurt=d.clock+60;return
  }
 }
}
export function collect33(d,i){
 const a=d.road33,{supplies}=course33(d)
 if(a.found.includes(i)||!supplies[i]||distance(d,supplies[i])>2.25)return ''
 a.found.push(i)
 if(a.map)return openBox35(d,i)
 d.run24.med=Math.min(d.run24.med+1,5)
 for(const j of [2,3,5])d.kit.reserve[j]=Math.min(200,d.kit.reserve[j]+(j===2?9:3))
 d.items.fuel=Math.min(100,d.items.fuel+1)
 return '보급함 · 붕대와 탄약, 연료 확보'
}
