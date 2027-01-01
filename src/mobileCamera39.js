// 휴대폰의 도보 시점은 PC 설정과 별도로 저장한다. 38.6에서 직접 고른
// 추적형은 유지하되, 길을 시작할 때 임시로 켜던 자동 추적은 이어받지 않는다.
export function phoneProfile39(o){
 const mode=o.phoneMode39??(o.picked33&&!o.reduced?o.controls30:'fixed')??'fixed'
 return {
  controls30:mode,autoFollow:mode!=='fixed',turnBack:mode==='classic'&&!!o.turnBack,
  backstep36:mode==='fixed'||mode==='soft'||o.backstep36!==false,
  sens:o.touchSens39??(o.sens&&o.sens!==1?o.sens:.55),
  aim31:o.touchAim39??(o.aim31&&o.aim31!==.48?o.aim31:.35),
  stable39:mode==='fixed'
 }
}

// 이동 스틱과 시점 드래그는 각자 한 손가락만 추적한다. 입력 장치의 이벤트
// 빈도와 관계없이 시간당 회전량을 제한하고, 남은 이동량을 다음 프레임에 넘기지 않는다.
export function touchLook39(threshold=8){
 const rate=105*Math.PI/180/1000
 let id,x,y,last,active,budget,locked
 function begin(e,precise=false){
  locked=precise
  id=e.pointerId;x=e.clientX;y=e.clientY;last=e.timeStamp;active=false;budget=0
 }
 function cancel(){id=undefined;active=false}
 function move(e,prefs,aim,rotate){
  if(id===undefined||e.pointerId!==id)return false
  let dx=e.clientX-x,dy=e.clientY-y
  const dist=Math.hypot(dx,dy)
  // 정밀 조준 중 한 화소 안팎의 떨림은 누적해 의도한 이동만 반영한다.
  if(active&&(aim||locked)&&dist<1.35)return true
  if(!active){
   if(dist<=threshold)return false
   const scale=1-threshold/dist
   dx*=scale;dy*=scale;active=true
  }
  x=e.clientX;y=e.clientY
  const elapsed=Math.max(0,e.timeStamp-last)
  last=e.timeStamp
  budget=Math.min(rate*1000/30,budget+rate*elapsed)
  const pixels=Math.hypot(dx,dy)
  if(pixels>0&&budget>0){
   const amount=Math.min(budget,pixels*.0064*prefs.sens*(aim||locked?prefs.aim31:1))
   budget-=amount
   rotate(dx*amount/pixels,dy*amount/pixels)
  }
  return true
 }
 return {begin,move,cancel}
}

// 벽에 닿을 때는 즉시 안전한 쪽으로 좁히고, 모서리를 지난 뒤에만
// 천천히 어깨 너머로 돌아간다. 이미 검사한 구간 밖으로 보간하지 않는다.
export function shoulder39(){
 let current
 function reset(){current=undefined}
 function follow(safe,dt){
  if(current===undefined)current=safe
  if(current*safe<0)current=0
  const limit=Math.abs(safe),prev=Math.min(limit,Math.abs(current))
  current=Math.sign(safe)*(prev+Math.min(.72*dt,(limit-prev)*-Math.expm1(-6*dt)))
  return current
 }
 return {reset,follow}
}
