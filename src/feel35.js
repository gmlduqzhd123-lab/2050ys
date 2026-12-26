import {wild35,warn35} from './assault35.js'
import {where35} from './street35.js'
import {course33} from './route33.js'
import {remain35} from './route35.js'
// 맞고, 쓰러지고, 처치하고, 피했을 때 몸으로 느끼게 하는 소리와 진동, 그리고 쓰러졌을 때의
// 화면. 실제 거리 길에서만 쓴다. 규칙은 바꾸지 않고 한 틱 앞뒤를 견주어 무슨 일인지 안다.
const spot=d=>d.cars[d.seat]||d
export function before35(d){
 if(!wild35(d)||!d.run24)return null
 // 뛰어오른 뒤에는 예고가 끝나 있으므로 덮치기는 따로 살핀다.
 const {x,z}=spot(d),leap=d.foes.some(e=>!e.down&&e.move35?.type==='pounce'&&!e.move35.hit&&d.clock-e.move35.at>=e.move35.wind)
 return {x,z,health:d.run24.health,held:!!d.held35,seat:d.seat,armor:d.field25?.pack.armor||0,deaths:d.road33.falls35||0,by:d.seat>=0?'ride':leap?'pounce':warn35(d)?.type}
}
export function after35(d,was,msg=''){
 if(!was||!wild35(d)||!d.run24)return null
 if((d.road33.falls35||0)>was.deaths||/^긴급 구조/.test(msg))return {type:'fell',by:was.held?'held':was.by,back:Math.max(0,Math.round(where35(was.x,was.z).s-where35(d.x,d.z).s))}
 const harm=was.health-d.run24.health
 if(harm>0)return {type:'hit',harm,soft:was.held||harm<9,guard:(d.field25?.pack.armor||0)<was.armor}
 if(!was.held&&d.held35)return {type:'held'}
 if(was.held&&!d.held35&&d.seat<0)return {type:'free'}
 return null
}
// 덮치기나 붙잡기가 빗나가 비틀거리기 시작한 감염자. 한 번 비틀거릴 때 한 번만 알린다.
export function slip35(d,seen){
 let any=null
 for(const e of d.foes)if(e.open35>d.clock&&seen.get(e)!==e.open35){
  seen.set(e,e.open35)
  if(!e.down&&e.open35-d.clock>18&&Math.hypot(e.x-d.x,e.z-d.z)<5)any=e
 }
 return any
}
// 음높이가 있는 소리는 350Hz 위가 깎이므로 낮게 잡고, 0은 잡음이라 끝 값이 밝기다.
export function feelSound35(note,e,pan=0){
 if(e.type==='hit'){
  const k=e.soft?.6:1
  note(94,.24,.3*k,0,38,pan*.6);note(0,.1,.32*k,0,620,pan);note(0,.24,.13*k,.03,1500,pan)
  if(e.guard){note(330,.16,.16,.01,240,pan);note(0,.07,.16,0,3600,pan)}
 }else if(e.type==='fell'){
  note(110,.7,.3,0,31);note(0,.4,.3,.02,420);note(62,1.6,.2,.35,36)
 }else if(e.type==='kill'){
  note(0,.07,.24,.02,1900,pan);note(128,.12,.2,.03,52,pan);note(0,.2,.2,.42,330,pan);note(60,.22,.2,.42,34,pan)
 }else if(e.type==='slip'||e.type==='free'){
  note(262,.12,.13,0,262,pan);note(0,.14,.07,0,1700,pan);note(349,.24,.14,.1,349,pan)
 }
}
// 진동은 지원하는 휴대폰에서만 울린다. 세게 맞을수록 길다.
export const buzz35=e=>e.type==='hit'?[e.soft?24:Math.min(80,30+e.harm*2)]:e.type==='fell'?[90,60,150]:e.type==='held'?[35,35,35]:e.type==='kill'?[18]:null
const tips={pounce:'덮치기는 뛰어오르기 직전에 옆으로 회피하면 빗나갑니다.',grab:'붙잡으려 하면 뒤로 물러나고, 붙잡히면 공격을 연타하세요.',held:'붙잡히면 공격을 연타해 빨리 뿌리치세요.',crawl:'발밑 감염자는 공격하거나 점프해 넘으세요.',call:'울음을 준비하는 감염자를 먼저 공격하면 동료가 몰려오지 않습니다.',ring:'에워싸이면 벽을 등지고 한 명씩 상대하세요.',ride:'감염자가 붙으면 속도를 내거나 핸들을 꺾어 떨치세요.'}
export function fallCard35(d,e,b){
 const a=d.road33,q=course33(d).route[a.stage],back=Math.round(e.back/5)*5,home=a.arrived||Math.hypot(d.x-q.x,d.z-q.z)<10
 return '<p class="fall35">'+(home?'<b>'+q.name+'</b>에서 다시 일어났습니다.'+(back>=20?' 쓰러진 곳에서 '+back+' m 뒤입니다.':''):'<b>쓰러진 곳에서 약 '+back+' m 뒤</b>에서 다시 일어났습니다.')+'</p>'+
  '<p>무기와 물건은 그대로 있고 체력은 '+d.run24.health+'입니다. 둘레의 감염자는 물러났습니다.</p>'+
  '<p>'+(tips[e.by]||(d.run24.med?'체력이 줄면 붕대로 먼저 회복하세요.':'체력이 줄면 거리를 벌리고 보급함과 세워진 차를 찾으세요.'))+'</p>'+
  b('resume','계속하기',a.arrived?'도착 후 탐험':'학교까지 '+remain35(d),'primary')+
  (a.lessons?.deaths>=2&&!a.rescue34?b('assist34','구조 지원 받기','한 번만 · 체력 회복과 보호구 2개'):'')
}
