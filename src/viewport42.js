// 주소 표시줄이 접혀도 손가락의 기준점은 첫 터치 좌표에 둔다.
// 다른 방향이나 분할 화면으로 바뀔 때는 이전 포인터를 새 배치로 넘기지 않는다.
export function sameGrip42(w,h,x,y){
 return w>0&&h>0&&x>0&&y>0&&(w>h)===(x>y)&&
  Math.abs(x-w)<=Math.max(18,w*.07)&&Math.abs(y-h)<=Math.max(144,h*.24)
}
export function resizeQueue42(w,h){
 let until=0
 return {
  request(x,y,now){
   if(x===w&&y===h)return
   const quick=!sameGrip42(w,h,x,y)
   w=x;h=y
   // 회전은 다음 프레임에, 연속적인 높이 변경은 마지막 이벤트 뒤 한 번만 할당한다.
   until=quick||until===-1?-1:now+115
  },
  ready(now){if(!until||until>now)return false;until=0;return true},
  get pending(){return !!until}
 }
}
