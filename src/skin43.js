import {T,mesh} from './art.js'
// 차체와 기체의 세로 단면. 각 줄은 앞뒤 위치, 반폭, 아랫면, 윗면 순이다.
// 중앙선과 창틀이 꺾이는 자리에도 UV가 끊어지지 않게 단면별 법선을 계산한다.
const smooth43=new WeakMap()
const profile=[[-.76,0],[.76,0],[.97,.13],[1,.48],[.97,.78],[.83,.92],[.56,.977],[0,1],[-.56,.977],[-.83,.92],[-.97,.78],[-1,.48],[-.97,.13]]
export function skin43(root,coat,sections,ring=profile){
 const v=[],uv=[],indices=[],n=ring.length
 for(const [k,[z,w,lo,hi,x=0]] of sections.entries()){
  for(const [i,[u,y]] of ring.entries()){
   v.push(x+u*w,lo+y*(hi-lo),z);uv.push((u+1)*.5,z*.5+y*.21)
   const a=k*n+i,b=k*n+(i+1)%n
   if(k>0)indices.push(a-n,b-n,a,a,b-n,b)
  }
 }
 const end=n*(sections.length-1)
 for(let i=1;i<n-1;i++)indices.push(0,i+1,i,end,end+i,end+i+1)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(indices);g.computeVertexNormals()
 if(coat.isMaterial&&coat.normalMap){
  if(!smooth43.has(coat)){
   const m=coat.clone()
   m.onBeforeCompile=coat.onBeforeCompile;m.normalMap=null
   smooth43.set(coat,m)
  }
  return mesh(root,g,smooth43.get(coat))
 }
 return mesh(root,g,coat)
}
