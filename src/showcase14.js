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
 const fill=new T.DirectionalLight(0xf1f4ff,2.35)
 fill.position.set(.67,.28,2.8);g.add(fill)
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
   const p=prop18(a,i,i===8?6:i===14?4.68:i===11?3.3:i===16?1.95:2.35,true)
   if(melee(i)){p.position.y=-.52;p.rotation.z=-.29}
   else{p.rotation.y=-1.24;p.rotation.z=.15}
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
 for(const a of reels){
  const bounds=new T.Box3().setFromObject(a)
  const center=bounds.getCenter(new T.Vector3())
  for(const child of a.children)child.position.sub(center)
  a.scale.setScalar(1.96/Math.max(...bounds.getSize(new T.Vector3()).toArray()))
 }
 const canvas=document.createElement('canvas')
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true})
 renderer.setSize(600,510,false)
 return (target,id,x,y,zoom)=>{
  root.scale.setScalar(zoom)
  root.rotation.set(y,x,-.074)
  reels.forEach((r,i)=>r.visible=i===id)
  renderer.render(g,cam)
  const ctx=target.getContext('2d');ctx.clearRect(0,0,400,340);ctx.drawImage(canvas,0,0,400,340)
 }
}
export function inspectModel(canvas,id){
 if(!canvas)return
 let x=-.24,y=.08,grab,zoom=1
 const paint=()=>{housing??=build();housing(canvas,id,x,y,zoom)}
 paint()
 const size=d=>{zoom=T.MathUtils.clamp(zoom+d,.56,2.7);paint()}
 canvas.onwheel=e=>{if(e.ctrlKey)return;e.preventDefault();e.stopPropagation();size(-Math.sign(e.deltaY)*.15)}
 canvas.onkeydown=e=>{if(['Minus','Equal'].includes(e.code)){e.preventDefault();e.stopPropagation();size(e.code==='Minus'?-.15:.15);return}if(!/^Arrow/.test(e.code))return;e.stopPropagation();e.preventDefault();if(e.code==='ArrowUp'||e.code==='ArrowDown')y=T.MathUtils.clamp(y+(e.code==='ArrowUp'?-.24:.24),-1.28,1.28);else x+=e.code==='ArrowLeft'?-.26:.26;paint()}
 for(const b of canvas.parentElement.querySelectorAll('[data-lens]'))b.onclick=()=>size(Number(b.dataset.lens))
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);grab=e}
 canvas.onpointermove=e=>{
  if(!grab||e.pointerId!==grab.pointerId)return
  x+=(e.clientX-grab.clientX)*.025;y=T.MathUtils.clamp(y+(e.clientY-grab.clientY)*.025,-1.28,1.28)
  grab=e;paint()
 }
 canvas.onlostpointercapture=()=>grab=null
}
