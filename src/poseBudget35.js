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
