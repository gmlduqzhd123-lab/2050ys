// Cache upright scenery before render batching removes its transforms.
// Room coordinates stay local. The port uses world coordinates.
const bins=new Map()
const cell=(x,z)=>Math.floor(x/3)*2048+Math.floor(z/3)
const roomId=r=>r?(r.front?'18'+r.field:r.field??(r.trip<0?r.unit:r.trip)):'port'
export function resetGeometry(){bins.clear()}
export function registerScenery(root,zone='port'){
 const index=bins.get(zone)||new Map()
 bins.set(zone,index)
 root.updateWorldMatrix(true,true)
 root.traverse(o=>{
  if(!o.isMesh||o.userData.walkSurface||o.material?.transparent||!o.visible)return
  const shape=o.geometry,kind=shape.type
  if(kind!=='BoxGeometry'&&kind!=='RoundedBoxGeometry'&&kind!=='CylinderGeometry')return
  const m=o.matrixWorld.elements
  if(!shape.boundingBox)shape.computeBoundingBox()
  const {min,max}=shape.boundingBox
  const rx=(max.x-min.x)*.5,ry=(max.y-min.y)*.5,rz=(max.z-min.z)*.5
  const mx=min.x+rx,my=min.y+ry,mz=min.z+rz
  const y=m[13]+mx*m[1]+my*m[5]+mz*m[9]
  const h=rx*Math.abs(m[1])+ry*Math.abs(m[5])+rz*Math.abs(m[9])
  if(y+h<.4||y-h>16)return
  // Project the longest horizontal edge into a unit basis. matrixWorld contains
  // scale as well as rotation, especially for the unit cylinders used as beams.
  const sx=rx*Math.hypot(m[0],m[2]),sy=ry*Math.hypot(m[4],m[6]),sz=rz*Math.hypot(m[8],m[10])
  const length=Math.max(sx,sy,sz)
  if(length<.035||length>24)return
  const i=length===sx?0:length===sy?4:8
  const norm=Math.hypot(m[i],m[i+2]),c=m[i]/norm,d=m[i+2]/norm
  const span=(u,v)=>rx*Math.abs(m[0]*u+m[2]*v)+ry*Math.abs(m[4]*u+m[6]*v)+rz*Math.abs(m[8]*u+m[10]*v)
  const a=span(c,d),b=span(-d,c)
  // Ignore trim and sloped paving. Keep narrow guard rails and low supply crates.
  if((b<.021&&h<.6)||a>24||b>24)return
  const rail=a>.48&&b<.15&&h>=.031
  if(!rail&&(h<.2||ry*Math.abs(m[5])<.16&&b>.15))return
  const x=m[12]+mx*m[0]+my*m[4]+mz*m[8]-(zone==='port'?0:517)
  const z=m[14]+mx*m[2]+my*m[6]+mz*m[10]+(zone==='port'?0:95)
  const w=Math.abs(a*c)+Math.abs(b*d)+.68,v=Math.abs(a*d)+Math.abs(b*c)+.68
  const piece={x,y,z,c,d,a,b,h,finish:o.material?.userData?.finish||'stone'}
  // The vertical span of a diagonal stay is not filled below the cable.
  // Project its cross-section at the query point, including the test radius.
  if(i===4&&sy>.45&&Math.abs(m[5])>.001){
   const slope=m[5]/norm
   const section=j=>Math.abs(m[j+1]-slope*(c*m[j]+d*m[j+2]))
   piece.slope=slope
   piece.half=rx*section(0)+rz*section(8)
  }
  for(let i=Math.floor((x-w)/3);i<=Math.floor((x+w)/3);i++)
   for(let j=Math.floor((z-v)/3);j<=Math.floor((z+v)/3);j++){
    const key=i*2048+j
    if(!index.has(key))index.set(key,[])
    index.get(key).push(piece)
   }
 })
}
function overlap(o,x,z,r){
 const dx=x-o.x,dz=z-o.z
 const u=Math.abs(dx*o.c+dz*o.d)-o.a,v=Math.abs(-dx*o.d+dz*o.c)-o.b
 if(u>=r||v>=r)return 0
 return r-Math.hypot(Math.max(0,u),Math.max(0,v))+Math.max(0,-Math.max(u,v))
}
function clearance(r,x,z,low,high,radius){
 const near=bins.get(roomId(r))?.get(cell(x,z))
 let depth=0
 if(r?.cold19&&Math.abs(x-6.88)<2.752+radius&&low<2.75)depth=Math.max(0,radius+.061-Math.abs(z+9.14))
 if(r?.field==='G'&&r.lock>0&&Math.abs(x)<2.15+radius)depth=Math.max(0,radius+.048-Math.abs(z+3.16))
 if(near)for(const o of near){
  if(low>o.y+o.h||high<o.y-o.h)continue
  if(o.slope){
   const centre=o.y+o.slope*((x-o.x)*o.c+(z-o.z)*o.d)
   const half=o.half+radius*Math.abs(o.slope)
   if(low>centre+half||high<centre-half)continue
  }
  depth=Math.max(depth,overlap(o,x,z,radius))
 }
 return depth
}
export function roomClearance(r,x,z,y,radius){
 return clearance(r,x,z,y-radius,y+radius,radius)
}
export function bodyClearance(r,x,z,y,crouch=false,radius=r?.field ? .34 : r ? .315 : .395){
 // Clear a step at the feet, but keep hips, shoulders and head out of solids.
 return clearance(r,x,z,y+.39,y+(crouch?1.56:1.89),radius)
}
export function canStand(s){
 const r=s.room,p=r||s
 return !bodyClearance(r,p.x,p.z,r?0:p.y)
}
export function clearStep(s,x,z,y,r=s.room,radius){
 if(!r&&!bins.size)return true
 const p=r||s
 if(s.air29&&bodyClearance(r,x,z,y+.94,false,radius))return false
 const depth=bodyClearance(r,x,z,y,s.crouch,radius)
 // Permit only outward movement from a legacy overlap.
 return depth<=0||depth<bodyClearance(r,p.x,p.z,r?0:p.y,s.crouch,radius)-.00001
}
export function segmentLimit(r,a,b,rad=.13){
 const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z
 const n=Math.ceil(Math.hypot(dx,dy,dz)/Math.max(.1,rad))
 if(!n)return 1
 for(let i=1;i<=n;i++){
  const u=i/n
  if(roomClearance(r,a.x+dx*u,a.z+dz*u,a.y+dy*u,rad)>0)return (i-1)/n
 }
 return 1
}
export function clearFraction(clear,steps=8){
 if(clear(1))return 1
 let lo=0,hi=1
 for(let n=0;n<steps;n++){
  const mid=(lo+hi)*.5
  if(clear(mid))lo=mid
  else hi=mid
 }
 return lo
}

// Only refine the first blocked interval. Returning the previous sample
// made the camera jump a full 12–16 cm while moving along a flat wall.
export function cameraSweep(count,clear){
 for(let i=1;i<=count;i++){
  if(clear(i/count))continue
  if(i===1&&!clear(0))return 0
  const fraction=clearFraction(t=>clear((i-1+t)/count),7)
  return (i-1+fraction)/count
 }
 return 1
}
export function cameraLimit(room,from,to){
 if(room){
  from={x:from.x-517,y:from.y,z:from.z+95}
  to={x:to.x-517,y:to.y,z:to.z+95}
 }
 const dx=to.x-from.x,dy=to.y-from.y,dz=to.z-from.z
 return cameraSweep(Math.ceil(Math.hypot(dx,dy,dz)/.16),u=>
  roomClearance(room,from.x+dx*u,from.z+dz*u,from.y+dy*u,.16)<=0)
}
export const hasPort=()=>bins.has('port')
export function unloadDistrict(c){bins.delete('18'+c)}

export function materialAt23(room,p){
 if(room?.cold19&&Math.abs(p.z+9.14)<.4&&Math.abs(p.x-6.88)<3)return 'metal'
 const list=bins.get(roomId(room))?.get(cell(p.x,p.z))
 return list?.find(o=>Math.abs(o.y-p.y)<=o.h+.27&&overlap(o,p.x,p.z,.27)>0)?.finish
}
