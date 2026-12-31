import {at35,where35,clearance35,blocks35} from './street35.js'
import {arms24} from './arsenal24.js'
import {pick35 as pick} from './level35.js'
// 실제 거리 길에서만 쓰는 감염자의 공격. 어느 공격이든 먼저 예고하고, 저마다
// 피하거나 끊는 방법이 있다. 1초는 30틱이고 [보통, 쉬움, 어려움] 순서로 적는다.
// 어려움에서도 예고는 0.45초보다 짧아지지 않는다.
export const windup35={pounce:[20,28,17],grab:[18,25,16],crawl:[15,21,14],call:[42,54,32]}
const harm35={pounce:[22,14,26],grab:[6,4,7],crawl:[10,6,12]},tugs35=[4,2,5]
export const leap35=10,hold35=76
// 둔기가 맞는 틱. 누른 뒤 휘둘러 닿을 때까지 걸리는 시간이다.
export const contact35={4:5,13:9,5:9,6:7,7:6,11:3,12:6}
const names=Object.keys(windup35)
const gap=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
const bearing=(p,q)=>Math.atan2(q.x-p.x,p.z-q.z)
const clamp=(v,m)=>Math.max(-m,Math.min(m,v))
const airborne=d=>!!(d.air29||d.jump25||d.high29)
// 다른 감염자와 겹치지 않는 자리. 이미 가까우면 더 멀어지는 걸음은 막지 않는다.
export const room35=(d,e,x,z)=>!d.foes.some(q=>q!==e&&!q.down&&gap(q,{x,z})<Math.min(.73,gap(q,e)))
export const wild35=d=>d.road33?.map==='yeosu'
// 빗나가거나 뿌리쳐져 비틀거리는 동안에는 더 크게 다친다.
export const open35=(d,e)=>e.open35>d.clock

// 길가에 세워진 차 뒤. 앞에서 걸어오는 사람에게는 차에 가려 보이지 않는다.
export const lairs35=blocks35.filter(q=>q.kind==='van'||q.kind==='bus').flatMap(q=>{
 const {s,u}=where35(q.x,q.z)
 for(const [ahead,side] of [[.85,0],[1.1,0],[.85,.5],[.85,-.5],[1.4,0]]){
  const p=at35(s+q.h+ahead,u+side)
  if(clearance35(p.x,p.z)>.55)return [{x:p.x,z:p.z,s:s+q.h+ahead,face:wrap(p.yaw+Math.PI)}]
 }
 return []
}).sort((a,b)=>a.s-b.s)
// 다시 나타날 자리 가까이에 세워진 차가 있으면 둘에 한 번은 그 뒤에 숨는다.
export const lairNear35=(d,s,turn)=>turn%2?undefined:lairs35.find(q=>Math.abs(q.s-s)<9&&!d.foes.some(e=>gap(e,q)<3))

// 차나 담장에 막히면 한쪽을 정해 끝까지 돌아 나온다. 크게 꺾은 걸음이 없어지고
// 얼마 지나면 다시 곧장 간다.
const ahead35=[0,.63,-.63,1.32,-1.32,1.8,-1.8],right35=[0,.63,1.32,1.8,2.3],left35=right35.map(a=>-a)
export const turns35=(d,e)=>Math.abs(e.way35||0)>d.clock?e.way35>0?right35:left35:ahead35
export function turned35(d,e,steer){
 if(steer===undefined){if(Math.abs(e.way35||0)>d.clock)e.way35=-Math.sign(e.way35)*(d.clock+50)}
 else if(Math.abs(steer)>1)e.way35=Math.sign(steer)*(d.clock+50)
}

function begin(d,e,type,easy,wind=pick(windup35[type],easy)){
 e.move35={type,at:d.clock,wind,angle:wrap(e.face??0)}
 delete e.swing26;delete e.flank35
}
function finish(d,e,wait){
 delete e.move35;delete e.spring35
 e.next35=d.clock+wait
}
function stagger(d,e,ticks,wait){
 finish(d,e,wait);e.stun=e.open35=d.clock+ticks
}
// 붙잡은 감염자를 밀쳐 낸다.
function shove(d,e){
 stagger(d,e,32,170)
 e.push25=bearing(d,e);e.hit=d.clock;e.zone='chest'
 delete d.held35
 if(d.run24)d.run24.hurt=Math.max(d.run24.hurt||0,d.clock+20)
}
// 차를 타거나 안전지대에 들어가거나 구조되면 하던 공격을 모두 멈춘다.
export function rest35(d){
 delete d.held35;delete d.snare35;delete d.swing35
 for(const e of d.foes)if(e.move35&&e.move35.type!=='call')finish(d,e,60)
}
// 저장한 기록을 이어 하면 공격 도중이 아니라 서 있는 상태에서 시작한다.
export function settleAssault35(d){
 delete d.held35;delete d.snare35;delete d.ring35;delete d.swing35
 for(const e of d.foes)for(const k of ['move35','flank35','knock35'])delete e[k]
}
export function validAssault35(d){
 const num=(n,l,h)=>Number.isFinite(n)&&n>=l&&n<=h,max=1e10,h=d.held35,w=d.swing35
 if(['snare35','ring35'].some(k=>d[k]!==undefined&&!num(d[k],0,max)))return false
 if(h!==undefined&&!(h&&d.seat===-1&&Number.isInteger(h.by)&&num(h.by,0,7)&&num(h.at,0,d.clock)&&num(h.tug,0,9)&&num(h.need,1,9)&&num(h.last,0,max)&&(h.guard===undefined||typeof h.guard==='boolean')))return false
 if(w!==undefined&&!(w&&d.seat===-1&&contact35[w.id]&&num(w.at,0,d.clock)&&Number.isInteger(w.v)&&num(w.v,0,3)&&num(w.pitch,-2,2)&&(w.yaw36===undefined||num(w.yaw36,-Math.PI,Math.PI))&&num(w.help,0,2)&&(w.done===undefined||num(w.done,w.at,d.clock))&&(w.note===undefined||typeof w.note==='string')))return false
 return d.foes.every(({move35:m,...e})=>
  ['next35','open35','crawl35','knock35'].every(k=>e[k]===undefined||num(e[k],0,max))&&
  (e.flank35===undefined||num(e.flank35,-4,4))&&(e.way35===undefined||num(e.way35,-max,max))&&
  ['hide35','again35','spring35'].every(k=>e[k]===undefined||typeof e[k]==='boolean')&&
  (m===undefined||m&&names.includes(m.type)&&num(m.at,0,d.clock)&&num(m.wind,1,60)&&num(m.angle,-4,4)&&(m.reach===undefined||num(m.reach,0,6))))
}

// 붙잡힌 채 공격, 회피, 점프 가운데 무엇을 눌러도 뿌리치는 힘이 된다.
export function tug35(d){
 const h=d.held35
 if(!h||d.clock-h.last<5)return ''
 h.tug++;h.last=d.clock
 return h.tug>=h.need?'뿌리쳤다':'붙잡혔습니다! 공격을 여러 번 눌러 뿌리치세요.'
}
// 쇠파이프와 도끼는 휘두른 끝이 닿는 틱에 맞는다. 이어서 휘두르면 바깥, 안쪽,
// 위에서 아래로 차례가 바뀌고, 발밑의 감염자에게는 낮게 내려친다.
export function swing35(d,id,pitch,help,delay,aimYaw){
 const last=d.swing35,low=d.foes.some(e=>!e.down&&e.crawl35!==undefined&&gap(e,d)<2.4&&Math.cos(wrap(bearing(d,e)-(aimYaw??d.yaw)))>.5)
 d.swing35={at:d.clock,id,pitch,help,v:low?3:last&&last.v<3&&d.clock-last.at<delay+22?(last.v+1)%3:0}
 // 휘두르기를 시작한 방향만 기억한다. 피해는 실제로 닿는 순간에 다시 검사한다.
 if(aimYaw!=null)d.swing35.yaw36=aimYaw
 d.ready=d.clock+delay
}
// 닿을 틱이면 참. 맞거나 붙잡히거나 몸을 피하면 휘두르던 동작이 끊긴다.
export function swinging35(d,id){
 const w=d.swing35
 if(!w)return false
 if(w.done!==undefined){if(d.clock-w.at>60)delete d.swing35;return false}
 if(d.held35||d.road33.evade||d.air29||d.jump25||w.id!==id||d.run24?.hurt===d.clock+39){delete d.swing35;return false}
 if(d.clock-w.at<contact35[w.id])return false
 w.done=d.clock
 return true
}
// 쉬움이 아니면 장갑은 두세 번 맞혀야 감염자를 쓰러뜨린다.
export function palm35(d,e,index,yaw=d.yaw){
 e.life=(e.crawl35!==undefined?1:e.life??(index===2?4:3))-1.5*(open35(d,e)?2:1)
 e.hit=d.clock;e.zone='chest';e.stun=Math.max(e.stun||0,d.clock+11);e.push25=yaw
 if(e.life>0)return '명중 · 휘청거림'
 e.down=1;return '파동 장갑 · 감염자 처치'
}
// 충전이 빈 장갑. 바로 앞의 감염자를 모두 떠밀어 틈을 내지만 쓰러뜨리지는 못한다.
export function nudge35(d,ok,yaw=d.yaw){
 d.ready=d.clock+20;d.waveStop27=2
 d.sound24={x:d.x,z:d.z,until:d.clock+15,radius:6}
 for(const e of d.foes)if(!e.down&&!e.hide35&&gap(e,d)<2.2&&Math.abs(wrap(bearing(d,e)-yaw))<.8&&ok((e.x+d.x)/2,(e.z+d.z)/2)){
  e.hit=d.clock;e.zone='chest';e.stun=Math.max(e.stun||0,d.clock+15);e.push25=bearing(d,e)
 }
 return '파동 장갑 충전 중 · 밀치기만 가능'
}

// 쓰러진 감염자 가운데 일부는 잠시 뒤 두 팔로 기어 온다. 머리를 맞았거나 센
// 무기에 맞은 감염자는 다시 움직이지 않는다.
export function crawl35(d,e,k,easy,ok){
 const foot=d.seat<0
 if(e.down===1){
  delete e.move35;delete e.flank35;delete e.hide35;delete e.spring35
  const roll=(d.clock*7+k*5+Math.round(Math.abs(e.x)*3))%10
  if(foot&&e.crawl35===undefined&&k!==5&&e.zone!=='head'&&!arms24[d.kit?.slot]?.heavy&&!(e.burn35>d.clock-12)&&roll<pick([4,2,5],easy)){
   e.again35=true;e.next35=d.clock+54
  }
  return false
 }
 if(!e.again35||e.down<30||d.clock<(e.next35||0))return false
 if(!foot||gap(e,d)>13){delete e.again35;return false}
 // 앞으로 넘어진 몸의 머리 쪽으로 기준점을 옮긴다. 그리는 자리는 그대로다.
 const a=e.fallYaw28??e.face??0
 for(const r of [1,.6,.3]){
  const x=e.x+Math.sin(a)*r,z=e.z-Math.cos(a)*r
  if(ok(x,z)&&room35(d,e,x,z)){e.x=x;e.z=z;break}
 }
 delete e.again35;delete e.push25;delete e.fold28;delete e.fallYaw28
 e.down=0;e.crawl35=d.clock;e.face=a;e.life=1;e.stun=d.clock+16;e.notice=d.clock;e.zone='chest'
 e.target={x:d.x,z:d.z,until:d.clock+300}
 return true
}

// 차 뒤에 숨은 감염자. 가까워지기 전부터 차를 두드리는 소리로 알 수 있다.
export function wake35(d,e,k,range,seen){
 const loud=d.sound24?.until>d.clock&&gap(e,d.sound24)<Math.min(14,d.sound24.radius*.5)
 if(e.hit!==undefined||loud||d.seat<0&&range<5.4&&seen()){
  delete e.hide35;e.spring35=true;e.notice=d.clock-20
  e.target={x:d.x,z:d.z,until:d.clock+150}
  return true
 }
 if(d.seat<0&&range<17&&(d.clock+k*17)%68===0)e.knock35=d.clock
 return false
}

// 셋 이상이 다가오면 한 명은 앞에서, 나머지는 양옆과 뒤로 돌아 에워싼다.
export function pack35(d,ok){
 if(d.clock%10)return
 const near=d.seat<0?d.foes.filter(e=>!e.down&&e.target&&!e.target.listen&&e.crawl35===undefined&&!e.hide35&&!e.move35&&gap(e,d)<11).sort((a,b)=>gap(a,d)-gap(b,d)):[]
 for(const e of d.foes)if(near.length<3||!near.includes(e)||e===near[0])delete e.flank35
 if(near.length<3)return
 const base=bearing(d,near[0]),rest=near.slice(1).map(e=>({e,off:wrap(bearing(d,e)-base)})).sort((a,b)=>Math.abs(b.off)-Math.abs(a.off))
 const first=rest[0].off<0?-1:1
 let any=false
 for(const [i,{e}] of rest.entries()){
  const a=wrap(base+[1.75*first,-1.75*first,Math.PI,2.5*first][Math.min(i,3)])
  if(!ok(d.x+Math.sin(a)*1.5,d.z-Math.cos(a)*1.5)){delete e.flank35;continue}
  any||=e.flank35===undefined;e.flank35=a
 }
 if(any&&!(d.ring35>d.clock-150))d.ring35=d.clock
}
export function goal35(d,e,range){
 if(e.flank35===undefined||range<1.4)return e.target
 const p={x:d.x+Math.sin(e.flank35)*2.1,z:d.z-Math.cos(e.flank35)*2.1}
 if(gap(e,p)<.6){delete e.flank35;return e.target}
 return p
}

// 새 공격을 시작할지 정한다. 한 번에 한 명만 덮치거나 붙잡는다.
export function provoke35(d,e,k,range,sees,easy,ok){
 if(e.move35)return true
 if(d.seat>=0||!sees||!ok||e.stun>d.clock||e.swing26||d.clock-(e.notice??0)<12||e.next35>d.clock)return false
 if(d.held35||d.run24?.hurt>d.clock||airborne(d)||d.road33.evade)return false
 if(e.crawl35!==undefined){
  if(range>1.02||d.clock-e.crawl35<24)return false
  begin(d,e,'crawl',easy);return true
 }
 if(d.foes.some(q=>q!==e&&q.move35&&q.move35.type!=='call'))return false
 const straight=Math.cos(wrap(bearing(e,d)-(e.face??0)))>.75
 if(!straight)return false
 const path=n=>{for(let j=1;j<=n;j++)if(!ok(e.x+(d.x-e.x)*j/(n+1),e.z+(d.z-e.z)*j/(n+1)))return false;return true}
 if((k===1||k===7||e.spring35)&&!e.leg&&range>1.7&&range<4.5&&path(5)){
  begin(d,e,'pounce',easy,e.spring35?pick([15,22,14],easy):undefined);return true
 }
 if((k===0||k===2||k===6)&&!e.arm&&range>.95&&range<1.85&&path(2)){begin(d,e,'grab',easy);return true}
 return false
}

// 울음은 끝까지 두면 멀리 있는 감염자까지 부른다. 그 전에 맞히면 끊어진다.
export function call35(d,e,easy){
 const m=e.move35
 if(!m){begin(d,e,'call',easy);return false}
 if(m.type!=='call')return false
 if(e.stun>d.clock||e.hit>=m.at){
  finish(d,e,60);e.call25=d.clock+240;return false
 }
 if(d.clock-m.at<m.wind)return false
 finish(d,e,60);return true
}

// 덮치기, 붙잡기, 발목 잡기의 진행. 다친 틱에는 누가 얼마나 다치게 했는지 돌려준다.
export function assault35(d,ok,easy=false){
 const h=d.held35
 let blow=null
 for(const [k,e] of d.foes.entries()){
  const m=e.move35
  if(!m||m.type==='call')continue
  if(e.down){delete e.move35;continue}
  if(e.stun>d.clock||e.hit>=m.at){finish(d,e,45);continue}
  const age=d.clock-m.at,range=gap(e,d),to=bearing(e,d)
  if(m.type==='pounce'){
   // 몸을 피하는 순간의 쪽으로 뛰어든다. 예고를 보고 일찍 피해도 통한다.
   if(d.road33.evade)m.lock=true
   if(age<m.wind-6&&!m.lock)e.face=wrap((e.face??to)+clamp(wrap(to-(e.face??to)),.17))
   if(age<m.wind){m.angle=wrap(e.face);m.reach=Math.min(4.6,range+.6);continue}
   if(m.hit){
    // 부딪친 뒤에는 몸이 겹치지 않게 반걸음 물러선다.
    if(range<1){const x=e.x-Math.sin(to)*.035,z=e.z+Math.cos(to)*.035;if(ok(x,z)&&room35(d,e,x,z)){e.x=x;e.z=z}}
    if(age>m.wind+leap35+12)finish(d,e,130)
    continue
   }
   if(age>=m.wind+leap35){stagger(d,e,36,120);continue}
   for(let i=0;i<3;i++){
    const r=m.reach/leap35/3,x=e.x+Math.sin(m.angle)*r,z=e.z-Math.cos(m.angle)*r
    if(gap({x,z},d)<.66){m.hit=true;break}
    if(!ok(x,z)||!room35(d,e,x,z)){stagger(d,e,36,120);break}
    e.x=x;e.z=z
    if(gap(e,d)<.82){m.hit=true;break}
   }
   if(m.hit&&!airborne(d))blow={e,harm:pick(harm35.pounce,easy),how:'pounce'}
  }else if(m.type==='grab'){
   if(m.hold){
    if(!h||h.by!==k||range>1.5||airborne(d)||d.seat>=0){delete d.held35;stagger(d,e,20,120)}
    continue
   }
   e.face=wrap((e.face??to)+clamp(wrap(to-(e.face??to)),.075))
   if(range>.74){
    const x=e.x+Math.sin(e.face)*.052,z=e.z-Math.cos(e.face)*.052
    if(ok(x,z)&&room35(d,e,x,z)){e.x=x;e.z=z}
   }
   if(age<m.wind)continue
   if(!h&&range<1.02&&Math.cos(wrap(to-e.face))>.6&&!airborne(d)&&!d.road33.evade&&!(d.run24?.hurt>d.clock)){
    m.hold=true
    d.held35={by:k,at:d.clock,tug:0,need:pick(tugs35,easy),last:d.clock}
    d.cover25=false;d.moveX25=d.moveZ25=0
    if(d.kit)d.kit.reload=0
   }else if(age>=m.wind+4)stagger(d,e,24,110)
  }else{
   e.face=wrap((e.face??to)+clamp(wrap(to-(e.face??to)),.08))
   if(age<m.wind)continue
   if(age===m.wind){
    if(range<1.16&&!airborne(d)&&ok((e.x+d.x)/2,(e.z+d.z)/2)){
     d.snare35=d.clock+36;blow={e,harm:pick(harm35.crawl,easy),how:'crawl'}
    }else stagger(d,e,24,45)
   }else if(age>m.wind+10)finish(d,e,50)
  }
 }
 if(d.held35){
  const h=d.held35,e=d.foes[h.by]
  if(!e||e.down||!e.move35?.hold)delete d.held35
  else if(h.tug>=h.need||d.clock-h.at>=hold35)shove(d,e)
  else if(!blow&&d.clock>h.at&&(d.clock-h.at)%18===0)blow={e,harm:pick(harm35.grab,easy),how:'hold'}
 }
 return blow
}

// 바로 앞에서 덤비는 감염자. 뒤에서 보는 화면에서는 주인공 등에 가려진다.
// 총은 가슴 높이로 겨누므로 발밑을 기는 감염자는 총구를 숙여야 맞는다. 곧게 쏘아
// 맞을 감염자가 더 가까이 있으면 그대로 쏜다. 사이가 막혔는지는 쏘는 쪽에서 살핀다.
export function stoop35(d,lane){
 if(!wild35(d)||d.seat>=0)return null
 let best=null
 for(const e of d.foes){
  if(e.down||e.crawl35===undefined)continue
  const range=gap(e,d),yaw=bearing(d,e)
  if(range>5||Math.abs(wrap(yaw-d.yaw))>Math.max(.2,.62-.1*range)||lane?.e&&(lane.e===e||lane.r<range+1.4||range>2.4))continue
  if(!best||range<best.range)best={range,yaw,pitch:Math.atan2(.3-1.27-(d.high29?.h||0)+(d.cover25?.36:0),Math.max(.35,range))}
 }
 return best
}
// 뒤돌기. 화면 밖에서 덮치거나 붙잡으려는 감염자, 가장 가까운 감염자, 다른 위험 차례로
// 찾아 그쪽으로 돌고, 아무도 없으면 뒤로 돈다.
export function about35(d){
 const w=wild35(d)&&warn35(d)
 const off=w&&Math.abs(w.turn||0)>.7
 if(off&&(w.type==='pounce'||w.type==='grab'))return w.turn
 let best=off?w.turn:Math.PI,near=9
 if(wild35(d))for(const e of d.foes){
  const range=gap(e,d),turn=wrap(bearing(d,e)-d.yaw)
  if(!e.down&&!e.hide35&&(e.target||e.move35)&&range<near&&Math.abs(turn)>.7){near=range;best=turn}
 }
 return best
}
// 쓰러진 뒤 다시 일어나는 자리 둘레 12m를 비운다. 가까이 있던 감염자는 길 앞뒤의 빈
// 자리로 물러나고 쫓던 일을 잊는다.
export function clear35(d,ok){
 if(!wild35(d))return
 // 쓰러지기 직전의 총소리를 듣고 다시 몰려오지 않게 한다. 유인기 소리는 남긴다.
 if(d.sound24&&!d.sound24.lure)delete d.sound24
 const s=where35(d.x,d.z).s
 for(const e of d.foes){
  if(e.down){delete e.again35;continue}
  for(const k of ['target','move35','flank35','spring35','swing26'])delete e[k]
  if(gap(e,d)>=12)continue
  const side=where35(e.x,e.z).s<s?-1:1
  search:for(const way of [side,-side])for(let r=12.5;r<24;r+=1.5)for(const u of [0,2,-2,4,-4]){
   const p=at35(s+way*r,u)
   if(gap(p,d)<12||!ok(p.x,p.z)||d.foes.some(q=>q!==e&&!q.down&&gap(q,p)<1.2))continue
   e.x=p.x;e.z=p.z;e.face=wrap(p.yaw);delete e.hide35
   break search
  }
 }
}

export const front35=(d,e,reach=2.8)=>{
 const range=gap(d,e)
 return !e.down&&(e.move35?range<4.6:!!e.target&&range<reach)&&Math.abs(wrap(bearing(d,e)-d.yaw))<.5
}

// 화면에 보여 줄 예고와 대처. 급한 것부터 하나만 고른다.
export function warn35(d,yaw=d.yaw){
 if(!wild35(d)||d.seat>=0)return null
 if(d.held35)return {type:'held'}
 let best=null,rank=9
 const order={pounce:1,crawl:2,grab:3,call:4}
 for(const e of d.foes){
  if(e.down)continue
  const m=e.move35,range=gap(e,d)
  const n=m&&!m.hit&&d.clock-m.at<=m.wind+2?order[m.type]:e.crawl35!==undefined&&range<3.4?2.5:e.hide35&&e.knock35>d.clock-60&&range<15?6:9
  if(n<rank){rank=n;best={type:n===2.5?'crawl':n===6?'hide':m.type,turn:wrap(bearing(d,e)-yaw)}}
 }
 if(!best||rank===6)if(d.ring35>d.clock-75&&d.foes.some(e=>e.flank35!==undefined))return {type:'ring'}
 return best
}
