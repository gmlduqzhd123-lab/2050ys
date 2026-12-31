import {kitOrder,bench,weight} from './supplies18.js'
import {boxContents,choices} from './travel.js'
import {interiors,terminal,trips} from './city.js'
import {doorAt,findBox} from './journey.js'
import {goods,recipes} from './satchel.js'
import {sites} from './rules.js'
import {weapons,chargeText} from './armory.js'
export function restoreKit(s){
 s.slots=kitOrder(s)
 if(!Object.hasOwn(goods,s.pocket)||!s.bag[s.pocket])s.pocket=null
 if(!Number.isInteger(s.tracking)||!recipes[s.tracking])s.tracking=null
 const found={}
 for(let [key,k] of Object.entries(s.foundAt||{}))if(Object.hasOwn(goods,key)&&Object.hasOwn(sites,k))found[key]=k
 if(!Number.isInteger(s.rescueStep)||s.rescueStep<0||s.rescueStep>3)s.rescueStep=0
 s.mayday=s.mayday===true&&s.rescueStep<3
 s.known14=Array.isArray(s.known14)?s.known14.filter(k=>Object.hasOwn(sites,k)):[]
 s.steps14=Array.isArray(s.steps14)?s.steps14.filter(v=>v&&typeof v.k==='string'&&Number.isFinite(v.t+v.x+v.z)).slice(-60):[]
 s.detour15=s.detour15===true
 s.surveyed15=Array.isArray(s.surveyed15)?s.surveyed15.slice(0,96).filter(v=>typeof v==='string'&&/^(box|desk)[A-FGHJKLMP][0123]?$/.test(v)):[]
 if(!recipes[s.tracking]?.slice(0,2).includes(s.hunt15))s.hunt15=null
 s.foundAt=found;s.bagTab=0;s.inspectSlot=s.loadout?.selected||0
 if(!Number.isSafeInteger(s.imprints)||s.imprints<0)s.imprints=0
}
export function swapSlots(s,i,j){
 if(!Number.isInteger(i)||!Number.isInteger(j)||s.slots[i]==null||s.slots[j]==null||i===j)return false
 ;[s.slots[i],s.slots[j]]=[s.slots[j],s.slots[i]]
 return true
}
export const tabs=['전체','장비','회복','재료','임무']
export function kitTabs(s){
 return '<nav class="kitTabs" aria-label="아이템 종류">'+(s.expedition18?['가방','장비','보급','정비','임무']:tabs).map((t,i)=>'<button data-action="kit:'+i+'" aria-pressed="'+((s.bagTab||0)===i)+'">'+t+'</button>').join('')+'</nav>'
}
const btn=(c,n,flags='')=>'<button data-action="'+c+'" '+flags+'>'+n+'</button>'
// Derive candidates from the same item tables used by the interaction menu.
let supplyIndex
function supplyList(){
 if(supplyIndex)return supplyIndex
 const list=[]
 function push(k,unit,floor,box=false,field=false){
  const key=box?'box'+k:'desk'+unit
  const at=box?findBox(k):field?terminal(k):doorAt(k)
  const location=sites[k][4]+' '+floor+(box||floor==='옥상'?'':' '+interiors[unit][0])
  for(const id of new Set(box?boxContents(k):choices(unit)))
   list.push({key,id,k,unit,floor,at,box,field,item:goods[id][0],location})
 }
 for(const k of Object.keys(sites)){
  push(k,'','보급함',true)
  push(k,k,'1층')
  for(let i=0;i<3;i++)push(k,k+i,['별실','2층','옥상'][i])
 }
 for(const [field,[k]] of Object.entries(trips)){
  push(k,field+1,'외곽 왼쪽',false,true)
  push(k,field+2,'외곽 오른쪽',false,true)
 }
 return supplyIndex=list
}
export function materialSource(s,id){
 if(!id||s.bag[id])return null
 let best=null,min=Infinity
 for(const q of supplyList()){
  if(q.id!==id||s.gathered.includes(q.key)||q.box&&s.loot.includes(q.k)||q.unit==='B2'&&!s.gear.includes('key'))continue
  const known=s.surveyed15?.includes(q.key)
  const cost=(known?-38:0)+(s.room?.unit===q.unit?-75:0)+(q.field?44:q.box?0:8)+Math.hypot(q.at.x-s.x,q.at.z-s.z)
  if(cost<min){best={...q,known};min=cost}
 }
 return best
}
export function tracked(s){
 const parts=recipes[s.tracking]?.slice(0,2)
 if(!parts)return null
 return s.hunt15?materialSource(s,s.hunt15):materialSource(s,parts[0])||materialSource(s,parts[1])
}
export function recent(s,id){
 if(s.bag[id])return '보유 '+s.bag[id]
 const q=materialSource(s,id),k=s.foundAt?.[id]
 const past=k&&sites[k]?'마지막 확인 · '+sites[k][4]+' / ':''
 return q?(q.known?'확인 · ':past+'수색 후보 · ')+q.location:'이곳은 수색 완료 · 보관함을 확인하세요.'
}
export function trailItem(s){
 if(s.tracking==null||!recipes[s.tracking])return ''
 const [a,b,c]=recipes[s.tracking]
 return '<div class="trail14"><b>'+goods[c][0]+' 재료 추적</b>'+[a,b].map(id=>{
  const q=materialSource(s,id)
  const entry=goods[id][0]+' · '+recent(s,id)
  return q&&s.started?'<button class="dispatch14" data-action="supplyRoute:'+id+'">'+entry+'<em>'+(s.hunt15===id?'길 안내 해제':'길 안내 · 직선 '+Math.ceil(Math.hypot(q.at.x-s.x,q.at.z-s.z))+' m')+'</em></button>':'<p>'+entry+'</p>'
 }).join('')+'</div>'
}
export function gearLab(s){
 if(s.mode==='free')return '<p>자유 탐험에서는 아이템과 수집 기록을 확인할 수 있습니다.</p>'
 const i=s.inspectSlot??s.loadout.selected,w=weapons[i],own=s.loadout.owned.includes(i),base=weapons[s.loadout.selected],delta=w.range-base.range
 const p=s.attunement?.[i]
 const diff=delta===0?'같은 거리':(delta>0?'+':'')+delta+' m'
 const pick=own&&s.killLog.length>0
 const carousel=owned=>'<div class="carousel14">'+weapons.map((v,j)=>s.loadout.owned.includes(j)===owned?btn('inspectGear:'+j,v.name,'aria-pressed="'+(i===j)+'"'):'').join('')+'</div>'
 return '<section class="showcase">'+carousel(true)+
 '<div class="display14"><canvas id="model14" width="400" height="340" tabindex="0" aria-label="장비 3D 모형 · 드래그로 회전, 휠로 확대"></canvas><div><div class="inspect23"><button data-lens="-0.2" aria-label="장비 축소">−</button><button data-lens="0.2" aria-label="장비 확대">＋</button></div><strong style="color:'+w.tint+'">'+w.name+'</strong>　'+(own?'보유':'미획득')+'<p>'+w.detail+'</p><small>현재 장비와 비교 '+diff+'　·　최대 '+w.max+'명<br>충전 '+chargeText(w,p,s.expedition18?.mods20?.[i])+'초</small></div></div>'+
 bench(s,i)+'<small>추가 장비 '+weight(s).toFixed(1)+' kg · 4 kg 초과 시 달리기 기력 소모 증가<br>손잡이를 끌어 순서 변경 · 앞 4칸은 숫자키로 교체</small><div class="slots14">'+s.slots.map((id,n)=>'<button class="handle14" data-rack="'+n+'" style="--hue:'+weapons[id].tint+'" aria-label="'+(n+1)+'번 '+weapons[id].name+' 위치 변경">⠿　'+(n<4?(n+1)+'번':'예비')+' '+weapons[id].name+'</button>').join('')+'</div><small id="sortNote">두 칸을 차례로 눌러도 바꿀 수 있습니다.</small>'+
 (own?btn('equip:'+i,'이 장비 사용'):'<small>'+(s.expedition18?.case19?.[i]?'거점 보관함에서 찾기':i>10?'봉쇄선 · '+['수산시장 좌판','대교 정비 차량','포차 조리대','엑스포역 역무실','대교 경찰 차량','오동도 전망대','케이블카 정비소'][i-11]:i>=4?['이순신광장','진남관','종포해양공원','하멜전시관','이순신광장 · 종포','하멜등대','고소동'][i-4]+' 또는 봉쇄선 수색':i===3?'출발 후 광장 동쪽 또는 종포와 등대에서 획득':'바닥 장비를 가까이서 조사하세요')+'</small>')+'<h3>장비 특성</h3><div class="perk14">'+[['fast','고속 충전 · 시간 20% 단축'],['heart','활력 전환 · 명중 시 기력 +5']].map(([key,title])=>btn('tune:'+key,(p===key?'✓ ':'')+title,pick?'aria-pressed="'+(p===key)+'"':'disabled')).join('')+'</div><p>'+(pick?'특성은 한 번에 하나씩 적용됩니다.':'장비를 보유하고 감염자를 한 명 이상 처치하면 선택할 수 있습니다.')+'</p><details class="catalog20"><summary>미보유 장비 · 획득 위치</summary>'+carousel(false)+'</details></section>'
}
export function medicine(s,v='V',n='N'){
 const q=(id,code)=>btn('pocketUse:'+code,(code==='V'?v:n)+'　'+(s.bag[id]&&goods[id]?goods[id][0]+' × '+s.bag[id]:'빈칸'),s.bag[id]?'':'disabled')
 const ids=Object.keys(s.bag).filter(id=>goods[id]&&!['part','power'].includes(goods[id][3]))
 return '<section class="quick14"><h3>빠른 사용</h3><div class="perk14">'+q(s.quick,'V')+q(s.pocket,'N')+'</div>'+ids.map(id=>'<div class="line14"><div><b>'+goods[id][0]+'　× '+s.bag[id]+'</b><small>'+goods[id][2]+'</small></div>'+btn('slotV:'+id,v+' 지정')+btn('slotN:'+id,n+' 지정')+'</div>').join('')+(ids.length?'':'<p>음식과 소모품을 얻으면 두 칸에 배정할 수 있습니다.</p>')+'</section>'
}
export function makeLab(s){
 return '<section class="make14">'+(s.op17?'<p>예비 전원은 셔터나 수신기에서 한 번 씁니다. 전선과 전자 부품을 모아 보충하세요.</p>':'')+trailItem(s)+recipes.map(([a,b,c],i)=>'<div class="line14"><div><b>'+goods[c][0]+'</b><small>'+[a,b].map(k=>goods[k][0]+' × '+(s.bag[k]||0)+' · '+(s.bag[k]===1?'마지막 1개':s.bag[k]?'조합 가능':recent(s,k))).join('<br>')+'</small></div>'+btn('watch:'+i,s.tracking===i?'해제':'추적')+btn('craft:'+i,'조합',s.bag[a]&&s.bag[b]?'':'disabled')+'</div>').join('')+'</section>'
}
export function missionLab(s){
 return '<section class="make14"><b>복원한 기억 '+(s.imprints||0)+'　·　열린 샛길 '+(s.doors?.length||0)+'</b><p>'+(!s.started?'광장 등불에서 과거 사진을 대조하세요.':s.trial?'종포에서 동료들과 하멜등대 승선대까지 도달하세요.':'생존자 두 명 이상과 함께 하멜등대로 이동하세요.')+'</p><p>잔상 촬영으로 처치하면 16초간 기억의 단서가 나타납니다. 종포·전시관·등대에서는 샛길도 열립니다.</p>'+trailItem(s)+'</section>'
}
