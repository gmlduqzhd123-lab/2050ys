// Visual time is mapped to the departure clock. Indoor and title lighting are stable.
export const lightCycle={reflections:{value:1},district:{value:0},dusk:{value:0},power:{value:1},wet:{value:0},sim:{value:0},time:{value:0},warm:{value:0},west:{value:1},veil:{value:0}}
const unit=x=>Math.max(0,Math.min(1,x))
export function evening(state,title=false,override='auto'){
 if(state.room?.trip<0)return 0
 if(title)return .23
 if(override==='day')return .06
 if(override==='dusk')return .48
 if(override==='night')return 1
 if(override==='sunset')return 0
 const f=unit(state.mode==='saga'?(state.tick-state.begin)/68000:(state.tick-900)/15600)
 return Math.max(f*f*(3-2*f),unit(state.afterglow||0))
}
export function lightState(s,t,title,override){
 let u=lightCycle
 u.district.value=title?0:s.room?.field==='P'?1:s.room?.field==='G'?2:s.room?.trip<0?3:0
 u.warm.value=0;u.west.value=1;u.veil.value=0
 u.time.value=t;u.sim.value=t;u.dusk.value=evening(s,title,override)
 u.power.value=!title&&!s.grid&&s.eventId===0&&s.tick<s.eventUntil?.025:1
 u.wet.value=title?.55:s.weather==='storm'?1:s.weather==='rain'?.87:.18
 return u.dusk.value
}
