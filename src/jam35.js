import {at35,where35,gap35,clearance35,rotary35,jams35At,easing35} from './street35.js'
import {ride35,slim35,flank35} from './rides35.js'
import {pull35} from './scenes35.js'
import {nests35} from './route35.js'
// 차가 그대로 지나갈 수 없는 네 자리. 길 모양은 그대로 두고, 치우면 사라지는 것만 여기서 정한다.
// 걷는 사람과 두 바퀴 탈것은 언제나 옆 틈으로 지나간다. 1초는 30틱이다.
const gap=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
// 조각 하나. s는 길 거리, u는 오른쪽, turn은 길 방향에서 돌린 각, w와 h는 반폭과 반길이다.
const part=(kind,s,u,turn,w,h,tall,more)=>{const p=at35(s,u),yaw=p.yaw+turn;return {kind,x:p.x,z:p.z,s,u,yaw,c:Math.cos(yaw),s_:Math.sin(yaw),w,h,tall,...more}}
const rect=q=>({x:q.x,z:q.z,w:q.w,h:q.h,c:q.c,s:q.s_})
const [G,L,B,Q]=jams35At
const spot=(s,u)=>{const p=at35(s,u);return {x:p.x,z:p.z,s,yaw:p.yaw}}
// 화물차가 막은 쪽의 맞은편. 로터리 가운데 섬을 돌아가는 길이다.
const R=rotary35[0],angle=p=>Math.atan2(p.z-R.z,p.x-R.x),ring=(a,r=R.ring)=>({x:R.x+Math.cos(a)*r,z:R.z+Math.sin(a)*r}),away=angle(at35(L,1.6))+Math.PI
// solid는 늘 남는 것, shut은 치우기 전, open은 치운 뒤의 자리다. crowd는 먼저 와 있는 감염자.
export const jams35=[
 {key:'gate',name:'차단기',s:G,act:'차단기 열기',span:90,at:spot(G-.8,2.5),
  solid:[part('post',G,-3.62,0,.3,.36,1.5),part('crank',G,2.86,0,.46,.42,1.2)],
  shut:[part('arm',G,-1.25,0,2.08,.1,1.15)],open:[],
  foot:[[-5,1.2],[0,1.6],[4,1.3]],lane:[[-7,0],[0,0],[6,0]],
  crowd:[spot(G+6.5,-1.7),spot(G+9.5,1.9),spot(G+13,-2.1)]},
 {key:'lorry',name:'넘어진 화물차',s:L,
  solid:[part('trailer',L-2.55,-3.45,.48,1.25,4.4,2.9),part('cargo',L+.2,1.62,.3,.62,.62,1.25),part('cargo',L+.9,3.12,-.2,.62,.62,1.25),part('cargo',L+.1,4.6,.12,.62,.62,1.25),part('cargo',L+.4,5.95,-.1,.62,.62,1.25)],
  shut:[],open:[],foot:[[-9,.9],[-3,.2],[.2,.05],[5,.2]],
  crowd:[-.45,.05,.5].map((a,i)=>ring(away+a,15+i%2*3))},
 {key:'bus',name:'멈춘 버스',s:B,act:'버스 브레이크 풀기',span:75,at:spot(B-1,1.3),
  solid:[part('rock',B-2.1,3.12,.4,.42,.42,.6)],
  shut:[part('bus',B+.6,-3.05,-.65,1.4,4.7,2.75)],open:[part('bus',B+11.4,-5.05,.03,1.4,4.7,2.75)],
  foot:[[-7,1.4],[-2.4,1.75],[-.5,1.5],[3,.2],[7,0]],lane:[[-7,0],[0,0],[7,-.3],[14,0]],
  crowd:[spot(B+6.2,-.4),spot(B+9.6,-1.3),spot(B+12.5,.9)]},
 {key:'queue',name:'멈춘 차들',s:Q,push:true,
  solid:[part('bus',Q+.6,7.1,1.45,1.4,4.7,2.75),part('van',Q+.4,-6.9,.12,.98,2.42,1.86)],
  shut:[part('light',Q-.2,-.85,-.65,.84,1.75,1.5)],open:[part('light',Q+6.6,-5.7,-.35,.84,1.75,1.5)],
  foot:[[-6,1.5],[-1.5,1.75],[-.4,1.55],[3,.9]],lane:[[-7,0],[1,0],[7,0]],nose:[[-7,-.7],[-1,-.8]],
  crowd:[spot(Q+8,1.5),spot(Q+9.5,-1.8),spot(Q+7,4.4)]}
]
for(const [k,q] of jams35.entries()){
 Object.assign(q,spot(q.s,1.6),{id:k})
 for(const list of ['solid','shut','open'])for(const p of q[list])p.box=rect(p)
 for(const list of ['foot','lane','nose'])q[list]=q[list]?.map(([s,u])=>{const p=at35(q.s+s,u);return {x:p.x,z:p.z,s:q.s+s}})
 q.reach=Math.max(...['solid','shut','open'].flatMap(k=>q[k]).map(p=>Math.abs(p.x-q.x)+Math.abs(p.z-q.z)+1.5*(p.w+p.h)))+3
}
export const solved35=(1<<jams35.length)-1
const on=d=>d.road33?.map==='yeosu'
const position=d=>d.cars[d.seat]||d
export const cleared35Jam=(d,k)=>!!((d.road33.jam35||0)>>k&1)
const met=(d,k)=>!!((d.road33.jam35||0)>>k+4&1)
// 지금 놓여 있는 조각들.
export function parts35(d,k){const q=jams35[k];return cleared35Jam(d,k)?q.open:q.shut}
// 가장 가까운 조각까지의 거리. 기록을 확인할 때는 없는 것으로 친다.
export function jamGap35(d,x,z){
 if(!on(d)||easing35())return 99
 let n=99
 for(let k=0;k<jams35.length;k++){
  const q=jams35[k]
  if(Math.abs(x-q.x)+Math.abs(z-q.z)>q.reach)continue
  for(const p of q.solid)n=Math.min(n,gap35(p.box,x,z))
  for(const p of parts35(d,k))n=Math.min(n,gap35(p.box,x,z))
 }
 return n
}
// 총알과 시선은 낮은 조각 위로 지나간다.
export function jamWall35(d,x,z,y=0){
 if(!on(d))return false
 for(let k=0;k<jams35.length;k++){
  const q=jams35[k]
  if(Math.abs(x-q.x)+Math.abs(z-q.z)>q.reach)continue
  for(const list of [q.solid,parts35(d,k)])for(const p of list)if(y<p.tall&&(p.kind!=='arm'||y>.8)&&gap35(p.box,x,z)<0)return p.kind==='rock'?'stone':p.kind==='cargo'?'wood':'metal'
 }
 return false
}
// 감염자를 새로 놓을 자리가 조각에 걸리는지. 치우기 전과 뒤를 모두 본다.
export function jamFree35(x,z,r=.5){return jams35.every(q=>Math.abs(x-q.x)+Math.abs(z-q.z)>q.reach||[...q.solid,...q.shut,...q.open].every(p=>gap35(p.box,x,z)>=r))}

const drives=d=>d.seat>=0&&d.seat<3&&!slim35(d.cars[d.seat])
// 근처에 세워 둔 네 바퀴 차. 걷기만 하는 사람에게는 치우라고 하지 않는다.
export const waiting35=(d,q)=>d.cars.some((v,i)=>i<3&&v.used35&&!slim35(v)&&v.hp>0&&gap(v,q)<46)
// 차를 손잡이에 바짝 대면 내린 사람이 손잡이까지 갈 틈이 없다.
const plug=(d,q)=>d.cars.some((v,i)=>i<3&&!slim35(v)&&flank35(v,i,q.at).r<(q.key==='bus'?2.4:1))
const live=d=>on(d)&&!d.road33.inside
export function jamAct35(d){
 if(!live(d)||d.seat>=0||d.search35)return null
 for(const [k,q] of jams35.entries())if(q.act&&gap(d,q.at)<1.9&&!cleared35Jam(d,k)&&waiting35(d,q))return ['jam',q.act,k,q.at]
 return null
}
const noise=(d,p,radius,span=30)=>{if(!(d.sound24?.until>d.clock&&d.sound24.radius>radius))d.sound24={x:p.x,z:p.z,until:d.clock+span,radius}}
export function useJam35(d,i){
 const [,,k,q]=jamAct35(d)||[]
 if(k===undefined||k!==i)return ''
 d.search35={jam:k,at:d.clock};d.reach24={x:q.x,z:q.z,start:d.clock}
 return {gate:'손잡이를 돌리는 중 · 소리가 멀리 퍼집니다',bus:'버스 브레이크를 푸는 중'}[jams35[k].key]
}
function clearJam(d,k){d.road33.jam35=(d.road33.jam35||0)|1<<k;d.jamGo35={k,at:d.clock}}
const done={gate:'차단기가 올라갔습니다 · 차로 돌아가세요',bus:'버스가 굴러 내려가 길이 열렸습니다',queue:'앞차를 밀어냈습니다 · 그대로 지나가세요'}
// 움직일 수 없는 차가 길막이에 붙거나 걷는 틈에 서면 지나갈 길이 없다. 그때는 막은 것이 저절로 치워진다.
const dead=(v,i)=>!(v.hp>0)||!(v.fuel>0)&&ride35(v,i).fuel>0
const wedged=(d,p,foot)=>d.cars.some((v,i)=>{
 if(i>2||Math.abs(v.v)>.42||gap(v,p)>14||!dead(v,i))return false
 const q=ride35(v,i),n=q.half-q.radius
 return [-1,-.5,0,.5,1].some(k=>gap35(p.box,v.x+Math.sin(v.yaw)*n*k,v.z-Math.cos(v.yaw)*n*k)<q.radius+1)||foot.some((a,j)=>j&&[0,.25,.5,.75,1].some(t=>flank35(v,i,{x:foot[j-1].x+(a.x-foot[j-1].x)*t,z:foot[j-1].z+(a.z-foot[j-1].z)*t}).r<.4))
})
// 길막이 곁에서 움직일 수 없는 차에서 내릴 때, 벽과 차 사이에 갇히는 자리인지 본다.
export function trapped35(d,p,walk){
 const v=d.cars[d.seat]
 if(!live(d)||!v||!dead(v,d.seat)||!jams35.some(q=>gap(v,q)<16))return false
 const seen=new Set(['0/0']),list=[[0,0]]
 while(list.length){
  const [i,j]=list.pop()
  if(i*i+j*j>130)return false
  for(const [a,b] of [[i+1,j],[i-1,j],[i,j+1],[i,j-1]]){const k=a+'/'+b;if(!seen.has(k)&&walk(p.x+a*.4,p.z+b*.4)){seen.add(k);list.push([a,b])}}
 }
 return true
}
const forced={gate:'충돌로 차단기가 열렸습니다',bus:'충돌로 버스가 굴러 내려갔습니다',queue:'충돌로 차량이 밀려났습니다'}
function giveWay(d){
 const k=jams35.findIndex((q,k)=>q.shut.length&&!cleared35Jam(d,k)&&gap(position(d),q)<24&&wedged(d,q.shut[0],q.foot))
 if(k<0)return ''
 if(d.search35?.jam===k)delete d.search35
 delete d.push35;clearJam(d,k)
 return forced[jams35[k].key]+(d.seat<0?' · 걸어서 지나가세요':' · 내려서 걸어가세요')
}
function working(d,moved){
 const w=d.search35
 if(w?.jam===undefined)return ''
 delete d.search35
 const act=jamAct35(d)
 if(moved||act?.[2]!==w.jam||d.held35||d.run24?.hurt>=d.clock+30||d.air29||d.jump25||d.road33.evade)return ''
 const q=jams35[w.jam],age=d.clock-w.at
 if(age<q.span){d.search35=w;if(age%20===1)noise(d,q.at,q.key==='gate'?38:26);return ''}
 clearJam(d,w.jam);d.found35=d.clock;noise(d,q,46,60)
 return done[q.key]
}
// 가속을 누른 채 앞에 붙어 있으면 작은 차가 밀린다. 무거운 차일수록 빨리 밀린다.
export const shove35Need=(d,v)=>({bus:32,truck:40,medic:46,suv:46})[v.model34||['mini','suv','truck'][d.seat]]||56
export function pushing35(d,k,up){
 const v=d.cars[d.seat],p=parts35(d,k)[0]
 if(!drives(d)||!(up>.3)||!p||!(v.hp>0))return false
 const q=ride35(v,d.seat),fx=Math.sin(v.yaw),fz=-Math.cos(v.yaw),half=q.half-q.radius
 // 옆 차에 먼저 닿아 멈춘 채 비스듬히 밀어도 인정한다.
 return (p.x-v.x)*fx+(p.z-v.z)*fz>0&&gap35(p.box,v.x+fx*half,v.z+fz*half)<q.radius+(Math.abs(v.v)<1?1.35:.45)
}
const words={gate:'앞에 차단기 · 세우고 내려서 열 수 있습니다',lorry:'넘어진 화물차 · 로터리 오른쪽으로 돌아가세요',bus:'버스가 길을 막고 있습니다 · 내려서 브레이크를 푸세요',queue:'앞에 멈춘 차들 · 노란 차를 밀고 지나가세요'}
const narrow={gate:'앞에 차단기 · 오른쪽 틈으로 지나갈 수 있습니다',lorry:'넘어진 화물차 · 짐 사이 틈으로 지나갈 수 있습니다',bus:'앞에 멈춘 버스 · 오른쪽 틈으로 지나갈 수 있습니다',queue:'앞에 멈춘 차들 · 가운데 틈으로 지나갈 수 있습니다'}
export function jamTick35(d,moved,ok,up=0,most=nests35.length){
 if(!live(d))return ''
 let msg=giveWay(d)||working(d,moved)
 if(d.jamGo35&&d.clock-d.jamGo35.at>90)delete d.jamGo35
 if(d.seat<0){delete d.push35;return msg}
 const p=position(d),near=jams35.findIndex((q,k)=>!cleared35Jam(d,k)&&gap(p,q)<78)
 if(near<0){delete d.push35;return msg}
 const q=jams35[near],{s}=where35(p.x,p.z)
 // 차로 다가올 때 한 번, 멀리 있던 감염자가 그 둘레에 먼저 와 있다.
 if(!d.road33.arrived&&!met(d,near)&&s>q.s-72&&s<q.s-30){
  const n=pull35(d,p,q.crowd,ok,most,(w,n,kind25)=>({x:w.x,z:w.z,face:wrap(where35(w.x,w.z).s?at35(where35(w.x,w.z).s,0).yaw+Math.PI:0),down:0,kind25}))
  if(n||s>q.s-36){d.road33.jam35=(d.road33.jam35||0)|1<<near+4;msg=msg||(drives(d)?words:narrow)[q.key]}
 }
 if(q.key==='lorry'){if(s>q.s+12)d.road33.jam35=(d.road33.jam35||0)|1<<near}
 if(q.push){
  if(pushing35(d,near,up)){
   const v=d.cars[d.seat],n=d.push35=(d.push35||0)+1
   if(n%12===1)noise(d,q,30)
   if(n>=shove35Need(d,v)){
    delete d.push35;clearJam(d,near);noise(d,q,46,60)
    v.hp=Math.max(1,v.hp-Math.max(1,Math.round(6*ride35(v,d.seat).shell)));v.damage25='front';msg=done.queue
   }
  }else if(d.push35&&--d.push35<=0)delete d.push35
 }
 return msg
}
// 한 줄 안내. 멈출 자리와 할 일을 가까울 때만 알려 준다.
export function jamHint35(d,touch=true,act='S'){
 if(!live(d))return ''
 const p=position(d)
 for(const [k,q] of jams35.entries()){
  // 화물차는 치울 수 없으므로 되돌아와도 다시 알려 준다.
  if(cleared35Jam(d,k)&&q.key!=='lorry'){if(gap(p,q)<14){if(d.seat>=0&&dead(p,d.seat))return '길이 열렸습니다 · 내려서 걸어가세요';if(d.jamGo35?.k===k&&d.seat<0&&d.cars.some((v,i)=>i<3&&v.used35&&!slim35(v)&&!dead(v,i)&&gap(v,q)<46))return '차로 돌아가 지나가세요'}continue}
  const far=gap(p,q)
  if(far>46)continue
  const {s}=where35(p.x,p.z)
  if(d.seat>=0){
   if(p.hp<=0)return ''
   if(s>q.s+3&&q.key!=='queue')continue
   if(slim35(p))return s<q.s+1&&far<34?{gate:'오른쪽 틈으로 지나가세요',lorry:'짐 사이 틈으로 지나가세요',bus:'버스 오른쪽 틈으로 지나가세요',queue:'노란 차 오른쪽 틈으로 지나가세요'}[q.key]:''
   if(q.key==='lorry')return '화물차에 막혔습니다 · 로터리 오른쪽으로 도세요'
   if(q.key==='queue')return s>q.s+3?'':d.push35?'좋습니다 · 가속을 계속 누르세요':'노란 차에 붙어 가속을 계속 누르면 밀립니다'
   const what=q.key==='gate'?'차단기':'버스'
   if(far<=16&&p.v<=.42&&plug(d,q))return '너무 바짝 댔습니다 · 차를 조금 뒤로 빼고 내리세요'
   return far>16||Math.abs(p.v)>.42?what+' 앞에 차를 세우세요':(touch?'하차를 눌러 ':act+' · ')+(q.key==='gate'?'내려서 손잡이를 돌리세요':'내려서 버스 브레이크를 푸세요')
  }
  if(q.act&&far<24&&waiting35(d,q))return d.search35?.jam===k?(q.key==='gate'?'차단기를 올리는 중 · 움직이면 멈춥니다':'브레이크를 푸는 중 · 움직이면 멈춥니다'):gap(d,q.at)<1.9?(touch?q.act+'를 누르세요':act+' · '+q.act):plug(d,q)?'차가 손잡이를 막았습니다 · 차를 조금 뒤로 빼세요':q.key==='gate'?'길 오른쪽 손잡이로 차단기를 여세요':'버스 앞문 쪽 제동 손잡이를 푸세요'
 }
 return ''
}
// 막힌 자리 앞에 세웠을 때의 하차 단추 글자.
export function jamExit35(d){
 if(!live(d)||!drives(d))return ''
 const v=d.cars[d.seat],q=jams35.find((q,k)=>q.act&&!cleared35Jam(d,k)&&gap(v,q)<17)
 return q&&where35(v.x,v.z).s<q.s+3&&!plug(d,q)?q.key==='gate'?'내려서 차단기 열기':'내려서 버스 치우기':''
}
// 안내 줄은 조각 사이의 트인 자리를 지난다. 보이는 가장 먼 점부터 이어 가고, 안 보이면 앞으로 물러난다.
function through35(d,s,path){
 const p=path[0],drive=drives(d),r=drive?1.02:d.seat>=0?.54:.4
 // 틈에 고장 난 차가 서 있으면 걷는 길을 트인 쪽으로 돌린다.
 const stuck=drive?[]:d.cars.flatMap((v,i)=>i<3&&i!==d.seat&&dead(v,i)?[[v,i]]:[])
 const open=(x,z)=>Math.min(clearance35(x,z),jamGap35(d,x,z))>=r&&stuck.every(([v,i])=>flank35(v,i,{x,z}).r>=r)
 // 고장 난 차를 피해 갈 곳이 안 보이면 그 차는 없는 셈 치고 앞을 가리킨다. 뒤로 돌려보내지 않는다.
 const wall=(x,z)=>Math.min(clearance35(x,z),jamGap35(d,x,z))>=r
 const free=(q,ok=open)=>{const n=Math.ceil(gap(p,q)/.35);for(let i=1;i<=n;i++)if(!ok(p.x+(q.x-p.x)*i/n,p.z+(q.z-p.z)*i/n))return false;return true}
 // 그 차와 길막이를 모두 비켜 곧게 지나가는 줄 가운데 지금 선 자리에서 가장 가까운 것.
 const round=q=>{
  const {u}=where35(p.x,p.z),row=u=>[-11,-6,0,3.5,7].map(k=>{const t=at35(q.s+k,u);return {x:t.x,z:t.z,s:q.s+k}})
  const us=[-4.4,-3.6,-2.8,-2,-1.2,-.4,.4,1.2,2,2.8,3.6].filter(u=>{for(let k=-11;k<=7;k+=.35){const t=at35(q.s+k,u);if(!open(t.x,t.z))return false}return true})
  return us.length?row(us.sort((a,b)=>Math.abs(a-u)-Math.abs(b-u))[0]):q.foot
 }
 for(const [k,q] of jams35.entries()){
  if(s<q.s-60||s>q.s+14)continue
  const list=!drive?cleared35Jam(d,k)&&stuck.some(([v])=>gap(v,q)<9)?round(q):q.foot:cleared35Jam(d,k)?q.lane:q.nose
  if(!list||s>=list.at(-1).s)continue
  const at=path.slice(1).map(q=>where35(q.x,q.z).s),before=path.slice(1).filter((q,i)=>at[i]<list[0].s-2),after=path.slice(1).filter((q,i)=>at[i]>list.at(-1).s+2)
  if(!after.length)continue
  let i=0;if(!before.length){for(const ok of stuck.length&&list===q.foot?[open,wall]:[open])for(let j=list.length-1;j>0&&!i;j--)if((list!==q.foot||!stuck.length||ok===wall||list[j].s>s+.5)&&free(list[j],ok))i=j}
  if(!i&&s>q.s+2&&!before.length)continue
  path=[p,...before,...list.slice(i).map(({x,z})=>({x,z})),...after]
 }
 return path
}
// 네 바퀴 차의 길 안내는 화물차 앞에서 로터리 반대쪽으로 돌린다.
const enter=angle(at35(L-7,2.4)),leave=angle(at35(R.s+R.ring+7,0)),turnTo=(a,b,way)=>{const t=(b-a)*way;return way*(((t%(2*Math.PI))+2*Math.PI)%(2*Math.PI))},side=Math.sign(wrap(angle(at35(L,1.6))-enter))>0?-1:1,beyond=angle(at35(L+1.4,1.6))
export function detour35(d,s,path){
 if(!live(d))return path
 const p=path[0]
 // 화물차를 이미 지난 자리에서는 되돌리지 않는다. 로터리 안 버스는 화물차 바로 뒤에 서 있다.
 const inside=gap(p,R)<R.road+1,past=inside&&Math.abs(turnTo(angle(p),leave,-side))<Math.abs(turnTo(beyond,leave,-side))
 // 화물차 틈에 고장 난 차가 서 있으면 걷는 사람도 로터리를 돌아간다.
 const shut=d.seat<0&&d.cars.some((v,i)=>i<3&&dead(v,i)&&gap(v,jams35[1])<7)
 if(!drives(d)&&!shut||gap(p,R)>78||s>L+12||past)return through35(d,s,path)
 const from=inside?angle(p):enter,all=turnTo(from,leave,side)
 // 이미 막힌 쪽 안에 들어와 있으면 돌아 나온다.
 const out=[p];if(!inside){const w=at35(L-16,3.2);if(where35(p.x,p.z).s<L-18)out.push(...path.slice(1).filter(q=>where35(q.x,q.z).s<L-19),{x:w.x,z:w.z})}
 for(let t=inside?.5:.12;t<Math.abs(all);t+=.42)out.push(ring(from+side*t,R.ring+1))
 return [...out,...path.slice(1).filter(q=>where35(q.x,q.z).s>R.s+R.ring+7)]
}
// 길막이가 생기기 전에 그 자리에 차를 세우고 저장한 기록은, 이미 지난 만큼만 앞이나 뒤의 길 위로 옮긴다.
export function settleJams35(d,hull){
 delete d.jamGo35;delete d.push35;if(d.search35?.jam!==undefined)delete d.search35
 if(!on(d))return
 for(let i=0;i<3;i++){
  const v=d.cars[i],k=jams35.findIndex(q=>gap(v,q)<q.reach)
  if(k<0||!hull(v,i).some(p=>jamGap35(d,p.x,p.z)<p.r))continue
  const q=jams35[k],p=at35(q.s+(where35(v.x,v.z).s<q.s?-14:14),0)
  Object.assign(v,{x:p.x,z:p.z,yaw:p.yaw,v:0});if(d.seat===i)Object.assign(d,{x:p.x,z:p.z,yaw:p.yaw});if(d.high29?.id===i)delete d.high29
 }
}
export function validJams35(d){
 const a=d.road33,v=a.jam35,w=d.search35,go=d.jamGo35,num=(n,l,h)=>Number.isFinite(n)&&n>=l&&n<=h
 if(a.map!=='yeosu')return v===undefined&&go===undefined&&d.push35===undefined&&w?.jam===undefined
 return (v===undefined||Number.isInteger(v)&&v>0&&v<1<<jams35.length*2)&&
  (w?.jam===undefined||!!jams35[w.jam]?.act&&Number.isInteger(w.jam)&&num(w.at,0,d.clock)&&!cleared35Jam(d,w.jam))&&
  (go===undefined||!!go&&!!jams35[go.k]&&Number.isInteger(go.k)&&cleared35Jam(d,go.k)&&num(go.at,0,d.clock))&&
  (d.push35===undefined||Number.isInteger(d.push35)&&num(d.push35,0,60))
}
// 차단기의 톱니, 버스가 구르는 소리, 작은 차가 밀리는 소리.
export function jamSound35(d,note,v,yaw){
 if(!live(d))return
 const t=d.clock,go=d.jamGo35,w=d.search35
 const at=q=>[Math.sin(Math.atan2(q.x-v.x,v.z-q.z)-yaw),Math.max(0,1-gap(q,v)/70)]
 if(w?.jam!==undefined){const q=jams35[w.jam],age=t-w.at;if(age%8===1){note(q.key==='gate'?310+age%3*24:150,.06,.07,0,q.key==='gate'?250:92);note(0,.05,.06,.01,1500)}}
 if(d.push35&&d.push35%7===1){note(66,.24,.09,0,48);note(0,.22,.08,.02,640)}
 if(!go)return
 const q=jams35[go.k],age=t-go.at,[p,k]=at(q)
 if(k<=0)return
 if(q.key==='gate'){if(age===2||age===14||age===26)note(180+age*4,.3,.07*k,0,230+age*4,p);if(age===44){note(96,.3,.13*k,0,60,p);note(0,.12,.08*k,0,900,p)}}
 else if(q.key==='bus'){if(age===1){note(0,.5,.12*k,0,2600,p);note(120,.2,.08*k,.1,70,p)}if(age>6&&age<76&&age%12===0)note(48+age*.3,.5,.12*k,0,40,p);if(age===78){note(62,.6,.2*k,0,34,p);note(0,.3,.14*k,.02,520,p)}}
 else if(q.key==='queue'){if(age===1){note(74,.4,.14*k,0,42,p);note(0,.3,.1*k,.03,700,p)}if(age===40)note(90,.25,.1*k,0,52,p)}
}
