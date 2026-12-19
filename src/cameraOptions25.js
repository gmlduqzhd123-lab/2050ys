import {walkingDefaults30} from './follow25.js'

const labels=[
 ['combatHold','전투 중 시점 고정'],
 ['turnBack','↓ 길게 눌러 뒤돌기'],['followVehicle','자동차·선박 방향 추적'],
 ['steadyView','카메라 흔들림 최소화'],['mouseLook','버튼 없이 좌우 보기 (이전 방식)']
]
const ranges=[
 ['turnSpeed','회전 속도',60,140,5,'%'],
 ['sens','시점 감도',.35,2.1,.05,'배'],
 ['lookDelay','자동 추적 복귀',.5,4,.25,'초']
]
const modes30=[
 ['fixed','고정형','방향키와 스틱으로 이동해도 화면 방향을 유지합니다. ↓는 뒷걸음질, U는 뒤돌기입니다.'],
 ['soft','부드러운 추적형','한 방향으로 1.2초 이상 걸으면 화면이 최대 30°까지 천천히 따라옵니다. 후진할 때는 회전하지 않습니다.'],
 ['classic','기존 추적형','화면을 이동 방향으로 돌립니다. ↓를 길게 눌러 뒤도는 동작을 끌 수 있습니다.']
]
export function syncMode30(el,opts){
 const mode=opts.controls30
 el.querySelector('select[data-setting="autoFollow"]').value=mode
 el.querySelector('[data-description]').textContent=modes30.find(([id])=>id===mode)[2]
 const turn=el.querySelector('[data-setting="turnBack"]')
 turn.checked=opts.turnBack
 turn.disabled=mode!=='classic'
 for(const key of ['turnSpeed','combatHold'])el.querySelector('[data-setting="'+key+'"]').disabled=mode==='fixed'
}
export function cameraOptions(o){
 const values={...walkingDefaults30,...o}
 const mode=values.controls30,disabled=mode==='fixed'?' disabled':''
 return '<section class="cameraPrefs25" aria-label="카메라 설정"><h3>카메라</h3>'+
  '<label class="mode30">도보 시점<select data-setting="autoFollow">'+modes30.map(([id,name])=>'<option value="'+id+'" '+(mode===id?'selected':'')+'>'+name+'</option>').join('')+'</select></label>'+
  '<p data-description aria-live="polite">'+modes30.find(([id])=>id===mode)[2]+'</p>'+
  '<p>왼쪽 버튼을 누르고 끌거나 터치 화면을 밀어 둘러보세요. Ctrl을 누르면 자동 회전이 멈춥니다.</p>'+
  '<div>'+labels.map(([key,label])=>'<label>'+label+'<input type="checkbox" data-setting="'+key+'" '+(values[key]?'checked':'')+(key==='turnBack'&&mode!=='classic'?' disabled':key==='combatHold'?disabled:'')+'></label>').join('')+'</div>'+
  ranges.map(([key,label,min,max,step,unit])=>'<label><span>'+label+'</span><input type="range" aria-label="'+label+'" min="'+min+'" max="'+max+'" step="'+step+'" data-setting="'+key+'" value="'+values[key]+'"'+(key==='turnSpeed'?disabled:'')+'><output data-unit="'+unit+'">'+values[key]+unit+'</output></label>').join('')+
  '<button type="button" data-action="cameraDefaults25">카메라 기본값 복원</button><span role="status"></span></section>'
}
export function cameraValue(input){
 const out=input.parentElement.querySelector('output')
 if(out)out.value=input.value+out.dataset.unit
}
export function resetCameraOptions(el,opts){
 Object.assign(opts,walkingDefaults30)
 syncMode30(el,opts)
 for(const input of el.querySelectorAll('[data-setting]')){
  if(input.tagName==='SELECT')continue
  const v=walkingDefaults30[input.dataset.setting]
  if(input.type==='checkbox')input.checked=v
  else{input.value=v;cameraValue(input)}
 }
 el.querySelector('[role="status"]').textContent='기본값으로 복원했습니다.'
}
