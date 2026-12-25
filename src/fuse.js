import * as T from 'three'
// 여러 조각을 한 번에 그릴 덩어리로 묶는다. 위치와 방향과 무늬 좌표가 똑같은 점은
// 한 번만 담으므로 보이는 모습은 그대로이고 그래픽 장치가 계산할 점만 줄어든다.
const known=new WeakMap()
// 색인이 없는 조각에서 완전히 같은 점을 찾는다. {index: 세모마다 쓸 점, first: 남길 점의 원래 자리}
export function weldMap(geo){
 const names=Object.keys(geo.attributes),count=geo.attributes.position.count
 const attrs=names.map(k=>geo.attributes[k]),width=attrs.reduce((n,a)=>n+a.itemSize,0)
 const values=new Float32Array(count*width),bits=new Uint32Array(values.buffer)
 let at=0
 for(const a of attrs){
  const size=a.itemSize
  if(a.array instanceof Float32Array&&!a.isInterleavedBufferAttribute)for(let i=0;i<count;i++)for(let j=0;j<size;j++)values[i*width+at+j]=a.array[i*size+j]+0
  else for(let i=0;i<count;i++)for(let j=0;j<size;j++)values[i*width+at+j]=a.getComponent(i,j)
  at+=size
 }
 let slots=16
 while(slots<count*2)slots*=2
 const table=new Int32Array(slots).fill(-1),index=new Uint32Array(count),first=new Uint32Array(count)
 let kept=0
 for(let i=0;i<count;i++){
  const p=i*width
  let h=2166136261
  for(let j=0;j<width;j++)h=Math.imul(h^bits[p+j],16777619),h^=h>>>13
  let s=(h>>>0)&slots-1
  for(;;){
   const k=table[s]
   if(k<0){table[s]=kept;first[kept]=i;index[i]=kept++;break}
   const q=first[k]*width
   let j=0
   while(j<width&&bits[p+j]===bits[q+j])j++
   if(j===width){index[i]=k;break}
   s=s+1&slots-1
  }
 }
 return {index,first:first.slice(0,kept)}
}
function layout(geo){
 let m=known.get(geo)
 const p=geo.attributes.position
 if(!m||m.p!==p||m.i!==geo.index||m.v!==p.version){
  m=geo.index?{index:geo.index.array,first:null,count:p.count}:weldMap(geo)
  m.count=m.first?m.first.length:p.count;m.p=p;m.i=geo.index;m.v=p.version
  known.set(geo,m)
 }
 return m
}
// parts: {geo, matrix, color:[r,g,b], atlas}. color 와 atlas 는 조각 전체에 같은 값으로 채운다.
export function fuse(parts){
 const plans=parts.map(p=>layout(p.geo)),names=new Map()
 let points=0,corners=0
 for(const [i,p] of parts.entries()){
  points+=plans[i].count;corners+=plans[i].index.length
  for(const k in p.geo.attributes)if(!names.has(k))names.set(k,p.geo.attributes[k].itemSize)
  if(p.color&&!names.has('color'))names.set('color',3)
  if(p.atlas!==undefined)names.set('atlasIndex',1)
 }
 const out=new T.BufferGeometry(),index=points<65536?new Uint16Array(corners):new Uint32Array(corners)
 let base=0,at=0
 for(const m of plans){
  const n=m.index.length
  for(let i=0;i<n;i++)index[at+i]=m.index[i]+base
  at+=n;base+=m.count
 }
 out.setIndex(new T.BufferAttribute(index,1));out.userData.fused=true
 for(const [name,size] of names){
  const to=new Float32Array(points*size)
  let o=0
  for(const [i,p] of parts.entries()){
   const {first,count}=plans[i],a=p.geo.attributes[name]
   const fixed=name==='atlasIndex'&&p.atlas!==undefined?[p.atlas]:name==='color'&&(!a||p.paint)&&p.color
   if(fixed)fill(to,o,count,size,fixed)
   else if(a){
    const plain=a.array instanceof Float32Array&&!a.isInterleavedBufferAttribute
    if(!plain)slow(to,o,count,size,first,a)
    else if(!first)to.set(a.array.length===count*size?a.array:a.array.subarray(0,count*size),o)
    else if(size===3)pick3(to,o,count,first,a.array)
    else if(size===2)pick2(to,o,count,first,a.array)
    else slow(to,o,count,size,first,a)
    if(p.matrix&&name==='position')move(to,o,count,p.matrix.elements)
    else if(p.matrix&&name==='normal')spin(to,o,count,turn.getNormalMatrix(p.matrix).elements)
   }
   o+=count*size
  }
  out.setAttribute(name,new T.BufferAttribute(to,size))
 }
 return out
}
const turn=new T.Matrix3()
function fill(to,o,count,size,value){
 if(size===1){to.fill(value[0],o,o+count);return}
 for(let i=0;i<count;i++)for(let j=0;j<size;j++)to[o++]=value[j]
}
function slow(to,o,count,size,first,a){
 for(let i=0;i<count;i++){const s=first?first[i]:i;for(let j=0;j<size;j++)to[o++]=a.getComponent(s,j)}
}
function pick3(to,o,count,first,from){
 for(let i=0;i<count;i++){const s=first[i]*3;to[o]=from[s];to[o+1]=from[s+1];to[o+2]=from[s+2];o+=3}
}
function pick2(to,o,count,first,from){
 for(let i=0;i<count;i++){const s=first[i]*2;to[o]=from[s];to[o+1]=from[s+1];o+=2}
}
function move(to,o,count,e){
 const [a,b,c,d,f,g,h,i,j,k,l,m,n,p,q,r]=e,end=o+count*3
 for(;o<end;o+=3){
  const x=to[o],y=to[o+1],z=to[o+2],w=1/(d*x+i*y+m*z+r)
  to[o]=(a*x+f*y+j*z+n)*w;to[o+1]=(b*x+g*y+k*z+p)*w;to[o+2]=(c*x+h*y+l*z+q)*w
 }
}
function spin(to,o,count,e){
 const [a,b,c,d,f,g,h,i,j]=e,end=o+count*3
 for(;o<end;o+=3){
  const x=to[o],y=to[o+1],z=to[o+2],u=a*x+d*y+h*z,v=b*x+f*y+i*z,w=c*x+g*y+j*z,s=1/(Math.sqrt(u*u+v*v+w*w)||1)
  to[o]=u*s;to[o+1]=v*s;to[o+2]=w*s
 }
}
