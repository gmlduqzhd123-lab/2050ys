import {cameraDefaults} from './follow25.js'

const labels=[
 ['autoFollow','이동 방향 자동 추적'],['combatHold','전투 중 시점 고정'],
 ['turnBack','↓ 길게 눌러 뒤돌기'],['followVehicle','자동차·선박 방향 추적'],
 ['steadyView','카메라 흔들림 최소화'],['mouseLook','버튼 없이 좌우 보기 (이전 방식)']
]
const ranges=[
 ['turnSpeed','회전 속도',60,140,5,'%'],
 ['sens','시점 감도',.35,2.1,.05,'배'],
 ['lookDelay','자동 추적 복귀',.5,4,.25,'초']
]
export function cameraOptions(o){
 const values={...cameraDefaults,...o}
 return '<section class="cameraPrefs25" aria-label="카메라 설정"><h3>카메라</h3>'+
  '<p>방향키나 스틱으로 이동하면 시점이 따라옵니다. 왼쪽 버튼을 누르고 끌거나 터치 화면을 밀어 둘러보세요. Ctrl을 누르면 자동 회전이 멈춥니다.</p>'+
  '<div>'+labels.map(([key,label])=>'<label>'+label+'<input type="checkbox" data-setting="'+key+'" '+(values[key]?'checked':'')+'></label>').join('')+'</div>'+
  ranges.map(([key,label,min,max,step,unit])=>'<label><span>'+label+'</span><input type="range" aria-label="'+label+'" min="'+min+'" max="'+max+'" step="'+step+'" data-setting="'+key+'" value="'+values[key]+'"><output data-unit="'+unit+'">'+values[key]+unit+'</output></label>').join('')+
  '<button type="button" data-action="cameraDefaults25">카메라 기본값 복원</button><span role="status"></span></section>'
}
export function cameraValue(input){
 const out=input.parentElement.querySelector('output')
 if(out)out.value=input.value+out.dataset.unit
}
export function resetCameraOptions(el,opts){
 Object.assign(opts,cameraDefaults)
 for(const input of el.querySelectorAll('[data-setting]')){
  const v=cameraDefaults[input.dataset.setting]
  if(input.type==='checkbox')input.checked=v
  else{input.value=v;cameraValue(input)}
 }
 el.querySelector('[role="status"]').textContent='기본값으로 복원했습니다.'
}
