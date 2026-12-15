// Colours sampled from regional photo categories 04, 06, 07, 08, 09, 11.
// A silhouette stands out further under a lamp or against a clear sky.
export const regionalTones={night:0x8d6d5d,hall:0x857d63,alley:0x8c8072,harbour:0x7c8696,expo:0x818986,market:0x97734d}
export const air={
 sun:{name:'맑음',vision:1.13,hear:1,sprint:1,tip:'먼 곳에서도 눈에 띕니다. 담장 옆으로 이동하세요.'},
 mist:{name:'안개',vision:.67,hear:1.08,sprint:1,tip:'시야가 짧습니다. 발소리의 방향을 확인하세요.'},
 rain:{name:'비',vision:.88,hear:.63,sprint:1.11,tip:'빗소리가 걷는 소리를 덮습니다. 달리면 물이 튑니다.'},
 storm:{name:'폭풍',vision:.57,hear:.5,sprint:.78,tip:'바람이 강합니다. 가까운 불빛을 따라가세요.'}
}
export const forecast=s=>air[s.weather]||air.sun
export function rangeOf(s,speed){
 const m=forecast(s),dim=s.eventId===0&&s.tick<s.eventUntil&&!s.grid
 const seen=9*(s.eventId===1&&s.tick<s.eventUntil?.52:m.vision)*(s.lamp?1.38:dim?.67:1)*(s.crouch?.65:1)
 const heard=(s.crouch?1.75:speed>3?10:4.55)*(speed>3?m.sprint:m.hear)
 return {seen,heard:heard*(s.skills?.quiet?.75:1)*((s.buff?.hush??-Infinity)>s.tick?.48:1)}
}
export function sunsetStep(s){
 if(!s.started||s.room||s.mode==='free')return
 const target=[0,.43,.9,1][Math.min(3,s.team.length)]
 s.afterglow=Math.min(target,(s.afterglow||0)+1/840)
}
export const weatherNotice=s=>forecast(s).name+'　·　'+forecast(s).tip
