import {skies44,mission44} from './weather44.js'
import {conditions25} from './tide25.js'
import {mood35,follows35} from './mood35.js'
import {roof34} from './services34.js'
import {tunnel35} from './street35.js'
import {ride35} from './rides35.js'
import {wild35} from './assault35.js'
import {haven33} from './route33.js'
// 실제 거리 길에 이어지는 소리의 크기와 밝기, 쫓길 때와 체력이 낮을 때의 긴장. 기록을 읽기만
// 하고 고치지 않으므로 규칙과 저장에는 아무것도 남지 않는다.
// 구역마다 [낮은 바탕의 크기, 바람의 밝기, 바람의 크기].
const airs={sea:[.02,560,.03],town:[.03,430,.03],market:[.034,330,.03],hill:[.026,700,.05],sunset:[.018,560,.034],avenue:[.026,430,.028],school:[.014,480,.022]}
const q={sea:0,seaHz:260,surf:.532,wind:0,windHz:620,rain:0,roof:0,tense:0,edge:300,send:.08,delay:.117,duck:1,wet:0}
// 나를 쫓는 감염자가 얼마나 가깝고 많은지. 0이면 아무도 없고 1이면 에워싸였다.
export function threat35(d){
 const p=d.cars[d.seat]||d
 // 안전지대에 들어서면 감염자가 멈춘 채 쫓던 자리를 그대로 기억하므로 여기서 끊는다.
 if(haven33(p.x,p.z))return 0
 if(d.held35||d.cling35)return 1
 let near=0,n=0
 for(const e of d.foes){
  if(e.down||e.hide35||!e.target||e.target.listen||d.clock>=e.target.until)continue
  const k=Math.min(1,1-(Math.hypot(e.x-p.x,e.z-p.z)-2)/10)
  if(k>0){n++;near=Math.max(near,k)}
 }
 return near*(.55+.15*Math.min(3,n))*(d.seat<0?1:.7)
}
export function bed35(d,tense=0,warn=false,low=false){
 const p=d.cars[d.seat]||d,m=skies44(d,mood35(d)),roof=roof34(p),wet=follows35(d)?m.rain:conditions25(d).rain,[ground,hz,wind]=airs[m.zone],hush=low?.65:1,far=(1-.45*tense)*hush
 q.surf=.532;q.send=.08;q.delay=.117;q.rain=q.roof=q.wet=0
 if(roof==='tunnel'){
  // 어귀에서는 바깥 빗소리가 벽에 울려 들리다가 스무 걸음쯤 들어가면 사라진다.
  const near=Math.exp(-tunnel35(p.x,p.z)/14)*wet*far
  q.sea=.24*far;q.seaHz=96;q.wind=.05*far;q.windHz=240;q.send=.3;q.delay=.083;q.rain=.03*near;q.roof=.3*near
 }else if(roof==='school'){
  q.sea=.05*far;q.seaHz=90;q.wind=.03*far;q.windHz=190;q.send=.2;q.delay=.061;q.roof=.12*wet*far
 }else{
  // 쫓기면 빗소리가 더 물러나야 휴대폰 스피커에서도 발소리와 맥박이 들린다.
  const shut=d.seat>=0&&!ride35(p,d.seat).open,fall=wet<.04?0:(.2+.8*wet)*(.9+.1*Math.sin(d.clock*.017))*(1-.6*tense)*hush
  q.sea=(ground+.2*m.shore)*far;q.seaHz=150+130*m.shore;q.surf=.532+.3*m.shore
  q.wind=wind*far;q.windHz=hz
  q.rain=fall*(shut?.032:.1);q.roof=fall*(shut?.22:.08);if(fall)q.wet=wet
 }
 q.tense=.026*tense;q.edge=340+440*tense;q.duck=warn?.45:1
 return q
}
// 한 틱에 한 번 부른다. note는 짧은 소리, air는 이어지는 소리의 새 값을 받는다.
export function score35(){
 let last=-1,tense=0,beat=0,heart=0,duck=0,deaths=0,alarm=0,chased=false,safe=false,wet=0
 return (d,note,air)=>{
  if(!wild35(d))return 0
  const t=d.clock,fell=d.road33.lessons?.deaths||0,back=t<last||t>last+30||fell!==deaths
  if(back){tense=0;beat=heart=alarm=t;duck=0;deaths=fell;chased=false}
  last=t
  // 휘두르기는 무리 속에서 쉴 새 없이 나오므로 세지 않는다. 드물고 큰 공격만 둘레 소리를 낮춘다.
  let warn=d.held35?.at===t||d.howl25===t||d.ring35===t
  for(const e of d.foes)if(e.move35?.at===t||e.knock35===t)warn=true
  if(warn)duck=t+14
  if(back||t%6===0){const p=d.cars[d.seat]||d;safe=haven33(p.x,p.z)}
  const hp=d.run24?.health??100,hurt=hp>0&&hp<30&&!safe
  if(!hurt||tense>.05)alarm=t
  // 쫓기지 않은 채 45초가 지나면 심장 소리도 그친다. 숫자는 붉게 남아 있다.
  const low=hurt&&t-alarm<=1350
  if(t%6===0||warn){
   if(t%6===0){
    const k=threat35(d)
    tense+=(k-tense)*(k>tense?.4:.1);if(tense<.02)tense=0
    chased=tense>(chased?.34:.48)
   }
   const air35=bed35(d,tense,t<duck,low);wet=air35.wet;air(air35)
  }
  // 휴대폰 스피커는 낮은 소리를 못 내므로 맥박과 심장마다 또렷한 가운데 소리를 하나씩 겹친다.
  const c=mission44(d.road33)
  if(c?.step===8&&!c.free&&!c.assist&&c.remaining>0&&c.remaining<=300&&c.remaining%30===0)note(852,.098,.042,0,570,0,1710)
  if(c?.step===9&&!c.part&&c.phase===419){note(0,.57,.077,0,275);note(89,.39,.052,0,49)}
  if(c?.step===7&&c.phase===54&&d.road33.sky35!==false){note(0,2.6,.131,0,247,-.31);note(0,1.92,.092,.35,168,.21)}
  const up=1+.6*wet
  if(low){
   // 심장 소리는 맥박을 대신한다. 쫓기지 않은 채 15초가 지나면 작아진다.
   if(t>=heart){
    const k=(.6+.4*tense)*(t-alarm>450?.5:1)
    note(66,.2,.18*k,0,41);note(0,.09,.34*k,0,900);note(560,.12,.07*k*up,0,380,0,2000)
    note(58,.22,.13*k,.19,36);note(0,.09,.21*k,.19,700);note(500,.12,.045*k*up,.19,340,0,2000)
    heart=beat=t+Math.round(27-(30-hp)*.25-4*tense)
   }
  }else if(chased&&t>=beat){
   note(92,.2,.13*tense,0,44);note(0,.07,.04+.2*tense,0,1500);note(640,.1,.09*tense*up,0,420,0,2400)
   beat=t+Math.round(25-10*tense)
  }
  return tense
 }
}
