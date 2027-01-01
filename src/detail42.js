// 휴대폰 자동·태블릿 고화질 전용. 1 원경, 2 날씨와 반사, 3 그림자, 4~6 해상도.
// 게임 시계와 분리해 실제로 그린 프레임 간격과 직전 작업 시간을 본다.
export function detail42(){
 let level=0,last,window=0,n=0,miss=0,work=0,calm=0,cool=0,trial=0,rest=3
 function clear(){window=n=miss=work=0}
 function pause(){clear();last=undefined;calm=0}
 function tick(now,rate,cost){
  const delta=now-last
  last=now
  if(!(delta>0)||delta>250){clear();return false}
  const goal=1000/rate
  window+=delta;n++
  if(delta>goal*1.4)miss++
  if(cost>goal*.76)work++
  if(window<600)return false
  const slow=miss>=3&&miss/n>.14||window/n>goal*1.24,busy=work/n>.29
  const good=miss/n<.07&&window/n<goal*1.11
  const seconds=window/1000
  clear()
  cool=Math.max(0,cool-seconds);trial=Math.max(0,trial-seconds)
  if(slow){
   calm=0
   if(trial){rest=Math.min(24,rest*2);trial=0}
   // 진행·렌더링 명령을 보내는 데 이미 시간이 걸리면 화면을 더 흐리게 만들지 않는다.
   if(level<3||!busy&&level<6&&!cool){
    level++
    if(level>=4)cool=1.8
    return true
   }
  }else if(good&&level){
   calm+=seconds
   if(!cool&&calm>=rest){
    level--;calm=0;trial=2.4
    if(!level)rest=3
    return true
   }
  }else calm=0
  return false
 }
 return {tick,pause,get level(){return level},get step(){return Math.max(0,level-3)}}
}

export function suggest42(data,quality,rate){
 if(!data||data.count<120)return null
 const goal=1000/(rate||60),[play,draw,hud]=data.parts
 const slow=data.p95>goal*1.44||data.fps<(rate||60)*.85
 if(quality==='ultra'||quality==='eco'||quality==='low'||quality==='mobile')
  return slow?{note:'끊김이 이어집니다. 다른 앱을 닫고 다시 확인하세요.'}:{note:'현재 화질에서 화면이 안정적입니다.'}
 if(slow||rate===30&&(quality==='auto'||quality==='tablet')){
  const cpu=play+draw+hud>goal*.72
  if(quality==='performance'||rate===30||data.fps<42)
   return {note:'프레임 간격을 고르게 유지하려면 30 FPS로 맞춰 보세요.',key:'mobile',label:'모바일 안정 모드'}
  return {note:cpu?'장면 처리 시간이 깁니다. 원경과 효과를 줄여 보세요.':'화면 표시가 늦습니다. 해상도와 효과를 조절해 보세요.',key:'performance',label:'성능 우선'}
 }
 return {note:'최근 구간은 안정적입니다. 현재 화질을 유지하세요.'}
}
