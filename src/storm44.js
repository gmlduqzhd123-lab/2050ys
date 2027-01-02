import {support44} from './shelter44.js'

export const limit44=90*30,lowered44=14*30
export const compass44=['북','북동','동','남동','남','남서','서','북서']
export const createStorm44=()=>({dial:0,ride:0,lights:0,retries:0,remaining:limit44,wind:0})
export const aerial44=c=>((c.seed>>4)%5)+2
export const meter44=c=>100-Math.min(Math.abs(c.dial-aerial44(c)),8-Math.abs(c.dial-aerial44(c)))*23
export const wind44=c=>c.wind?'서풍':'북풍'
export const noClock44=c=>c.free||c.assist
export const seconds44=c=>Math.ceil(c.remaining/30)
// 마지막 10초에는 주 목표에서만 시간을 센다.
export const urgentLights44=c=>c?.step===8&&!noClock44(c)&&c.remaining<=300
export const expired44=c=>c?.step===8&&!noClock44(c)&&c.remaining===0
export const moved44=c=>c.supply==='road'&&c.ride>=14
export const ready44=c=>c?.step===9&&c.phase>=lowered44
export const beacons44=c=>c.wind?['goal','west','north']:['goal','north','west']
export function stormTask44(c){
 if(c.step===6&&c.part===5&&c.supply==='road')return 'depot'
 if(c.step===7)return c.part===0?'mast':'rally'
 if(c.step===8)return beacons44(c)[c.part]
 if(c.step===9)return c.part===0?'drop':'answer'
 return null
}
export function validStorm44(c){
 const valid=(n,m)=>Number.isInteger(n)&&n>=0&&n<=m
 if(!valid(c.dial,7)||!valid(c.wind,1)||!valid(c.lights,7)||!valid(c.retries,9999)||!valid(c.remaining,limit44))return false
 if(!Number.isFinite(c.ride)||c.ride<0||c.ride>200||c.ride>0&&c.supply!=='road')return false
 if(c.step<7&&c.dial!==0||c.step===7&&c.part>1||c.step===8&&c.part>2)return false
 if((c.step>7||c.step===7&&c.part===1)&&c.dial!==aerial44(c))return false
 if(c.step<8)return c.lights===0&&c.remaining===limit44&&c.wind===0&&!c.retries
 return (c.step===8?c.lights===[0,1,c.wind?5:3][c.part]:c.lights===7)&&
  (c.step<9||noClock44(c)||c.remaining>0)
}
// 메뉴가 열린 동안 시뮬레이션 자체가 멈추므로 기기 시계·백그라운드 경과 시간을 쓰지 않는다.
export function stormTick44(d,c){
 if(c.step===6&&c.supply==='road'&&d.seat>=0&&d.seat<3){
  c.ride=Math.min(200,c.ride+Math.abs(d.cars[d.seat].v)/30)
 }
 if(c.step===9&&c.part===0){
  if(c.phase===45)return '구조 헬기 접근 중 · 운동장 중앙에 상자를 내립니다.'
  if(c.phase===lowered44)return '구호 상자가 땅에 닿았습니다. 방수 주머니를 확인하세요.'
 }
 if(c.step!==8||noClock44(c)||!c.remaining)return ''
 c.remaining--
 if(c.remaining===30*30)return '30초 남았습니다. 켜지지 않은 등은 금색이에요.'
 if(c.remaining===10*30)return '10초 남았습니다. 켜 둔 유도등은 꺼지지 않아요.'
 return ''
}
export function stormCmd44(c,k,next,miss){
 if(c.step===7){
  if(c.part===0){
   if(k==='ccw'||k==='cw'){
    c.dial=(c.dial+(k==='ccw'?7:1))%8
    return {note:'수신 강도 '+meter44(c)+'%'}
   }
   if(k==='fix'){
    if(c.grid==='radio')c.dial=aerial44(c)
    if(meter44(c)<100)return miss(c,'잡음에 묻혀요. 수신 강도가 100%가 될 때까지 안테나를 돌리세요.')
    return next(c,support44(c,0)?'부두팀이 안테나를 고정했습니다. 운동장 시소에서 헬기를 부르세요.':'수신 성공 · 시소 근처에서 헬기를 부르세요.',7,1)
   }
  }else if(k==='launch'){
   c.wind=(c.seed>>3)%2
   return next(c,'첫 번째 유도등은 골대 앞입니다. 가까이 가서 불을 켜세요.')
  }
 }else if(c.step===8){
  if(expired44(c)){
   if(k!=='retry'&&k!=='untimed')return null
   if(k==='untimed')c.assist=true
   c.remaining=limit44;c.retries=Math.min(9999,c.retries+1)
   return next(c,c.assist?'시간제한을 풀었습니다. 남은 불을 켜세요.':'90초를 다시 확보했어요. 아직 꺼져 있는 등으로 가세요.',8,c.part)
  }
  if(k==='ignite'){
   c.lights|=[1,c.wind?4:2,c.wind?2:4][c.part]
   if(c.part<2){
    if(c.part===0&&!support44(c,0))c.wind=1-c.wind
    const change=c.part===0&&!support44(c,0)?'바람이 바뀝니다. ':''
    return next(c,change+wind44(c)+' · '+(beacons44(c)[c.part+1]==='west'?'반대쪽 골대 앞으로 가세요.':'트랙 옆 등으로 가세요.'),8,c.part+1)
   }
   return next(c,'유도등 세 개 점등 · “여기는 구조 헬기. 불빛이 보입니다!”')
  }
 }else if(c.step===9&&c.part===0&&k==='unseal'&&ready44(c))return next(c,'귀항선의 항해 일지 발견 · 한려관 무전대에서 마지막 신호를 보내세요.',9,1)
 return null
}
