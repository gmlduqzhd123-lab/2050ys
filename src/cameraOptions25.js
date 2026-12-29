import {controlDefaults36} from './aim36.js'
import {phoneProfile39} from './mobileCamera39.js'
import {walkingDefaults30} from './follow25.js'

import {inputPanel31,look31} from './input31.js'
const touch36=()=>!!globalThis.navigator?.maxTouchPoints
const describe=(mode,o)=>(touch36()&&(o.backstep36||mode==='fixed'||mode==='soft')?
 '스틱을 아래로 당기면 앞을 보며 물러납니다. 반대쪽을 보려면 화면을 밀거나 뒤돌기 버튼을 누르세요.':
 o.backstep36&&(mode==='travel'||mode==='classic')?
 '앞이나 옆으로 이동하면 시점이 따라갑니다. ↓ 또는 스틱 아래로 뒷걸음질하고, U는 뒤돌기입니다.':
 modes30.find(([id])=>id===mode)[2]).replace('방향키와 스틱','이동 키와 스틱').replace('↓',o.layout31==='standard'?'S':'↓').replace('U는',(o.keys?.KeyU||'KeyU').slice(3)+'는')
const usage=o=>o.layout31==='standard'?'마우스로 둘러보기 · 오른쪽 버튼을 누른 채 조준 · Esc 일시 정지 · ` 커서 전환':'시점 회전 · '+look31(o)+' / 터치 화면 밀기'
const labels=[
 ['backstep36','후진 시 시점 유지'],['autoAim36','접근하는 감염자 자동 조준'],
 ['switch36','연속 공격 중 다음 대상 조준'],
 ['combatHold','전투 중 시점 고정'],
 ['turnBack','↓ 길게 눌러 뒤돌기'],['followVehicle','자동차·선박 방향 추적'],
 ['steadyView','카메라 흔들림 최소화'],['mouseLook','버튼 없이 좌우 보기 (이전 방식)']
]
const ranges=[
 ['turnSpeed','회전 속도',60,140,5,'%'],
 ['sens','시점 감도',.35,2.1,.05,'배'],
 ['vertical31','마우스 세로 감도',.25,2,.05,'배'],
 ['aim31','조준 시 감도',.2,1,.02,'배'],
 ['strength36','자동 조준 범위',0,100,5,'%'],
 ['assist32','해안 명중 보조',0,100,5,'%'],
 ['lookDelay','자동 추적 복귀',.5,4,.25,'초']
]
const modes30=[
 ['travel','자연스러운 추적형','이동 키와 스틱으로 몸을 돌리면 카메라가 따라갑니다. ↓는 뒤돌아 달리기, 조준 중에는 뒷걸음질입니다.'],
 ['fixed','고정형','방향키와 스틱으로 이동해도 화면 방향을 유지합니다. ↓는 뒷걸음질, U는 뒤돌기입니다.'],
 ['soft','부드러운 추적형','한 방향으로 1.2초 이상 걸으면 화면이 최대 30°까지 천천히 따라옵니다. 후진할 때는 회전하지 않습니다.'],
 ['classic','기존 추적형','화면을 이동 방향으로 돌립니다. ↓를 길게 눌러 뒤도는 동작을 끌 수 있습니다.']
]
const phoneModes=[
 ['fixed','화면 안정형 (기본)','스틱으로 움직여도 화면 방향은 그대로예요. 주변을 보려면 빈 화면을 밀어 주세요.'],
 ['soft','부드러운 추적형','한 방향으로 1.2초 이상 걸으면 최대 30°까지 천천히 따라옵니다. 후진할 때는 돌아가지 않아요.'],
 ['travel','자유 추적형','몸을 돌려 걷는 방향으로 화면이 따라옵니다. 화면을 밀어 직접 둘러볼 수도 있어요.']
]
function aboutMode(mode,opts,phone){
 return phone&&mode!=='classic'?phoneModes.find(row=>row[0]===mode)[2]:describe(mode,opts)
}
function disabled36(key,o){
 if(o.stable39&&key==='steadyView')return true
 switch(key){
  case 'turnBack':return o.controls30!=='classic'||!!o.backstep36
  case 'backstep36':return o.controls30==='fixed'||o.controls30==='soft'
  case 'switch36':case 'strength36':return !o.autoAim36
  case 'turnSpeed':case 'combatHold':return o.controls30==='fixed'
  default:return false
 }
}
export function syncMode30(el,stored){
 const phone=el.hasAttribute('data-phone39')
 const opts=phone?{...stored,...phoneProfile39(stored)}:stored
 const mode=opts.controls30
 if(phone){
  const steady=el.querySelector('[data-setting="steadyView"]')
  steady.checked=opts.stable39||opts.steadyView
  steady.disabled=opts.stable39
 }
 el.querySelector('select[data-setting="autoFollow"]').value=mode
 el.querySelector('[data-description]').textContent=aboutMode(mode,opts,phone)
 el.querySelector('[data-look31]').textContent=usage(opts)
 el.querySelector('[data-setting="mouseLook"]').parentElement.hidden=opts.layout31!=='legacy'
 el.querySelector('[data-back31]').textContent=opts.layout31==='standard'?'S':'↓'
 const turn=el.querySelector('[data-setting="turnBack"]')
 turn.checked=opts.turnBack&&!opts.backstep36
 for(const key of ['turnBack','turnSpeed','combatHold','switch36','strength36','backstep36']){
  const input=el.querySelector('[data-setting="'+key+'"]')
  input.disabled=disabled36(key,opts)
  if(key==='backstep36')input.checked=input.disabled||opts.backstep36
 }
}
export function cameraOptions(o,phone=false){
 const values={...controlDefaults36(globalThis.navigator?.maxTouchPoints),vertical31:1,aim31:.48,assist32:globalThis.navigator?.maxTouchPoints?70:0,...walkingDefaults30,...o,...(phone?phoneProfile39(o):{})}
 const mode=values.controls30,disabled=key=>disabled36(key,values)?' disabled':''
 const choices=phone?(mode==='classic'?[...phoneModes,modes30[3]]:phoneModes):modes30
 const setting=key=>phone&&key==='sens'?'touchSens39':phone&&key==='aim31'?'touchAim39':key
 if(values.stable39)values.steadyView=true
 if(disabled36('backstep36',values))values.backstep36=true
 if(values.backstep36)values.turnBack=false
 return inputPanel31(values)+'<section class="cameraPrefs25" '+(phone?'data-phone39 ':'')+'aria-label="카메라 설정"><h3>카메라</h3>'+
  '<label class="mode30">도보 시점<select data-setting="autoFollow">'+choices.map(([id,name])=>'<option value="'+id+'" '+(mode===id?'selected':'')+'>'+name+'</option>').join('')+'</select></label>'+
  '<p data-description aria-live="polite">'+aboutMode(mode,values,phone)+'</p>'+
  '<p class="keys35" data-look31>'+usage(values)+'</p>'+
  '<div>'+labels.map(([key,label])=>'<label'+(key==='mouseLook'||key==='turnBack'?' class="keys35"':'')+(key==='mouseLook'&&values.layout31!=='legacy'?' hidden':'')+'>'+(key==='turnBack'?'<span><i data-back31>'+(values.layout31==='standard'?'S':'↓')+'</i> 길게 눌러 뒤돌기</span>':label)+'<input type="checkbox" data-setting="'+key+'" '+(values[key]?'checked':'')+disabled(key)+'></label>').join('')+'</div>'+
  '<p>학교로 가는 길과 해안 임무에서 앞쪽의 감염자를 겨눕니다. 청록색 조준점은 포착, 주황색 점선은 가림을 뜻합니다. 공격은 직접 누르세요. 직접 조준하면 추적이 잠시 멈춥니다.</p>'+
  ranges.map(([key,label,min,max,step,unit])=>'<label'+(key==='vertical31'?' class="keys35"':'')+'><span>'+label+'</span><input type="range" aria-label="'+label+'" min="'+min+'" max="'+max+'" step="'+(phone&&key==='aim31'?.01:step)+'" data-setting="'+setting(key)+'" value="'+values[key]+'"'+disabled(key)+'><output data-unit="'+unit+'">'+values[key]+unit+'</output></label>').join('')+
  '<button type="button" data-action="cameraDefaults25">카메라 기본값 복원</button><span role="status"></span></section>'
}
export function cameraValue(input){
 const out=input.parentElement.querySelector('output')
 if(out)out.value=input.value+out.dataset.unit
}
export function resetCameraOptions(el,opts){
 if(el.hasAttribute('data-phone39')){
  Object.assign(opts,controlDefaults36(true),{phoneMode39:'fixed',touchSens39:.55,touchAim39:.35,
   turnSpeed:100,lookDelay:1.5,followVehicle:true,steadyView:true,combatHold:true,assist32:70})
 }else Object.assign(opts,walkingDefaults30,controlDefaults36(globalThis.navigator?.maxTouchPoints),{controls30:opts.reduced?'fixed':'travel',autoFollow:!opts.reduced,picked33:true,vertical31:1,aim31:.48,assist32:globalThis.navigator?.maxTouchPoints?70:0})
 for(const input of el.querySelectorAll('[data-setting]')){
  if(input.tagName==='SELECT')continue
  const v=opts[input.dataset.setting]
  if(input.type==='checkbox')input.checked=v
  else{input.value=v;cameraValue(input)}
 }
 syncMode30(el,opts)
 el.querySelector('[role="status"]').textContent='기본값으로 복원했습니다.'
}
