// Author the local GLB in metres, in the neutral pose of the game's skeleton.
// The three garment patterns are sampled as circular panels, including the hems,
// reinforced knees, shoulder drape, seams and compressed folds around joints.
const fs=require('node:fs'),T=require('three')
const a=[],mesh=[],nodes=[],buffers=[],accessors=[]
let len=0
function buffer(attr,type,size){
 const b=Buffer.from(attr.buffer,attr.byteOffset,attr.byteLength)
 const view=buffers.push({buffer:0,byteOffset:len,byteLength:b.length})-1
 a.push(b);len+=b.length
 let extra=(4-len%4)%4;if(extra){len+=extra;a.push(Buffer.alloc(extra))}
 let ranges={}
 if(size===3){
  let min=[Infinity,Infinity,Infinity],max=min.map(()=>-Infinity)
  attr.forEach((x,i)=>{min[i%3]=Math.min(min[i%3],x);max[i%3]=Math.max(max[i%3],x)})
  ranges={min,max}
 }
 return accessors.push({bufferView:view,type:['','SCALAR','VEC2','VEC3'][size],componentType:type,count:attr.length/size,...ranges})-1
}
function add(name,v,u,idx){
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setIndex(idx);geo.computeVertexNormals()
 const n=geo.attributes.normal,sm=new Map(),key=i=>v.slice(i,i+3).map(f=>Math.round(f*200000)).join()
 for(let j=0;j<n.count;j++){
  const k=key(3*j),l=sm.get(k)||new T.Vector3()
  sm.set(k,l.add(new T.Vector3().fromBufferAttribute(n,j)))
 }
 for(let j=0;j<n.count;j++){let t=sm.get(key(j*3)).normalize();n.setXYZ(j,t.x,t.y,t.z)}
 const tri={attributes:{POSITION:buffer(new Float32Array(v),5126,3),NORMAL:buffer(n.array,5126,3),TEXCOORD_0:buffer(new Float32Array(u),5126,2)},indices:buffer(new Uint16Array(idx),5123,1)}
 nodes.push({name,mesh:mesh.length});mesh.push({name,primitives:[tri]})
}
const {sin,cos,PI,exp,pow}=Math
function cut(name,profile,segs,rows){
 const v=[],u=[],idx=[],upper=name==='shell',leg=name==='trousers'
 for(let j=0;j<=rows;j++){
  const y=T.MathUtils.lerp(profile[0][0],profile.at(-1)[0],j/rows)
  let h=1;while(h<profile.length-1&&profile[h][0]<y)h++
  const b=profile[h],p=profile[h-1],f=(y-p[0])/(b[0]-p[0]),g=k=>(p[k]||0)*(1-f)+(b[k]||0)*f
  for(let i=0;i<=segs;i++){
   let t=i/segs*PI*2,ax=sin(t),az=cos(t),tuck=(pos,w)=>exp(-(((y-pos)/w)**2))
   const hem=tuck(profile[0][0]+.017,.009)
   const stress=leg?tuck(-.428,.1)+tuck(-.724,.08):upper?tuck(-.016,.117)+tuck(.31,.092)*ax*ax:tuck(-.303,.083)+tuck(-.51,.047)
   const arc=y*(upper?55:69)+1.81*sin(t*2+5*y)+.48*cos(4*t-12*y)
   let fold=.0023*sin(t*5+11*y)+.0014*cos(t*9-6*y)+(.0017+stress*.0052)*(sin(arc)-.41*cos(arc*2-.51))+.0029*hem
   fold+=.0022*pow(Math.abs(ax),32)
   const w=g(1)+fold,d=g(2)+fold,s=upper?.89:.97
   v.push(Math.sign(ax)*pow(Math.abs(ax),s)*w,y+.0031*cos(3*t+y*12)+stress*.002*sin(t*4),Math.sign(az)*pow(Math.abs(az),s)*d+g(3))
   u.push(i/segs,j/rows)
   let z=j*(segs+1)+i
   if(i&&j)idx.push(z-segs-2,z-segs-1,z,z-segs-2,z,z-1)
  }
 }
 add(name,v,u,idx)
}
cut('shell',[[-.113,.216,.153],[-.087,.221,.157],[-.046,.196,.133],[.04,.184,.137],[.135,.166,.121],[.21,.177,.134],[.311,.207,.149],[.379,.221,.134],[.427,.199,.114],[.48,.09,.088],[.494,.074,.081]],40,49)
cut('sleeve',[[-.565,.054,.051],[-.535,.059,.061],[-.497,.071,.069],[-.41,.077,.077],[-.34,.079,.087],[-.294,.087,.081],[-.233,.082,.09],[-.121,.089,.102],[-.044,.098,.106],[.011,.086,.093],[.057,.062,.071],[.076,.01,.01]],26,44)
cut('trousers',[[-.819,.068,.065],[-.79,.082,.078],[-.745,.078,.076],[-.682,.081,.082,.012],[-.606,.088,.092,.019],[-.524,.091,.089],[-.453,.083,.094],[-.397,.092,.099],[-.332,.094,.115],[-.22,.107,.122],[-.101,.112,.125],[-.032,.109,.116],[.031,.074,.07]],28,55)
// Geometry of the original CC0 heads from this project. Smooth across UV seams.
const heads=require('../src/heads.json')
for(let sex of ['female','male'])add(sex,heads[sex].map(x=>x/1e4),heads.uv.map(x=>x/1e4),heads.index)
const json={asset:{generator:'Yeosu 2050 tailoring',version:'2.0'},scene:0,scenes:[{nodes:nodes.map((_,i)=>i)}],nodes,meshes:mesh,buffers:[{byteLength:len}],accessors,bufferViews:buffers}
let meta=Buffer.from(JSON.stringify(json))
if(meta.length%4)meta=Buffer.concat([meta,Buffer.alloc(4-meta.length%4,32)])
function words(...w){const b=Buffer.alloc(w.length*4);w.forEach((x,i)=>b.writeUInt32LE(x,i*4));return b}
fs.writeFileSync('assets/cast.glb',Buffer.concat([words(0x46546c67,2,28+meta.length+len,meta.length,0x4e4f534a),meta,words(len,0x004e4942),...a]))
