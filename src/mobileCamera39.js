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

// 처음 12px은 미세 조절, 그 뒤 36px에 걸쳐 수평 감도를 높인다. 누적 거리의
// 차이를 쓰면 같은 드래그가 여러 이벤트로 나뉘어도 같은 각도가 나온다.
const sweepPixels=x=>x<12?0:x<48?(x-12)**2/72:x-30

// 빈 화면을 미는 동작과 공격·투척 중의 정밀 조준은 같은 손가락 추적기를 쓴다.
export const freeLook43=()=>touchLook39(8,true)
export function touchLook39(threshold=8,free=false){
 let id,x,y,last,active,budget,locked,travel
 function begin(e,precise=false){
  locked=precise
  id=e.pointerId;x=e.clientX;y=e.clientY;last=e.timeStamp;active=false;budget=travel=0
 }
 function cancel(){id=undefined;active=false}
 function move(e,prefs,aim,rotate,fast=0){
  if(id===undefined||e.pointerId!==id)return false
  let dx=e.clientX-x,dy=e.clientY-y
  const dist=Math.hypot(dx,dy),sweep=free&&!aim&&!prefs.reduced
  // 정밀 조준 중 한 화소 안팎의 떨림은 누적해 의도한 이동만 반영한다.
  if(active&&(aim||locked)&&dist<1.35)return true
  if(!active){
   const margin=threshold+(free?6*fast:0)
   // 고속 주행 보정으로 걸러 낸 밀기를 탭(공격·사이렌)으로 처리하지 않는다.
   if(dist<=margin)return dist>threshold
   const scale=1-margin/dist
   dx*=scale;dy*=scale;active=true
   // 같은 시각으로 묶인 첫 이동도 바로 반영하되 회전 한도는 넘지 않는다.
   if(sweep)budget=1/120
  }
  x=e.clientX;y=e.clientY
  const elapsed=Math.max(0,e.timeStamp-last)
  last=e.timeStamp
  const fine=aim||locked?prefs.aim31:1
  if(sweep){
   if(dx*travel<0||elapsed>150)travel=0
   const start=Math.abs(travel)-(locked?20:0)
   const extra=sweepPixels(start+Math.abs(dx))-sweepPixels(start)
   travel+=dx
   // 자동 조준을 벗어나 길게 밀면 다시 둘러본다. 위아래 감도는 키우지 않는다.
   dy*=fine
   dx=dx*fine+Math.sign(dx)*extra*(1.75-fine)
  }else{
   dx*=fine;dy*=fine
  }
  dx*=1-fast*.61;dy*=1-fast*.5
  // 한 프레임에 들어온 큰 이동량을 다음 프레임에 넘기지 않는다.
  // 공격·투척·동작 줄이기는 종전의 초당 105도 제한을 유지한다.
  const rate=(sweep?600-405*fast:105)*Math.PI/180
  budget=Math.min(1/30,budget+elapsed/1000)
  const pixels=Math.hypot(dx,dy)
  if(pixels>0&&budget>0){
   const amount=Math.min(budget*rate,pixels*.0064*prefs.sens)
   budget-=amount/rate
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
