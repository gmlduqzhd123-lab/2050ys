// 화면 방향과 주로 쓰는 손마다 따로 저장한다. 좌표는 화면 크기에 대한 비율이다.
const names={stick:'이동',wave23:'공격',leapBay29:'점프',evade34:'회피',quick35:'빠른 사용',arms34:'무기'}
const ids=Object.keys(names)
export const slot41=(w,h,left)=>(w>h?'wide':'tall')+(left?'L':'R')
const plain=v=>!!v&&typeof v==='object'&&!Array.isArray(v)
export function validPads41(layout){
 return plain(layout)&&Object.entries(layout).every(([slot,buttons])=>
  /^(wide|tall)[LR]$/.test(slot)&&plain(buttons)&&Object.entries(buttons).every(([id,p])=>
   ids.includes(id)&&Array.isArray(p)&&p.length===3&&p.every(Number.isFinite)&&p[0]>=0&&p[0]<=1&&p[1]>=0&&p[1]<=1&&p[2]>=.8&&p[2]<=1.45))
}
const limit=(v,a,b)=>Math.min(b,Math.max(a,v))
const overlaps=(a,b)=>a.x<b.x+b.w+4&&a.x+a.w+4>b.x&&a.y<b.y+b.h+4&&a.y+a.h+4>b.y
// 가장 가까운 빈 자리를 찾는다. 레이아웃이 실제로 바뀔 때만 호출한다.
export function place41([x,y,size],w,h,width,height,used=[],pad=8){
 const scale=limit(size,Math.max(44/w,44/h,.8),1.45)
 w*=scale;h*=scale
 const maxX=width-pad-w,maxY=height-pad-h
 if(maxX<pad||maxY<pad)return null
 const a=limit(x*width-w/2,pad,maxX),b=limit(y*height-h/2,pad,maxY)
 let best,dist=Infinity
 function check(x,y){
  const gap=(x-a)**2+(y-b)**2
  if(gap>=dist||x<pad||x>maxX||y<pad||y>maxY)return
  const box={x,y,w,h,scale}
  if(!used.some(v=>overlaps(v,box))){best=box;dist=gap}
 }
 check(a,b)
 if(best)return best
 const xs=[a,pad,maxX],ys=[b,pad,maxY]
 for(const r of used){xs.push(r.x-w-5,r.x+r.w+5);ys.push(r.y-h-5,r.y+r.h+5)}
 for(const x of xs)for(const y of ys)check(x,y)
 return best||null
}

// 잘린 모서리와 홈 표시줄도 이미 사용 중인 영역으로 본다.
function edges41(w,h){
 const css=getComputedStyle(document.documentElement)
 const edge=name=>parseFloat(css.getPropertyValue('--'+name+'41'))||0
 const left=edge('left'),right=edge('right'),top=edge('top'),base=edge('base')
 return [{x:0,y:0,w:left,h},{x:w-right,y:0,w:right,h},{x:0,y:0,w,h:top},{x:0,y:h-base,w,h:base}].filter(r=>r.w&&r.h)
}
export function mountPads41(hud,opts){
 const buttons=ids.map(id=>document.getElementById(id))
 const rest=Array.from(hud.querySelectorAll('#tools,#radar34,#vitals25,#coastKills31,#next31,#pilot23 button,#use23,#help34,#line23,#target23')).filter(e=>!buttons.includes(e))
 let pending,watching=false
 // 조작하는 동안 탄 수나 도움말이 바뀌어도 손가락 아래에서 버튼이 움직이지 않게 한다.
 const held=new Set()
 hud.addEventListener('pointerdown',e=>{if(watching&&buttons.some(el=>el.contains(e.target)))held.add(e.pointerId)},true)
 for(const type of ['pointerup','pointercancel'])window.addEventListener(type,e=>{
  if(held.delete(e.pointerId)&&!held.size&&watching)schedule()
 },true)
 window.addEventListener('blur',()=>held.clear())
 const observer=typeof ResizeObserver!=='undefined'?new ResizeObserver(schedule):null
 function clear(){
  for(const el of buttons){el.style.removeProperty('translate');el.style.removeProperty('scale')}
 }
 function schedule(){
  if(!pending)pending=requestAnimationFrame(paint)
 }
 function sync(){
  const on=!!opts.pads41&&validPads41(opts.pads41)&&Object.keys(opts.pads41).length>0
  if(!on){if(watching){observer?.disconnect();clear();watching=false}return}
  if(!watching){
   for(const el of [...buttons,...rest,hud])observer?.observe(el)
   watching=true
  }
  schedule()
 }
 function paint(){
  pending=0
  if(!watching||hud.hidden||held.size)return
  clear()
  if(!hud.classList.contains('town34')||document.getElementById('deck23').classList.contains('pilot25'))return
  const w=innerWidth,h=innerHeight,prefs=opts.pads41[slot41(w,h,opts.left)]
  if(!prefs)return
  const rect=el=>{const {x,y,width:w,height:h}=el.getBoundingClientRect();return {x,y,w,h}}
  const active=buttons.filter(e=>e.offsetWidth)
  const fixed=[...rest,...active.filter(el=>!prefs[el.id])]
  const used=fixed.filter(el=>el.offsetWidth).map(rect).concat(edges41(w,h))
  const movable=active.filter(el=>prefs[el.id]).map(el=>[el,rect(el)])
  const updates=[]
  for(const [el,r] of movable){
   const target=place41(prefs[el.id],r.w,r.h,w,h,used)
   if(!target)return // 자리가 부족하면 원래 배치 전체를 유지한다.
   used.push(target)
   updates.push([el,target.scale,(target.x+target.w/2)-(r.x+r.w/2),(target.y+target.h/2)-(r.y+r.h/2)])
  }
  for(const [el,k,x,y] of updates){el.style.scale=String(k);el.style.translate=x+'px '+y+'px'}
 }
 window.addEventListener('resize',()=>{if(watching&&!held.size)schedule()})
 return {sync,cancel(){held.clear();if(watching)schedule()},refresh:()=>{if(watching)schedule()}}
}

export function editPads41(o,commit){
 if(document.querySelector('#editor41'))return
 const dialog=document.createElement('dialog')
 dialog.id='editor41'
 dialog.setAttribute('aria-label','도심 도보 조작 배치')
 dialog.innerHTML='<div class="bar41"><label><b>공격</b><input type="range" aria-label="선택한 버튼 크기" min="80" max="145" step="5"><output></output></label><button value="undo">초기화</button><button value="cancel">취소</button><button value="save">저장</button></div><p role="status"></p>'
 document.body.append(dialog)
 const draft=JSON.parse(JSON.stringify(validPads41(o.pads41)?o.pads41:{}))
 const size=dialog.querySelector('input'),status=dialog.querySelector('p')
 let chosen='wave23',drag,slot,layout,edges
 const buttons=ids.map(id=>{
  const el=document.createElement('button')
  el.className='piece41';el.textContent=names[id];el.dataset.pad=id;dialog.append(el)
  el.onpointerdown=e=>{
   if(drag)return
   chosen=id;select();el.setPointerCapture(e.pointerId)
   const r=el.getBoundingClientRect()
   drag={id:e.pointerId,x:e.clientX-r.x-r.width/2,y:e.clientY-r.y-r.height/2}
  }
  el.onpointermove=e=>{
   if(e.pointerId!==drag?.id||id!==chosen)return
   update(id,[(e.clientX-drag.x)/innerWidth,(e.clientY-drag.y)/innerHeight,layout[id][2]])
  }
  el.onlostpointercapture=el.onpointercancel=el.onpointerup=e=>{if(e.pointerId===drag?.id)drag=null}
  el.onfocus=()=>{chosen=id;select()}
  el.onkeydown=e=>{
   const d={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key]
   if(!d)return
   e.preventDefault()
   const [x,y,k]=layout[id]
   update(id,[x+d[0]/innerWidth,y+d[1]/innerHeight,k])
  }
  return el
 })
 function select(){
  dialog.querySelector('b').textContent=names[chosen]
  size.value=Math.round(layout[chosen][2]*100)
  dialog.querySelector('output').textContent=size.value+'%'
  for(const el of buttons)el.setAttribute('aria-pressed',String(el.dataset.pad===chosen))
 }
 function update(id,pos){
  const btn=buttons[ids.indexOf(id)],width=innerWidth,height=innerHeight
  const top=dialog.firstElementChild.offsetHeight
  const used=[...edges,{x:0,y:0,w:width,h:top+limit(height-275,0,28)}]
  for(const el of buttons)if(el!==btn&&el.style.left){
   const r=el.getBoundingClientRect()
   used.push({x:r.x,y:r.y,w:r.width,h:r.height})
  }
  const index=ids.indexOf(id),base=[Math.min(92,width*.24,height*.27),62,52,50,96,84][index]
  const box=place41(pos,base,index>3?46:base,width,height,used)
  if(!box){select();return}
  const {x,y,w,h,scale}=box
  Object.assign(btn.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})
  layout[id]=[(x+w/2)/width,(y+h/2)/height,scale]
  if(pos!==initial[id]){(draft[slot]??={})[id]=layout[id];select()}
 }
 let initial
 function render(){
  drag=null
  const w=innerWidth,h=innerHeight
  slot=slot41(w,h,o.left)
  edges=edges41(w,h)
  status.textContent=(w>h?'가로':'세로')+' · 끌어서 이동하고 크기를 바꾸세요. 겹치면 빈 곳에 맞춥니다.'
  for(const el of buttons)el.style.cssText=''
  const defaults=[[.15,.72],[.89,.86],[.68,.86],[.5,.86],[.81,.48],[.81,.66]]
  initial={};layout={}
  for(const [i,id] of ids.entries()){
   const [x,y]=defaults[i]
   layout[id]=initial[id]=draft[slot]?.[id]||[o.left?1-x:x,y,1]
  }
  for(const id of ids)update(id,initial[id])
  select()
 }
 size.oninput=()=>{const [x,y]=layout[chosen];update(chosen,[x,y,+size.value/100])}
 dialog.onclick=e=>{
  e.stopPropagation()
  const v=e.target.value
  if(v==='undo'){delete draft[slot];render()}
  if(v==='save'){commit(draft);dialog.close()}
  if(v==='cancel')dialog.close()
 }
 dialog.onkeydown=e=>e.stopPropagation()
 dialog.onclose=()=>{window.removeEventListener('resize',render);dialog.remove()}
 window.addEventListener('resize',render)
 dialog.showModal();render()
}
