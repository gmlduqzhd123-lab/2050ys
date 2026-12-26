import {at35,clearance35,places35,portal35,rotary35,trial35,alleys35,nooks35} from './street35.js'
// 새 게임마다 달라지는 여정. 기록에는 번호 하나(road33.seed35)만 남기고 감염자와 사건,
// 탈것과 물건의 자리는 모두 그 번호에서 다시 셈한다. 같은 번호면 언제나 같은 여정이고,
// 번호가 없는 예전 기록은 예전 자리를 그대로 쓴다. 수와 양은 예전과 같고 자리만 섞는다.
// 여기의 셈을 바꾸면 하던 여정의 남은 자리도 함께 바뀐다.
export const seeds35=65535
export const seedOf35=d=>d.road33?.seed35||0
export const validDeal35=a=>a.seed35===undefined||a.map==='yeosu'&&Number.isInteger(a.seed35)&&a.seed35>=1&&a.seed35<=seeds35
const mix=(a,b)=>{let h=Math.imul(a^b,0x9e3779b1);h=Math.imul(h^h>>>15,0x85ebca6b);h=Math.imul(h^h>>>13,0xc2b2ae35);return (h^h>>>16)>>>0}
// 번호와 쓰임(salt), 몇 번째인지로 정해지는 0 이상 1 미만의 수. 쓰임마다 다른 salt를 쓴다.
export const roll35=(seed,salt,i=0)=>mix(mix(seed,salt),i)/4294967296
export function shuffle35(seed,salt,list){
 const out=[...list]
 for(let i=out.length-1;i>0;i--){const j=Math.floor(roll35(seed,salt,i)*(i+1)),q=out[i];out[i]=out[j];out[j]=q}
 return out
}
// 한 번 셈한 것은 기억해 둔다. 매 틱 부르므로 찾을 때는 새 객체를 만들지 않는다.
export function remember35(make){
 const kept=new Map()
 return seed=>{let v=kept.get(seed);if(v===undefined){if(kept.size>15)kept.clear();kept.set(seed,v=make(seed))}return v}
}

// ── 감염자 ──
const zones=[places35.turn,places35.bridge[0],places35.cross[1],trial35[0],portal35[1],rotary35[1].s,places35.bend]
const sides=[3.1,-2.7,.4,5.2,-4,1.8],beside=[2.4,-2.2,.6,4,-3.6,1.6,-1],shifts=[0,1.5,-1.5,3,-3,4.5,-4.5]
const face=p=>Math.atan2(Math.sin(p.yaw+Math.PI),Math.cos(p.yaw+Math.PI))
const far=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
// 처음 열네 자리(광장에서 약 350 m)는 언제나 혼자 서 있고 간격도 고르다.
export const calm35=14
// 구역마다 자리의 수는 base와 같다. 너덧 자리씩 촘촘한 구간, 보통 구간, 뜸한 구간이
// 번호마다 다른 차례로 이어지고, 셋이 모인 곳도 열 자리마다 하나씩 다른 데로 옮겨 간다.
export function scatter35(seed,base,end,free=()=>true){
 const many=base.length,weight=[]
 for(let i=0,left=0,last=1;i<many;i++){
  if(i>=calm35&&!left--){
   last=(last+1+Math.floor(roll35(seed,1,i)*2))%3;left=3+Math.floor(roll35(seed,2,i)*3)
  }
  weight.push((i<calm35?1:[.68,1,1.42][last])*(.9+.2*roll35(seed,3,i)))
 }
 const out=[]
 for(let k=0,i=0,from=base[0].s-9;k<=zones.length;k++){
  const to=zones[k]??end;let n=i,sum=0
  while(n<many&&(k===zones.length||base[n].s<to))sum+=weight[n++]
  for(let past=0;i<n;i++){
   const s=from+(to-from)*(past+weight[i]*.5)/sum,turn=Math.floor(roll35(seed,4,i)*6),off=roll35(seed,5,i)-.5;past+=weight[i]
   // 담장이나 차에 걸리면 옆으로, 그래도 안 되면 앞뒤로 조금 옮긴다.
   let found=null
   for(const wide of [off,0])for(const shift of shifts)for(let j=0;j<6&&!found;j++){
    const at=s+shift,p=at35(at,sides[(j+turn)%6]+wide)
    if(clearance35(p.x,p.z)>=.8&&free(p.x,p.z)&&at<end&&at>(out.at(-1)?.s??0)+3)found={x:p.x,z:p.z,s:at,face:face(p)}
   }
   out.push(found||base[i])
  }
  from=to
 }
 // 셋씩 모인 곳의 수도 base와 같다. 뒤의 두 자리를 앞사람 곁으로 옮기므로 그 뒤는 잠시 빈다.
 for(let g=17,n=0;g+2<many;g+=10,n++){
  const i=Math.min(many-3,g-3+Math.floor(roll35(seed,6,n)*7)),lead=out[i]
  for(const j of [1,2])for(const u of shuffle35(seed,7+n*2+j,beside)){
   const s=lead.s+1.7*j,p=at35(s,u)
   if(clearance35(p.x,p.z)<.8||!free(p.x,p.z)||far(lead,p)<1.5||far(lead,p)>6||j>1&&far(out[i+1],p)<1.5)continue
   out[i+j]={x:p.x,z:p.z,s,face:face(p)};break
  }
 }
 return out.sort((a,b)=>a.s-b.s)
}
// 감염자는 자리마다 버릇이 다르다(1과 7은 덮치고 5는 울음). 처음 여덟이 서는 차례와, 여럿이
// 한꺼번에 비었을 때 먼저 옮겨 갈 차례를 섞는다. 처음 둘은 달려들지 않는 감염자다.
const same=[0,1,2,3,4,5,6,7]
const queues=remember35(seed=>{
 const calm=shuffle35(seed,50,[0,2,3,4,6]),rest=shuffle35(seed,51,[1,5,7,...calm.slice(2)])
 return [[calm[0],calm[1],...rest],...Array.from({length:7},(_,i)=>shuffle35(seed,52+i,same))]
})
export const queue35=(seed,n)=>seed?queues(seed)[n?1+n%7:0]:same
// 자리 가까이에 세워진 차가 있을 때 둘에 한 번은 그 뒤에 숨는다. lairNear35에 넘길 수.
export const hides35=(seed,nest,k)=>seed?Math.floor(roll35(seed,60,nest)*2):nest+k

// ── 골목 매복 ──
// 수거함이 놓인 골목 가운데 다섯 곳. 첫 골목에는 숨지 않는다. 자리는 street35의 lair와 같은 셈이다.
const bins=nooks35.flatMap((q,i)=>i&&alleys35[q.alley].half>2.4?[i]:[])
const many=nooks35.filter(q=>q.lair).length
const lair=i=>{const {alley,s}=nooks35[i],q=alleys35[alley],p=q.road.at(q.to-3.5,(alley%2?1:-1)*(q.half-.9));return {x:p.x,z:p.z,s,face:face(p)}}
const traps=remember35(seed=>{const list=nooks35.map(()=>null);for(const i of shuffle35(seed,70,bins).slice(0,many))list[i]=lair(i);return list})
export const lair35=(seed,i,old)=>seed?traps(seed)[i]:old

// ── 사건 ──
// table은 {이름:[벌어질 수 있는 자리...]}이고 자리마다 길 거리 s가 있다. 여섯 가운데 하나는 언제나,
// 둘에 한 번은 하나 더 쉰다. 앞, 가운데, 뒤에 하나씩은 있고 서로 150 m 넘게 떨어진다.
export function scenery35(seed,table){
 const names=Object.keys(table),less=roll35(seed,80)<.5?1:2
 for(let t=0;t<400;t++){
  const rest=shuffle35(seed,100+t,names).slice(0,less),out={}
  for(const [n,k] of names.entries())if(!rest.includes(k))out[k]=table[k][Math.floor(roll35(seed,81+n,t)*table[k].length)]
  const at=Object.values(out).map(q=>q.s).sort((a,b)=>a-b)
  if(at.every((s,i)=>!i||s-at[i-1]>150)&&at[0]<1500&&at.some(s=>s>1500&&s<2800)&&at.at(-1)>2800)return out
 }
 const out={};for(const k of names.slice(less))out[k]=table[k][0]
 return out
}
// 경보가 울릴 수 있는 차. 맨 앞이 예전부터 있던 시장의 차다. 이 차들에는 다른 경보와 무기를 두지 않는다.
export const sirens35=[7,4,10,24,27]

// ── 물건 ──
// 무기 열둘이 놓일 상자와 차. 길을 넷으로 나눈 구간마다 하나씩 고른다. 총은 경찰 보급함에 있다.
const racks=[
 {kind:'box',at:[[3],[8],[14],[18]],slots:[12,3,10,13]},
 {kind:'box',at:[[1,4],[5,7],[10,11,13],[19,20,22]],slots:[7,4,9,14]},
 {kind:'car',at:[[0,1],[3,5,6],[8,9,11,12],[20,22,25,26]],slots:[6,8,11,5]}
]
const strong=[3,5,9,11,12,13]
// 센 무기는 앞의 셋 가운데 하나, 앞의 여섯 가운데 둘은 있고 끝까지 남는 것도 하나는 있다.
export function arms35(seed,boxes,cars){
 for(let t=0;;t++){
  const list=racks.flatMap(({kind,at,slots},g)=>{const order=shuffle35(seed,900+t*3+g,slots);return at.map((l,j)=>{const i=l[Math.floor(roll35(seed,90+g,j)*l.length)];return {kind,i,s:(kind==='box'?boxes:cars)[i].s,slot:order[j]}})}).sort((a,b)=>a.s-b.s)
  const good=(a,b)=>list.slice(a,b).filter(q=>strong.includes(q.slot)).length
  if(t<200&&!(good(0,3)>0&&good(0,6)>1&&good(8)>0))continue
  const out={box:[],car:[]};for(const q of list)out[q.kind][q.i]=q.slot
  return out
 }
}
// 뒤지면 경보가 울리는 차. 여섯 대에 하나꼴이다.
export function loud35(seed,cars,armed){
 const out=cars.map(()=>false)
 for(let i=0;i+4<cars.length;i+=6){
  const list=[];for(let j=i;j<(i+10<cars.length?i+6:cars.length);j++)if(armed[j]===undefined&&!sirens35.includes(j))list.push(j)
  if(list.length)out[list[Math.floor(roll35(seed,95,i)*list.length)]]=true
 }
 return out
}
// 내용물의 차례만 바꾼다. many개짜리 목록을 한 바퀴 돌 때마다 다시 섞는다.
const orders=new Map()
export function order35(seed,salt,i,many){
 const key=salt*100+many;let kept=orders.get(key)
 if(!kept)orders.set(key,kept=remember35(n=>Array.from({length:8},(_,r)=>shuffle35(n,salt+r,Array.from({length:many},(_,j)=>j)))))
 return kept(seed)[Math.floor(i/many)%8][i%many]
}
