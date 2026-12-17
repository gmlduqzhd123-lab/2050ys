// Metres in local survey coordinates. Use the same outlines for physics, map and scenery.
export const sectors={
 G:{name:'여수수산시장',job:'냉동창고 복전',gift:'붕대',weapon:4,color:0x376c75,place:'경매장',x:-6,
  blocks:[[-8,10,7,3,'fish'],[6,8,8,3,'fish'],[0,2,3,5,'beer'],[-10,-5,3,5,'fish'],[6,-5,8,2,'fish'],[-4,-13,8,3,'fish'],[8,-17,4,3,'beer']]},
 K:{name:'돌산대교',job:'통제 게이트 개방',gift:'탄약',weapon:9,color:0x9c5244,place:'교량 검문소',x:5,
  blocks:[[-5,10,2.5,6,'car'],[3,7,2.5,5,'car'],[-3,-1,3,9,'bus'],[10,0,2.6,5,'car'],[-9,-9,3,6,'car'],[2,-14,3,6,'car'],[9,-18,3,4,'crate']]},
 L:{name:'오동도',job:'숲길 경보 해제',gift:'치료제',weapon:10,color:0x42694c,place:'동백숲',x:-7,
  blocks:[[-9,12,4,5,'grove'],[2,9,4,5,'grove'],[10,6,5,6,'grove'],[-5,4,3,5,'grove'],[0,-3,5,5,'grove'],[-11,-7,4,3,'grove'],[10,-7,3,4,'grove'],[-4,-14,4,6,'grove'],[5,-16,4,4,'grove']]},
 H:{name:'여수엑스포역',job:'막차 무전 송신',gift:'구급팩',weapon:8,color:0x436480,place:'승강장',x:4,
  blocks:[[-9,7,4,21,'train'],[10,7,4,20,'train'],[0,6,4,2,'crate'],[-1,-6,3,3,'crate'],[-8,-14,4,14,'train'],[11,-14,3,13,'train'],[3,-17,5,1,'crate']]},
 P:{name:'낭만포차거리',job:'야간 방송 복구',gift:'식량',weapon:6,color:0xa23230,place:'해안 무대',x:-5,
  blocks:[[-9,12,5,5,'tent'],[6,10,5,5,'tent'],[-6,5,5,4,'tent'],[9,2,5,5,'tent'],[1,-2,4,4,'beer'],[-10,-8,5,5,'tent'],[3,-8,4,3,'tent'],[-4,-16,5,5,'tent'],[9,-18,4,4,'tent']]},
 J:{name:'해상케이블카',job:'비상 권상기 가동',gift:'수리 부품',weapon:5,color:0x997643,place:'상부 정류소',x:6,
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
export function advance18(c,at,dx,dz,r=.41,session=null){
 const props=[]
 if(session){
  props.push({x:-1.89,z:21},session.cleared?exit18:station18(c))
  if(!session.aided)props.push(rescue18,{x:7.76,z:-11.28})
  for(const box of session.crates)if(!box.used)props.push(box)
 }
 const open=(x,z)=>inside18(c,x,z,r)&&props.every(q=>Math.hypot(q.x-x,q.z-z)>=Math.min(r+.319,Math.hypot(q.x-at.x,q.z-at.z)))
 const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.15))
 for(let i=0;i<n;i++){
  if(open(at.x+dx/n,at.z))at.x+=dx/n
  if(open(at.x,at.z+dz/n))at.z+=dz/n
 }
}
const routes=new Map()
export function path18(c,p,goal){
 if(line18(c,p,goal,.435))return goal
 const x=Math.round(goal.x),z=Math.round(goal.z),key=c+'/'+x+'/'+z
 if(!routes.has(key)){
  const g=new Int16Array(29*49),q=[(z+24)*29+x+14]
  g[q[0]]=1
  for(let k=0;k<q.length;k++){
   const n=q[k]
   for(const m of [n-1,n+1,n-29,n+29]){
    if(g[m]||!inside18(c,m%29-14,Math.floor(m/29)-24,.48))continue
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
  if(line18(c,p,{x:a,z:b},.411)){point={x:a,z:b};cost=rank+.23*dist}
 }
 return point
}
