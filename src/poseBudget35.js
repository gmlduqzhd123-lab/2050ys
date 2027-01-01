// 몸통의 월드 좌표, 시야, 전투 판정은 원래대로 갱신한다.
// 관절 계산만 시간에 맞춰 나누며, 다른 사람이 같은 모델을 쓰면 즉시 다시 맞춘다.
export function poseRate35(range,stressed,behind){
 if(range<=10)return 60
 if(range>45)return 0
 if(behind&&range>16)return 10
 if(range<=25)return 30
 return stressed?10:15
}
export function poseDue35(state,who,id,t,rate,detailed,hit,action,down=0,crawl){
 const slot=Math.floor(t*rate+id*.618034+.0001)
 const rest=down>=30
 const force=state.who!==who||state.detail!==detailed||state.hit!==hit||
  state.action!==action||state.crawl!==crawl||state.rest!==rest||t<state.time
 if(!force&&(rest||!rate||state.rate===rate&&slot===state.slot))return false
 state.elapsed=state.who===who&&t>state.time?Math.min(.12,t-state.time):0
 state.time=t;state.slot=slot;state.who=who;state.rate=rate
 state.hit=hit;state.action=action;state.crawl=crawl;state.rest=rest;state.detail=detailed
 return true
}

// 카메라 뒤에서 다가오는 적의 위치와 전투 판정은 그대로 갱신한다.
// 조준 대상, 피격 직후, 쓰러지는 중, 근접 공격은 디테일 단계보다 우선한다.
export function poseRate42(range,back,level,urgent){
 if(range<=8||urgent)return 60
 if(back)return range>20?6:15
 if(range<=12&&!level)return 60
 if(range<=20)return level>=2?24:30
 return level>=2?10:level?12:15
}

// 한꺼번에 접근하는 경우에만 군중 처리로 전환하고 마지막 접근 후 2초간 유지한다.
// 화면 크기나 진입 방향에 따라 같은 적이 두 모델 사이를 오가지 않도록 완충 구간을 둔다.
export function crowd42(){
 let owner,until=-1,last=-1
 return (d,time)=>{
  if(owner!==d||time<last){owner=d;until=-1}
  last=time
  if(time<until-.25)return true
  let seen=0
  for(const e of d.foes){
   if(e.down||e.hide35||(e.x-d.x)**2+(e.z-d.z)**2>22**2)continue
   if(++seen>=4){until=time+2;return true}
  }
  return time<until
 }
}
export function simple42(range,detailed,behind,crowded,level){
 if(behind)return range>10
 const limit=crowded?12.6:level?14:18
 return range>limit+(detailed?.9:-.9)
}
