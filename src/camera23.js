export function distance23(value){
 return Number.isFinite(value)?Math.max(.8,Math.min(6,value)):2.5
}
export function stepZoom23(distance,delta){
 return distance23(distance23(distance)*Math.exp(Math.max(-.32,Math.min(.32,delta*.0024))))
}
// Keep the stored zoom scale (0.8 – 6) and both old endpoints. Only the
// neutral third-person framing moves back. Close aim keeps the old shoulder.
export function frameWeight(distance){
 return Math.min(1,(distance23(distance)-.8)/1.7)
}
export function bodyDistance(distance,neutral=3.22){
 const d=distance23(distance)
 return d+(neutral-2.5)*Math.min(frameWeight(d),(6-d)/3.5)
}
// When geometry pulls the camera forward, widen the lens within a safe range.
// The requested distance is already zoomed, so manual close-ups stay close.
export function roomFov(fov,requested,actual){
 if(actual>=requested)return fov
 const rad=Math.PI/360
 return Math.min(Math.max(fov,76),Math.atan(Math.tan(fov*rad)*requested/Math.max(.1,actual))/rad)
}

export function cameraInput(el,ui,opts,active,save,photo){
 const pointers=new Map()
 let timer,pinch=null,aimId=null,mouseX=null
 // Ignore travel outside the canvas, including across the HUD and browser tabs.
 el.addEventListener('pointerenter',e=>{
  if(e.pointerType==='mouse')mouseX=e.clientX
 })
 el.addEventListener('pointerleave',e=>{
  if(e.pointerType==='mouse')mouseX=null
 })
 ui.distance23=distance23(opts.distance23)
 function flush(){
  if(!timer)return
  clearTimeout(timer);timer=0;save()
 }
 function set(value){
  opts.distance23=ui.distance23=distance23(value)
  clearTimeout(timer);timer=setTimeout(flush,250)
 }
 const span=()=>{
  const [a,b]=pointers.values()
  return Math.max(16,Math.hypot(a.x-b.x,a.y-b.y))
 }
 const anchor=()=>{pinch=pointers.size>=2?{gap:span(),distance:ui.distance23}:null}
 el.addEventListener('wheel',e=>{
  if(!active()||e.ctrlKey||e.metaKey||!e.deltaY)return
  e.preventDefault()
  if(ui.photo){photo(e.deltaY<0);return}
  set(stepZoom23(ui.distance23,e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?120:1)))
 },{passive:false})
 el.addEventListener('auxclick',e=>{if(active())e.preventDefault()})
 window.addEventListener('pagehide',flush)
 return {
  touching(){return pointers.size>0},
  hover(e){
   if(e.pointerType!=='mouse')return 0
   const dx=mouseX===null?e.movementX:e.clientX-mouseX
   mouseX=e.clientX
   if(!active()||opts.mouseLook===false||e.buttons||e.ctrlKey||e.metaKey||pointers.size)return 0
   return Number.isFinite(dx)?dx:0
  },
  down(e){
   if(e.pointerType==='mouse')mouseX=e.clientX
   if(e.pointerType==='touch'){
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
    if(pointers.size===2)anchor()
    if(pointers.size>1)return true
   }
   if(ui.photo)return false
   if(e.button===1){e.preventDefault();set(2.5);return true}
   if(e.button===2){aimId=e.pointerId;ui.aim23=true}
   return false
  },
  move(e){
   if(!pointers.has(e.pointerId))return false
   pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
   if(!pinch)return false
   // Use the starting span, not intermediate values clipped by the zoom limits.
   // A third fingertip is ignored until one of the original pair lifts.
   if(!ui.photo)set(pinch.distance*pinch.gap/span())
   return true
  },
  up(e){
   if(e.pointerType==='mouse')mouseX=e.clientX
   if(aimId===e.pointerId){aimId=null;ui.aim23=false}
   if(!pointers.delete(e.pointerId))return
   anchor()
   // 확대 후 한 손가락이 남으면 현재 자리에서 새 드래그를 시작할 수 있다.
   if(pointers.size===1&&e.type==='pointerup'&&!ui.photo){
    const [pointerId,p]=pointers.entries().next().value
    return {pointerId,clientX:p.x,clientY:p.y,timeStamp:e.timeStamp}
   }
  },
  cancel(){mouseX=null;ui.aim23=false;aimId=null;pinch=null;pointers.clear();flush()},
  key(c){set(c==='Digit0'?2.5:stepZoom23(ui.distance23,c==='Minus'?100:-100))}
 }
}

// Only change the render materials of a pursuer between the lens and the player.
// Actor meshes share materials, so never edit a source material in place.
const faded=new WeakMap(),originals=new WeakMap()
function fadeMaterial(material){
 if(!material||material.transparent)return material
 if(!faded.has(material)){
  const copy=material.clone()
  copy.transparent=true;copy.opacity=.18
  // 머리카락은 점의 자리도 재질이 정하므로 흐리게 보일 때도 같은 자리를 쓴다.
  if(material.userData?.strands)copy.onBeforeCompile=material.onBeforeCompile
  faded.set(material,copy)
 }
 return faded.get(material)
}
function inFrontOfPlayer(eye,player,enemy){
 const x=eye.x-player.x,z=eye.z-player.z,length=x*x+z*z
 if(length<.36||Math.abs(enemy.y-player.y)>1.25)return false
 const dx=enemy.x-player.x,dz=enemy.z-player.z
 const along=dx*x+dz*z
 if(along<=.13||along>=length+.18)return false
 const across=dx*z-dz*x
 return across*across<.46*.46*length
}
function ghostMaterials(rig){
 const saved=new Map()
 rig.traverse(node=>{
  if(!node.isMesh||!node.material)return
  const m=node.material
  saved.set(node,m)
  node.material=Array.isArray(m)?m.map(fadeMaterial):fadeMaterial(m)
 })
 return saved
}
function restoreMaterials(saved){
 for(const [mesh,m] of saved)mesh.material=m
}
// Compilation gathers the materials synchronously. Restore the live rig before
// any draw, even when the driver reports a context loss during compilation.
export function warmGhost33(renderer,scene,cam,rig,draw){
 if(!renderer.compileAsync)return
 const saved=ghostMaterials(rig),visible=rig.visible
 try{
  rig.visible=true
  const prepared=renderer.compileAsync(rig,cam,scene)
  draw?.()
  return prepared
 }finally{rig.visible=visible;restoreMaterials(saved)}
}
export function clearPlayerView(actors,player,eye,enabled){
 for(const actor of actors){
  const rig=actor?.rig
  if(!rig)continue
  const old=originals.get(rig)
  if(enabled&&rig.visible&&inFrontOfPlayer(eye,player.position,rig.position)){
   if(old)continue
   originals.set(rig,ghostMaterials(rig))
  }else if(old){
   restoreMaterials(old)
   originals.delete(rig)
  }
 }
}
