import {T,mesh,pi} from './art.js'
// A bent leaf with a raised midrib, built as a single buffer for each crown.
const leaves=new Map()
function crown(seed){
 if(leaves.has(seed))return leaves.get(seed)
 const xyz=[],uv=[],idx=[]
 let value=seed*337+474
 const random=()=>((value=value*16807%2147483647)/2147483647)
 const vertex=(x,y,z,u,v)=>{xyz.push(x,y,z);uv.push(u,v)}
 for(let i=0;i<166;i++){
  const a=i*2.399963,r=.92*Math.sqrt(random()),b=a+(random()-.5)*2
  const x=r*Math.sin(a),z=r*Math.cos(a),y=.6*Math.sqrt(1-r*r)+random()*.34-.23
  const w=.074+.073*random(),l=.29+random()*.27,u=l*Math.sin(b),v=l*Math.cos(b)
  const rise=.26*random()-.18*r,tx=w*Math.cos(b),tz=-w*Math.sin(b)
  const start=xyz.length/3
  vertex(x,y,z,0,.5);vertex(x+u*.49+tx,y+rise*.5+.041,z+v*.49+tz,.49,0)
  vertex(x+u*.49,y+rise*.5+.14,z+v*.49,.49,.5)
  vertex(x+u*.49-tx,y+rise*.5+.068,z+v*.49-tz,.49,1)
  vertex(x+u,y+rise,z+v,1,.5)
  for(let [a,b,c] of [[0,2,1],[1,2,4],[0,3,2],[2,3,4]])idx.push(start+a,start+b,start+c)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(idx);g.computeVertexNormals();leaves.set(seed,g);return g
}
export function shrub(p,x,y,z,size,id=0){
 const seed=Math.abs(Math.floor(id))%4
 const b=mesh(p,crown(seed),[0x3a532d,0x526439,0x334938,0x36482b][seed],x,y,z)
 b.scale.set(size,size*.86,size);b.rotation.y=(x*7+z)*pi
 return b
}
