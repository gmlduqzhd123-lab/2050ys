import {T} from './art.js'
// 독립적으로 움직일 묶음당 상자 한 번. 같은 좌표계의 받침점에 붙여 먼 거리의 깊이 오차를 줄인다.
export function mount44(parent,frame,y){
 const root=new T.Group()
 root.position.set(frame.x,y,frame.z);root.rotation.y=-frame.yaw;parent.add(root)
 return root
}
export function batch44(parent,paint,lit=false){
 const data=[],obj=new T.Object3D()
 const box=(c,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>data.push([c,x,y,z,w,h,d,rx,ry,rz])
 paint(box)
 const m=lit?new T.MeshBasicMaterial({toneMapped:false}):new T.MeshStandardMaterial({roughness:.72})
 const cubes=new T.InstancedMesh(new T.BoxGeometry(),m,data.length),color=new T.Color()
 data.forEach(([c,x,y,z,w,h,d,rx,ry,rz],i)=>{
  obj.position.set(x,y,z);obj.rotation.set(rx,ry,rz);obj.scale.set(w,h,d);obj.updateMatrix()
  cubes.setMatrixAt(i,obj.matrix);cubes.setColorAt(i,color.set(c))
 })
 parent.add(cubes);return cubes
}
