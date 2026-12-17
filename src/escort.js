import {blocked,sight,surface,dist,angle,clamp} from './rules.js'
import {bodyClearance,clearStep} from './clearance.js'
import {advance} from './gait.js'

// Cache only static terrain, never a saved route. A changed destination invalidates the last leg.
const terrain=new Map(),plans=new WeakMap()
const cell=(x,z)=>{
 const id=(x+128)*512+z
 if(terrain.has(id))return terrain.get(id)
 const h=surface(x,z),p=h&&!blocked(x,z,.29)?{x,z,y:h.y,id}:null
 terrain.set(id,p)
 return p
}
function clear(a,b){
 if(!sight(a,b,.62,.62,.21))return false
 const dx=b.x-a.x,dz=b.z-a.z
 const n=Math.ceil(dist(a,b)/.24)
 if(n>1&&!surface(a.x+dx*.24/n,a.z+dz*.24/n))return false
 let h=a.y
 for(let j=1;j<=n;j++){
  const t=j/n,x=a.x+dx*t,z=a.z+dz*t,g=surface(x,z)
  if(!g||Math.abs(g.y-h)>.75||bodyClearance(null,x,z,g.y,false,.25))return false
  h=g.y
 }
 return true
}
export function planRoute(p,end){
 if(clear(p,end))return [end]
 const open=[],best=new Map()
 function visit(node,via,cost){
  if(!node||best.get(node.id)<=cost)return
  const mark={node,via,cost,rank:cost+dist(node,end)*1.08}
  best.set(node.id,cost)
  let lo=0,hi=open.length
  while(lo<hi){const m=(lo+hi)>>1;if(open[m].rank<mark.rank)hi=m;else lo=m+1}
  open.splice(lo,0,mark)
 }
 for(let x=-1;x<=1;x++)for(let z=-1;z<=1;z++){
  const q=cell(Math.round(p.x)+x,Math.round(p.z)+z)
  if(q&&clear(p,q))visit(q,null,dist(p,q))
 }
 for(let count=0;open.length&&count<10000;count++){
  const m=open.pop(),a=m.node
  if(best.get(a.id)<m.cost)continue
  if(dist(a,end)<3&&clear(a,end)){
   const route=[end]
   for(let k=m;k;k=k.via)route.unshift(k.node)
   return route
  }
  for(let x=-1;x<=1;x++)for(let z=-1;z<=1;z++){
   if(!x&&!z)continue
   const b=cell(a.x+x,a.z+z)
   if(!b||Math.abs(b.y-a.y)>.64)continue
   const cost=m.cost+(x*z?Math.SQRT2:1)
   if(best.get(b.id)<=cost||!clear(a,b))continue
   visit(b,m,cost)
  }
 }
 return []
}
function nextStep(p,goal,tick){
 const d=dist(p,goal)
 if(d<12&&clear(p,goal)){plans.delete(p);return goal}
 let path=plans.get(p)
 if(!path||(!path.nodes.length&&tick>=path.next)||dist(path.end,goal)>Math.max(5,d*.46)){
  path={nodes:planRoute(p,goal),end:{...goal},next:tick+24}
  plans.set(p,path)
 }
 const a=path.nodes
 while(a.length&&dist(p,a[0])<.2)a.shift()
 for(let i=Math.min(a.length-1,6);i>0;i--)if(clear(p,a[i])){a.splice(0,i);break}
 return a[0]||p
}
export function follow(p,goal,s,index){
 const q=nextStep(p,goal,s.tick),d=dist(p,q)
 const wanted=clamp((d-.055)*6.5,0,5.85)
 const velocity=Math.min(wanted,(p.pace||0)+.46)
 const step=velocity/30
 p.pace=0
 if(step<.001){if(dist(s,p)<4)p.face=angle(s.x-p.x,s.z-p.z);return}
 let x=p.x+(q.x-p.x)*step/d,z=p.z+(q.z-p.z)*step/d,h=surface(x,z)
 if(!h){if(surface(p.x,z)){x=p.x}else z=p.z;h=surface(x,z);plans.delete(p)}
 if(!h||Math.abs(h.y-p.y)>.74||blocked(x,z,.21)||!clearStep(p,x,z,h.y,null,.21)){plans.delete(p);return}
 const moved=Math.hypot(x-p.x,z-p.z)
 p.face=angle(x-p.x,z-p.z);p.x=x;p.z=z;p.y=h.y;p.pace=moved*30
 p.travel=(p.travel||0)+moved
 p.phase=((p.phase||0)+advance(moved,clamp((velocity-2.3)/2,0,1),s.crouch?1:0))%(2*Math.PI)
}
export const dispatch={x:116.1,z:-3.8,y:0}
export function gathering(s){
 let far=0
 for(const k of s.team){
  const p=s.party?.[k]
  if(!p)return Infinity
  far=Math.max(far,dist(p,s))
 }
 return far
}
export const eta=s=>{
 const d=gathering(s)
 return isFinite(d)?'동료 합류 '+Math.ceil(d)+'m · 약 '+Math.max(1,Math.ceil((d-4)/5.4))+'초':'동료 합류 중'
}
