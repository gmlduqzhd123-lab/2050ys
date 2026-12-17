import {bodyClearance,hasPort} from './clearance.js'
import {surface,blocked,dist} from './rules.js'

// Keep routes through the street graph, adding a local detour when a streamed
// shopfront, pier railing or column cuts across the next leg.
const memo=new WeakMap(),step=.56
function point(x,z){
 const ground=surface(x,z)
 if(!ground||blocked(x,z,.34)||bodyClearance(null,x,z,ground.y,false,.411))return null
 return {x,z,y:ground.y}
}
function straight(a,b){
 const n=Math.ceil(dist(a,b)/.21)
 let y=a.y
 for(let j=1;j<=n;j++){
  const t=j/n,q=point(a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t)
  if(!q||Math.abs(y-q.y)>.77)return false
  y=q.y
 }
 return true
}
function detour(s,end){
 const open=[],visited=new Set()
 let root={x:s.x,y:s.y,z:s.z,i:0,j:0,cost:0,score:0},best=root,near=dist(s,end)
 open.push(root)
 while(open.length&&visited.size<1800){
  let pick=0
  for(let i=1;i<open.length;i++)if(open[i].score<open[pick].score)pick=i
  const current=open[pick]
  open[pick]=open[open.length-1];open.pop()
  const key=current.i*256+current.j
  if(visited.has(key))continue
  visited.add(key)
  let d=dist(current,end)
  if(d<near){near=d;best=current}
  if(d<.55)break
  for(let di=-1;di<=1;di++)for(let dj=-1;dj<=1;dj++){
   const i=current.i+di,j=current.j+dj
   if(visited.has(i*256+j))continue
   const a=point(s.x+i*step,s.z+j*step)
   if(!a||Math.abs(current.y-a.y)>.75||!straight(current,a))continue
   const cost=current.cost+(di&&dj?1.414:1)*step
   open.push({...a,i,j,cost,score:cost+1.13*dist(a,end),prev:current})
  }
 }
 const route=[]
 for(let q=best;q.prev;q=q.prev)route.push({x:q.x,y:q.y,z:q.z})
 return route
}
export function steer(s,end,normal){
 if(!hasPort()||s.room||s.hide||s.hop||dist(s,end)<1.24)return normal
 const prior=memo.get(s)
 if(prior&&dist(prior.goal,end)<3&&dist(s,prior.origin)<3.5&&s.area===prior.area){
  if(prior.direct&&dist(s,prior.origin)<.42&&dist(prior.next,normal)<.8)return normal
  if(!prior.direct&&dist(s,prior.next)>.44&&straight(s,prior.next))return prior.next
 }
 const remember=(next,direct)=>{memo.set(s,{origin:{x:s.x,z:s.z},goal:{x:end.x,z:end.z},next,area:s.area,direct});return next}
 if(straight(s,normal))return remember(normal,true)
 // The A* search only covers a short walk to the next street waypoint.
 const route=detour(s,end)
 for(const q of route)if(dist(s,q)>.43&&straight(s,q))return remember(q,false)
 return remember(normal,true)
}
