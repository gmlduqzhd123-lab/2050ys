import {at35,clearance35,fork35,merge35,places35,left35,right35} from './street35.js'
// 안내선이 버려진 차와 방호벽을 비켜 가는 줄. 길 모양은 그대로 두고, 막힌 데서만 옆으로 휜다.
// 막힌 곳은 안내가 처음 닿을 때 한 번만 풀어 두고 다시 쓴다. s는 길 거리, u는 오른쪽이다.
const base=s=>s>fork35&&s<merge35?.8:1.6,END=places35.gate+6,REACH=90
// 걷는 줄과 네 바퀴 차의 줄. need는 벽까지 둘 거리, soft는 여유가 있으면 더 둘 거리,
// ease는 휘기 전후로 둘 길이, lean은 1 m에 옆으로 옮길 수 있는 폭이다.
const kinds=[{need:.62,soft:.35,ease:5,lean:1.2},{need:1.3,soft:.5,ease:11,lean:.4}].map(k=>({...k,runs:[],lo:0,hi:-1}))
const gapAt=(s,u)=>{const p=at35(s,u);return clearance35(p.x,p.z)}
const clearRun=(a,b,r)=>{const n=Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/.3);for(let i=0;i<=n;i++)if(clearance35(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n)<r)return false;return true}
// 막힌 구간 [a,b]에서 가장 덜 휘는 줄을 찾는다. 없으면 null 이다.
function solve(k,a,b){
 const W=.4,lo=-Math.ceil(Math.max(...[a,(a+b)/2,b].map(left35))/W),hi=Math.ceil(Math.max(...[a,(a+b)/2,b].map(right35))/W),n=hi-lo+1,m=Math.round(b-a)+1,span=Math.max(1,Math.round(k.lean/W))
 let cost=Array(n).fill(1e9);const from=[]
 cost[Math.round(base(a)/W)-lo]=0
 for(let i=1;i<m;i++){
  const next=Array(n).fill(1e9),back=Array(n).fill(-1),s=a+i
  for(let j=0;j<n;j++){
   let best=1e9
   for(let q=Math.max(0,j-span);q<=Math.min(n-1,j+span);q++){const c=cost[q]+Math.abs(q-j)*.5;if(c<best){best=c;back[j]=q}}
   if(best>1e8)continue
   const u=(lo+j)*W,g=gapAt(s,u)
   if(g<k.need||gapAt(s-.5,u)<k.need-.2)continue
   next[j]=best+Math.abs(u-base(s))*.06+Math.max(0,k.need+k.soft-g)*1.5
  }
  cost=next;from.push(back)
 }
 let j=Math.round(base(b)/W)-lo
 if(cost[j]>1e8)return null
 const list=[]
 for(let i=m-1;i>=0;i--){const p=at35(a+i,(lo+j)*W);list.unshift({x:p.x,z:p.z,s:a+i});if(i)j=from[i-1][j]}
 // 곧게 이을 수 있는 점은 덜어 낸다.
 const out=[list[0]]
 for(let i=0;i<m-1;){let t=m-1;while(t>i+1&&!clearRun(list[i],list[t],k.need-.12))t--;out.push(list[t]);i=t}
 return out
}
// 안내가 닿는 데까지만 막힌 곳을 찾아 둔다. 이어서 걸으면 새로 닿은 만큼만 더 찾는다.
function scan(k,lo,hi){
 lo=Math.max(0,lo);hi=Math.min(END,hi)
 if(lo<k.lo||lo>k.hi){
  // 이어 하기처럼 멀리 옮겨 온 때. 막힌 데가 이어지는 가운데서 시작하지 않도록 뒤로 물러선다.
  let s=Math.max(0,Math.floor(lo)-40),free=0
  while(s>0&&free<k.ease*2+2){free=gapAt(s,base(s))<k.need?0:free+.5;s-=.5}
  k.runs=[];k.lo=k.hi=Math.max(0,s)
 }
 while(k.hi<hi){
  const s=k.hi
  if(gapAt(s,base(s))>=k.need){k.hi=s+.5;continue}
  let b=s
  for(let t=s;t<=b+k.ease*2&&t<END;t+=.5)if(gapAt(t,base(t))<k.need)b=t
  let bend=null
  for(let more=0;more<4&&!bend;more++){
   let p=Math.floor(s-k.ease*(1+more*.6)),q=Math.ceil(b+k.ease*(1+more*.6))
   while(p>0&&gapAt(p,base(p))<k.need)p--
   while(q<END&&gapAt(q,base(q))<k.need)q++
   bend=solve(k,Math.max(0,p),Math.min(END,q))
  }
  // 네 바퀴 차가 지나갈 틈이 모자라는 곳은 곧게 둔다.
  if(bend)k.runs.push({a:bend[0].s,b:bend.at(-1).s,bend})
  k.hi=b+.5
 }
}
// 안내선 위의 한 점.
function spot(k,s){
 const r=k.runs.find(q=>s>q.a&&s<q.b)
 if(!r){const p=at35(s,base(s));return {x:p.x,z:p.z,s}}
 let i=1;while(r.bend[i].s<s)i++
 const [p,q]=[r.bend[i-1],r.bend[i]],t=(s-p.s)/(q.s-p.s);return {x:p.x+(q.x-p.x)*t,z:p.z+(q.z-p.z)*t,s}
}
// 길 거리 s에서 걷는 안내선 위의 자리. 그 앞을 보는 방향도 함께 준다.
export function stand35(s){
 const k=kinds[0];scan(k,s-15,s+15)
 const p=spot(k,s),q=spot(k,s+5);return {...p,yaw:Math.atan2(q.x-p.x,p.z-q.z)}
}
export function lane35(from,to,drive=false){
 const k=kinds[drive?1:0],list=[],way=to>=from?1:-1,lo=Math.min(from,to),hi=Math.max(from,to)
 // 멀리 있는 데는 다가가면서 푼다.
 scan(k,way>0?lo-2:Math.max(lo,hi-REACH),way>0?Math.min(hi,lo+REACH):hi+2)
 for(let t=from+way*13;way*(to-t)>6;t+=way*13)if(!k.runs.some(q=>t>q.a-2&&t<q.b+2)){const p=at35(t,base(t));list.push({x:p.x,z:p.z,s:t})}
 for(const r of k.runs)if(r.b>lo&&r.a<hi)for(const q of r.bend)if(q.s>lo+.6&&q.s<hi-2)list.push(q)
 return list.sort((a,b)=>way*(a.s-b.s))
}
// 지금 선 자리에서 안내선까지 가는 점들. 곧게 갈 수 있는 가장 먼 점을 13 m 앞까지 찾는다.
export function ahead35(p,from,to,drive=false){
 const k=kinds[drive?1:0],r=drive?.95:.42,way=to>=from?1:-1,most=Math.min(13,Math.abs(to-from)),own=Math.min(r,clearance35(p.x,p.z)-.03)
 scan(k,from-15,from+15)
 for(let t=most;t>.4;t-=t>4?1.5:.7){
  const q=spot(k,from+way*t),n=Math.ceil(Math.hypot(q.x-p.x,q.z-p.z)/.35);let ok=true
  // 벽에 붙어 선 자리에서 떠나는 첫걸음은 지금보다 더 붙지만 않으면 된다.
  for(let i=1;i<=n&&ok;i++){const f=i/n,far=f*n*.35;ok=clearance35(p.x+(q.x-p.x)*f,p.z+(q.z-p.z)*f)>=(far<(drive?2.2:.8)?own:r)}
  if(ok)return [q]
 }
 // 차 옆 구석처럼 안내선이 곧게 보이지 않는 자리.
 const memo=last[drive?1:0],key=Math.round(p.x*2)+'/'+Math.round(p.z*2)+'/'+way
 if(memo.key!==key){
  const goals=[];for(let t=1;t<=most;t++)goals.push(spot(k,from+way*t))
  // 앞으로 나가는 길이 있으면 그 길을 먼저 고른다. 없을 때만 뒤로 돌아 나온다.
  const lead=at35(from,0).yaw,fx=Math.sin(lead)*way,fz=-Math.cos(lead)*way,first=Math.max(.34,own-.02)
  memo.key=key;memo.path=skirt35(p,goals,(x,z)=>(x-p.x)*fx+(z-p.z)*fz<-.6?-1:clearance35(x,z),r,first)||skirt35(p,goals,clearance35,r,first)
 }
 return memo.path
}
const last=[{},{}]
// 두 점 사이에 need 만큼 여유가 있는지. 벽에 붙어 떠나는 첫 1.5 m 는 first 만큼이면 된다.
export function open35(a,b,room,need,first=need){
 const w=Math.hypot(b.x-a.x,b.z-a.z),n=Math.ceil(w/.35)
 for(let i=1;i<=n;i++)if(room(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n)<(w*i/n<1.5?first:need))return false
 return true
}
// 둘레 reach m 안에서 goals 가운데 한 점까지 돌아 나갈 길. room(x,z)는 막힌 것까지의 거리다.
export function skirt35(p,goals,room,r,own,H=.5,reach=10){
 const FAR=Math.floor(reach/H),near=1.5/H,W=2*FAR+3,id=(i,j)=>(i+FAR+1)*W+j+FAR+1
 const cell=new Map(),at=(i,j)=>{const k=id(i,j);let v=cell.get(k);if(v===undefined)cell.set(k,v=room(p.x+i*H,p.z+j*H));return v}
 // 목표 쪽으로 난 칸부터 본다. 둘레를 모두 훑으면 휴대폰에서 화면이 잠깐 멈춘다.
 const left=(i,j)=>{let m=1e9;for(const q of goals)m=Math.min(m,Math.hypot(q.x-p.x-i*H,q.z-p.z-j*H));return Math.max(0,m/H-1.5)}
 const from=new Map([[id(0,0),-1]]),cost=new Map([[id(0,0),0]]),done=new Set(),heap=[[left(0,0),0,0,0]]
 const push=n=>{let k=heap.push(n)-1;while(k){const up=k-1>>1;if(heap[up][0]<=n[0])break;heap[k]=heap[up];k=up}heap[k]=n}
 const pop=()=>{const top=heap[0],n=heap.pop();if(heap.length){let k=0;for(;;){let c=2*k+1;if(c>=heap.length)break;if(c+1<heap.length&&heap[c+1][0]<heap[c][0])c++;if(heap[c][0]>=n[0])break;heap[k]=heap[c];k=c}heap[k]=n}return top}
 while(heap.length){
  const [,g,i,j]=pop(),me=id(i,j)
  if(done.has(me))continue
  done.add(me)
  const x=p.x+i*H,z=p.z+j*H,goal=goals.findLast(q=>Math.hypot(q.x-x,q.z-z)<H*1.5&&open35({x,z},q,room,.36))
  if(goal){
   const way=[{...goal}];for(let q=me;q>=0;q=from.get(q))way.unshift({x:p.x+(Math.floor(q/W)-FAR-1)*H,z:p.z+(q%W-FAR-1)*H,s:goal.s})
   // 곧게 갈 수 있는 점만 남긴다.
   const out=[];for(let a=0;a<way.length-1;){let b=way.length-1;while(b>a+1&&!open35(way[a],way[b],room,r-.05,a?r-.05:own))b--;out.push(way[b]);a=b}
   return out
  }
  for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
   const u=i+a,v=j+b,k=id(u,v),first=Math.hypot(u,v)<near,step=g+(a&&b?1.414:1)
   if(Math.abs(u)>FAR||Math.abs(v)>FAR||done.has(k)||cost.get(k)<=step||at(u,v)<(first?own:r)||room(x+a*H/2,z+b*H/2)<(first?own:.36))continue
   cost.set(k,step);from.set(k,me);push([step+left(u,v),step,u,v])
  }
 }
 return null
}
// 막힌 곳을 걷기 전에 미리 풀어 둔다. 한 번에 budget 밀리초쯤만 쓰고, 다 풀었으면 참을 준다.
export function warm35(budget=4){
 const t=performance.now()
 for(const k of kinds){
  if(k.lo>0||k.hi<0)scan(k,0,1)
  while(k.hi<END){if(performance.now()-t>budget)return false;scan(k,0,k.hi+12)}
 }
 return true
}
export const bends35=drive=>{const k=kinds[drive?1:0];scan(k,60,END);return k.runs}
