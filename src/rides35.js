import {specials43} from './mobility43.js'
import {pavement43} from './traffic43.js'
import {where35,at35,clearance35,asphalt35,right35,begin35,places35,portal35,rotary35,trial35,campus35,supplies35,stops35,jams35At} from './street35.js'
import {pick35} from './level35.js'
import {seedOf35,remember35,shuffle35,roll35} from './deal35.js'
// 실제 거리 길의 탈것 열한 가지. 앞쪽 다섯은 예전부터 있던 탈것이고 값도 같다.
// 길이 단위는 m, 속도는 m/s, noise는 [서 있을 때, 속도 1마다]의 소리 반경이다.
export const rides35={
 mini:{name:'경차',note:'다루기 쉽고 연료를 덜 씁니다',hum:[77,4.6,0.25],half:1.75,radius:1,top:15,power:5,dry:14.8,wet:9.1,turn:.057,answer:[.24,.24],slow:.35,fuel:.00245,noise:[6,1],shell:1,load:2},
 suv:{name:'SUV',note:'감염자의 공격에 잘 견딥니다',hum:[62,4.6,0.25],half:2.2,radius:1,top:17,power:4.1,dry:13,wet:9.74,turn:.048,answer:[.192,.168],slow:0,fuel:.00308,bump:[3,.76],noise:[6,1.48],shell:.85,load:2},
 truck:{name:'소형 화물차',note:'연료통을 다섯 개까지 싣습니다',hum:[47,4.6,0.25],half:2.3,radius:1,top:13,power:3.6,dry:10.7,wet:6.8,turn:.041,answer:[.163,.163],slow:0,fuel:.00354,bump:[3,.78],noise:[6,1.8],shell:.75,load:5},
 bike:{name:'순찰 오토바이',note:'민첩해서 좁은 틈을 지나기 좋습니다',hum:[77,4.6,0.25],half:1.22,radius:.51,top:18,power:6.4,dry:14.8,wet:9.1,turn:.057,answer:[.24,.24],base:1.17,slow:.48,fuel:.001666,noise:[6,1],shell:1.2,load:1,open:true},
 medic:{name:'구급차',note:'멈춰서 한 번 치료할 수 있습니다',hum:[62,4.6,0.25],half:2.2,radius:1,top:15,power:3.55,dry:13,wet:9.74,turn:.048,answer:[.192,.168],slow:0,fuel:.00308,bump:[3,.75],noise:[6,1.48],shell:.85,load:2,mass:1.08},
 moto:{name:'배달 오토바이',note:'좁은 틈을 지나고 배달통이 있습니다',hum:[98,6.2,0.22],half:1.22,radius:.51,top:15.5,power:5.7,dry:13.4,wet:8.4,turn:.057,answer:[.24,.22],base:1.13,slow:.52,fuel:.0014,noise:[5,.95],shell:1.3,load:2,open:true},
 taxi:{name:'택시',note:'소리가 작고 빠릅니다',hum:[196,11,0.07],half:2.08,radius:1,top:18,power:5.2,dry:13.8,wet:9.4,turn:.051,answer:[.215,.185],slow:.1,fuel:.0026,noise:[4.5,.66],shell:1,load:2,roof:1.58},
 police:{name:'경찰차',note:'사이렌으로 감염자를 유인합니다',hum:[70,5,0.25],half:2.08,radius:1,top:19,power:4.9,dry:14,wet:9.8,turn:.05,answer:[.21,.185],slow:.05,fuel:.0032,bump:[3,.78],noise:[6,1.45],shell:.7,load:2,roof:1.58},
 cycle:{name:'공영자전거',note:'조용하고 연료가 들지 않습니다',hum:[0,0,0],half:.92,radius:.36,top:7.6,power:2.7,dry:6.6,wet:4.6,turn:.06,answer:[.26,.24],base:1.1,slow:.6,fuel:0,noise:[3,.14],shell:1.4,load:0,open:true,bump:[5,.45]},
 kick:{name:'전동 킥보드',note:'소음이 적고 배터리로 달립니다',hum:[262,17,0.06],half:.62,radius:.34,top:7,power:3.4,dry:7.2,wet:4.4,turn:.066,answer:[.28,.24],base:1.1,slow:.6,fuel:.0075,noise:[3,.3],shell:1.6,load:0,open:true,bump:[6,.4],power35:true},
 bus:{name:'마을버스',note:'느리지만 가장 튼튼합니다',hum:[41,3.6,0.27],half:3.3,radius:1.15,top:11.5,power:2.4,dry:8.8,wet:6.2,turn:.031,answer:[.13,.12],slow:.25,fuel:.0046,noise:[7,1.9],shell:.4,load:5,mass:1.1,bump:[1,.92],steps:[-1,-.5,0,.5,1]}
}
for(const [kind,limit] of Object.entries(pavement43))rides35[kind].top=limit
export const catalog43={...rides35,...specials43}
const basic=['mini','suv','truck']
export const kind35=(v,i)=>v?.model34||basic[i]
export const ride35=(v,i)=>catalog43[kind35(v,i)]
// 두 바퀴 탈것은 폭이 좁아 말뚝 사이와 골목을 지나지만, 탄 사람이 그대로 맞는다.
export const slim35=v=>!!catalog43[v?.model34]?.open
// 새로 생긴 탈것과, 세워 둔 자리에 따라 바뀐 기본 차에만 쓴다.
export const added35=['mini','suv','truck','moto','taxi','police','cycle','kick','bus']

const {quay,turn,bridge,cross,bend,gate}=places35,[T0]=trial35,[P0,P1]=portal35,[,R2]=rotary35
// 구역마다 다른 탈것. 앞의 두 자리와 같은 것은 건너뛰고 다음 것을 세운다.
const zones=[
 [turn,['cycle','taxi','moto','bus']],
 [bridge[0],['kick','police','bus','moto']],
 [cross[0],['truck','cycle','taxi','mini']],
 [T0,['suv','police','bus','medic','mini']],
 [P0,['bike','truck','kick','suv']],
 [R2.s,['bus','cycle','medic','police','taxi']],
 [bend,['mini','moto','bus','truck']],
 [gate,['cycle','taxi','kick','moto']]
]
const hull=(p,q)=>(q.steps||[-1,0,1]).map(d=>({x:p.x+Math.sin(p.yaw)*(q.half-q.radius)*d,z:p.z-Math.cos(p.yaw)*(q.half-q.radius)*d}))
const busy=[...supplies35.map(q=>q.s),...stops35.map(q=>q[1])]
// 새로 정하는 자리는 길막이 앞뒤를 비운다. 예전 자리는 이미 비켜 있다.
const jammed=s=>jams35At.some(b=>Math.abs(b-s)<20)
const roomy=(p,q)=>hull(p,q).every(c=>clearance35(c.x,c.z)>q.radius+.12&&campus35(c.x,c.z)<-1)
// 세워 둔 차 옆으로 버스도 지나갈 수 있어야 한다.
const open=(p,q)=>[-1.4,-.7,0,.7,1.4].every(k=>{const d=q.half*k,u=q.radius+2.05;return clearance35(p.x+Math.sin(p.yaw)*d-Math.cos(p.yaw)*u,p.z-Math.cos(p.yaw)*d-Math.sin(p.yaw)*u)>1.9})
const beside=(s,q)=>{const edge=asphalt35(s,1);return at35(s,Math.min(edge-q.radius-.32,right35(s)-q.radius-.42))}
export const step35=148
// 새 게임의 번호(seed)가 있으면 구역 목록의 차례와 첫 자리를 바꾼다. 없으면 예전 자리다.
function line35(seed){
const list=[],used={}
for(let goal=begin35+74+Math.floor(seed&&roll35(seed,40)*9)*4;goal<gate-60;goal+=step35){
 const past=list.slice(-3).map(q=>q.kind),here=zones.find(q=>goal<q[0])
 const order=(seed?shuffle35(seed,Math.round(200+goal/step35),here[1]):here[1]).filter(k=>!past.includes(k)).sort((a,b)=>(used[a]||0)-(used[b]||0))
 let found=null
 for(let s=goal;s<goal+88&&!found;s+=4){
  if(s>P0-16&&s<P1+16||s>gate-52||busy.some(b=>Math.abs(b-s)<7)||seed&&jammed(s))continue
  for(const kind of order){const p=beside(s,rides35[kind]);if(roomy(p,rides35[kind])&&open(p,rides35[kind])){found={x:p.x,z:p.z,yaw:p.yaw,s,kind};break}}
 }
 if(found){list.push(found);used[found.kind]=(used[found.kind]||0)+1}
}
return list
}
export const stands35=line35(0)
const lines=remember35(line35)
export const standsOf35=d=>seedOf35(d)?lines(seedOf35(d)):stands35
// 새 게임에서 처음 세워 둘 세 대. 출발한 곳에서 120 m 안에 경차와 첫 자리의 탈것이 있고 둘은
// 자리를 바꾸기도 한다. 잠긴 SUV는 터미널 앞 네 자리 가운데 하나에 있다.
export function first35(d,nests){
 const seed=seedOf35(d),q=standsOf35(d)[0],pick=(kind,list,at=s=>beside(s,rides35[kind]))=>{
  const r=rides35[kind],p=list.filter(s=>busy.every(b=>Math.abs(b-s)>=7)&&!jammed(s)).map(at).filter(p=>roomy(p,r)&&open(p,r))
  return {kind,p:p.find(p=>nests.every((e,i)=>i>13||gap(e,p)>r.half+1.2)),any:p[0]||at(list[0])}
 }
 const near=shuffle35(seed,41,[72,74,76,78,80,82,84,86,88,90,92]),far=[0,3,-3,6,-6,9,-9,12,-12,14,16].map(n=>q.s+n)
 const pair=swap=>[pick('mini',swap?far:near),pick(q.kind,swap?near:far)],swap=roll35(seed,42)<.5
 // 버스처럼 긴 차가 감염자와 겹치면 둘의 자리를 맞바꾼다.
 let [a,b]=pair(swap);if(!a.p||!b.p)[a,b]=pair(!swap)
 for(const [i,{kind,p,any}] of [a,pick('suv',shuffle35(seed,43,[64,34,100,130]).map(n=>quay[1]-n),s=>at35(s,-6.6)),b].entries()){
  const v=d.cars[i],at=p||any;Object.assign(v,{x:at.x,z:at.z,yaw:at.yaw});if(kind===basic[i])delete v.model34;else v.model34=kind
 }
}

const gap=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
export const seated35=d=>d.road33?.map==='yeosu'&&d.seat>=0&&d.seat<3
// 멀리 지나온 차는 보이지 않는 앞쪽 자리에 다시 세운다. 타 본 차는 더 오래 남고,
// 짐을 실은 차는 종류가 바뀌지 않는다. 같은 종류 두 대가 함께 서지 않는다.
export function park35(d,clear){
 if(d.clock%30)return
 const p=d.cars[d.seat]||d,{s}=where35(p.x,p.z)
 for(let i=0;i<3;i++){
  const v=d.cars[i],back=s-where35(v.x,v.z).s,far=gap(v,p),kept=v.cargo||d.run24?.winch===i
  if(i===d.seat||v.siren35>d.clock||(v.used35||kept?back<340||far<240:back<90||far<120))continue
  const others=[0,1,2].filter(j=>j!==i)
  for(const q of standsOf35(d)){
   if(q.s<s+175||q.s>s+760)continue
   const kind=kept?kind35(v,i):q.kind
   if(others.some(j=>kind35(d.cars[j],j)===kind||gap(d.cars[j],q)<24)||d.foes.some(e=>gap(e,q)<3.6))continue
   const at=kind===q.kind?q:beside(q.s,catalog43[kind]),old=v.model34
   if(kind===basic[i])delete v.model34;else v.model34=kind
   if(!clear(d,i,at.x,at.z,at.yaw)){if(old)v.model34=old;else delete v.model34;continue}
   for(const k of ['used35','siren35','graze35','damage25'])delete v[k]
   if(!kept)delete v.treated34
   Object.assign(v,{x:at.x,z:at.z,yaw:at.yaw,v:0,steer:0,tilt:0,hold:false,brake:false,locked:false,flat:false,glass:false,fuel:Math.max(v.fuel,72),hp:Math.max(v.hp,78)})
   break
  }
 }
}

// 처음 탈 때 한 번, 그 차에 실린 물건을 얻는다.
export const aboard35={moto:['배달통',{can:1}],taxi:['글러브 박스',{pain:1}],police:['트렁크',{armor:1,ammo:1}],bus:['비상 상자',{med:1}]}

// 경찰차 사이렌. 켜 두고 내리면 20초 동안 감염자가 차로 몰린다.
export const siren35=600
export function wail35(d){
 const v=d.cars[d.seat]
 if(!seated35(d)||v.model34!=='police')return ''
 if(v.siren35>d.clock){delete v.siren35;return '사이렌 끔'}
 if(v.fuel<4)return '연료가 모자라 사이렌을 켤 수 없습니다.'
 v.siren35=d.clock+siren35;v.fuel=Math.max(0,v.fuel-3)
 return '사이렌 켬 · 내려서 멀어지면 감염자가 차로 몰립니다'
}
export function sirens35(d){
 for(const v of d.cars.slice(0,3)){
  if(v.siren35===undefined)continue
  if(v.siren35<=d.clock)delete v.siren35
  else if((v.siren35-d.clock)%10===0)d.sound24={x:v.x,z:v.z,radius:30,until:Math.min(v.siren35,d.clock+14),lure:true}
 }
}

// 차체에서 가장 가까운 곳까지의 거리와 그 자리.
export function flank35(v,i,p){
 const q=ride35(v,i),c=Math.cos(v.yaw),s=Math.sin(v.yaw),dx=p.x-v.x,dz=p.z-v.z
 const side=dx*c+dz*s,along=dx*s-dz*c,a=clamp(along,q.radius-q.half,q.half-q.radius)
 return {r:Math.hypot(side,along-a)-q.radius,side,along:a}
}
const grip=(v,q,h)=>({x:v.x+Math.cos(v.yaw)*h.side*(q.radius+.24)+Math.sin(v.yaw)*h.along,z:v.z+Math.sin(v.yaw)*h.side*(q.radius+.24)-Math.cos(v.yaw)*h.along})
// 우회로 탐색 중에는 같은 차체를 여러 지점에서 검사한다. 위치·방향·차종이 바뀌면 즉시 다시 만든다.
const bodies35=new WeakMap()
export function berth35(v,i,x,z){
 const q=ride35(v,i)
 let body=bodies35.get(v)
 if(!body||body.q!==q||body.x!==v.x||body.z!==v.z||body.yaw!==v.yaw){
  body={q,x:v.x,z:v.z,yaw:v.yaw,points:hull(v,q)}
  bodies35.set(v,body)
 }
 let r=1e9
 for(const p of body.points)r=Math.min(r,Math.hypot(p.x-x,p.z-z)-q.radius)
 return r
}
// 매달린 감염자를 떨어뜨린다. 빠르게 달리다 떨어지면 다시 일어나지 못한다.
export function loose35(d,ok,fast=false){
 const h=d.cling35
 if(!h)return
 delete d.cling35;d.clung35=d.clock+170
 const e=d.foes[h.by],v=d.cars[d.seat]||d.cars[h.car]
 if(!e)return
 delete e.cling35
 for(const r of [.35,.1,.7,1.1]){
  const x=e.x+Math.cos(v.yaw)*h.side*r,z=e.z+Math.sin(v.yaw)*h.side*r
  if(ok(x,z)){e.x=x;e.z=z;break}
 }
 e.hit=d.clock;e.zone='chest';e.push25=wrap(v.yaw+h.side*1.2)
 if(fast||!ok(e.x,e.z))e.down=1
 else e.stun=e.open35=d.clock+40
}
// 한 번 맞을 때 차체가 깎이는 정도, 두 바퀴 탈것에 탄 사람이 다치는 정도.
const bang35=[5,3,7],claw35=[11,6,15]
export const shake35=[26,15,34]
// 느리거나 멈춘 차는 감염자가 두드리고, 일부는 옆에 매달린다. 두 바퀴 탈것은
// 탄 사람이 맞는다. 다친 틱에는 얼마나 다쳤는지 돌려준다.
export function siege35(d,ok,easy=false){
 const i=d.seat,v=d.cars[i],q=ride35(v,i),speed=Math.abs(v.v),open=!!q.open,n=pick35([0,1,2],easy)
 // 사이렌을 듣고 온 감염자도 바로 그 차에 닿으면 두드린다.
 const loud=v.siren35>d.clock
 let blow=null
 const knock=(e,harm)=>{
  d.bang35=d.clock
  if(open||v.hp<=0)blow={e,harm:open?claw35[n]:6,how:'ride'}
  else{v.hp=Math.max(0,v.hp-Math.max(1,Math.round(harm*q.shell)));if(v.hp<70)v.glass=true}
 }
 for(const [k,e] of d.foes.entries()){
  if(e.cling35)continue
  if(e.down||e.stun>d.clock||e.hide35||e.crawl35!==undefined||e.move35){delete e.swing26;continue}
  const s=e.swing26,near=flank35(v,i,e)
  if(s){
   if(d.clock===s.at+s.delay&&near.r<.95)knock(e,bang35[n])
   if(d.clock-s.at>=s.delay+[26,46,20][n]){delete e.swing26;e.next35=d.clock+[12,30,8][n]}
   continue
  }
  if(!e.target||e.target.listen&&!loud||d.clock-(e.notice??0)<10||e.next35>d.clock||near.r>.8)continue
  const side=Math.sign(near.side)||1
  if([1,3,7].includes(k)&&!e.arm&&!d.cling35&&!(d.clung35>d.clock)&&speed>.6&&speed<7.5&&near.r<.62&&Math.abs(near.side)>q.radius*.7){
   d.cling35={by:k,car:i,side,along:near.along,at:d.clock,shake:0,pace:speed};e.cling35=true
   delete e.swing26;continue
  }
  if(speed>4.5)continue
  e.swing26={at:d.clock,angle:wrap(v.yaw-side*Math.PI/2),delay:n===1?16:12}
 }
 const h=d.cling35
 if(!h)return blow
 const e=d.foes[h.by]
 if(!e||e.down||h.car!==i){delete d.cling35;if(e)delete e.cling35;return blow}
 const p=grip(v,q,h),age=d.clock-h.at
 e.x=p.x;e.z=p.z;e.face=wrap(v.yaw-h.side*Math.PI/2);e.pace=0;e.notice=d.clock-60;e.target={x:v.x,z:v.z,until:d.clock+90}
 // 핸들을 크게 꺾거나 급히 멈추면 놓친다. 벽이나 다른 차에 스치면 바로 떨어진다.
 // 타고 있는 차는 언제나 닿아 있으므로 스친 것으로 치지 않는다.
 if(Math.abs(v.steer)*speed>2.3)h.shake++
 if(v.brake)h.shake+=Math.max(0,h.pace-speed)*7.5
 h.pace=speed
 const scrape=age>8&&speed>1.5&&(clearance35(p.x,p.z)<.12||d.cars.some((c,j)=>j<3&&j!==i&&flank35(c,j,p).r<.12))
 if(scrape||h.shake>=shake35[n]){loose35(d,ok,scrape||speed>4.5);return blow}
 if(age>14&&age%[38,56,30][n]===0)knock(e,open?0:3)
 return blow
}
// 내릴 때 문을 밀치며 가까운 감염자를 물러서게 한다.
export function shove35(d,ok){
 loose35(d,ok)
 for(const e of d.foes)if(!e.down&&gap(e,d)<1.9){e.stun=Math.max(e.stun||0,d.clock+22);e.push25=Math.atan2(e.x-d.x,d.z-e.z);e.hit=d.clock;e.zone='chest';delete e.swing26}
}
export function settleRides35(d){
 // 예전 기록에서 타고 있던 차도 이미 탄 차로 친다.
 if(seated35(d))d.cars[d.seat].used35=true
 delete d.cling35;delete d.clung35;delete d.bang35
 for(const e of d.foes)delete e.cling35
}
export function validRides35(d){
 const num=(n,l,h)=>Number.isFinite(n)&&n>=l&&n<=h,h=d.cling35,land=d.cars.slice(0,3)
 if(['clung35','bang35'].some(k=>d[k]!==undefined&&!num(d[k],0,1e10))||d.foes.some(e=>e.cling35!==undefined&&e.cling35!==true))return false
 if(d.road33?.map!=='yeosu')return [h,d.clung35,d.bang35].every(v=>v===undefined)&&d.cars.every(v=>v.used35===undefined&&v.siren35===undefined)&&d.foes.every(e=>e.cling35===undefined)
 if(d.cars.slice(3).some(v=>v.used35!==undefined||v.siren35!==undefined||v.model34!==undefined))return false
 if(h!==undefined&&!(h&&d.seat>=0&&h.car===d.seat&&Number.isInteger(h.by)&&num(h.by,0,7)&&[1,-1].includes(h.side)&&num(h.along,-4,4)&&num(h.at,0,d.clock)&&num(h.shake,0,199)&&(h.pace===undefined||num(h.pace,0,99))))return false
 return land.every((v,i)=>(v.model34===undefined||Object.hasOwn(catalog43,v.model34))&&v.cargo<=Math.max(ride35(v,i).load,v.model34?0:5)&&
  (v.used35===undefined||v.used35===true)&&(v.siren35===undefined||v.model34==='police'&&num(v.siren35,0,d.clock+siren35))&&
  (v.treated34===undefined||v.treated34===true&&(v.model34==='medic'||!!aboard35[v.model34])))
}

// ── 막힌 차 ──
// 무엇엔가 코를 박은 채 가속을 누르고 있던 시간. 저장하지 않고, 다시 움직이면 잊는다.
const noses=new WeakMap()
export function nose35(d,throttle,ok,speed){
 const n=noses.get(d)
 if(!ok&&throttle){
  const q=n?.seat===d.seat?n:{seat:d.seat,front:0,rear:0}
  if(throttle>0)q.front++;else q.rear++
  if(q!==n)noses.set(d,q)
 }else if(n&&ok&&Math.abs(speed)>1.2)noses.delete(d)
}
// 새로 타거나 길막이가 비켜나면 막혔던 것을 잊는다.
export const unstick35=d=>{noses.delete(d)}
// 1이면 앞이, 2이면 앞뒤가 모두 막혔다.
export function nosed35(d){
 const n=noses.get(d),v=d.cars[d.seat]
 if(!n||n.seat!==d.seat||v.hp<=0||v.fuel<=0&&ride35(v,d.seat).fuel!==0||n.front<40)return 0
 return n.rear<40?1:2
}
