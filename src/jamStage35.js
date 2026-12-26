import {T} from './art.js'
import {Pen35} from './pen35.js'
import {surface35} from './batching.js'
import {stamp} from './town35.js'
import {drawProp35} from './props35.js'
import {height35,grade35} from './street35.js'
import {jams35,cleared35Jam,shove35Need} from './jam35.js'
// 차가 막히는 네 자리의 모습. 규칙과 자리는 jam35.js가 정하고 여기서는 그리기만 한다.
// 자리마다 붙박이 하나와 움직이는 것 하나뿐이라 그리기 수가 거의 늘지 않는다.
const {clamp,lerp,smoothstep}=T.MathUtils
const ink=0x252b2d,steel=0x6c7678,red=0xb03a26,white=0xe6e2d2,yellow=0xd9a02f
const reach=190
// 지금 자리 기준으로 x는 오른쪽, z는 뒤쪽이다. pen35.js
// 차단기 기둥. 위에 붉은 등이 있다.
function post(p){
 p.box(0x74787a,0,.09,0,.7,.18,.8);p.box(yellow,0,.82,0,.5,1.3,.56);for(const y of [.38,.82,1.26])p.box(ink,0,y,0,.515,.2,.575)
 p.box(ink,0,1.52,0,.56,.1,.62);p.tube(0x3a1512,0,1.66,0,.1,.09,.2,8)
}
// 다가오는 쪽을 보는 손잡이 바퀴가 달린 권양기.
function crank(p){
 p.box(0x9b9a92,0,.16,0,.94,.32,.86,'rock',2);p.box(yellow,0,.72,-.02,.8,.84,.64);p.box(ink,0,1.17,-.02,.86,.08,.7);for(const x of [-.3,0,.3])p.box(ink,x,.4,.305,.16,.14,.03)
 for(let i=0;i<10;i++){const a=i*Math.PI/5;p.box(red,Math.cos(a)*.29,.78+Math.sin(a)*.29,.42,.19,.19,.06)}
 p.box(steel,0,.78,.41,.54,.07,.05);p.box(steel,0,.78,.41,.07,.54,.05);p.box(steel,0,.78,.36,.13,.13,.14);p.box(white,.2,.98,.5,.07,.07,.2)
 p.tube(0x3a2a12,-.3,1.27,-.1,.07,.07,.14,8)
}
// 접히지 않는 긴 팔. 뿌리가 원점이고 오른쪽으로 뻗는다.
function arm(p,long){
 const n=7,w=long/n
 for(let i=0;i<n;i++){p.box(i%2?white:red,(i+.5)*w,.98,0,w,.24,.16);p.box(i%2?white:red,(i+.5)*w,.4,0,w,.08,.08)}
 for(let i=0;i<=n*2;i++)p.box(steel,Math.min(long-.03,.03+i*w/2),.66,0,.045,.56,.045)
 p.box(ink,-.36,.98,0,.72,.34,.3);p.box(steel,.0,.98,0,.22,.36,.26)
}
// 옆으로 누운 화물차. 밑바닥과 바퀴가 다가오는 쪽을 본다.
function trailer(p){
 const c=0x4d8391,rib=0x3f6d7a
 p.box(c,-.1,1.22,1.05,2.3,2.44,6.6,'metal',2)
 for(let i=0;i<11;i++){const z=-2.05+i*.62;p.box(rib,-1.26,1.22,z,.05,2.3,.16);p.box(rib,-.1,2.46,z,2.2,.05,.16)}
 for(const z of [-2.27,4.37])p.box(0x37606b,-.1,1.22,z,2.34,2.48,.1)
 p.box(ink,1.08,1.22,.9,.14,.95,6.7);for(const y of [.78,1.66])p.box(steel,1.14,y,.6,.1,.16,7.2)
 for(const z of [2.2,3.35,-3.1])for(const y of [.36,2.08]){p.box(0x1d1f20,1.12,y,z,.62,.5,.96);p.box(0x8b8d88,1.42,y,z,.05,.26,.44)}
 // 앞쪽 운전칸.
 p.box(0xb9b29c,0,1.18,-3.35,2.26,2.3,1.5);p.box(0x24353c,.25,1.18,-4.12,1.05,2,.06);p.box(ink,-.1,2.36,-3.45,1.1,.05,.95);p.box(ink,1,1.2,-3.5,.3,2.2,1.5)
 for(const y of [.35,2])p.box(0xe9e2c4,.86,y,-4.12,.24,.34,.06)
 // 뒷문에 붙은 화살판. 다가오는 차에서 가장 먼저 보인다.
 p.box(ink,-.1,1.3,4.44,2.06,1.2,.05);arrow(p,-.1,1.3,4.48)
}
// 오른쪽을 가리키는 화살. 뒤쪽(다가오는 쪽)에서 보인다.
function arrow(p,x,y,z){
 const P=(a,b)=>p.point(x+a,y+b,z),q=(a,b,c,d)=>p.face([a,b,c,d],0xffb43a,'lit')
 q(P(-.8,-.12),P(.2,-.12),P(.2,.12),P(-.8,.12));q(P(.2,-.36),P(.86,0),P(.2,.36),P(.2,.36))
}
function cargo(p,i){
 const c=[0x8f7146,0x7d6340,0x9a7d50][i%3]
 p.box(c,0,.6,0,1.18,1.2,1.18,'wood',1);for(const y of [.1,.62,1.12])p.box(0x6b5436,0,y,0,1.23,.1,1.23);for(const x of [-.55,.55])p.box(0x6b5436,x,.6,0,.1,1.2,1.23)
 // 가운데 상자에 세운 화살판. 돌아갈 쪽을 가리킨다.
 if(i===1){
  p.box(steel,0,1.36,0,.1,.4,.1);p.box(ink,0,2.02,0,2.1,.95,.08)
  arrow(p,0,2.02,.05)
 }
}
// 작은 차. 버려진 차 모형을 줄이고 눈에 띄는 색을 입힌다.
const body=new T.Color(0xaaa393),paint=new T.Color(0xc98a24)
function light(p){
 const from=p.count;stamp(p,'van0',p.ox,p.oy,p.oz,0,[0,0],[.88,.9,.73])
 for(let i=from*3;i<p.count*3;i+=3)if(Math.abs(p.color[i]-body.r)+Math.abs(p.color[i+1]-body.g)+Math.abs(p.color[i+2]-body.b)<.01)p.color.set([paint.r,paint.g,paint.b],i)
}
const pose=(o,x,z,yaw)=>{o.position.set(x,height35(x,z),z);o.rotation.set(Math.atan(grade35(x,z,yaw)),-yaw,0,'YXZ')}
export function jamStage35(scene){
 const made=jams35.map(()=>null),pen=new Pen35(4096),spin=new T.Vector3()
 const solid=geometry=>{const o=new T.Mesh(geometry,surface35());o.castShadow=o.receiveShadow=true;return o}
 function make(k){
  const q=jams35[k],root=new T.Group();pen.clear();root.name='jam-'+q.key
  for(const [i,p] of q.solid.entries()){
   const y=height35(p.x,p.z),lean=grade35(p.x,p.z,p.yaw),at=[p.x-q.x,y,p.z-q.z,p.yaw,lean]
   pen.at(...at)
   if(p.kind==='post')post(pen);else if(p.kind==='crank')crank(pen);else if(p.kind==='trailer')trailer(pen);else if(p.kind==='cargo')cargo(pen,i-1)
   else if(p.kind==='rock')drawProp35({kind:'rock',w:p.w,h:p.h,height:p.tall,seed:7},{solid:pen})
   else stamp(pen,p.kind==='bus'?'bus':'van1',...at.slice(0,3),p.yaw,[0,0],1,lean)
  }
  const still=solid(pen.geometry());still.position.set(q.x,0,q.z);root.add(still)
  let move=null
  const p=q.shut[0]
  if(p){
   pen.clear();pen.at(0,0,0)
   if(p.kind==='arm')arm(pen,p.w*2);else if(p.kind==='bus')stamp(pen,'bus',0,0,0,0);else light(pen)
   move=solid(pen.geometry());root.add(move)
  }
  scene.add(root);return {root,move}
 }
 const stop=new T.Color(0xff4a30),go=new T.Color(0x6dffb0),amber=new T.Color(0xffa63a)
 return {
  draw(d,{t,moment,cam,reduced},glow,spot,right,up){
   const own=d.road33?.map==='yeosu'&&!d.road33.inside
   for(const [k,q] of jams35.entries()){
    const far=Math.hypot(q.x-cam.position.x,q.z-cam.position.z),show=own&&far<reach
    if(!show){if(made[k])made[k].root.visible=false;continue}
    const {root,move}=made[k]??=make(k),open=cleared35Jam(d,k),go35=d.jamGo35?.k===k?moment-d.jamGo35.at:1e4;root.visible=true
    const put=(p,x,y,z,w,c,power)=>{const o=spot(p.x+x*p.c-z*p.s_,y,p.z+x*p.s_+z*p.c);glow.put(o,w,w,c,power,false,right,up);if(far<70)glow.put(o,w*.3,w*.3,c,Math.min(1,power*2),false,right,up)}
    const beat=reduced?.7:.3+.7*Math.max(0,Math.sin(t*5))
    if(q.key==='gate'){
     const a=q.shut[0],u=open?smoothstep(go35,4,46):d.search35?.jam===k?.05*Math.min(1,(moment-d.search35.at)/q.span):0
     const x=a.x-a.c*a.w,z=a.z-a.s_*a.w
     move.position.set(x,height35(x,z),z);spin.set(0,0,u*1.36);move.rotation.set(0,-a.yaw,0,'YXZ');move.position.y+=(1-Math.cos(spin.z))*.98;move.position.x+=a.c*Math.sin(spin.z)*.98;move.position.z+=a.s_*Math.sin(spin.z)*.98
     move.rotateZ(spin.z);put(q.solid[0],0,1.68,0,open?1.1:1.8,open?go:stop,open?.6:.85*beat);put(q.solid[1],-.3,1.3,-.1,open?.8:1.2,open?go:amber,open?.5:.7*beat)
    }else if(move){
     const a=q.shut[0],b=q.open[0],bus=q.key==='bus',push=!open&&d.push35?d.push35/shove35Need(d,d.cars[d.seat]||d.cars[0]):0
     const r=clamp(go35/(bus?78:44),0,1),u=open?bus?r*r*(3-2*r):1-(1-r)**2:push*.05,dx=b.x-a.x,dz=b.z-a.z
     pose(move,lerp(a.x,b.x,u),lerp(a.z,b.z,u),a.yaw+(b.yaw-a.yaw)*smoothstep(u,0,.8))
     if(push&&!reduced)move.rotation.z+=.012*Math.sin(t*40)
     // 비상등이 깜박여 멀리서도 막힌 자리를 알아본다.
     if(!open||go35<200){const p=open?b:a;if(!open)for(const e of [-1,1])for(const f of [-1,1])put(p,e*(p.w-.12),bus?1:.72,f*(p.h+.02),.75,amber,.7*beat)}
    }else{put(q.solid[2],.2,2.02,.12,1.5,amber,.42*beat);put(q.solid[0],0,1.3,4.6,1.7,amber,.42*beat)}
   }
  }
 }
}
