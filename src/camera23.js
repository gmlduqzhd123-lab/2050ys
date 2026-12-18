export function distance23(value){
 return Number.isFinite(value)?Math.max(.8,Math.min(6,value)):2.5
}
export function stepZoom23(distance,delta){
 return distance23(distance23(distance)*Math.exp(Math.max(-.32,Math.min(.32,delta*.0024))))
}
export function cameraInput(el,ui,opts,active,save,photo){
 const pointers=new Map()
 let timer,gap=0,aimId=null
 ui.distance23=distance23(opts.distance23)
 function flush(){
  if(!timer)return
  clearTimeout(timer);timer=0;save()
 }
 function set(value){
  opts.distance23=ui.distance23=distance23(value)
  clearTimeout(timer);timer=setTimeout(flush,250)
 }
 const span=()=>{const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
 el.addEventListener('wheel',e=>{
  if(!active()||e.ctrlKey||e.metaKey||!e.deltaY)return
  e.preventDefault()
  if(ui.photo){photo(e.deltaY<0);return}
  set(stepZoom23(ui.distance23,e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?120:1)))
 },{passive:false})
 el.addEventListener('auxclick',e=>{if(active())e.preventDefault()})
 window.addEventListener('pagehide',flush)
 return {
  down(e){
   if(e.pointerType==='touch'){
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
    if(pointers.size>1){gap=Math.max(1,span());return true}
   }
   if(ui.photo)return false
   if(e.button===1){e.preventDefault();set(2.5);return true}
   if(e.button===2){aimId=e.pointerId;ui.aim23=true}
   return false
  },
  move(e){
   if(!pointers.has(e.pointerId))return false
   pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
   if(pointers.size<2)return false
   const next=Math.max(1,span())
   if(!ui.photo)set(ui.distance23*gap/next)
   gap=next;return true
  },
  up(e){pointers.delete(e.pointerId);if(aimId===e.pointerId){aimId=null;ui.aim23=false}},
  cancel(){ui.aim23=false;aimId=null;pointers.clear();flush()},
  key(c){set(c==='Digit0'?2.5:stepZoom23(ui.distance23,c==='Minus'?100:-100))}
 }
}
