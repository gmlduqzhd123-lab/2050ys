import {present44} from './weather44.js'
import {crews44,entrance44} from './shelter44.js'
import {at35,halls35,where35,place35,wing35,gatePath35,places35} from './street35.js'
import {haven35,nestsOf35,course35} from './route35.js'
import {scenesOf35,pull35} from './scenes35.js'
import {spots35} from './spots35.js'
import {take35,tell35,step35} from './needs35.js'
import {levelName35,validArrivals35} from './level35.js'
import {visited35,places35Inside,stroll35} from './relief35.js'
import {finds35} from './rooms35.js'
// 실제 거리 길의 끝. 정문 앞 마지막 무리, 방송을 듣고 오는 생존자, 여정의 결과와
// 최고 기록을 정한다. 그리지 않고 셈만 하며 1초는 30틱이다.
const gate=places35.gate,gap=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
const position=d=>d.cars[d.seat]||d
// ── 정문 앞 마지막 무리 ──
// 세 명씩 두 무리. 앞 무리는 등을 보이고, 뒷무리는 한 명이 길 쪽을 살핀다.
// [정문까지 남은 거리, 길 가운데에서 오른쪽, 바라보는 쪽(0은 학교 쪽)]
export const last35Slots=[[88,1.6,.2,1],[50,-1.4,2.9,2],[85.5,-.2,-.3,1],[52,1.4,-2.9,2],[90,3.4,-.1,1],[47,.2,3.1,2]].map(([m,u,turn,knot])=>{const p=at35(gate-m,u);return {knot,x:p.x,z:p.z,s:gate-m,face:Math.atan2(Math.sin(p.yaw+turn),Math.cos(p.yaw+turn))}})
export const begins35=[gate-185,gate-149,gate-121]
export const liveLast35=d=>{const q=d.road33?.last35;return !!q&&q.end===undefined}
export function gateTick35(d,ok){
 const a=d.road33
 if(a?.map!=='yeosu')return ''
 const p=position(d),st=a.last35
 if(!st){
  if(a.arrived)return ''
  const {s}=where35(p.x,p.z)
  if(s<begins35[0]||s>begins35[2])return ''
  const free=d.foes.filter(e=>!e.cling35&&(e.down>=30?gap(e,p)>24:!e.down&&gap(e,p)>46)).length
  if(free<(s<begins35[1]?last35Slots.length:3))return ''
  const all=pull35(d,p,last35Slots,ok,nestsOf35(d).length,(q,n,kind25)=>({x:q.x,z:q.z,face:q.face,down:0,kind25,last35:q.knot}))
  if(!all)return ''
  a.last35={at:d.clock,all,fell:0};a.nest=nestsOf35(d).length
  // 자전거와 킥보드는 느려서 무리 사이를 지나면 크게 다친다.
  const slow=['cycle','kick'].includes(d.cars[d.seat]?.model34)
  return '정문 앞 감염자 무리 · '+(d.seat<0?'뒤에서 먼저 치거나 옆으로 돌아가세요':slow?'내려서 뒤에서 치거나 옆으로 돌아가세요':'사이로 빠르게 지나가세요')
 }
 if(st.end!==undefined)return ''
 for(const e of d.foes)if(e.last35&&e.down){delete e.last35;st.fell++}
 const won=st.fell>=st.all
 if(!won&&!a.arrived){
  // 길 쪽을 보는 셋은 발소리와 차 소리에 돌아보고 다가온다. 멈춰 있으면 듣지 못한다.
  if(d.clock%12===0&&!haven35(p.x,p.z)&&(d.seat>=0?Math.abs(p.v)>1:d.moving24))for(const e of d.foes)if(e.last35===2&&!e.down&&!e.cling35&&(!e.target||e.target.last)&&gap(e,p)<26){
   if(!e.target)e.notice=d.clock
   e.target={x:p.x,z:p.z,until:d.clock+45,listen:true,last:true}
  }
  return ''
 }
 st.end=d.clock
 for(const e of d.foes)delete e.last35
 if(!won)return ''
 st.done=true
 return '정문 앞 감염자 무리를 모두 쓰러뜨렸습니다 · '+tell35(take35(d,{aid:1,ammo:2}))
}
// 무리를 만난 동안 안내 자리에 남는 한 줄. 모두 쓰러뜨리지 않아도 된다는 것을 알린다.
export function gateHint35(d){
 if(!liveLast35(d)||d.road33.arrived)return ''
 const p=position(d),left=gate-where35(p.x,p.z).s
 return left>36&&left<190?d.seat>=0?'무리를 지나 정문 앞에서 내리세요':'무리를 지나 정문까지 가면 안전합니다':''
}
// ── 방송을 듣고 모이는 생존자 ──
const inside=(a,b)=>place35(wing35,a,b),lane=t=>{const p=gatePath35.road.at(t);return {x:p.x,z:p.z}},road=(m,u)=>{const p=at35(gate-m,u);return {x:p.x,z:p.z}}
const yard=[lane(4),lane(9.6),inside(-27.3,50.8)],door=[inside(-20.02,3.4),inside(-20.02,-1.6)]
// kind는 모습, from은 방송 뒤 나타나는 틱, pace는 걸음(m/s), look은 다 와서 바라보는 쪽(건물 기준).
const crew=[
 {kind:'D',from:60,pace:1.9,look:-.9,way:[...yard,...door,inside(-17.8,-6.4),inside(-17.8,-8.65),inside(-11.9,-8.65),inside(-11.9,-6.3),inside(-10.6,-4.4)],say:'라디오를 듣고 왔어요. 정말 사람이 있었네요.',gift:'라디오를 듣고 왔어요. 구호품까지 모아 오셨다면서요. 고마워요.'},
 {kind:'E',from:240,pace:1.7,look:Math.PI,way:[...yard,...door,inside(-16.2,-3.2)],say:'불 켜진 창을 보고 찾아왔어요. 이제 마음이 놓여요.',gift:'구호소 탁자에 쌓인 상자를 봤어요. 이제 마음이 놓여요.'},
 {kind:'B',from:540,pace:1.9,look:Math.PI,way:[road(24,-2),road(14,-1),road(4,1),...yard,inside(-21,10),inside(-16.5,5.5)],say:'방송해 줘서 고마워요. 이제 돌아가면서 지키면 돼요.'}
]
for(const q of crew){q.at=[0];for(let i=1;i<q.way.length;i++)q.at.push(q.at[i-1]+gap(q.way[i-1],q.way[i]));q.long=q.at.at(-1);q.end=q.way.at(-1);q.head=Math.atan2(q.end.x-q.way.at(-2).x,q.way.at(-2).z-q.end.z);q.until=q.from+Math.ceil(q.long/q.pace*30)}
export const crew35=crew,gathered35=Math.max(...crew.map(q=>q.until))
// 문구점에서 도운 사람은 정문에서 현관으로 가는 길가에 먼저 와 있다.
const friend={...inside(-24.9,46.6),say:'아까 문구점에서 구해 줘서 고마워요. 현관은 저 앞이에요.',gift:'아까는 고마웠어요. 구호품은 구호소 사람들이 나누고 있어요.'}
friend.yaw=Math.atan2(gatePath35.road.at(9.6).x-friend.x,friend.z-gatePath35.road.at(9.6).z)
const point={x:0,z:0}
function along(q,m){
 m=Math.max(0,Math.min(q.long,m));let i=1;while(i<q.at.length-1&&q.at[i]<m)i++
 const u=(m-q.at[i-1])/(q.at[i]-q.at[i-1]),p=q.way[i-1],n=q.way[i]
 point.x=p.x+(n.x-p.x)*u;point.z=p.z+(n.z-p.z)*u;return point
}
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),part=v=>Math.max(0,Math.min(1,v))
const slots=[0,1,2,3].map(id=>({id,kind:'',x:0,z:0,yaw:0,pace:0,wave:false,far:0})),list=[]
function put(d,id,kind,x,z,yaw,pace,rest=yaw,ease=1){
 const o=slots[id],v=position(d),far=Math.hypot(v.x-x,v.z-z)
 // 가까이 가면 이쪽으로 몸을 돌린다. 걷는 동안에는 가던 쪽을 본다.
 if(!pace)yaw+=wrap(rest+wrap(Math.atan2(v.x-x,z-v.z)-rest)*part((8-far)/4)-yaw)*ease
 o.kind=kind;o.x=x;o.z=z;o.yaw=yaw;o.pace=pace;o.far=far;o.wave=!pace&&far<14&&far>2.2;list.push(o)
}
// 지금 학교에 있는 사람들. 틱마다 부르므로 새 객체를 만들지 않고 같은 자리를 다시 쓴다.
export function people35(d,moment=d.clock){
 const a=d.road33;list.length=0
 if(a?.map!=='yeosu'||!a.arrived)return list
 if(a.scenes35?.help?.done)put(d,3,'B',friend.x,friend.z,friend.yaw,0)
 const c=present44(a)
 if(c&&c.step>=6){
  const h=halls35.hall.box
  for(let i=0;i<3;i++){
   const {x,z,t,turn}=entrance44(c,i,moment-d.clock),end=crews44[i].x
   if(!t)continue
   const q=place35(h,x,z)
   put(d,i,crew[i].kind,q.x,q.z,h.yaw+Math.atan2(end-1.45,9.44),t<1?1.5:0,h.yaw+Math.PI,turn)
  }
  return list
 }
 if(a.cast35===undefined)return list
 const age=moment-a.cast35
 for(let i=0;i<crew.length;i++){
  const q=crew[i],m=(age-q.from)/30*q.pace
  if(m<0)continue
  if(m>=q.long){
   // 다 와서 반 바퀴 돌아설 때도 0.8초에 걸쳐 돈다.
   put(d,i,q.kind,q.end.x,q.end.z,q.head,0,wing35.yaw+q.look,part((m-q.long)/q.pace/.8));continue
  }
  along(q,m-.5);const x=point.x,z=point.z;along(q,m+.9)
  const yaw=Math.atan2(point.x-x,z-point.z);along(q,m)
  put(d,i,q.kind,point.x,point.z,yaw,q.pace)
 }
 return list
}
export const helped35Count=d=>(d.road33.scenes35?.help?.done?1:0)+(d.road33.cast35!==undefined?crew.length:0)
// 한 사람의 인사가 다 보인 뒤에 다음 사람이 말한다. 화면의 글도 저장하지 않으므로 기록에는 남기지 않는다.
const told=new WeakMap()
export function crewTick35(d){
 const a=d.road33
 if(!a.arrived||present44(a)?.step>=6)return ''
 const age=a.cast35===undefined?-1:d.clock-a.cast35
 if(age===75)return '무전 · “방송 들었어요. 지금 학교로 갈게요.”'
 if(age===gathered35)return '생존자 '+helped35Count(d)+'명이 학교에 모였습니다'
 if((a.met35?.length||0)<4&&!d.air29&&!(d.clock-told.get(d)<120)&&!(age>gathered35-120&&age<gathered35+54))for(const q of people35(d))if(q.far<3&&!a.met35?.includes(q.id)){
  ;(a.met35??=[]).push(q.id);told.set(d,d.clock)
  const p=q.id<3?crew[q.id]:friend,words=step35(d)>1&&p.gift||p.say
  return '생존자 · “'+(p===friend?words.replace('문구점',scenesOf35(d).help?.shop.where||'문구점'):words)+'”'
 }
 if(age===420)return '정문으로 생존자들이 들어옵니다 · 마중 나가 보세요'
 return ''
}
// 방송이 나가면 정문 앞에 남은 감염자는 길 아래쪽으로 흩어진다. 플레이어는 방송실에 있다.
export function cast35(d,ok){
 const a=d.road33
 a.cast35=d.clock
 const nests=nestsOf35(d);let n=nests.length-1
 for(const [i,e] of d.foes.entries())if(!e.down&&e.crawl35===undefined&&where35(e.x,e.z).s>gate-230){
  while(n>0&&(nests[n].s>gate-300||!ok(nests[n].x,nests[n].z)||d.foes.some(o=>o!==e&&gap(o,nests[n])<1.2)))n--
  const q=nests[n];d.foes[i]={x:q.x,z:q.z,face:q.face,down:0,kind25:i};n--
 }
}
// ── 기록 ──
export function settleEnding35(d){
 const a=d.road33
 if(a?.map!=='yeosu')return
 if(a.inside?.cast&&a.cast35===undefined)a.cast35=Math.max(0,d.clock-3600)
 for(const e of d.foes)if(e.last35!==undefined&&!liveLast35(d))delete e.last35
}
const int=(v,l,h)=>Number.isInteger(v)&&v>=l&&v<=h
export function validEnding35(d){
 const a=d.road33,q=a.last35,time=v=>v===undefined||Number.isFinite(v)&&v>=0&&v<=d.clock
 if(a.map!=='yeosu')return ['last35','cast35','arrive35','met35','rode35','falls35','stroll35'].every(k=>a[k]===undefined)
 if(a.stroll35!==undefined&&a.stroll35!==true)return false
 return d.foes.every(e=>e.last35===undefined||e.last35===1||e.last35===2)&&time(a.cast35)&&time(a.arrive35)&&
  (a.cast35===undefined||a.inside?.cast===true)&&(a.arrive35===undefined||a.arrived===true)&&
  (a.rode35===undefined||Number.isFinite(a.rode35)&&a.rode35>=0&&a.rode35<=1e7)&&(a.falls35===undefined||int(a.falls35,0,999))&&
  (a.met35===undefined||Array.isArray(a.met35)&&a.met35.length<=4&&new Set(a.met35).size===a.met35.length&&a.met35.every(i=>int(i,0,3)))&&
  (q===undefined||!!q&&typeof q==='object'&&time(q.at)&&q.at!==undefined&&int(q.all,1,6)&&int(q.fell,0,q.all)&&(q.end===undefined||time(q.end)&&q.end>=q.at)&&(q.done===undefined||q.done===true&&q.end!==undefined))
}
export const kills35=d=>d.road33.kills+d.foes.filter(e=>e.down).length
export const falls35=d=>Math.max(d.road33.falls35||0,d.road33.lessons?.deaths||0)
export const minutes35=t=>{const n=Math.round(t/30),m=Math.floor(n/60);return (m?m+'분 ':'')+n%60+'초'}
const km=m=>(Math.max(0,m)/1000).toFixed(1)+' km'
// 기록에 남길 수 있는 시간. 예전 버전에서 시작한 길은 5분이 넘을 때만 센다.
const timed=a=>a.arrive35>0&&(a.rode35!==undefined||a.arrive35>=9000)
// ── 감염자 없이 걷는 길 ──
// 무서워하는 어린이와 수업을 위한 방식이다. 감염자는 길 밖 먼 곳에 세워 두고 사건도 벌어지지 않는다.
const AWAY=9000
// 실제 거리 산책에서만 쓰는 여덟 자리다. 일부만 지도 밖인 기록이나 임의 좌표는 받지 않는다.
export function parkedFoes35(d){
 return d.road33?.map==='yeosu'&&stroll35(d)&&d.foes.length===8&&d.foes.every((e,i)=>
  e?.x===AWAY+i*4&&e.z===AWAY&&e.face===0&&e.down===0&&e.kind25===i&&(e.pace===undefined||e.pace===0))
}
export function away35(d){
 if(!stroll35(d))return false
 for(const [i,e] of d.foes.entries())if(e.down||e.x!==AWAY+i*4||e.z!==AWAY)d.foes[i]={x:AWAY+i*4,z:AWAY,face:0,down:0,kind25:e.kind25??i}
 delete d.held35;delete d.alarm35
 return true
}
// ── 해 본 일 도장 ──
// 학교 가는 길에서 해 볼 수 있는 일. 한 번 받은 도장은 생존 기록에 남는다.
export const stamps35=[
 ['arrive','정문 도착','감염자를 지나 학교 정문까지 갑니다'],
 ['cast','구조 방송','전기를 켜고 2층에서 방송을 보냅니다'],
 ['foot','도보 완주','차량으로 이동한 거리가 50 m 미만인 상태로 정문에 도착합니다'],
 ['ride','차량으로 절반 넘게 이동','전체 거리의 절반을 넘게 차량으로 이동합니다'],
 ['nofall','쓰러지지 않고','한 번도 쓰러지지 않고 정문까지 갑니다'],
 ['events','길 위의 사건','길에서 일어난 사건을 모두 해결합니다'],
 ['hard','어려움 난이도로 학교 도착','어려움 난이도로 정문까지 갑니다'],
 ['rooms','학교 둘러보기','본관의 방을 모두 둘러봅니다'],
 ['finds','학교 아이템 찾기','본관에 있는 아이템을 모두 찾습니다'],
 ['calm','평화로운 산책','감염자 없이 걷기로 정문까지 갑니다']
]
const stampIds=stamps35.map(q=>q[0])
// 지금 여정에서 받을 수 있는 도장.
export function earned35(d,when){
 const a=d.road33,out=[],q=a.inside,calm=stroll35(d)
 if(when==='gate'){
  if(calm)out.push('calm')
  else{
   out.push('arrive')
   if(a.rode35<50)out.push('foot')
   if(a.rode35>course35.length/2)out.push('ride')
   if(!falls35(d))out.push('nofall')
   if(a.level35===2)out.push('hard')
   const [done,all]=events35(d);if(done===all)out.push('events')
  }
 }
 if(when==='cast')out.push('cast')
 if(q&&visited35(q)>=places35Inside)out.push('rooms')
 if(q&&q.taken.length>=finds35.length)out.push('finds')
 return out
}
export function book35(old,d,when){
 const a=d.road33,b={v:1,n:0,casts:0,...old},won=[]
 const marks=[...(b.stamps||[])],fresh=earned35(d,when).filter(k=>!marks.includes(k))
 if(fresh.length){b.stamps=stampIds.filter(k=>marks.includes(k)||fresh.includes(k));}
 // 감염자 없이 걸은 길은 도장만 남기고 도착 횟수와 시간, 처치에는 넣지 않는다.
 if(stroll35(d))return {best:b,won,stamps:fresh}
 // 첫 여정의 방송은 견줄 예전 기록이 없으므로 '새 기록'이라고 하지 않는다.
 const put=(k,v,better)=>{if(!(v>0)||b[k]!==undefined&&!better(v,b[k]))return;if(b[k]!==undefined&&!(when==='cast'&&b.n<2))won.push(k);b[k]=Math.round(v)},less=(v,w)=>v<w,more=(v,w)=>v>w
 if(when==='gate'){
  b.n++
  if(a.level35!==undefined){b.level=[...(b.level||[0,0,0])];b.level[a.level35]++}
  if(timed(a)){put('time',a.arrive35,less);if(a.rode35<50)put('foot',a.arrive35,less)}
 }
 if(when==='cast')b.casts++
 put('kills',kills35(d),more);put('people',helped35Count(d),more)
 return {best:b,won,stamps:fresh}
}
// 예전에 이미 도착한 기록. 처치와 도운 사람은 옮기고, 시간은 알 수 없으므로 지어내지 않는다.
export function former35(d){
 const a=d?.road33
 if(a?.map!=='yeosu'||!a.arrived||a.arrive35!==undefined)return null
 const cast=!!a.inside?.cast,b={v:1,n:1,casts:cast?1:0},kills=kills35(d),people=(a.scenes35?.help?.done?1:0)+(cast?crew.length:0)
 if(kills>0)b.kills=kills
 if(people)b.people=people
 return b
}
export const validBest35=b=>!!b&&typeof b==='object'&&!Array.isArray(b)&&b.v===1&&['n','casts'].every(k=>int(b[k],0,1e9))&&['time','foot','kills','people'].every(k=>b[k]===undefined||int(b[k],1,1e10))&&validArrivals35(b.level,b.n)&&(b.stamps===undefined||Array.isArray(b.stamps)&&b.stamps.every(k=>stampIds.includes(k))&&new Set(b.stamps).size===b.stamps.length)
const post=spots35.findIndex(q=>q.kind==='post')
export function events35(d){
 const a=d.road33,l=a.scenes35||{}
 // 검문소는 지나가기만 해도 끝나므로 경찰 보급함을 열었을 때만 센다.
 const opened=a.spots35?.includes(post),list=Object.keys(scenesOf35(d))
 return [list.filter(k=>l[k]?.done&&(k!=='check'||opened)).length+(a.last35?.done?1:0),list.length+1]
}
export function style35(d){
 if(stroll35(d))return '감염자 없는 길을 천천히 걸어 학교까지 왔습니다.'
 const a=d.road33,fell=falls35(d),n=kills35(d),ride=a.rode35,[done,all]=events35(d)
 if(a.level35===2&&!fell)return '어려움 난이도에서 한 번도 쓰러지지 않고 '+(ride<50?'끝까지 걸어왔습니다.':'도착했습니다.')
 if(ride<50&&!fell)return '한 번도 쓰러지지 않고 끝까지 걸어왔습니다.'
 if(done>=all-1)return done===all?'길 위의 사건을 모두 해결했습니다.':'길 위의 사건을 거의 다 해결했습니다.'
 if(fell>=3)return '여러 번 쓰러졌지만 다시 일어나 도착했습니다.'
 if(ride>2600)return '대부분의 구간을 차량으로 이동했습니다.'
 if(n<=5)return '되도록 싸우지 않고 지나왔습니다.'
 if(ride<50)return '걸어서 정문까지 도착했습니다.'
 return fell?'쓰러져도 다시 일어나 정문까지 왔습니다.':'무사히 정문까지 왔습니다.'
}
export function lines35(d){
 const a=d.road33,out=[],[done,all]=events35(d)
 if(a.arrive35)out.push(['time','정문까지',minutes35(a.arrive35)])
 if(a.arrive35&&a.cast35>a.arrive35)out.push(['cast','방송까지',minutes35(a.cast35)])
 if(a.rode35!==undefined){const foot=course35.length-a.rode35;out.push(['way','이동',a.rode35<50?'걸어서 '+km(course35.length):(foot<100?'':'걸어서 '+km(foot)+' · ')+'차량 '+km(a.rode35)])}
 if(a.level35!==undefined)out.push(['level','난이도',levelName35(d)])
 out.push(['kills','처치',''+kills35(d)],['people','도운 사람',helped35Count(d)+'명'],['falls','쓰러진 횟수',falls35(d)?falls35(d)+'번':'없음'],['events','해결한 사건',done+' / '+all])
 if(a.relief35)out.push(['gift','전한 구호품',a.relief35+'개'])
 // 감염자 없이 걸은 길에는 싸움과 난이도에 관한 줄을 적지 않는다.
 return stroll35(d)?out.filter(([k])=>!['level','kills','falls','events'].includes(k)):out
}
