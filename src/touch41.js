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
 return '<section class="phoneTools41"><h3>터치 조작</h3>'+
 '<button data-action="pads41">도심 도보 버튼 배치·크기 편집</button><p class="layoutNote41" role="status">가로·세로 화면과 왼손 배치는 따로 저장됩니다. 움직이거나 크기를 바꾼 버튼에 적용됩니다.</p>'+
 '<label><input type="checkbox" data-setting="autoRun41" '+(o.autoRun41?'checked':'')+'>도보 자동 달리기</label>'+
 '<p>도심에서 스틱 위쪽 테두리 너머로 밀어 잠깐 유지하세요. 표시가 뜨면 손을 떼고, 멈출 때는 스틱을 다시 누르세요.</p>'+
 '<label><input type="checkbox" data-setting="fineAim41" '+(o.fineAim41===false?'':'checked')+'>자동 조준 중 시점 감도 낮추기</label>'+
 '<p>표적을 잡은 상태에서 화면을 밀면 조준 감도를 적용합니다. 직접 공격할 때의 감도는 카메라 설정에서 조절하세요.</p></section>'
}

// 직접 옮긴 스틱은 화면 방향과 사용 가능한 자리에 따라 위치가 달라진다.
export function stickName41(o,custom=true){
 if(custom&&o?.pads41&&Object.entries(o.pads41).some(([k,v])=>k.endsWith(o.left?'L':'R')&&v?.stick))return '이동 스틱'
 return o?.left?'오른쪽 스틱':'왼쪽 스틱'
}
export function viewZone41(o){
 return stickName41(o)==='이동 스틱'?'빈 화면':o?.left?'왼쪽 화면':'오른쪽 화면'
}
