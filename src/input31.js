import {mergeBindings} from './controls.js'

// Action IDs retain their historical names. Only this boundary translates a
// physical key, so releasing an attack never releases a strafe or vice versa.
export const layouts31={standard:'표준형 · WASD',keyboard:'키보드 전용 · 방향키',legacy:'기존형 · 방향키와 마우스'}
const walk={KeyW:'ArrowUp',KeyA:'ArrowLeft',KeyS:'ArrowDown',KeyD:'ArrowRight'}
const look={KeyJ:'BracketLeft',KeyK:'BracketRight'}
const standard={KeyA:'KeyK',KeyS:'KeyE',KeyE:'KeyR',KeyR:'KeyF',KeyF:'KeyJ'}
const reserved=mode=>mode==='standard'?walk:mode==='keyboard'?look:{}
const defaults=mode=>mode==='standard'?standard:{}
const slot=mode=>mode+'Keys31'
export function selectLayout(o,labels,mode,reset=false){
 if(!Object.hasOwn(layouts31,mode))return
 if(o.layout31&&!reset)o[slot(o.layout31)]={...o.keys}
 o.layout31=mode
 o.keys=mergeBindings(labels,reset?defaults(mode):o[slot(mode)]||defaults(mode),Object.keys(reserved(mode)))
 if(reset)delete o[slot(mode)]
}
export function initLayout(o,labels,existing){
 if(!o.layout31){
  if(!existing){selectLayout(o,labels,'standard');return}
  o.layout31='legacy'
  o.keys={KeyA:'KeyA',KeyS:'KeyS',...o.keys}
 }
 // 화질만 저장되어 키 목록이 비어 있어도 선택한 조작 방식의 기본 키를 쓴다.
 const keys=o.keys&&Object.keys(o.keys).length?o.keys:defaults(o.layout31)
 o.keys=mergeBindings(labels,keys,Object.keys(reserved(o.layout31)))
}
export function remap31(o,labels,code,school=false){
 if(school)return code
 const fixed=reserved(o.layout31)[code]
 if(fixed)return fixed
 for(const k in labels)if((o.keys[k]||k)===code)return k
 return code in labels?'':code
}
export function assign31(o,labels,action,code){
 if(!Object.hasOwn(labels,action)||!/^Key[A-Z]$/.test(code)||['KeyI','KeyH'].includes(code)||reserved(o.layout31)[code])return false
 const used=Object.keys(labels).find(k=>(o.keys[k]||k)===code)
 if(used)o.keys[used]=o.keys[action]||action
 o.keys[action]=code
 return true
}
export const key31=(o,k)=>(o?.keys?.[k]||k).replace(/^Key/,'').replace('Digit','')
export const move31=o=>o?.layout31==='standard'?'WASD':'방향키'
export const movementKeys31=o=>o?.layout31==='standard'?'WASD 키':'방향키'
export const attack31=o=>o?.layout31==='standard'?'왼쪽 클릭':key31(o,'KeyA')
export const look31=o=>o?.layout31==='keyboard'?'J · K':'좌클릭 드래그'
export function hint31(o){
 return move31(o)+' 이동　'+attack31(o)+' 공격　'+key31(o,'KeyS')+' 조사'
}
export function inputPanel31(o){
 return '<section class="input31" aria-label="조작과 화면 안내"><label class="keys35">PC 조작<select data-setting="layout31">'+
  Object.entries(layouts31).map(([id,name])=>'<option value="'+id+'" '+(id===o.layout31?'selected':'')+'>'+name+'</option>').join('')+
  '</select></label><p class="keys35" data-input31 aria-live="polite">'+hint31(o)+' · '+look31(o)+' 시점</p>'+
  '<label class="hudScale31">화면 안내 크기<input aria-label="화면 안내 크기" type="range" min="85" max="135" step="5" value="'+(o.hud31||100)+'" data-setting="hud31"><output>'+(o.hud31||100)+'%</output></label></section>'
}
