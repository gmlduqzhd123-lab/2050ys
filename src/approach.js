import {contactRadio,channel,trackRadio30} from './rescue.js'
import {dist} from './rules.js'

// One assist per approach. Moving the stick again or changing heading cancels it.
const stops=new WeakMap()
export function pauseAtRadio(s,enabled,dx,fw){
 if(!enabled&&s.guideCall)trackRadio30(s)
 const c=channel(s)
 if(!enabled||!s.guideCall||!c||s.room||s.hide||s.hop||dist(s,c)>4.25){
  stops.delete(s);return false
 }
 let hold=stops.get(s)
 if(!contactRadio(s))return false
 if(!hold||hold.c!==c){
  hold={c,end:s.tick+15,yaw:s.yaw,dx,fw}
  stops.set(s,hold)
 }
 if(fw<.17||Math.abs(dx)>.2||Math.abs(fw-hold.fw)>.3||Math.abs(dx-hold.dx)>.12||Math.cos(hold.yaw-s.yaw)<.955){
  hold.end=s.tick
 }
 return s.tick<hold.end
}
export function guidance(s,danger,touch,interact='S'){
 if(s.room||s.hide||s.drill||!s.started||s.finish)return ''
 if(s.guideCall&&contactRadio(s))return (touch?'조사':interact+' · 조사')+'로 구조 신호 보내기'
 if(s.hiddenWalk&&s.area==='DF')return s.x>=218?'등대로 달리기':'잔교 끝까지 걷기 · 소등'
 if(s.rescueRun&&s.station===1&&s.area==='DF'&&s.x>131&&s.x<156&&s.bag.sole&&!(s.buff.dry>s.tick))return '침수 구간 앞 · 덧신 사용 시 감속 방지'
 if(danger.alert>0&&s.area==='DF'&&!s.crouch&&!s.tired&&!s.exposure)return touch?'위험 · 이동 스틱을 끝까지 밀어 달리기':'위험 · 방향키로 달리기'
 return ''
}
