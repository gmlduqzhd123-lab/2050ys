import {heardRadius} from './combat17.js'
import {separated} from './shutters.js'
import {allowed,furniture} from './errands.js'
import {angle,delta,dist} from './rules.js'
// Movement, close contact and eye rays use the same floor plan.
// A counter masks a low silhouette but leaves a standing subject in view.
export function clearAcross(c,p,q,low=false,solid=false){
 const dx=q.x-p.x,dz=q.z-p.z,steps=Math.ceil(Math.hypot(dx,dz)*9)
 for(let i=1;i<steps;i++){
  const x=p.x+dx*i/steps,z=p.z+dz*i/steps
  if(solid){if(!allowed(c,x,z))return false;continue}
  if(c==='P'&&Math.abs(x)>4.5&&Math.abs(x)<6.57&&z>3.89&&z<11.21)return false
  if(Math.abs(x)>6.61&&z>1.04&&z<3.67)return false
  for(const [a,b,w,d] of furniture[c]||[]){
   if(Math.abs(x-a)>w*.5||Math.abs(z-b)>d*.5)continue
   if(c==='L'||low&&(c==='G'||c==='P'&&w<1.5))return false
  }
 }
 return true
}
export function senseField(s,e,r,d,pace,quiet){
 const ray=!separated(r,r,e)&&clearAcross(r.field,r,e,s.crouch||e.kind===3)
 const sees=ray&&d<(quiet?3.5:6.4)&&(d<2.1||Math.abs(delta(angle(r.x-e.x,r.z-e.z),e.face))<1.29)
 const hears=(s.noise>0&&d<heardRadius(s,ray?9:6))||(pace>0&&d<(quiet?1.1:pace>3?7:3.4)*(e.kind===2?1.6:1)*(ray?1:.63))
 if(sees||hears){
  e.tx=r.x;e.tz=r.z;e.follow=s.tick+(sees?96:72)
  if(sees&&e.ai!=='chase')e.windup=s.tick+(e.kind===1?12:e.kind===6?13:4)
 }
 return {sees,ray,search:!sees&&e.follow>s.tick&&Number.isFinite(e.tx)}
}
// Build the shortest visible next leg around an obstacle, never a stored path in a save.
const cache=new WeakMap()
export function steer(c,e,goal,tick){
 if(clearAcross(c,e,goal,false,true)){cache.delete(e);return goal}
 const old=cache.get(e)
 if(old&&old.until>tick&&dist(old,e)>.14&&dist(old.goal,goal)<1)return old
 const candidates=[[-6.36,.76],[6.36,.76],[-6.36,3.94],[6.36,3.94],[-.88,-.95],[.88,-.95],[-.88,.95],[.88,.95]]
 for(const [x,z,w,h] of furniture[c]||[])for(const i of [-1,1])for(const j of [-1,1])candidates.push([x+i*(w/2+.39),z+j*(h/2+.39)])
 if(c==='P')for(const d of [-1,1])candidates.push([d*3.53,11.49],[d*7,11.49],[d*3.5,3.52],[d*6.87,3.74])
 const opts=candidates.filter(([x,z])=>allowed(c,x,z)).map(([x,z])=>({x,z,cost:Infinity}))
 const start={x:e.x,z:e.z,cost:0},end={...goal,cost:Infinity}
 opts.push(start,end)
 for(let i=0;i<opts.length;i++){
  let a=null
  for(const o of opts)if(!o.used&&o.cost<(a?.cost??Infinity))a=o
  if(!a||a===end)break
  a.used=true
  for(const b of opts){
   if(b.used)continue
   const cost=a.cost+dist(a,b)
   if(cost<b.cost&&clearAcross(c,a,b,false,true)){b.cost=cost;b.next=a.next||b}
  }
 }
 const p=end.next||goal
 const next={x:p.x,z:p.z,goal,until:tick+22}
 cache.set(e,next);return next
}
