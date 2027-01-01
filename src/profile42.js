// 기기 이름이나 식별자는 저장하지 않는다. 화면별 설정만 현재 브라우저에 남긴다.
export const profileKeys42=('pads41 left stick25 rise25 buttons alpha25 autoRun41 fineAim41 touchSens39 touchAim39 phoneMode39 '+
 'autoAim36 strength36 switch36 backstep36 float42 lock42 still42 feedback42').split(' ')
const active=new WeakMap()
const snapshot=o=>Object.fromEntries(profileKeys42.filter(key=>o[key]!==undefined).map(key=>[key,o[key]]))
export function current42(o){
 return active.get(o)??(o?.profile42==='tablet'?'tablet':'phone')
}
export function remember42(o){
 const k=active.get(o)
 if(k)o.profiles42[k]=snapshot(o)
}
export function switch42(o,w,h){
 const mode=o.profile42??'auto'
 const next=mode==='auto'?(Math.min(w,h)>=600?'tablet':'phone'):mode
 if(active.get(o)===next)return false
 remember42(o)
 const base=snapshot(o)
 o.profiles42??={phone:{...base},tablet:{...base}}
 const source={left:false,stick25:100,rise25:0,buttons:100,alpha25:90,
  autoAim36:true,strength36:85,switch36:true,backstep36:true,...(o.profiles42[next]||base)}
 for(const key of profileKeys42){
  if(key in source)o[key]=source[key]
  else delete o[key]
 }
 active.set(o,next)
 return true
}

// 고정 스틱은 남겨 놓고, 같은 쪽 하단의 빈 땅에서만 새 중심을 잡는다.
export function floatZone42(x,y,w,h,right){
 const from=right?w-x:x
 return from>=12&&from<=w*.39&&y>h*.51&&y<h-12
}
