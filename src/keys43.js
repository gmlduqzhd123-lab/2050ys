import {key31} from './input31.js'

// KeyA, KeyS 등은 저장 기록과 입력 변환이 공유하는 동작 ID다.
const buttons={
 auto43:['KeyR','자동 운항 전환'],yawL43:['KeyQ','왼쪽으로 선회'],yawR43:['KeyE','오른쪽으로 선회'],up43:['Space','상승'],down43:['Shift','하강'],
 bag:['KeyI','가방'],pause:['KeyP','일시 정지'],map:['KeyM','지도'],next31:['Tab','대상 전환'],
 perspective:['KeyB','시점 전환'],reverse:['KeyU','뒤돌기'],about35:['KeyU','뒤돌기'],light:['KeyL','조명'],
 jump:['Space','점프'],actNow:['KeyS','상호작용'],reload24:['KeyE','재장전'],wheel25:['Tab','무기 선택'],
 cycle:['Tab','무기 선택'],wave23:['KeyA','공격'],dodge34:['KeyZ','회피'],dodge:['KeyZ','회피'],
 med34:['KeyV','치료'],quickUse:['KeyV','빠른 사용'],low:['KeyC','자세'],capture:['Space','촬영'],
 shove:['KeyR','밀치기'],cover25:['KeyC','엄폐'],shoulder25:['KeyQ','어깨 전환'],cinema:['KeyH','화면 안내 전환'],
 stop23:['Space','제동'],throw35:['KeyG','던지기'],aid35:['KeyN','아이템 사용'],strike:['KeyA','공격'],
 develop:['KeyX','필름 공격'],resume:['Escape','돌아가기'],interact:['KeyS','상호작용']
}
export const label43=(o,id)=>id==='Escape'?'Esc':key31(o,id)
const attack=o=>o.layout31==='standard'?'클릭 · '+label43(o,'KeyA'):label43(o,'KeyA')
export function reference43(o,d,flags={}){
 const car=d?.seat>=0,sea=d?.seat>=3,flight=flags.flight,walk=!car&&!flight
 const key=k=>label43(o,k)
 const move=o.layout31==='standard'?'W A S D':'↑ ← ↓ →'
 const rows=[[move,walk?'이동':flight?'전후 · 좌우 비행':sea?'추진 · 조타':'가속 · 후진 · 조향']]
 if(flight){
  rows.push(['Space / Shift','상승 · 하강'],[key('KeyQ')+' / '+key('KeyE'),'좌우 선회'],[key('KeyR'),'자동 운항 전환'],[key('KeyS'),'가까운 곳에 착륙 · 하차'])
 }else if(car){
  rows.push(['Space','제동'],[key('KeyS'),sea?'정박 · 하선':'정차 후 하차'])
  if(d.cars[d.seat]?.model34==='police')rows.push([key('KeyA'),'사이렌'])
 }else{
  rows.push([key('KeyS'),'줍기 · 조사 · 탑승'],['Space','점프'],['Shift','걷기'])
  if(!flags.safe){
   rows.push([attack(o),'공격'],[key('KeyE'),'재장전'],['Tab','무기 선택 · 대상 전환'],[d?'1 – 9':'1 – 4','무기 교체'],[key('KeyZ'),'회피'])
   if(d?.road33?.map)rows.push([key('KeyG'),'눌렀다 놓아 던지기'],[key('KeyT'),'투척물 교체'],[key('KeyN'),'보조 아이템 사용'],[key('KeyX'),'보조 아이템 교체'])
   else if(!d)rows.push([key('KeyR'),'밀치기'],[key('KeyX'),'필름 공격'],[key('KeyG'),'녹음기'],[key('KeyT'),'동행 지시'],[key('KeyN'),'보조 아이템'])
   rows.push([key('KeyV'),d?'치료':'빠른 사용'],[key('KeyC'),d?'엄폐':'자세'],[key('KeyQ'),d?'어깨 전환':'사진'])
  }
  rows.push([key('KeyU'),'뒤돌기'])
  if(!d)rows.push([key('KeyF'),'길 찾기'],['H','화면 안내 전환'])
 }
 rows.push([o.layout31==='keyboard'?'J / K':'좌클릭 드래그','시점 회전'],['− / + / 0','축소 · 확대 · 초기화'],[key('KeyB'),'시점 전환'],[key('KeyL'),'조명'],
 ['I',flight?'기체 교체 · 정비':car?'정비 · 적재함':'가방'],[key('KeyM'),'지도'],[key('KeyP')+' / Esc','일시 정지'],['F8','전체화면'])
 return rows
}
export function keyboard43(root,layer,o,phone){
 let table,timer,waiting,shown=false,stamp='',lastMulti
 const available=()=>!phone&&o.hints43!==false
 function close(){
  if(timer!==undefined){clearTimeout(timer);timer=undefined}
  waiting=null;shown=false
  if(table)table.hidden=true
 }
 function show(d,flags){
  if(!table){
   table=document.createElement('section');table.id='keys43';table.setAttribute('aria-label','현재 조작법')
   root.parentElement.append(table)
  }
  const mode=flags.flight?'비행':d?.seat>=3?'선박':d?.seat>=0?'차량':flags.safe?'구호소':'도보'
  const html=reference43(o,d,flags).map(([k,v])=>'<li><kbd>'+k+'</kbd><span>'+v+'</span></li>').join('')
  table.innerHTML='<header>'+mode+' 조작법<small>키를 놓으면 닫힙니다</small></header><ul>'+html+'</ul>'
  table.hidden=false;shown=true
 }
 function label(el,key,desc,inline){
  const k=label43(o,key)
  el.setAttribute('aria-keyshortcuts',key==='Space'||key==='Escape'?key:k)
  el.title=desc+' ('+(key==='KeyA'&&o.layout31==='standard'?'왼쪽 클릭 · ':'')+k+')'
  if(!inline)el.dataset.key43=k
 }
 function sync(){
  if(phone)return
  document.body.classList.toggle('shortcuts43',available())
  for(const el of root.querySelectorAll('button')){
   const def=buttons[el.dataset.action]||buttons[el.id]
   if(!def)continue
   const [key,desc]=def
   label(el,key,el.getAttribute('aria-label')||desc,!!el.querySelector('kbd')||el.id==='throw35'||el.id==='aid35')
  }
  stamp='';lastMulti=undefined
 }
 function deck(d,multiple){
  if(phone)return
  if(lastMulti!==multiple){
   const weapon=root.querySelector('#weapon25')
   if(multiple){delete weapon.dataset.key43;weapon.removeAttribute('aria-keyshortcuts');weapon.title='무기 선택 · 현재 Tab은 대상 전환'}
   else label(weapon,'Tab','무기 선택')
   lastMulti=multiple
  }
  if(stamp===d.seat)return
  stamp=d.seat
  const siren=d.cars[d.seat]?.model34==='police'
  label(root.querySelector('#wave23'),'KeyA',siren?'사이렌':'공격')
 }
 function menus(mode,d){
  close()
  if(phone)return
  if(mode==='play'){sync();return}
  if(!d||!['bayBag25','bayChart','wheel25','pause','controlPanel25'].includes(mode))return
  for(const el of layer.querySelectorAll('button[data-action]')){
   const id=el.dataset.action,def=buttons[id]
   if(!def||!['map','bag','resume'].includes(id)||mode==='wheel25'&&id!=='resume')continue
   // 지도·가방의 기존 문구와 겹치지 않도록 한다.
   if(id!=='resume'&&mode!=='bayBag25'&&mode!=='bayChart')continue
   label(el,...def,id!=='resume'&&el.textContent.includes('·')||el.classList.contains('close35'))
  }
 }
 return {sync,deck,menus,close,
  down(d,flags,tap){
   if(waiting||shown)return
   waiting=tap
   timer=setTimeout(()=>{if(waiting)show(d,flags)},310)
  },
  up(){
   const act=waiting&&!shown&&waiting
   close()
   if(act)act()
  },
  get visible(){return shown}
 }
}
