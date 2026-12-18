export const docks=[-132,-56,32,110,190]
export const towns=['이순신광장','여수수산시장','종포해양공원','하멜전시관','하멜등대']
export const roadblocks=[[-101,2,2,1.3],[-22,-6,3,1.2],[75,2,2,1.6],[145,-7,2,1]]
export const fleet=[
 ['경차',0,15,5,1.75,0xe6b553],['SUV',1,17,4.1,2.2,0x386b70],['소형 화물차',2,13,3.6,2.3,0xc0d0bf],
 ['소형 어선',0,10,3,3.26,0x25888a],['고속 모터보트',2,22,6,3.1,0xfcf2cb],['해양 구조정',4,15,4,3.7,0xe46228]
]
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v))
export const gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
export const nearestDock=p=>docks.reduce((a,x,i)=>Math.abs(p.x-x)<Math.abs(p.x-docks[a])?i:a,0)
export function station23(i){
 const sea=i>=3
 return {x:docks[fleet[i][1]]+(sea?4.1:0),z:sea?16:1,yaw:sea?Math.PI:Math.PI/2,v:0,steer:0,spin:0,tilt:0,brake:false}
}
export function newCoast(){
 return {v:1,x:docks[0]-1.3,z:3.05,yaw:Math.PI/2,seat:-1,look:0,cab:false,lights:true,clock:0,flare:0,
  cars:fleet.map((_,i)=>({...station23(i),fuel:100,hp:100,cargo:0,locked:i===1,flat:i===2})),
  items:{key:1,battery:1,fuel:2,repair:1,hull:1,flare:2,bag:0},done:[],found:[],foes:[-103,-81,-33,7,58,93,138,175].map((x,i)=>({x,z:i%2?-3:1,down:0}))}
}
export const rectHit=(x,z,r,[cx,cz,w,d])=>Math.abs(x-cx)<w+r&&Math.abs(z-cz)<d+r
export function onLand(x,z,r=.37){
 if(docks.some(px=>Math.abs(x-px)<1.83-r)&&z>8&&z<20-r)return true
 return x>-151+r&&x<211-r&&z>-12+r&&z<8.9-r&&!roadblocks.some(b=>rectHit(x,z,r,b))
}
export function hull23(v,i){
 const half=fleet[i][4],radius=i>=3?1.32:1
 const dx=Math.sin(v.yaw)*(half-radius),dz=-Math.cos(v.yaw)*(half-radius)
 return [-1,0,1].map(d=>({x:v.x+dx*d,z:v.z+dz*d,r:radius}))
}
function contact23(p,v,i,r){
 return hull23(v,i).some(q=>gap(p,q)<q.r+r)
}
export function clear23(d,i,x,z,yaw){
 const sea=i>=3
 for(const p of hull23({x,z,yaw},i)){
  if(sea?!onWater(p.x,p.z,p.r):p.z>5.45-p.r||!onLand(p.x,p.z,p.r))return false
  if(d.cars.some((v,k)=>i!==k&&sea===(k>=3)&&gap(p,v)<6&&contact23(p,v,k,p.r)))return false
 }
 return true
}
export function walkable(d,x,z){
 return onLand(x,z)&&!d.cars.some((v,i)=>i<3&&contact23({x,z},v,i,.36))
}
export function walk23(d,dx,dz){
 if(walkable(d,d.x+dx,d.z))d.x+=dx
 if(walkable(d,d.x,d.z+dz))d.z+=dz
}
export function nearVehicle(d){
 let nearest=-1,distance=Infinity
 for(const [i,v] of d.cars.entries()){
  const dist=gap(d,v)
  if(dist<(i>=3?5.4:3.5)&&dist<distance){nearest=i;distance=dist}
 }
 return nearest
}
export function board23(d,i){
 if(d.seat!==-1||i<0||i!==nearVehicle(d))return ''
 const v=d.cars[i]
 for(const [flag,k,desc] of [['locked','key','자동차 열쇠'],['flat','battery','예비 배터리']]){
  if(v[flag]){
   if(!d.items[k])return desc+' 필요 · 보급함을 확인하세요.'
   d.items[k]--;v[flag]=false
  }
 }
 d.seat=i;d.cab=false;d.look=0
 return fleet[i][0]+' 탑승 · 방향키로 이동'
}
export function leave23(d){
 const i=d.seat,v=d.cars[i]
 if(!v)return ''
 if(Math.abs(v.v)>.42)return '먼저 정지하세요.'
 let q
 if(i>=3){
  const x=docks[nearestDock(v)],z=clamp(v.z,10,18.9)
  if(Math.hypot(v.x-x,v.z-z)>5.36)return '선착장에 바짝 붙여 정박하세요.'
  q={x,z}
 }else for(let j=0;j<16;j++){
  const a=v.yaw+Math.PI/2+j*Math.PI/8,x=v.x+2.18*Math.sin(a),z=v.z-2.18*Math.cos(a)
  if(walkable(d,x,z)&&!d.foes.some(p=>!p.down&&gap(p,{x,z})<1)){q={x,z};break}
 }
 if(!q)return '내릴 공간이 없습니다. 위치를 옮겨 보세요.'
 v.v=0;d.seat=-1;d.x=q.x;d.z=q.z;d.yaw=v.yaw;d.cab=false;d.look=0
 return i>=3?'선착장에 내렸습니다.':'차에서 내렸습니다.'
}
export function drive23(d,throttle,turn,brake,wet=false){
 const i=d.seat,v=d.cars[i]
 if(!v)return ''
 const sea=i>=3,[,,top,power]=fleet[i],last=v.v
 const can=v.hp>0&&v.fuel>0
 const oppose=throttle*last<0
 if(brake)v.hold=true
 else if(throttle||!last)v.hold=false
 brake=brake||v.hold
 v.brake=!!brake||oppose
 const stop=brake?(sea?5.7:wet?8:13):!can?4:!throttle?(sea?1.4:2.5):0
 if(stop)v.v=Math.sign(last)*Math.max(0,Math.abs(last)-stop/30)
 else v.v=clamp(last+throttle*power*(oppose?2:1)/30,-top*.32,top*(wet&&!sea?.84:1))
 v.steer+=(turn-v.steer)*(sea?.075:.21)
 v.tilt+=((v.v-last)-v.tilt)*.21
 const yaw=v.yaw+v.steer*(sea?.032:.055)*clamp(v.v/(sea?3.4:2.5),-1,1)
 const x=v.x+Math.sin(yaw)*v.v/30,z=v.z-Math.cos(yaw)*v.v/30
 if(!clear23(d,i,x,z,yaw)){
  if(Math.abs(v.v)>7&&!sea)v.glass=true
  if(Math.abs(v.v)>2)v.hp=Math.max(0,v.hp-Math.ceil(Math.abs(v.v)*1.55))
  v.v=0;return Math.abs(last)>2?'충돌 · 내구도 '+v.hp+'%':''
 }
 v.spin+=v.v/9;v.x=x;v.z=z;v.yaw=yaw
 v.fuel=Math.max(0,v.fuel-Math.abs(v.v)*(sea?.004:.0028))
 if(!sea)for(const e of d.foes){
  if(!e.down&&Math.abs(v.v)>2&&contact23(e,v,i,.27)){
   e.down=1;v.hp=Math.max(0,v.hp-4);v.v*=.71;return '감염자 충돌 · 차체 손상'
  }
 }
 return !can&&throttle?'운행 불가 · 가방에서 정비하거나 긴급 귀환하세요.':''
}
export function traffic23(d){
 const v=d.cars[d.seat]
 for(const e of d.foes){
  if(e.down){e.down=Math.min(30,e.down+1);continue}
  if(!v||d.seat>=3||gap(e,v)>6+Math.abs(v.v)*1.5)continue
  const a=Math.atan2(v.x-e.x,v.z-e.z),x=e.x+.05*Math.sin(a),z=e.z+.05*Math.cos(a)
  if(walkable(d,x,z)){e.x=x;e.z=z}
 }
}

export const islands=[[-97,80,9],[2,57,7],[153,102,15],[-50,158,17],[45,78,16.5],[254,78,18]]
export const wreck={x:106,z:89}
export const castaway={x:-112,z:53}
export const goods={x:19,z:111}
export function onWater(x,z,r){
 if(x< -161+r||x>221-r||z<9+r||z>188-r)return false
 if(docks.some(px=>Math.abs(x-px)<1.82+r&&z<20+r))return false
 if([108,193].some(x0=>[-1,1].some(sign=>Math.hypot(x-x0,z-78-sign*4.6)<r+1.54)))return false
 if(islands.some(([cx,cz,size])=>Math.hypot(x-cx,z-cz)<size+r))return false
 return Math.hypot(x-wreck.x,z-wreck.z)>r+4.3
}
export const seaWork=[['구조','표류자 구조',castaway,6],['화물','보급품 회수',goods,6],['폐선','감염선 조사',wreck,11]]
export function seaJob(d){
 if(d.seat<3)return
 return seaWork.find(([k,,p,r])=>!d.done.includes(k)&&gap(d.cars[d.seat],p)<r)
}
export function salvage23(d){
 const job=seaJob(d)
 if(!job)return ''
 const [key,label]=job,v=d.cars[d.seat]
 if(Math.abs(v.v)>2)return '속력을 줄인 뒤 다시 시도하세요.'
 if(key==='폐선'&&!d.flare&&d.items.flare>0){d.flare=360;d.items.flare--;return '조명탄 발사 · 감염자가 물러나면 다시 조사하세요.'}
 if(key==='화물'){d.items.fuel+=d.items.bag?2:1;d.items.hull++}
 d.done.push(key);return label+' 완료 · '+(d.done.length===3?'하멜등대 선착장으로 귀환하세요.':'지도에서 다음 목표를 찾으세요.')
}
export function tow23(d){
 const i=d.seat
 if(i<0){d.x=docks[nearestDock(d)];d.z=7;d.yaw=Math.PI;return}
 const v=d.cars[i]
 const starts=docks.map(x=>({x:x+(i>=3?4.1:0),z:i>=3?16:1})).sort((a,b)=>gap(a,v)-gap(b,v))
 const yaw=i>=3?Math.PI:Math.PI/2
 const q=starts.find(p=>clear23(d,i,p.x,p.z,yaw))
 if(!q)return
 Object.assign(v,q,{yaw,v:0,steer:0,tilt:0,fuel:Math.max(v.fuel,28),hp:Math.max(v.hp,35)})
 d.look=0;d.cab=false
}

export const cargoNames={key:'자동차 열쇠',battery:'예비 배터리',fuel:'연료통',repair:'차량 수리 키트',hull:'선박 수리 키트',flare:'해상 조명탄',bag:'방수 가방'}
export const supplies23=docks.map((x,i)=>({x:x+4,z:6,id:i}))
export const position23=d=>d.cars[d.seat]||d
export function mission23(d){
 const next=seaWork.find(([k])=>!d.done.includes(k))
 if(d.finish)return '구조 완료 · 자유 탐험'
 if(d.seat<3)return towns[nearestDock(position23(d))]+' · 선착장에서 배를 타세요'
 const [,label,p]=next||['귀환','하멜등대 정박',{x:docks[4]-4.1,z:16}],v=position23(d)
 const a=Math.atan2(p.x-v.x,v.z-p.z)-v.yaw
 const dir=['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(a*4/Math.PI)%8+8)%8]
 return label+'　'+dir+' '+Math.round(gap(v,p))+' m'
}
export function action23(d){
 if(d.seat>=0){
  const job=seaJob(d)
  if(job)return ['sea',job[1]]
  return ['exit',d.seat>=3?'정박 · 하선':'하차']
 }
 const crate=supplies23.find(q=>!d.found.includes(q.id)&&gap(q,d)<2)
 if(crate)return ['box','보급함 열기',crate.id]
 const id=nearVehicle(d)
 if(id>=0)return ['board',fleet[id][0]+' 탑승',id]
 return ['map','운항 지도']
}
export function use23(d){
 const [action,,i]=action23(d)
 if(action==='board')return board23(d,i)
 if(action==='exit'){
  const boat=d.seat>=3,msg=leave23(d)
  if(boat&&d.seat<0&&d.done.length===3&&nearestDock(d)===4&&!d.finish){
   d.finish=true;return '구조 성공 · 생존자와 보급품을 하멜등대에 인계했습니다.'
  }
  return msg
 }
 if(action==='sea')return salvage23(d)
 if(action==='box'){
  d.found.push(i);d.items.fuel++;d.items.repair++;d.items.hull++
  d.items.bag=1;d.items.flare++
  return '방수 가방 · 연료 · 수리 키트 · 조명탄 획득'
 }
 return ''
}
export function item23(d,id){
 const i=d.seat,v=d.cars[i]
 if(!v||id==='cargo'&&v.cargo===0)return ''
 if(id==='stow'&&d.items.fuel&&v.cargo<(i===2?5:2)){v.cargo++;d.items.fuel--;return '연료통 보관'}
 if(id==='cargo'){d.items.fuel++;v.cargo--;return '연료통 회수'}
 if(!(d.items[id]>0))return ''
 if(id==='fuel'&&v.fuel<100)v.fuel=Math.min(100,v.fuel+65)
 else if(id===(i>=3?'hull':'repair')&&v.hp<100){v.hp=Math.min(100,v.hp+65);if(v.hp===100)v.glass=false}
 else if(id==='flare'&&i>=3&&d.flare===0)d.flare=360
 else return ''
 d.items[id]--;return cargoNames[id]+' 사용'
}
export function coastTick(d,x,up,brake,wet){
 d.clock++;d.flare=Math.max(0,d.flare-1)
 let msg=''
 if(d.seat<0){
  const speed=.17/Math.max(1,Math.hypot(x,up)),a=d.yaw
  walk23(d,(x*Math.cos(a)+up*Math.sin(a))*speed,(x*Math.sin(a)-up*Math.cos(a))*speed)
  if(d.seat<0&&d.foes.some(p=>!p.down&&gap(d,p)<.9)){tow23(d);msg='감염자를 피해 가까운 부두로 이동했습니다.'}
 }else msg=drive23(d,up,x,brake,wet)
 traffic23(d);return msg
}
export function validCoast(d){
 const num=(n,l=-1e6,h=1e6)=>Number.isFinite(n)&&n>=l&&n<=h
 const list=(a,allow)=>Array.isArray(a)&&a.length===new Set(a).size&&a.every(v=>allow.includes(v))
 if(!d||d.ready!=null&&!num(d.ready,0,1e10)||d.weather!=null&&!['sun','rain'].includes(d.weather)||d.night!=null&&typeof d.night!=='boolean'||d.v!==1||!Number.isInteger(d.seat)||!num(d.seat,-1,5)||!num(d.x)||!num(d.z)||!num(d.yaw)||!num(d.look)||!num(d.clock,0,1e10)||!num(d.flare,0,360))return false
 if(!['lights','cab'].every(k=>typeof d[k]==='boolean')||d.finish!==undefined&&typeof d.finish!=='boolean')return false
 if(!list(d.done,seaWork.map(j=>j[0]))||!list(d.found,[0,1,2,3,4])||!Object.keys(cargoNames).every(k=>Number.isSafeInteger(d.items?.[k])&&num(d.items[k],0,100)))return false
 if(!Array.isArray(d.foes)||d.foes.length!==8||!d.foes.every(e=>e&&num(e.x,-152,212)&&num(e.z,-13,10)&&num(e.down,0,30)))return false
 if(!Array.isArray(d.cars)||d.cars.length!==fleet.length||!d.cars.every(p=>p&&num(p.x)&&num(p.z)&&num(p.yaw)&&num(p.v,-10,22)&&num(p.spin,-1e10,1e10)&&num(p.tilt,-2,2)&&num(p.steer,-1,1)&&num(p.hp,0,100)&&num(p.fuel,0,100)&&Number.isInteger(p.cargo)&&num(p.cargo,0,5)&&(p.glass==null||typeof p.glass==='boolean')&&(p.hold==null||typeof p.hold==='boolean')&&['locked','flat','brake'].every(k=>typeof p[k]==='boolean')))return false
 return (d.seat>=0||walkable(d,d.x,d.z))&&d.cars.every((p,i)=>clear23(d,i,p.x,p.z,p.yaw))
}

// Cast in short steps so a parked vehicle or road barrier shields actors behind it.
export function wave23(d){
 if(d.seat!==-1||d.ready>d.clock)return ''
 d.ready=d.clock+17
 for(let i=1;i<=90;i++){
  const x=d.x+Math.sin(d.yaw)*i*.1,z=d.z-Math.cos(d.yaw)*i*.1
  if(roadblocks.some(b=>rectHit(x,z,.1,b)))break
  const v=d.cars.find((v,j)=>j<3&&contact23({x,z},v,j,.09))
  if(v){v.hp=Math.max(0,v.hp-3);v.glass=true;return '차체 충격 · 유리 손상'}
  const e=d.foes.find(q=>!q.down&&Math.hypot(q.x-x,q.z-z)<.48+i*.003)
  if(e){e.down=1;return '파동 장갑 · 감염자 처치'}
 }
 return ''
}
