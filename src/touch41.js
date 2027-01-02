import {current42} from './profile42.js'
// 자동 달리기는 게임 상태에 저장하지 않는다. 스틱을 다시 누르면 즉시 수동으로 돌아간다.
export function runLatch41(){
 let since=null,armed=false,running=false,blocked=0
 const reset=()=>{since=null;armed=running=false;blocked=0}
 function move(x,y,now){
  if(y> -1.55||Math.abs(x)>.55){since=null;armed=false;return}
  since??=now
 }
 function tick(now){
  if(since!==null&&now-since>=380)armed=true
  return armed
 }
 function release(up){
  running=armed&&up
  armed=false;since=null
  return running
 }
 function progress(distance){
  if(!running)return
  blocked=distance<.008?blocked+1:0
  if(blocked>=10)reset()
 }
 return {reset,move,tick,release,progress,get active(){return running}}
}

export function phoneTools41(o){
 const active=current42(o)==='tablet'?'태블릿':'휴대폰'
 const check=(k,t)=>'<label><input type="checkbox" data-setting="'+k+'" '+(o[k]?'checked':'')+'>'+t+'</label>'
 return '<section class="phoneTools41"><h3>터치 조작</h3>'+
 '<label class="profile42">조작 설정<select data-setting="profile42">'+
 [['auto','자동 · '+active],['phone','휴대폰'],['tablet','태블릿']].map(([k,t])=>'<option value="'+k+'" '+((o.profile42||'auto')===k?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'+
 '<p>버튼 배치와 감도는 이 브라우저에서 휴대폰과 태블릿별로 기억합니다.</p>'+
 '<p>빈 화면을 짧게 밀면 조금씩, 길게 밀면 크게 돌아봅니다. 탈것이 빨라지면 시점과 조향이 덜 민감해집니다.</p>'+
 '<button class="try42" data-action="practice42">이동·조준 연습하기</button>'+
 '<button data-action="pads41">도심 도보 버튼 배치·크기 편집</button><p class="layoutNote41" role="status">가로·세로 화면과 왼손 배치는 따로 저장됩니다. 움직이거나 크기를 바꾼 버튼에 적용됩니다.</p>'+
 '<label><input type="checkbox" data-setting="autoRun41" '+(o.autoRun41?'checked':'')+'>도보 자동 달리기</label>'+
 '<p>도심에서 스틱 위쪽 테두리 너머로 밀어 잠깐 유지하세요. 표시가 뜨면 손을 떼고, 멈출 때는 스틱을 다시 누르세요.</p>'+
 '<label><input type="checkbox" data-setting="fineAim41" '+(o.fineAim41===false?'':'checked')+'>자동 조준 중 시점 감도 낮추기</label>'+
 '<p>표적을 조준할 때는 천천히 움직이고, 길게 밀면 다시 주위를 둘러봅니다. 공격 중 감도는 카메라 설정에서 조절하세요.</p>'+
 '<label class="lock42">같은 표적 유지<input data-setting="lock42" aria-label="같은 표적 유지" type="range" min="0" max="100" step="5" value="'+(o.lock42??50)+'"><output>'+(o.lock42??50)+'%</output></label>'+
 '<p>높일수록 지금 겨눈 적을 우선합니다. 가려지거나 쓰러지면 조준이 풀립니다.</p>'+
 check('float42','손을 댄 곳에서 이동 시작')+'<p>스틱이 있는 쪽의 아래 빈 공간을 누르고 밀어 보세요. 손을 떼면 원래 자리로 돌아갑니다.</p>'+
 check('still42','카메라 흔들림 끄기')+
 check('feedback42','명중·장전 완료 시 짧게 진동')+'<p>진동은 지원 기기에서만 작동합니다.</p></section>'
}

// 직접 옮긴 스틱은 화면 방향과 사용 가능한 자리에 따라 위치가 달라진다.
export function stickName41(o,custom=true){
 if(custom&&o?.pads41&&Object.entries(o.pads41).some(([k,v])=>k.endsWith(o.left?'L':'R')&&v?.stick))return '이동 스틱'
 return o?.left?'오른쪽 스틱':'왼쪽 스틱'
}
export function viewZone41(o){
 return stickName41(o)==='이동 스틱'?'빈 화면':o?.left?'왼쪽 화면':'오른쪽 화면'
}
