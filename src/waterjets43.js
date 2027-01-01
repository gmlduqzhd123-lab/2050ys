import {T} from './art.js'
import {at35,height35} from './street35.js'

// 바닥 분수 여섯 개를 한 번에 그린다. 화면에 가까워질 때만 버퍼를 만들고 갱신한다.
export function jets43(scene){
 const count=6,drops=48,n=drops*6*count
 let pts,lines,last=-1,basins
 function start(){
  const g=new T.BufferGeometry()
  pts=new T.BufferAttribute(new Float32Array(n),3).setUsage(T.DynamicDrawUsage)
  g.setAttribute('position',pts)
  lines=new T.LineSegments(g,new T.LineBasicMaterial({color:0xbceaff,transparent:true,opacity:.58,depthWrite:false,toneMapped:false}))
  basins=Array.from({length:count},(_,i)=>{
   const {x,z}=at35(3774.35,-23.5-i*1.82)
   return [x,height35(x,z)+.045,z]
  })
  const [x,y,z]=basins[2]
  g.boundingSphere=new T.Sphere(new T.Vector3(x,y,z),8)
  scene.add(lines)
 }
 return (s,clock,reduced,far)=>{
  const on=Math.abs(s-3774)<(far?35:66)
  if(!on){if(lines)lines.visible=false;return}
  if(!lines)start()
  lines.visible=true
  const tick=reduced?0:Math.floor(clock)
  if(tick===last)return
  last=tick
  const t=tick/30
  for(let i=0,k=0;i<count;i++){
   const [x,y,z]=basins[i],h=1.83+.63*Math.sin(t*1.87-i)+.4*Math.sin(i*.77)
   for(let j=0;j<drops;j++){
    const a=j*2.4,dx=Math.cos(a),dz=Math.sin(a)
    const phase=(j*.377+t*.74)%1
    // 연속 물줄기와 바깥쪽으로 흩어지는 포말을 같은 버퍼에 쓴다.
    const core=j<10,span=core?.146:.017+.01*Math.cos(a)
    for(let e=0;e<2;e++){
     const v=core?j*.084+e*span:Math.min(1,phase+span*e)
     const r=core?.028+.022*v:(.43+.17*Math.sin(j))*v
     pts.setXYZ(k++,x+dx*r,y+(core?v:4*v*(1-v)*(.87+.13*Math.cos(j)))*h,z+dz*r)
    }
   }
  }
  pts.needsUpdate=true
 }
}
