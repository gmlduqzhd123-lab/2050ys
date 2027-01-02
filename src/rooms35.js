// 본관 안. 방의 나눔, 가구, 임무는 모두 게임을 위해 지어낸 것이고 실제 도면이 아니다.
// 계단참 영상과 제공받은 학교 사진을 참고해 교실·도서실·복도에 가구를 배치했다.
// a는 본관 긴 벽을 따라 동쪽, b는 운동장 쪽 바깥이며 단위는 m다. 긴 벽의 바깥 면이 b=0이다.
// 걷는 규칙, 높이, 그리기, 안내도가 모두 이 파일의 같은 숫자를 쓴다.
export const FLOOR35=3.3,SILL35=.06,CEIL35=2.86
const limit=(v,a,b)=>Math.max(a,Math.min(b,v))
const ease=(v,a,b)=>{const t=limit((v-a)/(b-a),0,1);return t*t*(3-2*t)}
// 바깥 창 한 칸의 폭. 방을 나누는 벽은 창 사이 기둥에 맞춘다.
export const BAY35=4.45,bays35=Array.from({length:20},(_,i)=>(i-9.5)*BAY35)
const south=-.35,north=-9.95,hall=-7.35,room=-7.15
export const entry35={a:-20.025,half:1.5}
// 계단: 서쪽 줄로 올라 유리 계단참에서 돌아 동쪽 줄로 2층에 닿는다.
export const steps35={a0:17.9,mid0:19.95,mid1:20.1,a1:22.15,b0:-7,b1:-3.4,rise:FLOOR35/2}
const R=(id,name,floor,a0,a1,b0=room,b1=south,text='')=>({id,name,floor,a0,a1,b0,b1,text})
export const rooms35=[
 R('hall1','1층 복도',0,-44.4,19.95,north,hall),
 R('lobby','중앙 현관',0,-22.15,-13.45),
 R('cafe','급식실',0,-44.4,-31.25),
 R('clinic','보건실',0,-31.05,-22.35),
 R('shelter','구호 교실',0,-13.25,-4.55),
 R('class','교실',0,-4.35,4.35),
 R('music','음악실',0,4.55,13.25),
 R('store','비품 창고',0,13.45,17.7),
 R('power','전기실',0,-13.95,-9.7,-17.25,-10.2),
 R('stairs','계단',0,17.9,22.15,-7.35,south),
 R('hall2','2층 복도',1,20.1,35.5,north,hall),
 R('studio','방송실',1,22.35,26.6),
 R('science','과학실',1,26.8,35.5),
 R('library','도서실',1,35.7,44.65,north,south)
]
export const roomOf35=id=>rooms35.find(q=>q.id===id)
// 드나드는 문. wide는 지나갈 수 있는 폭, along은 벽이 뻗은 쪽이다.
export const doors35=[
 {room:'cafe',a:-41.5,b:-7.25,wide:1.6},{room:'cafe',a:-33.2,b:-7.25,wide:1.6},{room:'clinic',a:-29.7,b:-7.25,wide:1.6},{room:'lobby',a:-17.8,b:-7.25,wide:4.4,open:true},
 {room:'shelter',a:-11.9,b:-7.25,wide:1.6},{room:'shelter',a:-5.9,b:-7.25,wide:1.6},{room:'class',a:-3,b:-7.25,wide:1.6},{room:'class',a:3,b:-7.25,wide:1.6},
 {room:'music',a:5.9,b:-7.25,wide:1.6},{room:'store',a:15.6,b:-7.25,wide:1.5},{room:'power',a:-11.8,b:-10.075,wide:1.5},
 {room:'studio',a:24.5,b:-7.25,wide:1.5},{room:'science',a:28.2,b:-7.25,wide:1.6},{room:'library',a:35.6,b:-8.65,wide:1.6,turned:true}
]
const S=steps35
// 걸을 수 있는 바닥. 문과 계단은 양쪽 방으로 1 m씩 겹쳐 몸이 걸리지 않는다.
export const floors35=[
 ...rooms35.filter(q=>q.id!=='stairs').map(q=>[q.a0,q.a1,q.b0,q.b1]),
 ...doors35.map(q=>q.turned?[q.a-1.1,q.a+1.1,q.b-q.wide/2,q.b+q.wide/2]:[q.a-q.wide/2,q.a+q.wide/2,q.b-1.1,q.b+1.1]),
 [S.a0,S.mid0,hall-1,S.b1+1],[S.mid1,S.a1,hall-1,S.b1+1],[S.a0,S.a1,S.b1,south],
 [entry35.a-entry35.half,entry35.a+entry35.half,south-1,1.2]
]
// 바닥들을 합친 모양의 테두리. 다른 바닥 안에 든 부분은 벽이 아니므로 뺀다.
const edges=floors35.flatMap(([a0,a1,b0,b1],i)=>[[a0,b0,b1,0],[a1,b0,b1,0],[b0,a0,a1,1],[b1,a0,a1,1]].flatMap(([k,from,to,flat])=>{
 let parts=[[from,to]]
 for(const [j,q] of floors35.entries()){
  const [k0,k1,t0,t1]=flat?[q[2],q[3],q[0],q[1]]:q
  if(j!==i&&k>k0+1e-6&&k<k1-1e-6)parts=parts.flatMap(([u,v])=>[[u,Math.min(v,t0)],[Math.max(u,t1),v]].filter(([u,v])=>v-u>1e-6))
 }
 return parts.map(([u,v])=>flat?[u,v,k,k]:[k,k,u,v])
}))
// 벽 안쪽이면 가장 가까운 벽이나 문설주까지의 거리, 벽 속이나 닫힌 곳이면 음수.
export function indoor35(a,b){
 if(a<-46||a>46||b>1.2||b<-18)return -99
 const gate=entry35.half-Math.abs(a-entry35.a)
 // 현관 문턱 밖에서는 양쪽 문설주 모서리만 걸린다.
 if(b>0)return gate>0?Math.hypot(gate,b):-Math.hypot(gate,0)
 let out=1e9
 for(let i=0;i<floors35.length&&out>0;i++){const q=floors35[i],x=Math.max(q[0]-a,a-q[1],0),y=Math.max(q[2]-b,b-q[3],0);out=Math.min(out,Math.hypot(x,y))}
 if(out>0)return -out
 let best=1e9
 for(let i=0;i<edges.length;i++){const q=edges[i],x=Math.max(q[0]-a,a-q[1],0),y=Math.max(q[2]-b,b-q[3],0),n=x*x+y*y;if(n<best)best=n}
 return Math.sqrt(best)
}
// 안쪽 바닥이 있는 자리. 바깥 벽을 넘어서면 마당 높이를 쓴다.
export const within35=(a,b)=>b<-.05&&a>-44.9&&a<44.95&&(b>-10.15||a>-14.1&&a<-9.5&&b>-17.4)
const flight=b=>S.rise*limit((b-S.b0)/(S.b1-S.b0),0,1)
// 1층 바닥에서 잰 높이. 1층과 2층은 위아래로 겹치는 자리가 없다.
export function floor35(a,b){
 const base=SILL35*(1-ease(b,-.4,-.05))
 if(a>S.a0-.1&&a<S.a1+.1&&b>hall+.1)return base+(a<20.025?flight(b):FLOOR35-flight(b))
 return base+(a>20.025?FLOOR35:0)
}
// 계단의 기울기. 벽 너머 다른 층을 재지 않도록 따로 구한다. b로 1 m 갈 때 오르는 높이다.
export function climb35(a,b){
 if(a<S.a0-.1||a>S.a1+.1||b<hall-.45)return 0
 const k=S.rise/(S.b1-S.b0)*ease(b,S.b0-.7,S.b0+.7)*(1-ease(b,S.b1-.7,S.b1+.7))
 return a<20.025?k:-k
}
// 바닥에서 천장까지. 계단실은 두 층이 뚫려 있다.
export function ceiling35(a,b){
 if(a>S.a0-.1&&a<S.a1+.1&&b>hall+.1)return FLOOR35+CEIL35-floor35(a,b)
 return CEIL35
}
export function roomAt35(a,b,r=0){
 for(const q of rooms35)if(a>q.a0-r&&a<q.a1+r&&b>q.b0-r&&b<q.b1+r)return q
 return null
}
// 가구. w와 h는 반폭과 반길이, tall은 높이다. ghost는 보이기만 하고 막지 않는다.
export const stuff35=[]
const put=(where,look,a,b,w,h,tall,more)=>{const q={room:where,look,a,b,w,h,tall,yaw:0,...more};stuff35.push(q);return q}
const show=(where,look,a,b,more)=>put(where,look,a,b,0,0,0,{ghost:true,...more})
{
 // 현관: 안내 책상과 신발장, 긴 의자.
 put('lobby','desk',-15.6,-1.35,.95,.36,.78,{yaw:Math.PI});put('lobby','shoes',-13.72,-4.4,.24,1.5,1.25);put('lobby','bench',-21.8,-4.4,.24,1.1,.46)
 for(const d of [-1,1])put('lobby','leaf',entry35.a+d*1.78,-.86,.03,.46,2.4)
 put('lobby','plant',-21.7,-6.75,.24,.24,1.1);put('lobby','boxes',-14.2,-6.4,.42,.42,.9,{seed:3})
 // 급식실: 배식대 안쪽이 조리대이고 긴 식탁 여섯 개가 놓였다.
 put('cafe','counter',-42.2,-3.4,.36,2,1);put('cafe','kitchen',-44.08,-3.4,.32,2.6,1.9)
 for(const a of [-39.6,-36.45,-33.3])for(const b of [-4.85,-1.75])put('cafe','table',a,b,.95,.72,.74,{seed:Math.round(a*3+b)})
 // 보건실: 침대 셋과 약장.
 for(const [i,b] of [-1.05,-2.95,-4.85].entries())put('clinic','bed',-23.4,b,1,.45,.6,{seed:i})
 put('clinic','medicine',-30.82,-3.3,.23,.95,1.85);put('clinic','desk',-28.6,-1.05,.8,.36,.78,{yaw:Math.PI,seed:1});put('clinic','sink',-26.3,-6.88,.6,.26,.9)
 // 구호 교실: 책상을 치우고 간이침대를 놓았다.
 for(const [i,a] of [-12.2,-10.3,-8.4,-6.5].entries())put('shelter','cot',a,-1.45,.4,.95,.42,{seed:i})
 put('shelter','relief',-8.9,-6.72,1.2,.36,.95);put('shelter','stack',-12.75,-4.4,.45,.9,1.5);put('shelter','boxes',-4.98,-3.7,.42,.42,1,{seed:1})
 // 교실: 전자칠판을 보고 앉는 책상 열한 개와 뒤쪽 사물함.
 for(let i=0;i<4;i++)for(let j=0;j<3;j++)if(i!==3||j!==0)put('class','pupil',-1.35+i*1.32,-5.45+j*1.8,.26,.34,.72,{seed:i*3+j})
 put('class','lockers44',4.131,-6.235,.205,.52,1.2,{late:true})
 put('class','teacher',-3.3,-1.35,.34,.6,.8);put('class','lockers',4.1,-3.2,.24,1.9,1.05)
 // 음악실: 피아노와 보면대, 장구.
 put('music','piano',9.2,-.72,.76,.33,1.2);put('music','stool',9.2,-1.5,.35,.17,.49);for(const [i,[a,b]] of [[7.2,-3.4],[8.5,-3.7],[9.9,-3.7],[11.2,-3.4],[7.2,-5],[8.5,-5.3],[9.9,-5.3],[11.2,-5]].entries())put('music','chair',a,b,.22,.22,.8,{seed:i,yaw:(9.2-a)*.12})
 put('music','cabinet',12.98,-3.4,.25,1.3,1.8);put('music','drums',5.3,-1.3,.5,.62,.6)
 // 비품 창고.
 put('store','shelf',13.72,-3.4,.25,2.3,1.95,{seed:2});put('store','shelf',17.43,-3.4,.25,2.3,1.95,{seed:5});put('store','boxes',15.6,-.95,.5,.42,1,{seed:2})
 // 전기실: 비상 발전기와 배전반.
 put('power','generator',-11.8,-15.9,1.15,.55,1.35);put('power','panel',-13.7,-13,.22,1.05,2);put('power','drum',-10.15,-16.6,.32,.32,.95);put('power','drum',-10.15,-15.85,.32,.32,.95)
 // 방송실.
 put('studio','console',24.3,-.95,1.45,.42,.95);put('studio','rack',26.35,-3.6,.24,.7,1.8);put('studio','camera',22.95,-3.1,.25,.25,1.5);put('studio','seat',24.3,-2,.24,.24,.95)
 // 과학실.
 for(const a of [30.1,32.7])for(const b of [-5.5,-3.45,-1.4])put('science','lab',a,b,.82,.44,.85,{seed:Math.round(a+b*2)})
 put('science','cabinet',35.23,-3.4,.25,1.6,1.8,{seed:1});put('science','teacher',27.7,-2.6,.34,.8,.9,{seed:1})
 // 도서실: 책장 사이로 걸을 수 있고 창가에 읽는 자리가 있다.
 for(const [i,a] of [38.5,40.4,42.3].entries())put('library','books',a,-7.35,.26,1.3,1.75,{seed:i})
 put('library','books',44.42,-7.5,.2,.6,2,{seed:7,wall:true})
 put('library','alcove44',44.04,-5.08,.59,1.79,2.72,{late:true,yaw:Math.PI/2})
 put('library','desk',37,-3.5,.36,.95,.78,{seed:2,yaw:0,side:true})
 put('library','table',38.6,-2.1,1,.72,.74,{seed:0,read:true})
 put('library','reading43',41.53,-1.29,1.71,.91,.84,{late:true})
 // 계단참 전시 공간의 창가 책상.
 put('stairs','exhibit',20.02,-.63,1.66,.24,.74)
 // 복도.
 for(const [a,look,w,h,tall] of [[-37.4,'bench',.8,.2,.46],[-27,'bench',.8,.2,.46],[8.4,'bench',.8,.2,.46],[-23.9,'water',.24,.22,1.1],[1.6,'boxes',.4,.4,.9]])put('hall1',look,a,look==='boxes'?-9.52:-9.73,w,h,tall,{yaw:0,seed:6})
 put('hall1','bench44',-42.985,-9.663,.932,.258,.61,{late:true})
 put('hall1','bench44',-5.43,-9.66,.673,.257,.61,{late:true})
 put('hall1','corner43',-7.6,-9.73,1.42,.215,1.52,{late:true})
 put('hall1','corner43',-44.18,-8.65,.214,1.28,1.52,{late:true,yaw:-Math.PI/2});put('hall2','bench',30.4,-9.73,.8,.2,.46);put('hall2','plant',22.9,-9.62,.24,.24,1.1)
}
// 임무와 수색 자리. at은 서는 곳, look은 바라보는 물건이다.
export const tasks35=[
 {id:'power',room:'power',a:-11.8,b:-15.2,verb:'비상 발전기 켜기',goal:'전기실에서 비상 발전기 켜기',short:'전기실'},
 {id:'sheet',room:'library',a:37.3,b:-3.5,verb:'구조 주파수표 챙기기',goal:'2층 도서실에서 구조 주파수표 찾기',short:'도서실'},
 {id:'cast',room:'studio',a:24.3,b:-1.3,verb:'구조 방송 보내기',goal:'2층 방송실에서 구조 방송 보내기',short:'방송실'}
]
export const finds35=[
 {id:0,room:'clinic',a:-30.6,b:-3.3,name:'보건실 약장',loot:'붕대 두 개',give:{med:2}},
 {id:1,room:'cafe',a:-43.8,b:-3.4,name:'급식실 조리대',loot:'비상식량 두 개',give:{food:2}},
 {id:2,room:'shelter',a:-8.9,b:-6.4,name:'구호 물품 책상',loot:'담요와 물 · 체력 회복',give:{health:30}},
 {id:3,room:'class',a:3.9,b:-3.2,name:'교실 사물함',loot:'비상식량 한 개',give:{food:1}},
 {id:4,room:'store',a:17.2,b:-3.4,name:'비품 창고 선반',loot:'수리 키트 한 개',give:{repair:1}},
 {id:5,room:'science',a:35,b:-3.4,name:'과학실 보관장',loot:'예비 배터리 한 개',give:{battery:1}}
]
// 방에서 복도 가운데 줄까지 나가는 점들.
const LINE=-8.65
function exit(id,a,b){
 if(id==='lobby')return [[-17.8,-6.4],[-17.8,LINE]]
 if(id==='hall1'||id==='hall2')return []
 const list=doors35.filter(q=>q.room===id),d=list.reduce((m,q)=>Math.hypot(q.a-a,q.b-b)<Math.hypot(m.a-a,m.b-b)?q:m)
 if(d.turned){
  // 창가와 다락 사이를 지난 뒤에는 열린 열람 통로를 거쳐 서가 서쪽 문으로 나선다.
  const corner=a>43&&b>-3.3?[[42.46,-2.74]]:[]
  return [...corner,...(a>37.85&&b>-6.12?[[40.53,-4.74],[36.46,-5.35]]:[]),[d.a+1,d.b],[d.a-1,d.b]]
 }
 // 급식실 안쪽에서는 식탁 사이 통로로 나온다.
 const aisle=id==='cafe'&&b>-4.6?[-43.12,-41.2,-38.02,-34.87,-31.8].reduce((m,x)=>Math.abs(x-a)<Math.abs(m-a)?x:m):null
 if(aisle)return [[aisle,Math.max(b,-3.3)],[aisle,-6.4],[d.a,-6.3],[d.a,LINE]]
 return b>-7.2?[[d.a,-6.3],[d.a,LINE]]:[[d.a,-11],[d.a,LINE]]
}
const free=(p,q)=>{
 const l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.ceil(l/.2)
 for(let i=1;i<n;i++){
  const a=p[0]+(q[0]-p[0])*i/n,b=p[1]+(q[1]-p[1])*i/n
  if(indoor35(a,b)<.38)return false
  // 벽에 붙은 가구 옆에서 나서거나 다가설 때는 조금 닿아도 된다.
  if(l*i/n>.4&&l*(n-i)/n>.4&&stuff35.some(o=>!o.ghost&&Math.hypot(Math.max(Math.abs(a-o.a)-o.w,0),Math.max(Math.abs(b-o.b)-o.h,0))<.37))return false
 }
 return true
}
// 지금 자리에서 목표까지 문과 계단을 지나는 점들. 바깥이면 현관에서 시작한다.
export function way35(a,b,to){
 const up=[[18.9,LINE],[18.9,-6.9],[18.9,-1.9],[21.1,-1.9],[21.1,-6.9],[21.1,LINE]],path=[],goal=rooms35.find(q=>q.id===to.room),here=b<0?roomAt35(a,b,.15):null
 let level=0
 if(!here)path.push([entry35.a,-1.6],...exit('lobby'))
 else if(here.id==='stairs'){
  // 계단에서는 가까운 점부터 목표 층 쪽으로 이어 간다.
  let k=a<20.025?b<-4?1:2:b<-4?4:3
  if(goal.floor){path.push(...up.slice(k));level=1}else path.push(...up.slice(0,k+1).reverse())
 }else{level=here.floor;if(here!==goal)path.push(...exit(here.id,a,b))}
 if(here!==goal){
  if(here?.id!=='stairs'&&level!==goal.floor)path.push(...(level?[...up].reverse():up))
  path.push(...exit(goal.id,to.a,to.b).reverse())
 }
 // 방송 책상 옆에서는 의자 뒤로 돌아간다.
 if(here===goal&&to.id==='cast'&&Math.abs(a-to.a)>1.3&&b>-1.75)path.push([to.a+Math.sign(a-to.a)*1.75,-2.3])
 path.push([to.a,to.b])
 // 곧장 갈 수 있는 점까지는 건너뛴다.
 if(here){let k=0;for(let i=Math.min(path.length-1,4);i>0;i--)if(free([a,b],path[i])){k=i;break}path.splice(0,k)}
 return path
}
export const empty35=()=>({v:1,power:false,sheet:false,cast:false,seen:[],taken:[]})
const ids=(list,n)=>Array.isArray(list)&&list.length<=n&&new Set(list).size===list.length&&list.every(i=>Number.isInteger(i)&&i>=0&&i<n)
export const validInside35=q=>q===undefined||!!q&&typeof q==='object'&&q.v===1&&['power','sheet','cast'].every(k=>typeof q[k]==='boolean')&&(!q.cast||q.power&&q.sheet)&&ids(q.seen,rooms35.length)&&ids(q.taken,finds35.length)
export const nextTask35=q=>tasks35.find(t=>!q?.[t.id])||null
