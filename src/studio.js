import {sight,dist,angle,clamp,sites} from './rules.js'

// This camera is never saved into player or enemy state.
export function cameraSetup(s){
 const nearest=s.room?null:s.enemies.filter(e=>(e.awake||![3,4].includes(e.kind))&&dist(s,e)<12&&sight(s,e))
 .sort((a,b)=>dist(a,s)-dist(b,s))[0]
 return {mode:'scene',az:s.yaw,elevation:s.pitch,distance:2.63,height:1.4,time:'auto',nearest,grid:false,dirty:true}
}
export function cameraPreset(q,s,mode){
 if(mode==='enemy'&&!q.nearest)return
 q.mode=mode;q.dirty=true
 q.az=mode==='portrait'?s.facing+Math.PI-.32:mode==='enemy'?angle(q.nearest.x-s.x,q.nearest.z-s.z):s.yaw
 q.elevation=mode==='scene'?s.pitch:mode==='wide'?-.177:-.06
 q.distance=mode==='portrait'?.98:mode==='enemy'?2.42:mode==='wide'?4.8:2.63
 q.height=mode==='portrait'?1.43:mode==='enemy'?1.15:mode==='wide'?1.03:1.45
}
export function positionCamera(q,s,cam,hero,focus){
 const scene=q.mode==='scene',portrait=q.mode==='portrait',enemy=q.mode==='enemy'
 const target=enemy?q.nearest:hero.rig.position,base=target.y
 const elevation=q.elevation,az=q.az,zoom=q.distance
 let pivot=focus.set(target.x,base+q.height-(s.crouch&&!enemy?.315:0),target.z)
 let reach=scene?0:zoom
 const dx=-Math.sin(az)*Math.cos(elevation),dz=Math.cos(az)*Math.cos(elevation),dy=-Math.sin(elevation)
 function place(){cam.position.copy(pivot);cam.position.x+=reach*dx;cam.position.y+=reach*dy;cam.position.z+=reach*dz}
 place()
 for(let i=0;!scene&&i<18;i++){
 let p=cam.position,clear=s.room?s.room.trip>=0||Math.abs(p.x-517)<4.51&&Math.abs(p.z+95)<4.36&&p.y<3.51:sight(pivot,p,0,0,.11)
 if(p.y>=base+.2&&clear)break
 reach*=.82;place()
 }
 cam.rotation.set(elevation,-az,0,'YXZ')
 hero.rig.visible=!scene&&!s.hide&&dist(cam.position,hero.rig.position)>.38
 cam.fov=(scene?clamp(15.4*zoom,22,81):portrait?37:46)+(cam.aspect<1?11:0)
 return portrait||enemy?reach:0
}
// Some touch browsers suppress the next synthetic click after an orbit drag.
// Turn a stationary tap into exactly one activation and leave keyboard clicks intact.
export function bindTap(el){
 let start=null
 el.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
 el.addEventListener('touchcancel',()=>{start=null})
 el.addEventListener('touchend',e=>{
  const p=e.changedTouches[0],down=start
  start=null
  if(!down||e.touches.length||p.identifier!==down.identifier||!e.cancelable)return
  e.preventDefault()
  const r=el.getBoundingClientRect()
  if(p.clientX<r.left||p.clientX>r.right||p.clientY<r.top||p.clientY>r.bottom)return
  if(Math.hypot(p.clientX-down.clientX,p.clientY-down.clientY)<14)el.click()
 },{passive:false})
}
export function studioControls(layer,s,q,close,capture){
 const modes=[['scene','풍경'],['wide','전신'],['portrait','인물'],['enemy','감염자']]
 layer.innerHTML='<div id="grid4" hidden></div><div id="cameraTop"><strong>여수 사진관</strong><span>시간 정지</span><button id="exit4">돌아가기</button></div>'+
 '<div id="cameraPad" aria-label="드래그로 시점 회전" tabindex="0"></div>'+
 '<div id="cameraDock"><div class="camRow">'+modes.filter(([v])=>v!=='enemy'||q.nearest).map(([key,name])=>'<button data-shot="'+key+'">'+name+'</button>').join('')+
 '<select id="day4" aria-label="촬영 시간대"><option value="auto">현재 빛</option><option value="sunset">노을</option><option value="night">밤바다</option></select><button id="toggleGrid" aria-pressed="false">격자</button></div>'+
 '<div class="camRow"><label>확대<input type="range" min="0.78" max="6" step="0.01" id="zoom4"></label><label>높이<input type="range" min="0.46" max="2.48" step="0.01" id="height4"></label><button id="shoot4">사진 저장</button></div>'+
 '<div id="camMessage" role="status">드래그 또는 방향키로 시점 회전 · 휠로 확대</div></div>'
 const $=id=>layer.querySelector('#'+id),pad=$('cameraPad')
 for(const button of layer.querySelectorAll('button'))bindTap(button)
 let drag=null,previousURL
 q.dispose=()=>{if(previousURL){let old=previousURL;previousURL=null;setTimeout(()=>URL.revokeObjectURL(old),30000)}}
 function sync(){
 for(let el of layer.querySelectorAll('[data-shot]'))el.setAttribute('aria-pressed',String(el.dataset.shot===q.mode))
 $('zoom4').value=6.78-q.distance;$('height4').value=q.height;q.dirty=true
 }
 for(let el of layer.querySelectorAll('[data-shot]'))el.onclick=()=>{cameraPreset(q,s,el.dataset.shot);sync()}
 $('exit4').onclick=close
 $('shoot4').onclick=async()=>{
 let button=$('shoot4');button.disabled=true
 try{
  const shot=await capture()
  if(!button.isConnected)return
  q.dispose()
  const a=document.createElement('a'),image=document.createElement('img')
  a.download=shot.name;a.href=previousURL=URL.createObjectURL(shot.blob)
  image.src=a.href;image.alt='촬영 사진';a.append(image,'PNG 다시 저장')
  $('camMessage').replaceChildren(a)
  bindTap(a);a.click()
 }
 catch{if($('camMessage'))$('camMessage').textContent='사진 저장에 실패했습니다. 다시 시도하세요.'}
 finally{button.disabled=false}
 }
 $('toggleGrid').onclick=()=>{q.grid=!q.grid;$('grid4').hidden=!q.grid;$('toggleGrid').setAttribute('aria-pressed',String(q.grid))}
 $('day4').onchange=e=>{q.time=e.target.value;sync()}
 $('zoom4').oninput=e=>{q.distance=6.78-Number(e.target.value);q.dirty=true}
 $('height4').oninput=e=>{q.height=Number(e.target.value);q.dirty=true}
 function rotate(x,y){q.az+=x*.007;q.elevation=clamp(q.elevation-.006*y,-.78,.64);q.dirty=true}
 pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);drag=e}
 pad.onpointermove=e=>{if(drag?.pointerId===e.pointerId){rotate(e.clientX-drag.clientX,e.clientY-drag.clientY);drag=e}}
 pad.onlostpointercapture=pad.onpointerup=pad.onpointercancel=()=>{drag=null}
 pad.onwheel=e=>{q.distance=clamp(q.distance*Math.exp(e.deltaY*.001),.78,6);sync();e.preventDefault()}
 q.keys=e=>{
 if(['SELECT','INPUT'].includes(e.target.tagName))return
 let dx=(e.code==='ArrowRight')-(e.code==='ArrowLeft'),dy=(e.code==='ArrowDown')-(e.code==='ArrowUp')
 if(dx||dy){e.preventDefault();rotate(dx*8,dy*8)}
 }
 sync();pad.focus()
}
export async function saveFrame(view,s,ui,speed){
 const renderer=view.renderer,ratio=renderer.getPixelRatio()
 const useRatio=Math.max(ratio,Math.min(2,view.maxPhotoEdge/Math.max(innerWidth,innerHeight)))
 const key=s.room?.trip>=0?'기억 여행':sites[s.area]?.[4]||'구항'
 try{
  if(useRatio>ratio)renderer.setPixelRatio(useRatio)
  view.draw(s,ui,0,speed)
  const blob=await new Promise(resolve=>renderer.domElement.toBlob(resolve,'image/png'))
  if(!blob)throw Error('PNG')
  return {blob,name:'2050 여수 '+key+' '+Date.now()+'.png'}
 }finally{
  if(useRatio>ratio){
   if(innerWidth>0&&innerHeight>0)view.resize()
   if(ui.studio)ui.studio.dirty=true
  }
 }
}
