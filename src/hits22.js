// Sample the same joint transforms that drive the skinned mesh. Nothing visual
// is serialized, and logic-only simulations retain the legacy target model.
const poses=new WeakMap()
const limit=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
const sub=(a,b)=>({x:a.x-b.x,y:a.y-b.y,z:a.z-b.z})
const dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z
const along=(a,d,t)=>({x:a.x+d.x*t,y:a.y+d.y*t,z:a.z+d.z*t})
function position(node,room,y=0,z=0){
 const m=node.matrixWorld.elements
 return {x:m[12]+m[4]*y+m[8]*z-(room?517:0),y:m[13]+m[5]*y+m[9]*z,z:m[14]+m[6]*y+m[10]*z+(room?95:0)}
}
export function recordPose(s,e,actor){
 if(e.life===0||!actor.skin.visible){poses.delete(e);return}
 const {head,body,parts}=actor.puppet
 actor.rig.updateMatrixWorld(true)
 const point=(bone,y,z)=>position(bone,s.room,y,z)
 const size=actor.rig.scale.y
 const regions=[]
 const add=(zone,a,b,radius,side=0)=>regions.push({zone,a,b,r:radius*size,side})
 add('head',point(head,.064,-.028),point(head,.144,-.016),.091)
 add('body',point(body,.015),point(body,.313),.168)
 for(const {hip,knee,ankle,arm,elbow,wrist,d} of parts){
  const a=point(arm),b=point(elbow),k=point(knee)
  add('shoulder',point(body,.37),a,.091,d)
  add('arm',a,b,.087,d);add('arm',b,point(wrist),.072,d)
  add('leg',point(hip),k,.103,d);add('leg',k,point(ankle),.079,d)
 }
 poses.set(e,{state:s,room:s.room,tick:s.tick,x:e.x,z:e.z,regions})
}
export function regionsAt(s,e){
 const p=poses.get(e)
 if(p?.state!==s||p.room!==s.room||s.tick-p.tick>3||s.tick<p.tick||Math.hypot(e.x-p.x,e.z-p.z)>.3)return
 return p.regions
}
// Closest points of a finite sight line and a capsule axis, including end caps.
export function closest22(origin,dir,len,c){
 const v=sub(c.b,c.a),w=sub(c.a,origin),u=dot(dir,v),f=dot(dir,w),h=dot(v,v)
 const axis=dot(v,w),den=h-u*u
 let a=den>1e-8?limit((u*f-axis)/den):0
 const t=limit(f+a*u,0,len)
 if(h>1e-8)a=limit((u*t-axis)/h)
 const q=along(c.a,v,a),p=along(origin,dir,t),d=sub(p,q)
 const radius=Math.sqrt(dot(d,d))
 return {q,t,radius,dist:radius-c.r}
}
export function snap22(eye,dir,regions,reach){
 let best=Infinity,hit
 for(const c of regions){
  const h=closest22(eye,dir,reach,c)
  if(h.t<.04)continue
  const score=Math.max(0,h.dist)+.055*h.radius+.009*h.t
  if(score>=best)continue
  best=score
  const offset=sub(h.q,eye),d=Math.sqrt(dot(offset,offset))
  // Always land on the near surface, even when assisted aim chose the limb.
  const at=along(h.q,offset,-Math.min(.8,c.r/Math.max(.01,d)))
  hit={zone:c.zone,at,side:c.side}
 }
 return hit
}
export function covered22(s,e,eye,at){
 const ray=sub(at,eye),len=Math.sqrt(dot(ray,ray))
 if(len<.12)return false
 const dir={x:ray.x/len,y:ray.y/len,z:ray.z/len}
 const others=s.room?s.fields?.[s.room.field]:s.enemies
 for(const f of others||[]){
  if(f===e||!f.life||Math.abs(f.x-eye.x)>len+1||Math.abs(f.z-eye.z)>len+1)continue
  const regions=regionsAt(s,f)
  if(regions?.some(c=>closest22(eye,dir,len-.05,c).dist<=0))return true
 }
 return false
}
export function aimDirection(s){
 const cp=Math.cos(s.pitch||0)
 return {x:Math.sin(s.yaw)*cp,y:Math.sin(s.pitch||0),z:-Math.cos(s.yaw)*cp}
}
