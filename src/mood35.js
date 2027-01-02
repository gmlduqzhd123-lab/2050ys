import {skies44} from './weather44.js'
import {where35,portal35,places35,rotary35,campus35} from './street35.js'
// 실제 거리 길의 구역별 하늘. 광장은 맑고 고갯길에는 비가 오고, 터널을 나서면
// 노을이 지고 학교 앞에서는 해가 넘어간다. 걷는 자리만으로 정하므로 저장할 것이 없다.
const [P0,P1]=portal35,R2=rotary35[1].s,{cross,gate}=places35
// 길 거리, 어두움, 비, 안개, 노을빛, 구역, 구름, 바닷소리. 구름은 비보다 먼저 몰려오고 터널 안에서 걷힌다.
const marks=[
 [0,.05,0,0,.1,'sea',0,1],[520,.06,0,0,.1,'town',0,.3],[cross[0]-60,.12,0,0,0,'market'],[cross[1]+110,.17,0,.001,0,'hill',.4],
 [cross[1]+250,.26,.62,.002,0,'hill',.92],[P0-420,.31,.95,.0035,0,'hill',1],[P0,.34,1,.004,0,'hill',1],
 [P1,.14,0,.001,.95,'sunset'],[R2-60,.2,0,0,1,'sunset'],[R2+420,.3,0,0,.8,'avenue'],[gate-420,.44,0,0,.55,'avenue'],[gate-90,.52,0,.0005,.42,'school'],[gate+400,.52,0,.0005,.42,'school']
]
const smooth=u=>u*u*(3-2*u)
export function mood35At(s){
 let i=1;while(i<marks.length-1&&marks[i][0]<s)i++
 const a=marks[i-1],b=marks[i],u=smooth(Math.max(0,Math.min(1,(s-a[0])/(b[0]-a[0])))),mix=k=>(a[k]||0)+((b[k]||0)-(a[k]||0))*u
 return {sky:mix(1),rain:mix(2),mist:mix(3),warm:mix(4),veil:mix(6),shore:mix(7),west:s>(P0+P1)/2?-1:1,zone:u<.5?a[5]:b[5]}
}
// 운동장에서는 길 거리가 크게 튀므로 정문 앞 값을 쓴다.
// 3 m마다 한 번만 새로 셈해서 화면의 빛깔이 매 장 바뀌지 않게 한다.
const kept=new Map()
export function mood35(d){
 const p=d.cars[d.seat]||d,step=Math.round((campus35(p.x,p.z)>0?gate:where35(p.x,p.z).s)/3)
 let m=kept.get(step);if(!m){m=Object.freeze(mood35At(step*3));kept.set(step,m)}
 return m
}
// 규칙에 쓰는 날씨. 경계에서 오락가락하지 않게 그칠 때와 내릴 때의 기준이 다르다.
export function weather35(d){if(follows35(d))d.weather=skies44(d,mood35(d)).rain>(d.weather==='rain'?.25:.42)?'rain':'sun'}
// 메뉴에서 시간대나 날씨를 직접 바꾸면 그때부터는 고른 대로 둔다.
export const follows35=d=>d.road33?.map==='yeosu'&&d.road33.sky35!==false
// 구역별 하늘이 없던 때의 기록에서 밤이나 비를 골라 두었으면 고른 대로 둔다.
export function settleSky35(d){
 const a=d.road33
 if(a?.map==='yeosu')a.sky35??=!(d.night||d.weather==='rain'||d.field25?.auto)
}
export function fixed35(d){if(d.road33?.map==='yeosu')d.road33.sky35=false}
