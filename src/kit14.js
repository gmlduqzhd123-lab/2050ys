import {goods,recipes,lootPools} from './satchel.js'
import {sites} from './rules.js'
import {weapons,chargeText} from './armory.js'
export function restoreKit(s){
 if(!Array.isArray(s.slots)||s.slots.length!==3||!s.slots.every(n=>[0,1,2].includes(n))||new Set(s.slots).size!==3)s.slots=[0,1,2]
 if(!Object.hasOwn(goods,s.pocket)||!s.bag[s.pocket])s.pocket=null
 if(!Number.isInteger(s.tracking)||!recipes[s.tracking])s.tracking=null
 const found={}
 for(let [key,k] of Object.entries(s.foundAt||{}))if(Object.hasOwn(goods,key)&&Object.hasOwn(sites,k))found[key]=k
 if(!Number.isInteger(s.rescueStep)||s.rescueStep<0||s.rescueStep>3)s.rescueStep=0
 s.mayday=s.mayday===true&&s.rescueStep<3
 s.known14=Array.isArray(s.known14)?s.known14.filter(k=>Object.hasOwn(sites,k)):[]
 s.steps14=Array.isArray(s.steps14)?s.steps14.filter(v=>v&&typeof v.k==='string'&&Number.isFinite(v.t+v.x+v.z)).slice(-60):[]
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
 return '<nav class="kitTabs" aria-label="아이템 종류">'+tabs.map((t,i)=>'<button data-action="kit:'+i+'" aria-pressed="'+((s.bagTab||0)===i)+'">'+t+'</button>').join('')+'</nav>'
}
const btn=(c,n,flags='')=>'<button data-action="'+c+'" '+flags+'>'+n+'</button>'
export function recent(s,id){
 const k=s.foundAt?.[id]
 if(s.bag[id])return '보유 '+s.bag[id]
 if(k&&sites[k])return '마지막 확인 · '+sites[k][4]
 const a=Object.keys(lootPools).find(k=>sites[k]&&lootPools[k].includes(id))
 return a?'수색 후보 · '+sites[a][4]:'수색 후보 · 어판장'
}
export function trailItem(s){
 if(s.tracking==null||!recipes[s.tracking])return ''
 const [a,b,c]=recipes[s.tracking]
 return '<p class="trail14"><b>'+goods[c][0]+' 재료 추적</b>　'+[a,b].map(id=>goods[id][0]+' ('+recent(s,id)+')').join(' · ')+'</p>'
}
export function gearLab(s){
 if(s.mode==='free')return '<p>자유 탐방에서는 소지품과 수집 기록을 확인할 수 있습니다.</p>'
 const i=s.inspectSlot??s.loadout.selected,w=weapons[i],own=s.loadout.owned.includes(i),base=weapons[s.loadout.selected],delta=w.range-base.range
 const p=s.attunement?.[i]
 const diff=delta===0?'같은 거리':(delta>0?'+':'')+delta+' m'
 const pick=own&&s.killLog.length>0
 return '<section class="showcase"><div class="carousel14">'+weapons.map((v,j)=>btn('inspectGear:'+j,v.name,'aria-pressed="'+(i===j)+'"')).join('')+'</div>'+
 '<div class="display14"><canvas id="model14" width="400" height="340" tabindex="0" aria-label="장비 3D 모형 · 드래그 또는 좌우 방향키로 돌리기"></canvas><div><strong style="color:'+w.tint+'">'+w.name+'</strong>　'+(own?'보유':'미획득')+'<p>'+w.detail+'</p><small>장착 장비 대비 '+diff+'　·　최대 '+w.max+'명<br>충전 '+chargeText(w,p)+'초</small></div></div>'+
 '<small>모형을 끌어 회전 · 점 여섯 개가 있는 손잡이를 끌어 번호 교체</small><div class="slots14">'+s.slots.map((id,n)=>'<button class="handle14" data-rack="'+n+'" style="--hue:'+weapons[id].tint+'" aria-label="'+(n+1)+'번 '+weapons[id].name+' 위치 변경">⠿　'+(n+1)+' '+weapons[id].name+'</button>').join('')+'</div><small id="sortNote">두 칸을 차례로 눌러도 바꿀 수 있습니다.</small>'+
 '<h3>장비 특성</h3><div class="perk14">'+[['fast','고속 충전 · 시간 20% 단축'],['heart','활력 전환 · 명중 시 기력 +5']].map(([key,title])=>btn('tune:'+key,(p===key?'✓ ':'')+title,pick?'aria-pressed="'+(p===key)+'"':'disabled')).join('')+'</div><p>'+(pick?'특성은 한 번에 하나씩 적용됩니다.':'장비를 보유하고 감염자를 한 명 이상 처치하면 선택할 수 있습니다.')+'</p></section>'
}
export function medicine(s,v='V',n='N'){
 const q=(id,code)=>btn('pocketUse:'+code,(code==='V'?v:n)+'　'+(s.bag[id]&&goods[id]?goods[id][0]+' × '+s.bag[id]:'빈 칸'),s.bag[id]?'':'disabled')
 const ids=Object.keys(s.bag).filter(id=>goods[id]&&!['part','power'].includes(goods[id][3]))
 return '<section class="quick14"><h3>빠른 사용</h3><div class="perk14">'+q(s.quick,'V')+q(s.pocket,'N')+'</div>'+ids.map(id=>'<div class="line14"><div><b>'+goods[id][0]+'　× '+s.bag[id]+'</b><small>'+goods[id][2]+'</small></div>'+btn('slotV:'+id,v+' 지정')+btn('slotN:'+id,n+' 지정')+'</div>').join('')+(ids.length?'':'<p>음식과 소모품을 얻으면 두 칸에 배정할 수 있습니다.</p>')+'</section>'
}
export function makeLab(s){
 return '<section class="make14">'+trailItem(s)+recipes.map(([a,b,c],i)=>'<div class="line14"><div><b>'+goods[c][0]+'</b><small>'+[a,b].map(k=>goods[k][0]+' · '+recent(s,k)).join('<br>')+'</small></div>'+btn('watch:'+i,s.tracking===i?'해제':'추적')+btn('craft:'+i,'조합',s.bag[a]&&s.bag[b]?'':'disabled')+'</div>').join('')+'</section>'
}
export function missionLab(s){
 return '<section class="make14"><b>복원한 기억 '+(s.imprints||0)+'　·　열린 샛길 '+(s.doors?.length||0)+'</b><p>'+(!s.started?'광장 등불에서 과거 사진을 대조하세요.':s.trial?'종포에서 동료들과 하멜등대 승선대까지 도달하세요.':'생존자 두 명 이상과 함께 하멜등대로 이동하세요.')+'</p><p>잔상 촬영으로 처치하면 16초간 기억의 단서가 나타납니다. 종포·전시관·등대에서는 샛길도 열립니다.</p>'+trailItem(s)+'</section>'
}
