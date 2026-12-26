import {at35,where35,portal35,rotary35,post35} from './street35.js'
import {trunks35,beside35} from './items35.js'
import {take35,tell35} from './needs35.js'
import {spots35} from './spots35.js'
import {nests35} from './route35.js'
import {seedOf35,remember35,scenery35,sirens35} from './deal35.js'
// 길에서 한 번씩 벌어지는 여섯 가지 사건. 감염자를 새로 늘리지 않고 멀리 있거나
// 쓰러진 감염자를 옮겨 쓰므로 언제나 여덟 명 그대로다. 1초는 30틱이다.
const gap=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
const [P0,P1]=portal35,[,R]=rotary35
const place=(s,u)=>{const p=at35(s,u);return {x:p.x,z:p.z,s,yaw:p.yaw}}
const back=p=>Math.atan2(Math.sin(p.yaw+Math.PI),Math.cos(p.yaw+Math.PI))
// 사건 자리.
export const car35=trunks35.reduce((m,q,i)=>Math.abs(q.s-1041)<Math.abs(trunks35[m].s-1041)?i:m,0)
export const breaker35={...place(P0+108,4.62),s:P0+108}
export const drop35At=place(R.s+158,-1.8)
// 글벗 문구의 문. 벽 가운데에서 길 쪽으로 조금 나온 자리다.
export const shop35={x:-2788.35,z:-2351.75,nx:.838,nz:-.545}
const step35=(out,side,q=shop35)=>({x:q.x+q.nx*out-q.nz*side,z:q.z+q.nz*out+q.nx*side})
const doorway=q=>({...step35(.55,0,q),s:where35(q.x+q.nx,q.z+q.nz).s,yaw:Math.atan2(q.nx,-q.nz)})
export const door35At=doorway(shop35)
export const scenes35={
 alarm:{name:'시장 차량 경보',s:trunks35[car35].s,at:trunks35[car35],act:'경보 끄기',span:30},
 check:{name:'고갯길 검문소',s:post35.s,at:post35.box},
 dark:{name:'터널 정전',s:breaker35.s,at:breaker35,act:'비상 전원 켜기',span:45},
 herd:{name:'로터리 무리',s:R.s,at:R},
 radio:{name:'구조 무전',s:drop35At.s,at:drop35At,act:'구조 보급 열기',span:24},
 help:{name:'생존자 돕기',s:door35At.s,at:door35At,act:'생존자 돕기',span:45}
}
export const fall35=330
// 로터리를 따라 천천히 도는 무리의 자리. 차와 같은 방향으로 돈다.
const circle=R=>{
 const turn=(R.island+R.road)/2,first=(()=>{const p=at35(R.s-R.outer,0);return Math.atan2(p.z-R.z,p.x-R.x)+Math.PI})()
 return (age,i)=>{const t=first+.24-age*.0023+i*.115,r=turn+(i%2?1.1:-1.1);return {x:R.x+Math.cos(t)*r,z:R.z+Math.sin(t)*r}}
}
const around=R=>{const slot=circle(R);return {slot,crowd:[0,1,2,3,4].map(i=>slot(0,i))}},under=q=>[place(q.s+15,1.2),place(q.s+19,-3.6),place(q.s+12,4.4)],before=q=>[step35(1.25,-1.25,q),step35(1.35,.1,q),step35(1.2,1.3,q)]
scenes35.check.crowd=[place(post35.s+3,-5.2),place(post35.s-2,-1.9),place(post35.s+9,-.6)]
Object.assign(scenes35.herd,around(R))
Object.assign(scenes35.radio,{crowd:under(drop35At),from:R.s+36})
Object.assign(scenes35.help,{crowd:before(shop35),shop:shop35})
export const crowd35=Object.fromEntries(Object.entries(scenes35).flatMap(([k,q])=>q.crowd?[[k,q.crowd]]:[]))
// 사건마다 벌어질 수 있는 자리. 맨 앞이 위에 적은 예전 자리다. 천막과 전원함은 건물처럼 늘 그
// 자리에 있어 검문소와 정전은 자리가 하나뿐이다. 새 문은 셔터가 내려진 왼쪽 가게에서 골랐다.
const drops=[640,1720,3400].map(s=>place(s,-1.8))
const doors=[{x:-424,z:-1199.9,nx:.943,nz:-.331,where:'제과점'},{x:-811.75,z:-1401.65,nx:.008,nz:-1,where:'다방'}]
export const table35={
 alarm:sirens35.map((i,n)=>n?{...scenes35.alarm,name:'차량 경보',s:trunks35[i].s,at:trunks35[i],say:'차량 경보 · 감염자가 차로 몰립니다'}:scenes35.alarm),
 check:[scenes35.check],dark:[scenes35.dark],
 // 첫 로터리에는 쓰러진 화물차가 있어 무리가 돌 자리가 없다.
 herd:[scenes35.herd],
 radio:[scenes35.radio,...drops.map(q=>({...scenes35.radio,s:q.s,at:q,crowd:under(q),from:q.s-119}))],
 help:[scenes35.help,...doors.map(shop=>{const at=doorway(shop);return {...scenes35.help,s:at.s,at,shop,near:[42,62],crowd:before(shop)}})]
}
// 이번 여정의 사건들. 번호(seed35)가 없는 기록은 예전 여섯 가지 그대로다.
const dealt=remember35(seed=>scenery35(seed,table35))
export const scenesOf35=d=>{const n=seedOf35(d);return n?dealt(n):scenes35}
const state=(d,k)=>scenesOf35(d)[k]&&d.road33.scenes35?.[k]
export const live35=(d,k)=>{const q=state(d,k);return !!q&&q.end===undefined}
export const landed35=d=>{const q=state(d,'radio');return !!q&&d.clock-q.at>=fall35}
// 정전된 터널에서는 등불이 모두 꺼진다.
export const dark35=d=>d.road33?.map==='yeosu'&&live35(d,'dark')
const position=d=>d.cars[d.seat]||d
// 쓰러졌거나 멀리 떨어진 감염자를 사건 자리로 옮긴다.
export function pull35(d,p,list,ok,most,make){
 const free=d.foes.map((e,n)=>({e,n,r:gap(e,p)})).filter(({e,r})=>!e.cling35&&!(e.door35&&!e.down)&&(e.down>=30?r>24:!e.down&&r>46)).sort((a,b)=>(b.e.down?1e3:0)+b.r-(a.e.down?1e3:0)-a.r)
 let n=0
 for(const q of list){
  const w=free[n]
  if(!w)break
  if(gap(q,p)<40||!ok(q.x,q.z)||d.foes.some(e=>e!==w.e&&gap(e,q)<.9))continue
  if(w.e.down||w.e.crawl35!==undefined)d.road33.kills=Math.min(most,d.road33.kills+1)
  d.foes[w.n]=make(q,n,w.n);n++
 }
 return n
}
const gather=(d,p,k,ok,most,{crowd,shop}=scenesOf35(d)[k])=>pull35(d,p,crowd,ok,most,(q,n,kind25)=>{
 const e={x:q.x,z:q.z,face:k==='help'?Math.atan2(-shop.nx,shop.nz):k==='herd'?0:back(q),down:0,kind25}
 if(k==='herd'){e.herd35=n;e.notice=d.clock}
 if(k==='help')e.door35=true
 return e
})
const near={check:[48,76],herd:[50,84],radio:[52,R.s+158-(R.s+36)],help:[42,66]}
function starts(d,k,s,p){
 const q=scenesOf35(d)[k],r=Math.abs(s-q.s)
 if(k==='alarm')return gap(p,q.at)<24
 // 어느 쪽에서 들어와도 전원함을 지나치기 전에 꺼진다.
 if(k==='dark')return s>P0+50&&s<P1-46
 if(k==='radio')return s>q.from&&s<q.s-near.radio[0]
 const [a,b]=q.near||near[k]
 return r>a&&r<b
}
const words={
 alarm:'시장 차량 경보 · 감염자가 차로 몰립니다',check:'고갯길 검문소 · 천막 앞에 경찰 보급함이 있습니다',
 dark:'터널 정전 · 오른쪽 벽의 비상 전원을 찾으세요',herd:'로터리 무리 · 바깥쪽으로 조용히 돌아가세요',
 radio:'구조 무전 · 앞쪽 길에 보급품을 내립니다',help:'생존자가 갇혀 있습니다 · 문 앞 감염자를 떼어 내세요'
}
// 문 앞에 붙어 있을 때만 두드린다. 멀어진 감염자가 허공을 두드리면 안 된다.
// 문끼리는 멀리 떨어져 있어 어느 문인지 따로 묻지 않는다.
export const atDoor35=e=>!!e.door35&&!e.down&&table35.help.some(q=>gap(e,q.at)<3.2)
export const cleared35=d=>{const at=(scenesOf35(d).help||scenes35.help).at;return !d.foes.some(e=>!e.down&&!e.hide35&&gap(e,at)<7)}
function finish(d,k,done=true){const q=state(d,k);q.end=d.clock;if(done)q.done=true}
// 눌러서 할 수 있는 일.
export function sceneAct35(d){
 if(d.road33?.map!=='yeosu'||d.road33.arrived||d.seat>=0||!d.road33.scenes35||d.search35)return null
 const scenes=scenesOf35(d)
 for(const k in scenes){
  const q=scenes[k];if(!q.act||!live35(d,k))continue
  const r=k==='alarm'?beside35(d,q.at)-1.05:gap(d,q.at)-(k==='help'?1.9:1.85)
  if(r<0&&(k!=='radio'||landed35(d))&&(k!=='help'||cleared35(d)))return ['scene',q.act,k,q.at]
 }
 return null
}
export function useScene35(d,key){
 const [,,k,q]=sceneAct35(d)||[]
 if(!k||k!==key)return ''
 d.search35={scene:k,at:d.clock};d.reach24={x:q.x,z:q.z,start:d.clock}
 return {alarm:'경보 장치를 끄는 중',dark:'차단기를 올리는 중',radio:'보급 상자를 여는 중',help:'문을 여는 중'}[k]
}
const gifts={alarm:{battery:1,ammo:1},dark:{cell:1,battery:1},radio:{aid:1,armor:1,ammo:2},help:{aid:1,armor:1,smoke:1},herd:{ammo:2}}
const reward=(d,k)=>tell35(take35(d,gifts[k]))
function working(d,moved){
 const w=d.search35
 if(!w?.scene)return ''
 const k=w.scene;delete d.search35
 const can=sceneAct35(d)?.[2]===k
 if(moved||!can||d.held35||d.run24?.hurt>=d.clock+30||d.air29||d.jump25||d.road33.evade)return ''
 if(d.clock-w.at<scenes35[k].span){d.search35=w;return ''}
 finish(d,k);d.found35=d.clock
 if(k==='alarm'){delete d.alarm35;delete d.echo35;if(d.sound24?.lure&&gap(d.sound24,scenesOf35(d).alarm.at)<.1)delete d.sound24}
 // 차단기가 올라가는 소리는 터널에 크게 울린다.
 if(k==='dark')d.sound24={x:breaker35.x,z:breaker35.z,until:d.clock+60,radius:20}
 return {alarm:'경보를 껐습니다',dark:'터널 불이 들어왔습니다',radio:'구조 보급품',help:'생존자가 고마워하며 학교로 떠났습니다'}[k]+' · '+reward(d,k)
}
export function sceneTick35(d,moved,ok,most=nests35.length){
 const a=d.road33
 if(a?.map!=='yeosu'||a.arrived)return ''
 const p=position(d),{s}=where35(p.x,p.z),scenes=scenesOf35(d)
 let msg=working(d,moved)
 for(const k in scenes){
  if(state(d,k)||!starts(d,k,s,p))continue
  if(scenes[k].crowd&&!gather(d,p,k,ok,most))continue
  ;(a.scenes35??={})[k]={at:d.clock,...(k==='herd'?{all:d.foes.filter(e=>e.herd35!==undefined).length,fell:0}:{})}
  msg=scenes[k].say||words[k]
 }
 if(!a.scenes35)return msg
 if(live35(d,'alarm')){
  const q=scenes.alarm.at,st=a.scenes35.alarm
  if(d.clock-st.at>1350||gap(p,q)>90){finish(d,'alarm',false);delete d.alarm35}
  else{
   if(!d.alarm35)d.alarm35={x:q.x,z:q.z,at:d.clock,until:d.clock+60}
   if(d.alarm35.x===q.x)d.alarm35.until=d.clock+60
   if((d.clock-st.at)%20===0&&!(d.sound24?.until>d.clock&&d.sound24.lure&&gap(d.sound24,q)>.1))d.sound24={x:q.x,z:q.z,until:d.clock+30,radius:26,lure:true}
  }
 }
 if(live35(d,'check')&&(a.spots35?.includes(spots35.findIndex(q=>q.kind==='post'))||Math.abs(s-post35.s)>120))finish(d,'check')
 if(live35(d,'dark')&&(s<P0-4||s>P1+4))finish(d,'dark',false)
 if(live35(d,'herd')){
  const st=a.scenes35.herd
  // 쓰러진 수를 센다. 멀어져 다른 곳으로 옮겨 간 감염자는 쓰러뜨린 것이 아니다.
  for(const e of d.foes)if(e.herd35!==undefined&&e.down){delete e.herd35;st.fell++}
  const left=d.foes.filter(e=>e.herd35!==undefined)
  if(!left.length){const won=st.fell>=st.all;finish(d,'herd',won);if(won)msg='로터리 무리를 모두 쓰러뜨렸습니다 · '+reward(d,'herd')}
  else if(Math.abs(s-scenes.herd.s)>112&&!left.some(e=>gap(e,p)<40)){finish(d,'herd',false);for(const e of left)delete e.herd35}
  else if(d.clock%12===0)for(const e of left)if(!e.target||e.target.herd){const q=scenes.herd.slot(d.clock-st.at,e.herd35);e.target={x:q.x,z:q.z,until:d.clock+45,listen:true,herd:true}}
 }
 if(scenes.radio&&a.scenes35.radio&&d.clock-a.scenes35.radio.at===fall35){
  // 떨어진 자리에는 손 조명탄이 켜져 있어 감염자도 모인다.
  const list=d.areas35??=[];if(list.length>=4)list.shift()
  list.push({key:'flash',x:scenes.radio.at.x+1.1,z:scenes.radio.at.z+.5,at:d.clock,until:d.clock+600});msg=msg||'보급품 도착 · 불빛에 감염자가 모입니다'
 }
 if(live35(d,'help')&&Math.abs(s-scenes.help.s)>140)finish(d,'help',false)
 const calls=live35(d,'help'),{at:door,shop,crowd}=scenes.help||scenes35.help
 for(const [i,e] of d.foes.entries())if(e.door35){
  if(!calls||e.down){delete e.door35;continue}
  if(!atDoor35(e)){
   // 도와주지 않고 멀리 가 버리면 따라가다 놓친 감염자는 문 앞으로 돌아간다.
   const q=gap(e,p)>50&&gap(door,p)>50&&crowd.find(q=>ok(q.x,q.z)&&!d.foes.some(o=>o!==e&&gap(o,q)<.9))
   if(q)d.foes[i]={x:q.x,z:q.z,face:Math.atan2(-shop.nx,shop.nz),down:0,kind25:i,door35:true}
  }
  // 매복한 감염자와 같은 소리이므로 가까이에서만 낸다. 멀리서는 작은 소리가 따로 들린다.
  else if(!e.target&&(d.clock+i*13)%36===0&&d.seat<0&&gap(e,p)<17)e.knock35=d.clock
 }
 return msg
}
// 진행 중인 사건의 한 줄 안내. 가까울 때만 보여 준다.
export function sceneHint35(d){
 if(d.road33?.map!=='yeosu'||!d.road33.scenes35||d.road33.arrived)return ''
 const p=position(d),far=k=>Math.round(gap(p,scenesOf35(d)[k].at))
 if(live35(d,'dark'))return d.seat>=0?d.lights?'정전 · 천천히 지나가세요':'정전 · 조명을 켜고 천천히 지나가세요':'정전 · 비상 전원까지 '+far('dark')+' m · 오른쪽 벽'
 if(live35(d,'help')&&far('help')<40)return cleared35(d)?'문 앞에서 생존자를 도와주세요':'문 앞 감염자를 떼어 내면 생존자가 나옵니다'
 if(live35(d,'alarm')&&far('alarm')<34)return '경보 · 차에 다가가 끄거나 반대쪽으로 지나가세요'
 if(live35(d,'herd')&&far('herd')<58)return '무리 · 바깥쪽 보도로 조용히 돌아가세요'
 if(live35(d,'radio')&&far('radio')<80)return landed35(d)?'구조 보급까지 '+far('radio')+' m':'보급품이 내려옵니다 · '+far('radio')+' m 앞'
 return ''
}
export function settleScenes35(d){for(const e of d.foes){if(e.herd35!==undefined&&!live35(d,'herd'))delete e.herd35;if(e.door35&&!live35(d,'help'))delete e.door35}}
export function validScenes35(d){
 const a=d.road33,l=a.scenes35,w=d.search35,num=n=>Number.isFinite(n)&&n>=0&&n<=d.clock
 if(!d.foes.every(e=>(e.herd35===undefined||a.map==='yeosu'&&Number.isInteger(e.herd35)&&e.herd35>=0&&e.herd35<5)&&(e.door35===undefined||a.map==='yeosu'&&e.door35===true)))return false
 if(w?.scene!==undefined&&!(Object.hasOwn(scenes35,w.scene)&&num(w.at)&&l?.[w.scene]))return false
 if(a.sky35!==undefined&&(a.map!=='yeosu'||typeof a.sky35!=='boolean'))return false
 if(l===undefined)return true
 return a.map==='yeosu'&&!!l&&typeof l==='object'&&Object.entries(l).every(([k,q])=>Object.hasOwn(scenes35,k)&&q&&num(q.at)&&(q.end===undefined||num(q.end)&&q.end>=q.at)&&(q.done===undefined||q.done===true)&&(k==='herd'?Number.isInteger(q.all)&&q.all>0&&q.all<6&&Number.isInteger(q.fell)&&q.fell>=0&&q.fell<=q.all:q.all===undefined&&q.fell===undefined))
}
