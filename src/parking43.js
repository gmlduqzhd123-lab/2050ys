import {T,softShadow43} from './art.js'
import {fuse} from './fuse.js'

const paint=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
// 원경의 정차 차량은 도장색과 각 부품의 위치를 한 번 굽는다. 지오메트리는 종류별로 공유한다.
// 움직이는 날개, 계기판, 탑승자 등 숨긴 부품은 합치지 않는다.
export function silhouette43(root,step=0){
 const was=root.visible,parts=[],shadows=[]
 root.visible=true
 root.updateWorldMatrix(true,true)
 const inverse=root.matrixWorld.clone().invert()
 root.traverseVisible(o=>{
  if(!o.isMesh||o.material.opacity<=.03)return
  const m=o.material,matrix=new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld)
  if(softShadow43(m)){
   // 그라데이션의 투명도를 잃지 않도록 접지 그림자는 원래의 평면으로 남긴다.
   const plane=new T.Mesh(o.geometry,m)
   plane.matrixAutoUpdate=false;plane.matrix.copy(matrix)
   shadows.push(plane)
   return
  }
  const color=(m.transparent?new T.Color(0x435967):m.color||new T.Color(0xd4d2c7)).toArray()
  parts.push({geo:o.geometry,matrix,color})
 })
 root.visible=was
 const geometry=fuse(parts)
 geometry.deleteAttribute('uv')
 geometry.deleteAttribute('atlasIndex')
 if(step>0)reduce43(geometry,step)
 geometry.computeBoundingSphere()
 const model=new T.Mesh(geometry,paint)
 for(const plane of shadows)model.add(plane)
 return model
}

// 원경에서 한두 화소인 부품끼리 정점을 공유한다. 도장색과 면별 법선은
// 원래 값을 유지하고, 같은 점으로 모여 넓이가 없어진 삼각형만 빼낸다.
function reduce43(g,step){
 const pos=g.attributes.position.array,indices=g.index.array
 const owner=new Uint32Array(pos.length/3),cells=new Map()
 for(let i=0;i<owner.length;i++){
  const j=i*3
  const cell=(Math.round(pos[j]/step)*4096+Math.round(pos[j+1]/step))*4096+Math.round(pos[j+2]/step)
  const first=cells.get(cell)
  if(first===undefined){
   owner[i]=i
   cells.set(cell,i)
  }else{
   owner[i]=first
   const k=first*3
   pos[j]=pos[k];pos[j+1]=pos[k+1];pos[j+2]=pos[k+2]
  }
 }
 let kept=0
 for(let i=0;i<indices.length;i+=3){
  const a=indices[i],b=indices[i+1],c=indices[i+2]
  if(owner[a]===owner[b]||owner[a]===owner[c]||owner[b]===owner[c])continue
  indices[kept++]=a;indices[kept++]=b;indices[kept++]=c
 }
 if(kept!==indices.length)g.setIndex(new T.BufferAttribute(indices.slice(0,kept),1))
}
