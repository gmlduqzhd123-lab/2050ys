import {icon} from './field16.js'

export const screenKey='F8'
export const screenShortcut=e=>e.code===screenKey&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey&&!e.isComposing
const screenIcon=(full,desktop)=>icon(full?'shrink':'expand')+(desktop?'<kbd aria-hidden="true">'+screenKey+'</kbd>':'')
const title=(label,desktop)=>desktop?label+' ('+screenKey+')':label
export const screenButton=(desktop=false)=>'<button class="screenButton" data-action="fullscreen" aria-label="전체화면" title="'+title('전체화면',desktop)+'"'+(desktop?' aria-keyshortcuts="'+screenKey+'"':'')+'>'+screenIcon(false,desktop)+'</button>'
export const pauseDisplay=()=>'<div class="displayOptions"><button data-action="fullscreen">전체화면</button><button data-action="landscape" hidden>가로 전체화면</button></div>'

const rotateMessage='자동 회전이 제한되어 있습니다. 기기를 가로로 돌려 보세요.'

// Keep browser fullscreen independent from the camera, the HUD and saved games.
export function screenAPI(doc,orientation){
 const root=doc.documentElement
 const active=()=>!!(doc.fullscreenElement||doc.webkitFullscreenElement)
 const native=!!root.requestFullscreen
 const enter=native?root.requestFullscreen:root.webkitRequestFullscreen
 const leave=doc.exitFullscreen||doc.webkitExitFullscreen
 const available=()=>!!(enter&&leave)&&(native?doc.fullscreenEnabled:doc.webkitFullscreenEnabled)!==false
 let locked=false,busy=false
 function release(){
  if(!locked)return
  locked=false
  try{orientation.unlock()}catch{}
 }
 async function toggle(wide=false){
  if(busy)return ''
  busy=true
  try{
   if(active()&&!wide){
    await leave.call(doc)
    release()
    return ''
   }
   if(!active()){
    if(!available())return '이 창에서는 전체화면을 지원하지 않습니다. 기본 브라우저에서 열어 보세요.'
    if(native)await enter.call(root,{navigationUI:'hide'})
    else await enter.call(root)
   }
   if(wide&&active()){
    try{
     await orientation.lock('landscape')
     locked=true
     if(!active())release()
    }catch{return rotateMessage}
   }
   return ''
  }catch{
   return active()?'전체화면을 종료하려면 브라우저의 뒤로 가기 또는 Esc를 사용하세요.':'전체화면을 열지 못했습니다. 브라우저 설정을 확인해 주세요.'
  }finally{busy=false}
 }
 return {active,available,toggle,release,canRotate:typeof orientation?.lock==='function'}
}

export function displayUI(touch,clearInput,desktop=!touch){
 const api=screenAPI(document,window.screen?.orientation)
 const tip=document.getElementById('rotateTip')
 const status=document.getElementById('displayStatus')
 let mode='home',shown=false,dismissTimer,statusTimer
 function hideTip(){
  clearTimeout(dismissTimer)
  tip.hidden=true
 }
 function tell(message){
  clearTimeout(statusTimer)
  status.textContent=message;status.hidden=!message
  if(message)statusTimer=setTimeout(()=>tell(''),5000)
 }
 function sync(){
  const full=api.active(),portrait=touch&&innerHeight>innerWidth
  if(!full)api.release()
  if((!portrait||!full)&&status.textContent===rotateMessage)tell('')
  const label=full?'전체화면 종료':'전체화면'
  for(const button of document.querySelectorAll('[data-action="fullscreen"]')){
   button.title=title(label,desktop)
   if(desktop)button.setAttribute('aria-keyshortcuts',screenKey)
   button.setAttribute('aria-label',label)
   button.setAttribute('aria-pressed',String(full))
   if(button.classList.contains('screenButton')){
    if(button.dataset.icon42!==label){button.innerHTML=screenIcon(full,desktop);button.dataset.icon42=label}
   }else if(button.textContent!==label)button.textContent=label
  }
  const rotate=document.querySelector('[data-action="landscape"]')
  if(rotate)rotate.hidden=!(portrait&&api.available()&&api.canRotate)
  if(mode!=='play'||!portrait||full){hideTip();return}
  if(!shown){
   shown=true
   tip.hidden=false
   dismissTimer=setTimeout(hideTip,8000)
  }
 }
 function changed(){
  clearInput()
  sync()
 }
 async function toggle(wide=false){
  clearInput()
  tell('')
  const message=await api.toggle(wide)
  sync()
  if(message&&(message!==rotateMessage||api.active()&&innerHeight>innerWidth))tell(message)
 }
 function update(next){
  mode=next
  if(next==='home'||next==='class20'){
   tell('')
   if(api.active())void toggle()
  }
  sync()
 }
 function tour(){
  const bar=document.getElementById('tourBar20')
  const row=bar.querySelector('nav')||bar
  row.insertAdjacentHTML('beforeend',screenButton(desktop))
  bar.append(tip)
  sync()
 }
 function restoreTip(){
  document.getElementById('notices').append(tip)
 }
 tip.innerHTML=icon('rotate')+'<span>기기를 가로로 돌리면 더 넓게 보여요</span><button aria-label="가로 화면 안내 닫기">'+icon('close')+'</button>'
 tip.querySelector('button').onclick=hideTip
 document.addEventListener('fullscreenchange',changed)
 document.addEventListener('webkitfullscreenchange',changed)
 document.addEventListener('fullscreenerror',()=>tell('전체화면 전환이 제한된 창입니다. 기본 브라우저에서 열어 보세요.'))
 // 높이만 달라질 때 전체화면 아이콘을 다시 만들 필요가 없다.
 let portrait=innerHeight>innerWidth
 window.addEventListener('resize',()=>{
  const next=innerHeight>innerWidth
  if(next===portrait)return
  portrait=next;sync()
 })
 window.addEventListener('pagehide',api.release)
 return {toggle,update,tour,restoreTip,active:api.active}
}
