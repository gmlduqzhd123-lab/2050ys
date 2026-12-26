import {nooks35,post35,crash35,huts35,where35} from './street35.js'
import {arm35,beside35,rummage35} from './items35.js'
import {take35,tell35} from './needs35.js'
import {seedOf35,lair35,order35} from './deal35.js'
// 실제 거리 길에서 잠깐 들를 곳. 골목 끝의 꾸러미, 문이 열린 가게, 사고 난 구급차와
// 소방차, 검문소 보급함, 전망 쉼터다. 모두 한 번만 쓸 수 있고 1초는 30틱이다.
const gap=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
// 가게 이름과 간판은 게임에서 지어낸 것이다. 문은 길 쪽 벽 한가운데에 있다.
// 건물 번호, 이름, 벽 가운데 x, z, 길 쪽 방향, 얻는 것.
export const fronts35=[
 [103,'등대 낚시',-177.55,-1000,-.054,.999,{lure:1,flash:1}],
 [267,'초롱 약국',-425.75,-1036.65,.999,.044,{med:2,aid:1}],
 [334,'새길 전자',-401.8,-1168.1,-1,-.023,{cell:1,scope:1}],
 [527,'푸짐 국밥',-658.25,-1405.25,.133,-.991,{food:1,can:1}],
 [752,'언덕 카센터',-1041.45,-1431.9,-.019,1,{repair:1,tools:1,fuel:1}],
 [800,'고개 슈퍼',-1131.55,-1445.9,-.389,.921,{can:1,water:1}],
 [884,'새벽 철물',-1383.4,-1550.45,-.1,.995,{fire:1,tools:1}],
 [1063,'늘봄 약국',-2745.2,-2285.55,.818,-.575,{med:1,aid:1}],
 [1097,'포근 소아과',-2835.35,-2421.6,.819,-.573,{med:1,aid:1,pain:1}],
 [1145,'동네 김밥',-2954.7,-2598.6,.842,-.54,{food:1,water:1}]
].map(([house,name,x,z,nx,nz,goods])=>({house,name,x,z,nx,nz,goods,kind:'front',s:where35(x+nx,z+nz).s,yaw:Math.atan2(nx,-nz)}))
const small=[{ammo:1,water:1},{can:1},{ammo:2},{med:1},{cell:1,water:1},{pain:1,can:1},{armor:1,ammo:1},{fire:1},{ammo:1,smoke:1},{aid:1},{armor:1},{med:1},{ammo:2},{food:1}]
// 저장한 기록이 이 차례의 번호를 쓰므로 새 자리는 맨 뒤에 더한다.
export const spots35=[
 ...nooks35.map((q,i)=>({kind:'nook',name:'골목 꾸러미',x:q.x,z:q.z,s:q.s,yaw:q.yaw,goods:small[i],lair:q.lair})),
 ...fronts35,
 {kind:'post',name:'검문소 보급함',x:post35.box.x,z:post35.box.z,s:post35.s,yaw:post35.box.yaw,goods:{armor:1,ammo:2,smoke:1}},
 ...crash35.map((q,i)=>({kind:'wreck',name:['구급차','소방차'][i],x:q.x,z:q.z,w:q.w,h:q.h,height:q.height,s:q.at,yaw:q.yaw,goods:[{aid:1,med:1},{tools:1}][i],arm:i?4:undefined})),
 ...huts35.map(q=>({kind:'hut',name:'전망 쉼터',x:q.x,z:q.z,s:q.s,yaw:q.yaw,side:q.side}))
]
const span={nook:18,front:42,post:24,wreck:30,hut:75}
export const spotSpan35=(d,q)=>q.kind==='front'||q.kind==='wreck'?Math.round(span[q.kind]*rummage35(d)/24):span[q.kind]
const reach=q=>q.kind==='front'?1.75:q.kind==='hut'?1.5:1.35
const label={nook:'꾸러미 열기',post:'검문소 보급함 열기',hut:'쉼터에서 쉬기'}
export const spotLabel35=q=>label[q.kind]||q.name+' 뒤지기'
// 새 게임마다 골목 꾸러미끼리 내용이 자리를 바꾼다. 가게와 차, 검문소의 물건은 그대로다.
export const goods35=(d,i)=>{const n=seedOf35(d);return spots35[n&&i<nooks35.length?order35(n,30,i,nooks35.length):i].goods}
export const spotOpen35=(d,i)=>!d.road33.spots35?.includes(i)
// 다친 데가 없으면 쉬지 않는다.
const wanted=(d,q)=>q.kind!=='hut'||(d.run24?.health??100)<100
export function spot35(d){
 if(d.road33?.map!=='yeosu'||d.seat>=0||d.road33.arrived)return -1
 let best=-1,near=1e9
 for(let i=0;i<spots35.length;i++){
  const q=spots35[i];if(Math.abs(q.x-d.x)+Math.abs(q.z-d.z)>9||!spotOpen35(d,i)||!wanted(d,q))continue
  const r=q.w?beside35(d,q)-1.05:gap(d,q)-reach(q)
  if(r<0&&r<near){near=r;best=i}
 }
 return best
}
export const resting35=d=>!!d.search35?.spot&&spots35[d.search35.i].kind==='hut'
export function probe35(d,i){
 if(d.search35||i<0||i!==spot35(d))return ''
 const q=spots35[i];d.search35={i,at:d.clock,spot:true}
 if(q.kind!=='hut')d.reach24={x:q.x,z:q.z,start:d.clock}
 // 닫힌 문을 들추고 차 문을 여는 소리는 가까운 감염자가 듣는다.
 if(span[q.kind]!==spotSpan35(d,q))return q.name+' 조용히 뒤지는 중'
 if((q.kind==='front'||q.kind==='wreck')&&!(d.sound24?.lure&&d.sound24.until>d.clock))d.sound24={x:q.x,z:q.z,until:d.clock+40,radius:12}
 return q.kind==='hut'?'잠시 쉬는 중':q.kind==='front'||q.kind==='wreck'?q.name+' 뒤지는 중 · 소리가 납니다':q.kind==='post'?'보급함을 여는 중':'꾸러미를 푸는 중'
}
export function spotTick35(d,moved){
 const w=d.search35
 if(!w?.spot)return ''
 if(moved||d.seat>=0||d.held35||d.run24?.hurt>=d.clock+30||d.air29||d.jump25||d.road33.evade||spot35(d)!==w.i){delete d.search35;return ''}
 const q=spots35[w.i]
 if(d.clock-w.at<spotSpan35(d,q))return ''
 delete d.search35
 const used=()=>{(d.road33.spots35??=[]).push(w.i);d.found35=d.clock}
 if(q.kind==='hut'){
  used()
  const a=d.run24,was=a.health;a.health=Math.min(100,was+30);if(d.stamina25!==undefined)d.stamina25=100
  return '숨을 돌렸습니다 · 체력 '+a.health
 }
 const got=take35(d,goods35(d,w.i),q.arm===undefined?null:()=>arm35(d,q.arm))
 used()
 // 가방에 다 들어가지 않은 것은 구호품이 된다.
 return q.name+' · '+(tell35(got)||'빈손으로 나왔습니다')
}
// 수거함 뒤에 숨은 감염자. 큰길에서 골목 어귀에 이르기 전에 자리를 잡는다.
export function trap35(d,p,s,walkable){
 const a=d.road33,seed=seedOf35(d)
 for(let i=0;i<nooks35.length;i++){
  const q=lair35(seed,i,spots35[i].lair)
  if(!q||Math.abs(q.s-s)>70||a.traps35?.includes(i)||!spotOpen35(d,i))continue
  const far=gap(q,p)
  if(far<30||far>75||!walkable(d,q.x,q.z)||d.foes.some(e=>gap(e,q)<2))continue
  return {i,q}
 }
}
export const validSpots35=(a,w,clock)=>['spots35','traps35'].every(k=>a[k]===undefined||a.map==='yeosu'&&Array.isArray(a[k])&&new Set(a[k]).size===a[k].length&&a[k].every(i=>Number.isInteger(i)&&i>=0&&i<spots35.length))&&
 (w?.spot===undefined||a.map==='yeosu'&&w.spot===true&&Number.isInteger(w.i)&&w.i>=0&&w.i<spots35.length&&w.at>=0&&w.at<=clock)
