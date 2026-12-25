import {roof34} from './services34.js'
import {resting35} from './spots35.js'
import {shopAt25,stores25} from './blocks25.js'
import {arcade24} from './shore24.js'
import {ride35} from './rides35.js'
import {mood35,follows35} from './mood35.js'
import {dark35,scenes35,live35,fall35,cleared35} from './scenes35.js'
const limit=n=>Math.max(0,Math.min(1,n))
export function conditions25(d){
 if(follows35(d)){const m=mood35(d);return {...m,cut:dark35(d),soft:true}}
 const f=d.field25,t=(d.clock-(f?.start||0))/30
 const wave=Math.sin(t*.027)
 const auto=f?.auto!==false
 const dusk=auto?limit((t%480-52)/132)*limit((480-t%480)/94):0
 const sky=d.night?1-dusk*.87:.06+dusk*.94
 const rain=d.weather==='rain'?(auto?.64+.32*wave:.75):0
 const mist=auto?Math.max(0,Math.sin(t*.032-.7))*.008:0
 const cut=auto&&!d.run24?.power&&t%120>85&&t%120<105||dark35(d)
 return {sky,rain,mist,cut,warm:0}
}
export function radio25(d){
 const f=d.field25
 if(!f||d.finish||f.signal||d.clock-(f.start||0)<1050||d.seat>=3||d.hoist24)return ''
 const remaining=stores25.filter(s=>s.kind!=='roof'&&!f.taken.includes(s.id))
 if(!remaining.length)return ''
 const spot=remaining[f.sos%remaining.length]
 f.signal=spot.id+1
 return '구조 무전 · '+spot.name+'에서 비상 신호 확인'
}
// Length of the tail behind a shot: a long hall, a small shop or open air.
export function echo25(d){
 if(d.road33)return {market:'hall',tunnel:'hall',school:'hall',shop:'shop'}[roof34(d)]||''
 return d.z< -12?Math.abs(d.x+56)<3?'hall':'shop':''
}
// 실제 거리 길의 공격 예고. 화면 밖에서 시작해도 소리로 종류와 쪽을 안다.
function omen35(d,note,side){
 const t=d.clock
 for(const e of d.foes){
  const m=e.move35,pan=m||e.knock35===t?side(e):0
  if(m?.type==='pounce'){
   if(m.at===t){note(92,.46,.15,0,58,pan);note(0,.4,.1,.03,290,pan)}
   if(m.at+m.wind===t){note(0,.22,.1,0,1500,pan);note(210,.2,.09,0,96,pan)}
  }else if(m?.type==='grab'){
   if(m.at===t){note(72,.55,.13,0,116,pan);note(0,.3,.05,.2,540,pan)}
  }else if(m?.type==='crawl'){
   if(m.at===t){note(0,.34,.11,0,430,pan);note(64,.36,.1,.05,49,pan)}
  }else if(m?.type==='call'&&m.at===t){
   note(0,.7,.06,0,2100,pan);note(176,1,.075,.45,430,pan)
  }
  if(e.crawl35===t)note(0,.5,.09,0,360,side(e))
  if(e.knock35===t)for(const late of [0,.3]){note(126,.13,.16,late,60,pan);note(0,.08,.12,late,520,pan)}
 }
 if(d.held35?.at===t){note(108,.32,.14,0,56);note(0,.2,.1,.02,640)}
 if(d.ring35===t){note(82,.6,.09,0,58,-.7);note(95,.6,.09,.2,64,.7);note(88,.5,.06,.42,55,.1)}
}
// 탈것마다 다른 엔진 소리. 전기차와 킥보드는 가늘게 울고 자전거는 사슬 소리만 난다.
export function engine35(d,v,speed,push,play){
 const q=ride35(v,d.seat),[base,rise,loud]=q.hum,t=d.clock
 if(q.fuel===0){
  if(speed>.6&&t%Math.max(3,Math.round(13-speed))===0)play(0,.028,.03+.004*speed,0,push?3300:4700)
 }else if(t%6===0&&v.fuel>0&&v.hp>0){
  const f=base+speed*rise
  if(loud<.1)play(f,.25,loud*(.35+Math.min(1,speed/7)),0,f+3)
  else{play(f,.25,loud*.19,0,f+2);play(f*2,.19,.022+Math.abs(push)*.019,0,f*2.03)}
 }
 if(t%6===0&&speed>3)play(0,.24,.019,0,q.open?620:310)
 if(v.v<-.3&&t%30===0&&!q.open)play(620,.105,.04)
 if(v.brake&&speed>5&&t%6===0)play(0,.156,.042,0,d.weather==='rain'?2310:q.open?4200:3630)
}
// 구역마다 다른 먼 소리. 1초에 한 번보다 드물게 난다.
function zone35(d,note){
 const t=d.clock,z=mood35(d).zone,n=Math.floor(t/60)%4,p=n%2?.6:-.5
 if(z==='sea'){note(0,2,.034,0,330,-p);if(n!==1)for(const k of [0,.26,.5])note(1480-k*340,.17,.017,.2+k,1010,p)}
 else if(z==='town'){if(n===0){note(0,.42,.03,.1,880,p);note(196,.3,.012,.16,142,p)}else if(n===2)note(410,.34,.01,0,372,-p);else note(0,1.7,.02,0,420,p)}
 else if(z==='market'){if(n<2){note(0,.24,.03,0,1420,p);note(0,.2,.024,.3,1180,p)}else{note(213,.36,.02,.1,121,-p);note(0,.12,.022,.12,760,-p)}}
 else if(z==='hill'){note(0,2,.042,0,250,p);if(n===3)note(0,1.4,.034,.5,140,-p)}
 else if(z==='sunset')for(let k=0;k<5;k++)note(4150+n*60,.045,.0075,.13*k+(k>2?.35:0),4080,p)
 else if(z==='avenue'){if(n===1){note(330,.12,.026,0,205,p);note(318,.13,.026,.25,196,p)}else if(n===3)note(560,1.5,.007,0,740,-p);else note(0,1.8,.02,0,380,p)}
 else{for(let k=0;k<3;k++)note(3700,.05,.006,.16*k,3640,-p);if(n===2)for(const k of [0,.31])note(2080,.07,.011,.3+k,2030,p)}
}
// 여섯 가지 사건의 소리.
function scene35Sound(d,note,v,yaw){
 const l=d.road33.scenes35,t=d.clock
 if(!l)return
 const at=k=>{const q=scenes35[k].at;return [Math.sin(Math.atan2(q.x-v.x,v.z-q.z)-yaw),Math.max(0,1-Math.hypot(q.x-v.x,q.z-v.z)/70)]}
 if(l.dark?.at===t){note(58,1.1,.15,0,33);note(0,.3,.08,.02,240)}
 if(l.dark?.end===t&&l.dark.done){note(0,.08,.12,0,1300);note(60,1.4,.09,.05,121)}
 if(live35(d,'dark')&&t%30===0){const [p,k]=at('dark');if(k>0)note(880,.07,.03*k+.003,0,870,p)}
 if(l.radio){
  const age=t-l.radio.at,[p,k]=at('radio')
  if(age===0){for(const u of [0,.5,1.1])note(0,.32,.04,u,2500,.1);note(980,.1,.025,.36,980);note(980,.1,.025,.95,980)}
  if(age>0&&age<fall35&&age%12===0){const u=age/fall35;note(74-u*14,.5,.05*Math.sin(Math.PI*Math.min(1,u*1.15))+.004,0,70-u*14,p)}
  if(age===fall35&&k>0){note(52,.5,.05+.14*k,0,30,p);note(0,.4,.03+.1*k,.02,300,p)}
 }
 if(live35(d,'help')&&!cleared35(d)&&t%150===40){const [p,k]=at('help');if(k>0)for(const u of [0,.28])note(240,.2,.05*k+.003,u,300,p)}
 if(l.herd?.at===t){note(88,.9,.07,0,54,-.4);note(97,.8,.06,.3,60,.5)}
}
// 차를 두드리는 소리, 매달리고 떨어지는 소리, 경찰차 사이렌.
function ride35Sound(d,note,side,v){
 const t=d.clock,h=d.cling35
 if(d.bang35===t){const e=d.foes.find(e=>e.cling35||e.swing26?.at+e.swing26?.delay===t),pan=e?side(e):0;note(96,.16,.13,0,52,pan);note(0,.09,.1,.01,820,pan)}
 if(h?.at===t){note(140,.2,.12,0,70,side(d.foes[h.by]));note(0,.26,.1,.03,980,side(d.foes[h.by]))}
 if(d.clung35===t+170){note(0,.3,.12,0,420);note(84,.2,.1,.04,44)}
 for(const q of d.cars.slice(0,3)){
  const left=q.siren35-t
  if(!(left>0))continue
  const near=Math.max(0,1-Math.hypot(q.x-v.x,q.z-v.z)/80),up=left%60>=30
  if(near>.02&&left%10===0)note(up?560+(30-left%30)*13:950-(30-left%30)*13,.36,.05*near,0,up?690+(30-left%30)*13:820-(30-left%30)*13,q===v?0:side(q))
 }
}
// 던진 물건과 차량 경보. 멀수록 작게 들린다.
function things35(d,play,side,v){
 const note=(hz,length,loud,...rest)=>{if(loud>.0002)play(hz,length,loud,...rest)}
 const t=d.clock,far=q=>Math.max(0,1-Math.hypot(q.x-v.x,q.z-v.z)/34)
 for(const q of d.areas35||[]){
  const k=far(q),pan=side(q),age=t-q.at
  if(age===0){
   if(q.key==='fire'){note(0,.2,.17*k,0,3900,pan);note(2300,.09,.05*k,.02,3100,pan);note(0,.7,.2*k,.05,320,pan)}
   else if(q.key==='flash'){note(0,.5,.12*k,0,2600,pan);note(420,.1,.05*k,0,900,pan)}
   else{note(610,.07,.07*k,0,240,pan);note(0,1.1,.13*k,.04,1500,pan)}
  }else if(k&&q.until-t>12&&age%(q.key==='fire'?11:q.key==='flash'?16:22)===0){
   if(q.key==='fire'){note(0,.34,.055*k,0,260+age*7%240,pan);if(age%22===0)note(0,.05,.07*k,.07,2700+age*13%900,pan)}
   else note(0,q.key==='flash'?.5:.7,(q.key==='flash'?.04:.026*Math.max(0,1-age/180))*k,0,q.key==='flash'?3100:1750,pan)
  }
 }
 for(const e of d.foes)if(e.burn35===t)note(0,.22,.07*far(e),0,900,side(e))
 const a=d.alarm35
 if(a){const k=Math.max(0,1-Math.hypot(a.x-v.x,a.z-v.z)/60),age=t-a.at;if(age%10===0)note(age%20?690:930,.26,.075*k,0,age%20?700:940,side(a))}
 if(d.search35&&(t-d.search35.at)%7===2&&!resting35(d))note(0,.11,.06,0,620+(t%3)*240)
 if(d.found35===t){note(740,.08,.05);note(990,.1,.045,.07)}
}
export function hear25(d,note,danger){
 const t=d.clock,v=d.cars[d.seat]||d,yaw=v.yaw+(d.look||0)
 const roof=d.road33&&roof34(v)
 const tunnel=roof==='tunnel',school=roof==='school'
 const market=d.road33?roof==='market':arcade24(v.x,v.z,.1)
 const shop=d.road33?roof==='shop':shopAt25(v.x,v.z),sea=d.seat>=3,dock=!d.road33&&v.z>8
 if(d.road33&&d.seat<0)for(const e of d.foes)if(e.swing26?.at===t){
  const pan=Math.sin(Math.atan2(e.x-v.x,v.z-e.z)-yaw)
  note(146+e.kind25*8,.22,.084,0,68,pan)
  note(0,.18,.073,.045,760,pan)
  break
 }
 const side=e=>Math.sin(Math.atan2(e.x-v.x,v.z-e.z)-yaw)
 if(d.howl25===t)danger(side(d.foes[5]))
 if(d.seat<0&&d.road33?.map)omen35(d,note,side)
 if(d.road33?.map){things35(d,note,side,v);ride35Sound(d,note,side,v);if(d.road33.map==='yeosu'&&!d.road33.inside)scene35Sound(d,note,v,yaw)}
 if(t%10===0&&d.seat<0&&d.moving24&&!d.field25?.roof){
  const pan=t%20?.21:-.21
  note(0,.106,d.cover25?.025:.071,0,dock?515:tunnel?1120:market||school?1500:shop?920:d.weather==='rain'?2020:784,pan)
  note(dock?153:82,.123,.038,.01,46,pan)
  if(shop||market||school)note(0,.12,.026,.094,1340,-pan)
  // 콘크리트 벽에 두 번 되돌아오는 발소리.
  if(tunnel){note(0,.17,.031,.12,980,-pan);note(0,.22,.017,.25,760,pan)}
 }
 if(t%45===0){
  const close=d.foes.filter(e=>!e.down&&Math.hypot(e.x-v.x,e.z-v.z)<16)
  if(close.length){
   const e=close[Math.floor(t/45)%close.length],x=e.x-v.x,z=e.z-v.z
   const strength=1-Math.hypot(x,z)/17,pan=Math.sin(Math.atan2(x,-z)-yaw)
   note(111,.49,.136*strength,0,52,pan);note(0,.52,.168*strength,.12,710,pan)
  }
 }
  if(t%60===8&&d.road33?.map==='yeosu'&&!roof)zone35(d,note)
 if(t%60===23){
  if(tunnel){
   note(54,1.9,.034,0,51,.2);note(t%240===23?930:610,.09,.021,.42,t%240===23?1180:905,-.55)
   note(610,.08,.011,.61,905,.5)
  }else if(school){
   // 발전기를 켜면 전등이 낮게 울고, 그 전에는 창틈으로 바람이 든다.
   if(d.road33.inside?.power)note(118,1.4,.011,0,96,.1)
   else note(0,.9,.015,0,410,-.4)
  }else if(market||shop){
   if(market&&v.z< -21){
    // A short metallic echo at the loading bay.
    note(213,.45,.032,0,118,.56)
    note(0,.168,.032,.09,720,.48)
   }else if(market&&v.z< -14){
    // Pumps run to the left, droplets on the opposite tiled counter.
    note(87,.86,.022,0,90,-.62)
    note(0,.47,.033,.11,1750,-.53)
    note(610,.093,.024,.37,932,.61)
   }else{
    note(market?841:120,.34,.025,0,market?457:119,-.58)
    note(0,.16,.041,.28,1230,.75)
   }
  }else{
   note(0,1.67,sea?.13:dock?.097:.048,0,410,Math.cos(yaw)*.65)
   if(dock&&!sea)note(227,.43,.03,.26,142,-.61)
   if(t%480===23){note(128,1.42,.044,0,125,.8);note(189,1.45,.023,.04,186,.8)}
   if(d.weather==='rain')note(0,2.1,.024,0,2710)
  }
 }
 if(!sea&&d.seat>=0&&v.hp<60&&t%26===0&&Math.abs(v.v)>2)note(41,.16,.116,0,28)
}
