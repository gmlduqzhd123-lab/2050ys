import {melee} from './gear19.js'
import {prop18,worn18} from './models18.js'
import {boatHook} from './resonance.js'
import {T,group,mesh,box,cyl,ball} from './art.js'
import {weapons} from './armory.js'
let housing
function build(){
 const g=new T.Scene(),root=group(g),cam=new T.PerspectiveCamera(35,1.18,.05,10)
 cam.position.set(0,.28,3.6);cam.lookAt(0,0,0)
 const key=new T.DirectionalLight(0xffddb6,3.5),strip=new T.DirectionalLight(0xc1edff,3.1)
 key.position.set(-2,4,2);strip.position.set(2,1,-1)
 g.add(new T.HemisphereLight(0xf7ffff,0x829097,1.48),key,strip)
 const reels=[]
 for(let [i,w] of weapons.entries()){
  const a=group(root),shell='metal:505a5f',brass='metal:bf8751',edge='metal:a9a69f'
  const ink=new T.MeshStandardMaterial({color:w.tint,emissive:w.tint,emissiveIntensity:.61,metalness:.35,roughness:.24})
  const ring=(r,h,m,z,segments=48)=>mesh(a,new T.TorusGeometry(r,h,9,segments),m,0,0,z)
  reels.push(a)
  if(i===0){
   const glove=group(a,0,-.08,0)
   box(glove,'leather:4a4238',0,.02,0,.95,.89,.41,.135)
   for(let k=0;k<4;k++){
    const j=group(glove,(k-1.5)*.227,.378,0)
    j.rotation.z=(1.6-k)*.081
    for(let l=0;l<3;l++){
     box(j,'leather:55493b',0,l*.195+.078-(k===3?.03*l:0),-.025*l*l,.211,.219,.245,.051)
     box(j,shell,0,l*.185+.106,.105-.026*l*l,.163,.131,.067,.019)
    }
   }
   box(glove,'leather:6b5441',-.486,.035,-.074,.287,.581,.34,.085).rotation.z=.68
   cyl(glove,shell,0,-.443,0,.544,.521,.422,24).scale.z=.66
   for(let k of [-1,1])cyl(glove,brass,0,-.443+.181*k,0,.549,.541,.043,24).scale.z=.67
   ring(.294,.057,shell,.226);ring(.207,.016,ink,.233)
   for(let n=-2;n<3;n++)box(a,ink,n*.06,0,.253,.036,.08+.198*(1-Math.abs(n)*.49),.026)
  }else if(i>=4){
   const p=prop18(a,i,i===8?6:2.35)
   if(melee(i)){p.position.y=-.52;p.rotation.z=-.29}
   else{p.rotation.y=-1.04;p.position.x=i===8?-.27:-.34;p.rotation.z=.28}
  }else if(i===3)boatHook(a,1.17,ink)
  else{
   ring(.84,.033,brass,0);ring(.73,.078,shell,0)
   ring(.667,.021,ink,.041);ring(.811,.015,edge,.038)
   for(let j=0;j<24;j++){
    const q=group(a);q.rotation.z=j*Math.PI/12
    box(q,j%3?edge:ink,0,.75,.073,j%3?.024:.049,j%3?.096:.193,.068,.008)
   }
   if(i===1){
    const jewel=mesh(a,new T.IcosahedronGeometry(.435,1),new T.MeshStandardMaterial({color:0xffb548,emissive:0xb34c12,roughness:.16,flatShading:true}))
    jewel.rotation.z=.22
    for(let k of [-1,1])ring(.558,.027,k===1?ink:edge,0).rotation.y=k*.838
   }else{
    for(let k of [-1,0,1]){const rim=ring(.369,.035,k?edge:ink,.078);rim.scale.y=.41;rim.position.y=k*.196;rim.rotation.z=.312}
   }
  }
 }
 const canvas=document.createElement('canvas')
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true})
 renderer.setSize(400,340,false)
 return (target,id,x,y)=>{
  root.rotation.set(y,x,-.074)
  reels.forEach((r,i)=>r.visible=i===id)
  renderer.render(g,cam)
  const ctx=target.getContext('2d');ctx.clearRect(0,0,400,340);ctx.drawImage(canvas,0,0)
 }
}
export function inspectModel(canvas,id){
 if(!canvas)return
 let x=-.32,y=.08,grab
 const paint=()=>{housing??=build();housing(canvas,id,x,y)}
 paint()
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);grab=e}
 canvas.onpointermove=e=>{
  if(!grab||e.pointerId!==grab.pointerId)return
  x+=(e.clientX-grab.clientX)*.025;y=T.MathUtils.clamp(y+(e.clientY-grab.clientY)*.025,-1.28,1.28)
  grab=e;paint()
 }
 canvas.onlostpointercapture=()=>grab=null
 canvas.onkeydown=e=>{if(!/^Arrow/.test(e.code))return;e.stopPropagation();e.preventDefault();x+=e.code==='ArrowLeft'?-.26:.26;paint()}
}
