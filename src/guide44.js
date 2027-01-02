// 안내선은 실제 보행 충돌과 같은 좌표를 쓴다. 교문, 본관, 체육관에서 회전한 축이 서로 다르다.
import {leftRecord44} from './aftermath44.js'
import {stormTask44,seconds44,noClock44,ready44,lowered44} from './storm44.js'
import {support44,baseTask44,crews44,entrance44} from './shelter44.js'
import {place35,inFrame35,at35,places35,where35,wing35,pitch35,halls35,clear35,inGym43,indoors35,gatePath35,campus35} from './street35.js'
import {roomAt35} from './rooms35.js'
import {mission44,percent44} from './weather44.js'

const wing=(a,b)=>place35(wing35,a,b),gym=(a,b)=>place35(halls35.hall.box,a,b),pitch=(a,b)=>place35(pitch35,a,b)
const dist=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
const point=(room,a,b,short,verb,goal,r=1.67)=>({room,a,b,short,verb,goal,r,...(room==='gym'?gym:room==='yard'?pitch:wing)(a,b)})
export const sites44={
 record3:point('class',3.36,-3.83,'교실 사물함','쪽지 읽기','1층 교실 뒤쪽 사물함의 쪽지 찾기'),
 record5:point('science',34.15,-3.4,'과학실 보관장','파형 읽기','2층 과학실 보관장의 파형 기록 읽기'),
 record2:point('shelter',-9.08,-5.46,'구호 교실','좌표 읽기','1층 구호 교실 물품 책상에서 좌표 확인하기'),
 depot:{room:'road',...at35(places35.gate-162,-3.45),short:'정문 밖 보급품',verb:'보급품 싣기',goal:'정문 바깥 수송 지점에서 내려 보급품 챙기기',r:3.75},
 mast:point('yard',-24,-9.5,'중계기','안테나 조절','운동장 트랙 옆 중계기 수신 복구하기',2.65),
 rally:point('yard',21.52,11.51,'시소 앞','헬기 부르기','놀이시설의 시소까지 가서 구조 요청하기',2.58),
 goal:point('yard',15.45,1.21,'골대 앞','유도등 켜기','골대 앞에서 첫 번째 유도등 켜기',2.35),
 north:point('yard',-6,-14,'트랙 옆','유도등 켜기','트랙 옆 유도등 켜기',2.35),
 west:point('yard',-27,6,'반대편 골대','유도등 켜기','반대쪽 골대 앞 유도등 켜기',2.35),
 drop:point('yard',-5,-.25,'구호 상자','상자 열기','운동장 가운데에 내려오는 구호 상자 확인하기',3.55),
 answer:point('gym',0,-4.37,'한려관 무전대','마지막 답신','한려관 중앙 무전대로 돌아가 귀항선에 답하기',2.17),
 beds:point('gym',-7,-4.58,'한려관 의자','침상 펴기','본관을 나와 한려관의 첫 의자 줄 접기',2),
 table:point('gym',0,-4.58,'가운데 의자','무전대 설치','가운데 의자를 접고 무전기 설치하기',2),
 tap:point('gym',-8.3,5.49,'급수대','물 받기','출입구 옆 급수대에서 물통 채우기',1.83),
 pantry:point('gym',7,-4.58,'마지막 의자','배식대 설치','마지막 의자 줄에 배식대 설치하기',2),
 meet:point('gym',0,-4.37,'무전대','구호 요청','가운데 무전대에서 세 팀의 연락 확인하기',2),
 medic:point('clinic',-29.7,-3.42,'보건실','붕대 챙기기','본관 보건실의 약장에서 붕대 챙기기'),
 blanket:point('shelter',-9.08,-5.46,'구호 교실','담요 챙기기','본관 구호 교실에서 마른 담요 챙기기'),
 meal:point('cafe',-43.12,-3.26,'급식실','수프 챙기기','본관 급식실 조리대에서 따뜻한 수프 챙기기'),
 ...Object.fromEntries(crews44.map((q,i)=>['crew'+i,point('gym',q.x,-1.83,q.team,q.name+' 돕기','한려관에서 '+q.team+'의 '+q.name+'에게 말 걸기',2.18)])),
 glass:point('lobby',-20.02,-1.62,'현관 유리문','유리문 살피기','본관에 들어가 유리문에 비친 불빛 조사하기'),
 fuse:point('power',-11.8,-14.32,'전기실','전지 연결','1층 전기실에서 전력을 보낼 곳 고르기'),
 screen:point('class',-3.42,-3.84,'교실 앞','녹화 보기','1층 교실 전자칠판에서 마지막 영상 살펴보기'),
 bench:point('hall1',-5.43,-8.76,'복도 벤치','벤치 열기','삼각 무늬 책장 옆 긴 벤치 아래 살피기'),
 blinds:point('library',41.26,-3.16,'도서실 창가','블라인드 걷기','계단을 올라 2층 도서실 창가 둘러보기',1.45),
 echo:point('library',41.26,-3.16,'도서실 창가','불빛 기록','유리에 비친 신호의 길이 기록하기',1.45),
 loft:point('library',42.76,-4.96,'독서 쉼터','두 칸 조사','도서실 나무 계단 아래에서 신호 맞추기',1.4),
 desk:point('studio',24.56,-2.94,'방송실','신호 보내기','2층 방송실에서 귀항선에 응답 요청하기'),
 radio:point('studio',24.56,-2.94,'방송실','답신 비교','발신 기록을 보고 진짜 답신 고르기'),
}
for(const [id,t] of Object.entries(sites44))t.id=id
const story=[['glass'],['fuse'],['screen'],['bench','blinds','echo','loft'],['desk','radio']]
export function target44(a){
 const c=mission44(a)
 if(!c)return null
 if(c.trace&&leftRecord44(a))return sites44['record'+leftRecord44(a)[0]]
 return sites44[stormTask44(c)||baseTask44(c)||story[c.step]?.[c.part]]||null
}
// 미니맵을 닫았을 때의 위치 표시는 목적지가 아니라 현재 서 있는 방을 따른다.
export function campusLabel44(d){
 if(!d.road33?.arrived||d.road33.map!=='yeosu'||d.seat>=0)return ''
 const {x,z}=d
 if(inGym43(x,z))return '한려관'
 const p=indoors35(x,z)
 if(p){
  const r=roomAt35(p[0],p[1],.25)
  if(!r)return '본관'
  return r.id==='stairs'||r.name.includes('층')?r.name:(r.floor+1)+'층 '+r.name
 }
 if(dist(d,sites44.depot)<10)return '정문 밖 수송 지점'
 const [a,b]=inFrame35(pitch35,x,z)
 if(Math.abs(a)<=pitch35.w+2&&Math.abs(b)<=pitch35.h+2)return '운동장'
 return campus35(x,z)>1?'여수한려초 교정':''
}
export function reach44(d,t){
 if(!t||d.seat>=0||d.flight43?.active)return false
 const c=mission44(d.road33)
 if(dist(d,t)>t.r+(c?.step===8&&support44(c,1)?1.85:0))return false
 if(t.room==='road')return true
 if(t.room==='gym')return !!inGym43(d.x,d.z)
 if(t.room==='yard')return !indoors35(d.x,d.z)&&!inGym43(d.x,d.z)
 const p=indoors35(d.x,d.z)
 return !!p&&roomAt35(...p,.11)?.id===t.room
}
function waiting44(c,t){
 if(t.id==='drop'&&!ready44(c))return '구호 상자 착지까지 '+Math.ceil((lowered44-c.phase)/30)+'초'
 if(t.id.startsWith('crew')){
  const {left}=entrance44(c,Number(t.id.at(-1)))
  if(left)return t.short+' 도착까지 '+left+'초'
 }
 return ''
}
export function act44(d){
 const t=target44(d.road33)
 if(!reach44(d,t))return null
 const wait=waiting44(d.road33.fourth44,t)
 return wait?['wait','',wait]:['signal44',t.verb,t.id]
}
const gate=gatePath35.road.at(9.6)
// 모서리마다 화면의 화살표가 오락가락하지 않도록 문 중앙과 계단참을 지나는 경로를 고정한다.
const hall=[[-20.025,3.55],[-20.025,-1.62],[-17.8,-5.8],[-17.8,-8.65],[-11.8,-8.65],[-5.43,-8.65],[-3,-8.65],[3,-8.65],[5.9,-8.65],[11.3,-8.65],[15.6,-8.65],[18.9,-8.65],[18.9,-2.17],[21.1,-2.17],[21.1,-8.65],[24.5,-8.65],[28.2,-8.65],[36.47,-8.65],[36.47,-5.3],[40.53,-4.77],[42.76,-4.96]]
const lanes=[
 hall.map(([x,y])=>wing(x,y)),[wing(-11.8,-8.65),wing(-11.8,-14.32)],
 [wing(-3,-8.65),wing(-3,-6.42),wing(-3.42,-3.84)], [wing(24.5,-8.65),wing(24.5,-2.94)],
 [wing(40.53,-4.77),wing(41.26,-3.16)],
 [wing(-17.8,-8.65),wing(-29.7,-8.65),wing(-29.7,-3.4)],
 [wing(-29.7,-8.65),wing(-41.5,-8.65),wing(-41.5,-6.33),wing(-43.12,-6.33),wing(-43.12,-3.29)],
 // 운동장 시설 옆에서는 8방향 키로 대각선을 조금 놓쳐도 앞쪽 통로로 다시 합류할 수 있어야 한다.
 [wing(-20.025,3.55),wing(-23.75,20.25),wing(-40,36.25),wing(-40,40.8),wing(-40,45.7),wing(-39.53,48.4),wing(-38,50.75),wing(-46,55),wing(-54,56),gate],
 [wing(-38,50.75),gym(1.45,14.45),gym(1.45,5),gym(0,-3.86)],
 [wing(-38,50.75),wing(-27.25,50.75),wing(-19.75,43),pitch(-39,-11.6),pitch(-34,-11.6),pitch(-26,-4),pitch(-27,6),pitch(13,9),pitch(21.7,11.5)],
 [pitch(-27,6),pitch(-6,-14),pitch(13,9)],
 [pitch(-26,-4),pitch(-24,-9.5),pitch(-6,-14)],
 [pitch(13,9),pitch(15.45,1.21),pitch(-5,-.25),pitch(-27,6)],
 [pitch(-5,-.25),pitch(-6,-14)],
 [wing(-11.8,-8.65),wing(-11.9,-8.65),wing(-11.9,-6.36)],
 [wing(-5.43,-8.65),wing(-5.9,-8.65),wing(-5.9,-6.36)],
 [wing(3,-8.65),wing(3,-6.36),wing(3.36,-4.91),wing(3.36,-3.83)],
 [wing(5.9,-8.65),wing(5.9,-6.36)],
 [wing(15.6,-8.65),wing(15.6,-6.36)],
 [wing(28.2,-8.65),wing(28.2,-6.52),wing(34.15,-6.52),wing(34.15,-3.4)]
]
const nodes=[]
for(const line of lanes){
 let prev
 for(const p of line){
  let n=nodes.find(q=>dist(p,q)<.01)
  if(!n)nodes.push(n={x:p.x,z:p.z,index:nodes.length,edges:[]})
  if(prev){n.edges.push(prev);prev.edges.push(n)}
  prev=n
 }
}
export const paths44=lanes
const open=(p,q,r=.41)=>{
 const l=dist(p,q),n=Math.ceil(l/.24)
 for(let i=1;i<n;i++)if(!clear35(p.x+(q.x-p.x)*i/n,p.z+(q.z-p.z)*i/n,r))return false
 return true
}
const memo=new WeakMap()
function chain(t){
 const costs=nodes.map(()=>Infinity),next=[],todo=new Set()
 for(const n of nodes){
  const l=dist(n,t)
  if(l<13&&open(n,t)){costs[n.index]=l;todo.add(n)}
 }
 while(todo.size){
  let m
  for(const q of todo)if(!m||costs[q.index]<costs[m.index])m=q
  todo.delete(m)
  for(const n of m.edges){
   const l=costs[m.index]+dist(n,m)
   if(l<costs[n.index]){costs[n.index]=l;next[n.index]=m;todo.add(n)}
  }
 }
 return {costs,next}
}
function line44(d,p,t){
 let u=memo.get(d)
 if(u?.t!==t){u={t,...chain(t)};memo.set(d,u)}
 if(u.last&&dist(p,u.last)<.38&&dist(p,u.list[0])>.49)return u.list
 const list=[]
 if(!open(p,t)){
  let m=null,best=Infinity,near=Infinity,backup
  for(const n of nodes){
   const l=dist(n,p),k=l+u.costs[n.index]
   if(l<near){near=l;backup=n}
   if(k<best&&open(p,n,.385)){best=k;m=n}
  }
  if(!m)m=backup
  while(m){
   if(dist(m,t)>.3)list.push({x:m.x,z:m.z})
   m=u.next[m.index]
  }
  while(list.length>1&&open(p,list[1],.385))list.shift()
  if(list.length&&dist(p,list[0])<.31)list.shift()
 }
 list.push({x:t.x,z:t.z})
 // 건물 축이 기울어 키보드로 멀리 있는 점만 쫓으면 옆 교실 문으로 들어가기 쉽다.
 // 긴 복도에서만 두 걸음 앞 중심선을 짚고, 방으로 꺾어 들어갈 때는 원래 문을 따른다.
 const [x,z]=inFrame35(wing35,p.x,p.z)
 if(Math.abs(z+8.65)<1.45&&x>=-42&&x<37){
  let j=0
  // 가까운 옆문의 기준점이 이미 뒤에 있을 수 있다. 같은 층의 직선 구간만 합친다.
  while(j<list.length&&Math.abs(inFrame35(wing35,list[j].x,list[j].z)[1]+8.65)<.16)j++
  if(j){
   const last=list[j-1],u=inFrame35(wing35,last.x,last.z)[0]
   const mid=Math.abs(u-x)>2.4?wing(x+1.55*Math.sign(u-x),-8.65):last
   if(open(p,mid,.374)&&open(mid,last)){
    list.splice(0,j-1)
    if(mid!==last)list.unshift(mid)
   }
  }
 }
 u.list=list;u.last={x:p.x,z:p.z}
 return list
}
const cargoLane=[gatePath35.road.at(6.2),gatePath35.road.at(2),...Array.from({length:20},(_,i)=>at35(places35.gate-8*(i+1),-.16))]
function freight(d,p,t){
 const inside=campus35(p.x,p.z)>.3
 const path=[{x:p.x,z:p.z}]
 // 교문 안쪽 안내점과 경계는 0.8m 떨어져 있다. 점을 지났으면 뒤로 안내하지 않는다.
 if(inside&&dist(p,gate)>1.8)path.push(...line44(d,p,gate))
 const {s,u}=where35(p.x,p.z),delta=places35.gate-s
 if(inside)path.push(...cargoLane)
 else if(delta<162){
  if(Math.abs(delta)<4&&u>2.8){
   if(u>7.3)path.push(cargoLane[0])
   path.push(cargoLane[1])
  }
  for(let i=2;i<cargoLane.length;i++)if((i-1)*8>delta+1.4)path.push(cargoLane[i])
 }else for(let i=delta-9;i>164;i-=9)path.push(at35(places35.gate-i,0))
 path.push({x:t.x,z:t.z})
 return path
}
export function plan44(d,way){
 const t=target44(d.road33),v=d.cars[d.seat]||d
 if(!t)return null
 const away=campus35(v.x,v.z)<.3&&way?.length
 const path=t.room==='road'?freight(d,v,t):away?[...way,{x:gate.x,z:gate.z}]:[{x:v.x,z:v.z}]
 if(t.room!=='road')path.push(...line44(d,path.at(-1),t))
 const dest=path.find((q,i)=>i&&dist(q,v)>.28)||path.at(-1)
 let remaining=0
 for(let i=1;i<path.length;i++)remaining+=dist(path[i-1],path[i])
 const a=Math.atan2(dest.x-v.x,v.z-dest.z)-v.yaw-(d.look||0),theta=Math.atan2(Math.sin(a),Math.cos(a))
 return {task:t,path,remaining,theta,arrow:'↑↗→↘↓↙←↖'[(Math.round(theta*4/Math.PI)+8)%8],inside:!!indoors35(v.x,v.z),title:t.short+' '+Math.max(1,Math.round(remaining))+' m'}
}
export function goal44(d,plan){
 const c=mission44(d.road33),n=c.step+1
 const lamp=c.cell<1620&&c.step<8?' · 전지 '+percent44(c)+'%':''
 if(c.step===8)return (noClock44(c)?'구조':seconds44(c)+'초')+' · '+c.part+'/3 · '+plan.arrow+' '+plan.title
 return n+'/10 · '+(reach44(d,plan.task)?(waiting44(c,plan.task)||plan.task.verb):plan.arrow+' '+plan.title)+lamp
}
