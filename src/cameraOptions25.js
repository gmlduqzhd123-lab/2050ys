import {walkingDefaults30} from './follow25.js'

import {inputPanel31,look31} from './input31.js'
const describe=(mode,o)=>modes30.find(([id])=>id===mode)[2].replace('방향키와 스틱','이동 키와 스틱').replace('↓',o.layout31==='standard'?'S':'↓').replace('U는',(o.keys?.KeyU||'KeyU').slice(3)+'는')
const usage=o=>o.layout31==='standard'?'마우스로 둘러보기 · 오른쪽 버튼을 누른 채 조준 · Esc 일시 정지 · ` 커서 전환':'시점 회전 · '+look31(o)+' / 터치 화면 밀기'
const labels=[
 ['combatHold','전투 중 시점 고정'],
 ['turnBack','↓ 길게 눌러 뒤돌기'],['followVehicle','자동차·선박 방향 추적'],
 ['steadyView','카메라 흔들림 최소화'],['mouseLook','버튼 없이 좌우 보기 (이전 방식)']
]
const ranges=[
 ['turnSpeed','회전 속도',60,140,5,'%'],
 ['sens','시점 감도',.35,2.1,.05,'배'],
 ['vertical31','마우스 세로 감도',.25,2,.05,'배'],
 ['aim31','조준 시 감도',.2,1,.02,'배'],
 ['assist32','해안 조준 보조',0,100,5,'%'],
 ['lookDelay','자동 추적 복귀',.5,4,.25,'초']
]
const modes30=[
 ['travel','자연스러운 추적형','이동 키와 스틱으로 몸을 돌리면 카메라가 따라갑니다. ↓는 뒤돌아 달리기, 조준 중에는 뒷걸음질입니다.'],
 ['fixed','고정형','방향키와 스틱으로 이동해도 화면 방향을 유지합니다. ↓는 뒷걸음질, U는 뒤돌기입니다.'],
 ['soft','부드러운 추적형','한 방향으로 1.2초 이상 걸으면 화면이 최대 30°까지 천천히 따라옵니다. 후진할 때는 회전하지 않습니다.'],
 ['classic','기존 추적형','화면을 이동 방향으로 돌립니다. ↓를 길게 눌러 뒤도는 동작을 끌 수 있습니다.']
]
export function syncMode30(el,opts){
 const mode=opts.controls30
 el.querySelector('select[data-setting="autoFollow"]').value=mode
 el.querySelector('[data-description]').textContent=describe(mode,opts)
 el.querySelector('[data-look31]').textContent=usage(opts)
 el.querySelector('[data-setting="mouseLook"]').parentElement.hidden=opts.layout31!=='legacy'
 el.querySelector('[data-back31]').textContent=opts.layout31==='standard'?'S':'↓'
 const turn=el.querySelector('[data-setting="turnBack"]')
 turn.checked=opts.turnBack
 turn.disabled=mode!=='classic'
 for(const key of ['turnSpeed','combatHold'])el.querySelector('[data-setting="'+key+'"]').disabled=mode==='fixed'
}
export function cameraOptions(o){
 const values={vertical31:1,aim31:.48,assist32:globalThis.navigator?.maxTouchPoints?70:0,...walkingDefaults30,...o}
 const mode=values.controls30,disabled=mode==='fixed'?' disabled':''
 return inputPanel31(values)+'<section class="cameraPrefs25" aria-label="카메라 설정"><h3>카메라</h3>'+
  '<label class="mode30">도보 시점<select data-setting="autoFollow">'+modes30.map(([id,name])=>'<option value="'+id+'" '+(mode===id?'selected':'')+'>'+name+'</option>').join('')+'</select></label>'+
  '<p data-description aria-live="polite">'+describe(mode,values)+'</p>'+
  '<p class="keys35" data-look31>'+usage(values)+'</p>'+
  '<div>'+labels.map(([key,label])=>'<label'+(key==='mouseLook'||key==='turnBack'?' class="keys35"':'')+(key==='mouseLook'&&values.layout31!=='legacy'?' hidden':'')+'>'+(key==='turnBack'?'<span><i data-back31>'+(values.layout31==='standard'?'S':'↓')+'</i> 길게 눌러 뒤돌기</span>':label)+'<input type="checkbox" data-setting="'+key+'" '+(values[key]?'checked':'')+(key==='turnBack'&&mode!=='classic'?' disabled':key==='combatHold'?disabled:'')+'></label>').join('')+'</div>'+
  ranges.map(([key,label,min,max,step,unit])=>'<label'+(key==='vertical31'?' class="keys35"':'')+'><span>'+label+'</span><input type="range" aria-label="'+label+'" min="'+min+'" max="'+max+'" step="'+step+'" data-setting="'+key+'" value="'+values[key]+'"'+(key==='turnSpeed'?disabled:'')+'><output data-unit="'+unit+'">'+values[key]+unit+'</output></label>').join('')+
  '<button type="button" data-action="cameraDefaults25">카메라 기본값 복원</button><span role="status"></span></section>'
}
export function cameraValue(input){
 const out=input.parentElement.querySelector('output')
 if(out)out.value=input.value+out.dataset.unit
}
export function resetCameraOptions(el,opts){
 Object.assign(opts,walkingDefaults30,{controls30:opts.reduced?'fixed':'travel',autoFollow:!opts.reduced,picked33:true,vertical31:1,aim31:.48,assist32:globalThis.navigator?.maxTouchPoints?70:0})
 syncMode30(el,opts)
 for(const input of el.querySelectorAll('[data-setting]')){
  if(input.tagName==='SELECT')continue
  const v=opts[input.dataset.setting]
  if(input.type==='checkbox')input.checked=v
  else{input.value=v;cameraValue(input)}
 }
 el.querySelector('[role="status"]').textContent='기본값으로 복원했습니다.'
}
