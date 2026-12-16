// Cache upright scenery before render batching removes its transforms.
// Room coordinates stay local. The port uses world coordinates.
const bins=new Map()
const cell=(x,z)=>Math.floor(x/3)*2048+Math.floor(z/3)
const roomId=r=>r?(r.field??(r.trip<0?r.unit:r.trip)):'port'
export function resetGeometry(){bins.clear()}
export function registerScenery(root,zone='port'){
 const index=bins.get(zone)||new Map()
 bins.set(zone,index)
 root.updateWorldMatrix(true,true)
 root.traverse(o=>{
  if(!o.isMesh||o.material?.transparent||!o.visible)return
  const shape=o.geometry,kind=shape.type
  if(kind!=='BoxGeometry'&&kind!=='RoundedBoxGeometry'&&kind!=='CylinderGeometry')return
  const m=o.matrixWorld.elements
  if(Math.abs(m[5])<.99||Math.abs(m[1])>.09||Math.abs(m[9])>.09)return
  if(!shape.boundingBox)shape.computeBoundingBox()
  const {min,max}=shape.boundingBox
  let a=(max.x-min.x)/2,b=(max.z-min.z)/2,h=(max.y-min.y)/2
  if(h<.22||Math.max(a,b)<.06||Math.max(a,b)>24||Math.min(a,b)<.024&&h<.6)return
  const x=m[12]-(zone==='port'?0:517),y=m[13],z=m[14]+(zone==='port'?0:95)
  if(y+h<.94||y-h>16)return
  const c=m[0],d=m[2],w=Math.abs(a*c)+Math.abs(b*d)+.68,v=Math.abs(a*d)+Math.abs(b*c)+.68
  const piece={x,y,z,c,d,a,b,h}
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
export function roomClearance(r,x,z,y,radius,headOnly=false){
 const near=bins.get(roomId(r))?.get(cell(x,z))
 let depth=0
 if(r?.field==='G'&&r.lock>0&&Math.abs(x)<2.15+radius)depth=Math.max(0,radius+.048-Math.abs(z+3.16))
 if(!near)return depth
 for(let o of near){
  if(y-radius>o.y+o.h||y+radius<o.y-o.h)continue
  if(headOnly&&o.y+o.h<y-.32)continue
  depth=Math.max(depth,overlap(o,x,z,radius))
 }
 return depth
}
export function clearStep(s,x,z,y){
 const r=s.room,p=r||s,rad=r?.field ? .34 : r ? .315 : .395
 const height=s.crouch?1.24:1.5
 const depth=roomClearance(r,x,z,y+height,rad,true)
 // A legacy save may have been made inside a now solid wall.
 return depth<=0||depth<roomClearance(r,p.x,p.z,(r?0:p.y)+height,rad,true)-.00001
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
export function cameraLimit(room,from,to){
 if(room){
  from={x:from.x-517,y:from.y,z:from.z+95}
  to={x:to.x-517,y:to.y,z:to.z+95}
 }
 return segmentLimit(room,from,to,.16)
}
export const hasPort=()=>bins.has('port')
