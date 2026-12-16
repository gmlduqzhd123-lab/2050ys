import {dist,angle} from './rules.js'
import {separated} from './shutters.js'

// Use only positions the player has already traversed. History belongs to a
// particular visit, never to a saved room or the next floor.
const walks=new WeakMap()
export function followRoom(s){
 const r=s.room
 if(!s.team.length||!r||r.ride||r.trip>=0&&!r.field){
  const left=walks.delete(s)
  return left&&!r&&!s.waiting
 }
 let w=walks.get(s)
 if(!w||w.room!==r||dist(w.path[0],r)>.57){
  w={room:r,path:[{x:r.x,z:r.z,t:0}],people:[]}
  walks.set(s,w)
 }
 if(s.waiting){for(const p of w.people)if(p)p.pace=0;return}
 let path=w.path,last=path[0],d=dist(r,last)
 if(d>.018)path.unshift({x:r.x,z:r.z,t:last.t+d})
 let now=path[0].t
 // Retain the path back to a temporarily closed shutter, so a teammate
 // can rejoin at walking speed after it opens.
 const oldest=Math.min(now-5.4,...w.people.filter(Boolean).map(p=>p.t))
 while(path.length>2&&path[path.length-2].t<oldest)path.pop()
 for(let i=0;i<s.team.length;i++){
  // At a new entrance the others walk through one by one as space opens up.
  const t=now-(i+1)*.86
  let p=w.people[i]
  if(t<0)continue
  let target=p?Math.min(p.t+.117,t):t
  target=Math.max(target,path.at(-1).t)
  let j=1
  while(j<path.length-1&&path[j].t>target)j++
  let a=path[j],b=path[j-1],f=(target-a.t)/Math.max(.0001,b.t-a.t)
  const x=a.x+f*(b.x-a.x),z=a.z+f*(b.z-a.z)
  if(p&&separated(r,p,{z})){p.pace=0;continue}
  let move=p?dist(p,{x,z}):0
  w.people[i]={x,z,t:target,phase:target*2*Math.PI/1.48,pace:move*30,face:angle(b.x-a.x,b.z-a.z)}
 }
}
export function indoorAlly(s,i){
 const w=walks.get(s)
 if(!w||w.room!==s.room||i<0||i>=s.team.length)return null
 const p=w.people[i]
 if(!p||dist(p,s.room)<.54||separated(s.room,p,s.room))return null
 for(let j=0;j<i;j++)if(w.people[j]&&dist(p,w.people[j])<.51)return null
 return p
}
