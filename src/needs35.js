import {arms24,owned24} from './arsenal24.js'
import {blocks35,stops35,at35,jams35At} from './street35.js'
import {names25} from './scavenge25.js'
import {ride35} from './rides35.js'
import {pick35} from './level35.js'
// 실제 거리 길에서 가방에 담는 양과 모자란 것을 정한다. 가방에 다 들어가지 않은
// 물건은 버리지 않고 학교에 전할 구호품으로 센다. 셈은 모두 저장된 상태만 본다.
const gap=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
// 탄약 한 묶음은 총 한 자루의 탄창 하나쯤이고, 예비 탄약은 탄창 두세 개까지만 찾아 채운다.
export const rounds35={2:9,3:5,5:5,11:4,12:6,13:20,14:3}
export const full35={2:27,3:15,5:10,11:8,12:18,13:60,14:6}
// 물건마다 길에서 찾아 담는 수. 예전 기록에 이보다 많이 있으면 그대로 둔다.
export const bag35Max={med:4,food:3,lure:3,aid:2,can:3,water:3,pain:2,armor:2,tools:2,cell:2,scope:1,fire:3,flash:2,smoke:3,fuel:4,repair:4,battery:3}
export const relief35Max=300,price35=5
const guns=d=>owned24(d).filter(i=>arms24[i].cap)
const shots=(d,i)=>d.kit.clip[i]+d.kit.reserve[i]
// 다음 묶음을 받을 총. 가장 모자란 총부터 채우되 들고 있는 총을 조금 앞세운다.
function thirsty(d){
 let best=-1,low=9
 for(const i of guns(d)){
  if(full35[i]-d.kit.reserve[i]<rounds35[i]/2)continue
  const v=d.kit.reserve[i]/full35[i]-(i===d.kit.slot?.34:0)
  if(v<low){low=v;best=i}
 }
 return best
}
// 탄약을 n묶음 넣는다. 반 묶음도 있다. 넣은 총의 이름과 발 수, 들어가지 않은 묶음 수를 돌려준다.
export function load35(d,n,only=-1){
 const put=new Map();let over=0
 for(;n>0;n--){
  const i=only<0?thirsty(d):full35[only]-d.kit.reserve[only]<rounds35[only]/2?-1:only
  if(i<0){over+=Math.min(1,n);continue}
  const add=Math.min(Math.ceil(rounds35[i]*Math.min(1,n)),full35[i]-d.kit.reserve[i])
  d.kit.reserve[i]+=add;put.set(i,(put.get(i)||0)+add)
 }
 const list=[...put]
 return {over:Math.ceil(over),text:!list.length?'':list.length>1?'탄약 '+list.reduce((n,[,m])=>n+m,0)+'발':arms24[list[0][0]].name+' 탄약 '+list[0][1]}
}
const pocket=(d,key)=>key in d.items?d.items:['med','food','lure'].includes(key)?d.run24:d.field25.pack
export function save35(d,n){
 const a=d.road33,had=a.relief35||0,now=Math.min(relief35Max,had+Math.max(0,n))
 if(now>had)a.relief35=now
 return now-had
}
// 한 가지를 담고 실제로 늘어난 만큼 이름을 돌려준다. 남은 것은 구호품이 된다.
export function store35(d,key,n=1){
 if(key==='ammo'){const {over,text}=load35(d,n);save35(d,over);return text}
 const bag=pocket(d,key),had=bag[key]||0,add=Math.min(n,Math.max(0,bag35Max[key]-had))
 if(add)bag[key]=had+add
 save35(d,n-add)
 return add?(names25[key]||key)+(add>1?' '+add:''):''
}
// 여러 가지를 한꺼번에 담는다. 구호품이 된 수는 끝에 한 번만 알린다.
export function take35(d,goods,arm){
 const a=d.road33,had=a.relief35,got=arm?[arm()].filter(Boolean):[]
 for(const [key,n] of Object.entries(goods)){const text=store35(d,key,n);if(text)got.push(text)}
 const more=(a.relief35||0)-(had||0)
 if(more)got.push('구호품 '+more+(had===undefined?' · 바꿔 쓰거나 학교에 전하세요':''))
 return got
}

// 안내 한 줄에 들어가도록 앞의 것만 적는다. 구호품은 언제나 알린다.
export function tell35(got){
 const last=got.at(-1)?.startsWith('구호품')?got.at(-1):'',list=last?got.slice(0,-1):got,most=!last?3:last.length>9?1:2
 return [list.slice(0,most).join(' · ')+(list.length>most?' 등':''),last].filter(Boolean).join(' · ')
}

// ── 모자란 것 ──
const heals=d=>d.run24.med+d.run24.food+(d.field25.pack.aid||0)+(d.field25.pack.can||0)
// 가진 총이 모두 거의 비었는지, 다쳤는데 쓸 약이 없는지. 쓰러진 감염자가 떨어뜨리는 것을 정한다.
export const dry35=d=>guns(d).every(i=>shots(d,i)<=Math.max(1,Math.floor(arms24[i].cap*.6)))
export const hurt35=d=>d.run24.health<50&&!heals(d)
const cars=blocks35.filter(q=>['van','bus','ambulance','engine','patrol'].includes(q.kind)),stops=[...stops35.map(([,s])=>at35(s,1.6)),...jams35At.slice(1).map(s=>at35(s,0)),at35(jams35At[2]+11.4,-3)]
// 탄약이나 약이 다 떨어진 채 경유지를 지나면 구호소가 남겨 둔 것을 조금 챙긴다. 경유지마다 한 번뿐이다.
export function gift35(d,easy){
 const got=[]
 if(guns(d).reduce((n,i)=>n+shots(d,i),0)<=3)got.push(load35(d,pick35([1,1,.5],easy)).text)
 if(!heals(d)&&d.run24.health<pick35([60,90,50],easy))got.push(store35(d,'med'))
 const list=got.filter(Boolean)
 return list.length?'구호소 보급: '+list.join(' · '):''
}
// 구호품 상자를 내려놓고 나눌 만한 곳. 멈춘 차 안이나 차 옆, 길의 경유지다.
export function depot35(d){
 if(d.road33?.map!=='yeosu'||d.road33.arrived)return false
 if(d.seat>=0)return d.seat<3&&Math.abs(d.cars[d.seat].v)<.42
 return d.cars.slice(0,3).some((v,i)=>gap(v,d)<ride35(v,i).half+1.9)||stops.some(q=>gap(q,d)<9)||cars.some(q=>gap(q,d)<q.h+2.4)
}
// 구호품을 헐어 채울 것 하나. 급한 것부터 고른다. 다 넉넉하면 비어 있다.
export function lack35(d){
 const k=d.kit,v=d.cars[d.seat],p=d.run24,worn=d.road33.condition?.[k.slot]??100,held=arms24[k.slot].cap&&full35[k.slot]-k.reserve[k.slot]>=rounds35[k.slot]?k.slot:guns(d).filter(i=>full35[i]-k.reserve[i]>=rounds35[i]).sort((a,b)=>shots(d,a)/full35[a]-shots(d,b)/full35[b])[0]
 const room=held===undefined?0:full35[held]-k.reserve[held],ammo=room>=rounds35[held]&&['ammo',held],kit=d.items.repair<bag35Max.repair&&['repair'],med=p.med<bag35Max.med&&['med']
 return v&&v.hp<60&&!d.items.repair&&kit||p.health<60&&!heals(d)&&med||ammo&&shots(d,held)<=arms24[held].cap&&ammo||worn<=50&&!d.items.repair&&kit||!p.med&&med||ammo||med||d.items.repair<2&&kit||null
}
const share=(d,i)=>Math.min(rounds35[i]*2,full35[i]-d.kit.reserve[i])
// 가방 화면의 단추 하나. 무엇을 얼마나 받는지 미리 알려 준다.
export function offer35(d){
 const n=d.road33?.relief35||0
 if(d.road33?.map!=='yeosu'||d.road33.arrived||!n)return null
 const lack=lack35(d),i=lack?.[1]
 return {n,ok:n>=price35&&!!lack&&depot35(d),lack,gain:!lack?'':lack[0]==='ammo'?arms24[i].name+' 탄약 '+share(d,i)+'발':names25[lack[0]]+' 1개'}
}
export function trade35(d){
 const q=offer35(d)
 if(!q?.ok)return ''
 const [key,i]=q.lack
 d.road33.relief35-=price35
 if(key==='ammo')d.kit.reserve[i]+=share(d,i);else pocket(d,key)[key]++
 return '구호품 '+price35+'개를 사용해 '+q.gain+(q.gain.endsWith('발')?'을':'를')+' 채웠습니다'
}
// ── 학교에 전한 뒤 ──
export const steps35=[1,15,45,90]
export const step35=d=>d.road33?.arrived?steps35.filter(n=>(d.road33.relief35||0)>=n).length:0
const words=['','구호품은 구호소 배급 탁자에 올려 두었습니다.','가져온 구호품으로 저녁을 넉넉히 나눕니다.','구호소 배급 탁자에 구호품 상자가 쌓였습니다.','구호소 배급 탁자가 구호품 상자로 가득합니다.']
export const thanks35=d=>words[step35(d)]
export const validNeeds35=a=>a.relief35===undefined||Number.isInteger(a.relief35)&&a.relief35>=0&&a.relief35<=relief35Max
