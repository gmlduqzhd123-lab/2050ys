import {movementStick} from './stick317.js'
import {phoneProfile39,freeLook43} from './mobileCamera39.js'

// 실제 터치 방향 필터와 시점 감도를 쓴다. 장면이나 저장 슬롯은 열지 않는다.
export function practice42(o,commit){
 if(document.querySelector('dialog[open]'))return
 const dialog=document.createElement('dialog')
 const prefs={...phoneProfile39(o),reduced:o.reduced},look=freeLook43(),stick=movementStick()
 dialog.id='practice42'
 dialog.setAttribute('aria-labelledby','tryTitle42')
 dialog.innerHTML=`<header><strong id="tryTitle42">터치 연습</strong><span role="status">빈 화면을 밀어 원 안에 조준하세요.</span></header>
 <div class="range42"><div class="target42"></div><div class="cross42"></div><div class="foot42"></div>
 <div class="pads42${o.left?' flip42':''}"><div class="joy42" aria-label="연습용 이동 스틱"><i></i></div>
 <button class="jump42">점프</button><button class="fire42">공격</button></div></div>
 <footer><label>시점 감도<input type="range" min="0.35" max="2.1" step="0.05" value="${prefs.sens}"><output></output></label>
 <button value="cancel">닫기</button><button value="save">감도 적용</button></footer>`
 document.body.append(dialog)
 const find=s=>dialog.querySelector(s),field=find('.range42'),cursor=find('.cross42'),joy=find('.joy42'),knob=find('i')
 const note=find('[role=status]'),slider=find('input'),avatar=find('.foot42'),target=find('.target42')
 let x=.5,y=.36,u=.5,v=.69,tx=.61,ty=.36,aim=null,center=null,time=0,job=0,hits=0
 const bound=(x,min,max)=>Math.min(max,Math.max(min,x))
 const pos=(el,x,y)=>{el.style.left=x*100+'%';el.style.top=y*100+'%'}
 const place=()=>{pos(target,tx,ty);pos(cursor,x,y);pos(avatar,u,v)}
 const speak=msg=>{if(note.textContent!==msg)note.textContent=msg}
 slider.oninput=()=>{prefs.sens=+slider.value;find('output').value=prefs.sens.toFixed(2)+'배'}
 function turn(dx,dy){
  x=bound(x+dx*.95,.04,.96);y=bound(y+dy*1.34,.08,.89);pos(cursor,x,y)
 }
 field.onpointerdown=e=>{
  if(e.target!==field||aim!==null)return
  aim=e.pointerId;field.setPointerCapture(aim);look.begin(e)
 }
 field.onpointermove=e=>{if(e.pointerId===aim)look.move(e,prefs,false,turn)}
 field.onpointercancel=field.onlostpointercapture=field.onpointerup=e=>{
  if(e.pointerId!==aim)return
  if(e.type==='pointerup')look.move(e,prefs,false,turn)
  aim=null;look.cancel()
 }
 function frame(now){
  const dt=Math.min(.05,(now-time)/1000);time=now
  stick.tick()
  u=bound(u+stick.x*dt*.4,.08,.92);v=bound(v+stick.z*dt*.65,.12,.91)
  pos(avatar,u,v);job=requestAnimationFrame(frame)
 }
 function stop(){
  stick.release();center=null;cancelAnimationFrame(job);knob.style.transform=''
 }
 joy.onpointerdown=e=>{
  if(!stick.begin(e.pointerId))return
  center=joy.getBoundingClientRect()
  joy.setPointerCapture(e.pointerId);time=performance.now();job=requestAnimationFrame(frame)
  joy.onpointermove(e)
 }
 joy.onpointermove=e=>{
  if(!center)return
  const r=center.width*.41
  const a=stick.move(e.pointerId,(e.clientX-center.x-center.width/2)/r,(e.clientY-center.y-center.height/2)/r,prefs.stable39)
  if(!a)return
  knob.style.transform='translate('+r*a.x+'px,'+r*a.z+'px)'
  speak(a.z>.4?'뒷걸음질':stick.running?'달리기':a.x||a.z?'걷기':'스틱을 밀어 발자국을 옮기세요.')
 }
 joy.onpointercancel=joy.onlostpointercapture=joy.onpointerup=e=>{if(stick.release(e.pointerId))stop()}
 function action(sel,run){
  const b=find(sel)
  b.onpointerdown=e=>{e.preventDefault();run()}
  b.onclick=e=>{if(!e.detail)run()}
 }
 action('.fire42',()=>{
  const gap=Math.hypot((x-tx)*field.clientWidth,(y-ty)*field.clientHeight)
  if(gap>target.offsetWidth*.5){speak('조준점을 주황색 원에 맞추고 공격하세요.');return}
  hits++;tx=hits%2?.36:.64;ty=hits%3?.34:.49;pos(target,tx,ty)
  speak('명중 '+hits+'회 · 감도를 조절해 보세요.')
 })
 action('.jump42',()=>{
  speak('점프 · 이동하면서도 누를 수 있어요.')
  if(!o.reduced)avatar.animate?.([{transform:'translateY(0)'},{transform:'translateY(-27px)'},{transform:'translateY(0)'}],{duration:405,easing:'ease-out'})
 })
 dialog.onkeydown=e=>e.stopPropagation()
 dialog.onclick=e=>{
  e.stopPropagation()
  if(e.target.value==='save'){commit(+slider.value);dialog.close()}
  else if(e.target.value==='cancel')dialog.close()
 }
 const reset=()=>{stop();aim=null;look.cancel()}
 dialog.onclose=()=>{reset();window.removeEventListener('resize',reset);dialog.remove()}
 window.addEventListener('resize',reset)
 dialog.showModal();slider.oninput();place()
}
