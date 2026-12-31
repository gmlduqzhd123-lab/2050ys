// Metres in local survey coordinates. Use the same outlines for physics, map and scenery.
export const sectors={
 G:{name:'여수수산시장',job:'냉동창고 전원 복구',gift:'붕대',weapon:4,color:0x376c75,place:'경매장',x:-6,
  blocks:[[-8,10,7,3,'fish'],[6,8,8,3,'fish'],[0,2,3,5,'beer'],[-10,-5,3,5,'fish'],[6,-5,8,2,'fish'],[-4,-13,8,3,'fish'],[8,-17,4,3,'beer'],[3.95,-11.77,.29,5.41,'cold'],[9.83,-11.77,.29,5.41,'cold'],[6.89,-14.34,5.89,.28,'cold']]},
 K:{name:'돌산대교',job:'통제 게이트 개방',gift:'탄약',weapon:9,color:0x9c5244,place:'교량 검문소',x:5,
  blocks:[[-5,10,2.5,6,'car'],[3,7,2.5,5,'car'],[-3,-1,3,9,'bus'],[10,0,2.6,5,'car'],[-9,-9,3,6,'car'],[2,-14,3,6,'car'],[9,-18,3,4,'crate']]},
 L:{name:'오동도',job:'숲길 경보 해제',gift:'치료제',weapon:10,color:0x42694c,place:'동백숲',x:-7,
  blocks:[[-9,12,4,5,'grove'],[2,9,4,5,'grove'],[10,6,5,6,'grove'],[-5,4,3,5,'grove'],[0,-3,5,5,'grove'],[-11,-7,4,3,'grove'],[10,-7,3,4,'grove'],[-4,-14,4,6,'grove'],[5,-16,4,4,'grove']]},
 H:{name:'여수엑스포역',job:'막차 무전 송신',gift:'구급팩',weapon:8,color:0x436480,place:'승강장',x:4,
  blocks:[[-9,7,4,21,'train'],[10,7,4,20,'train'],[0,6,4,2,'crate'],[-1,-6,3,3,'crate'],[-8,-14,4,14,'train'],[11,-14,3,13,'train'],[3,-17,5,1,'crate']]},
 P:{name:'낭만포차거리',job:'야간 방송 복구',gift:'식량',weapon:6,color:0xa23230,place:'해안 무대',x:-5,
  blocks:[[-9,12,5,5,'tent'],[-3,9,4,3,'tent'],[-6,5,5,4,'tent'],[7,4,4,3,'beer'],[1,-2,4,4,'beer'],[-10,-8,5,5,'tent'],[3,-8,4,3,'tent'],[-4,-16,5,5,'tent'],[7,-16,3,4,'beer']]},
 J:{name:'해상케이블카',job:'케이블카 비상 구동 장치 가동',gift:'수리 부품',weapon:5,color:0x997643,place:'상부 정류소',x:6,
  blocks:[[-9,9,4,6,'cabin'],[2,8,4,6,'cabin'],[10,7,4,6,'cabin'],[-5,0,5,4,'crate'],[1,-5,2,5,'mast'],[-8,-11,4,5,'cabin'],[5,-16,4,5,'cabin']]}
}
export const ids18=Object.keys(sectors)
export const types18=['수산시장 상인','질주하는 관광객','항구 선원','잠복 해경','현장 작업자','구조대원','중증 감염자','산단 변이체']
export const shiftNames=['낮','해질녘','밤']
export const station18=c=>({x:sectors[c].x,z:-3})
export const rescue18={x:7,z:-11},exit18={x:0,z:-22},base18={x:0,z:21}
export function inside18(c,x,z,r=.41){
 if(!Number.isFinite(x+z)||Math.abs(x)>14-r||Math.abs(z)>24-r)return false
 return !sectors[c].blocks.some(([a,b,w,d])=>Math.abs(x-a)<w/2+r&&Math.abs(z-b)<d/2+r)
}
export function line18(c,a,b,r=.06){
 const dx=b.x-a.x,dz=b.z-a.z,n=Math.ceil(Math.hypot(dx,dz)*4)
 for(let i=1;i<n;i++)if(!inside18(c,a.x+dx*i/n,a.z+dz*i/n,r))return false
 return true
}
function obstacles(c,session){
 const props=[]
 if(session){
  props.push({x:-1.89,z:21},session.cleared?(session.task19||exit18):station18(c))
  if(c==='G'&&session.cold19&&(!session.cleared||session.task19)){
   for(let j=0;j<=8;j++)props.push({x:4.24+j*.66,z:-9.14})
  }
  if(!session.aided){
   const p=session.rescue22||rescue18
   props.push(p,{x:p.x+.76,z:p.z-.28})
  }
  if(session.cover22)props.push(session.cover22,{x:session.cover22.x+.27,z:session.cover22.z},{x:session.cover22.x-.27,z:session.cover22.z})
  for(const box of session.crates)if(!box.used)props.push(box)
 }
 return props
}
export function advance18(c,at,dx,dz,r=.41,session=null){
 const props=obstacles(c,session)
 const open=(x,z)=>inside18(c,x,z,r)&&props.every(q=>Math.hypot(q.x-x,q.z-z)>=Math.min(r+.319,Math.hypot(q.x-at.x,q.z-at.z)))
 const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.15))
 for(let i=0;i<n;i++){
  if(open(at.x+dx/n,at.z))at.x+=dx/n
  if(open(at.x,at.z+dz/n))at.z+=dz/n
 }
}
const routes=new Map()
export function path18(c,p,goal,session=null){
 const props=obstacles(c,session).filter(o=>Math.hypot(o.x-goal.x,o.z-goal.z)>.42)
 const pass=(a,b)=>{
  const dx=b.x-a.x,dz=b.z-a.z
  return props.every(o=>{
   const t=Math.max(0,Math.min(1,((o.x-a.x)*dx+(o.z-a.z)*dz)/(dx*dx+dz*dz||1)))
   return Math.hypot(a.x+t*dx-o.x,a.z+t*dz-o.z)>=Math.min(.76,Math.hypot(a.x-o.x,a.z-o.z))
  })
 }
 if(line18(c,p,goal,.435)&&pass(p,goal))return goal
 const x=Math.round(goal.x),z=Math.round(goal.z),key=c+'/'+x+'/'+z+'/'+props.map(o=>o.x+','+o.z).join('/')
 if(!routes.has(key)){
  const g=new Int16Array(29*49),q=[(z+24)*29+x+14]
  g[q[0]]=1
  for(let k=0;k<q.length;k++){
   const n=q[k]
   for(const m of [n-1,n+1,n-29,n+29]){
    if(g[m]||props.some(o=>Math.hypot(m%29-14-o.x,Math.floor(m/29)-24-o.z)<.76)||!inside18(c,m%29-14,Math.floor(m/29)-24,.48))continue
    g[m]=g[n]+1;q.push(m)
   }
  }
  if(routes.size>=56)routes.delete(routes.keys().next().value)
  routes.set(key,g)
 }
 const grid=routes.get(key)
 let point=goal,cost=1e6
 for(let a=Math.round(p.x)-3;a<=Math.round(p.x)+3;a++)for(let b=Math.round(p.z)-3;b<=Math.round(p.z)+3;b++){
  const rank=grid[(b+24)*29+a+14],dist=Math.hypot(a-p.x,b-p.z)
  if(!rank||dist<.39||rank+.23*dist>=cost||!inside18(c,a,b,.43))continue
  if(line18(c,p,{x:a,z:b},.411)&&pass(p,{x:a,z:b})){point={x:a,z:b};cost=rank+.23*dist}
 }
 return point
}
// A saved 18.6 position can now fall inside a moved tent or a new wall.
// Relocate only overlapping objects, and never accept bogus or out-of-map data.
export function relocate19(v){
 const r=v?.room,a=v?.expedition18
 if(!r?.front||!a||a.cold19!=null||!['G','P'].includes(r.field)||a.c!==r.field)return
 for(const p of [r,...(Array.isArray(v.fields?.[r.field])?v.fields[r.field]:[]),...(Array.isArray(a.drops)?a.drops:[])]){
  if(!p||!Number.isFinite(p.x)||!Number.isFinite(p.z)||Math.abs(p.x)>14||Math.abs(p.z)>24||inside18(r.field,p.x,p.z,.41))continue
  seek:for(let j=1;j<=16;j++)for(let n=0;n<24;n++){
   const x=p.x+.25*j*Math.sin(n*Math.PI/12),z=p.z+.25*j*Math.cos(n*Math.PI/12)
   if(inside18(r.field,x,z,.52)){
    p.x=x;p.z=z
    if('startX' in p){p.startX=x;p.startZ=z}
    break seek
   }
  }
 }
}
