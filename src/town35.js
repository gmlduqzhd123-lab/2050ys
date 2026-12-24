import {T,group,mesh,box,cyl,label,flare,canvas,mat,prune} from './art.js'
import {surface35,packScenery} from './batching.js'
import {glass35,asphalt29} from './harbor29.js'
import {abandoned,barricade,supply} from './town33.js'
import {Pen35} from './pen35.js'
import {main35,side35,portal35,sidePortal35,begin35,finish35,fork35,alleys35,houses35,nearest35,left35,right35,gap35At,south35,at35,where35,field35,ground35,height35,terrain35,tunnel35,vault35,tube35,kerb35,blocks35,poles35,supplies35,grade35} from './street35.js'
// 가까운 구간만 조각으로 나눠 만들고 멀어지면 지운다. 전체 길이가 4km로
// 늘어나도 기억 공간과 그리기 수가 늘지 않게 하는 것이 목적이다.
const [P0,P1]=portal35,TILE=48,ROW=4
const clamp=(v,a,b)=>v<a?a:v>b?b:v
const ease=(v,a,b)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)}
const noise=(a,b=0)=>{const n=Math.sin(a*127.1+b*311.7)*43758.5453;return n-Math.floor(n)}
const grey=[1.02,1.12,1.2],cement=[1.05,1.12,1.12],pave=[1.0,.98,.95],white=0xd6d3c4,yellow=0xd9a035,concrete=[.72,.77,.82],ink=0x252b2d,steel=0x6c7678,green=0x4d8064
const forkSide=(()=>{const p=at35(fork35,-gap35At(fork35));side35.probe35(p.x,p.z);return side35.probe35(p.x,p.z)})()
const up=[0,1,0]
const main={at:(s,u)=>main35.at(s,u)},side={at:(s,u)=>side35.at(s,u)}
const put=(frame,s,u,dy=0,high=ground35)=>{const p=frame.at(s,u);return [p.x,high(p.x,p.z)+dy,p.z]}

function* span(a,b,step){for(let s=a;s<b-.01;s=Math.min(b,(Math.floor(s/step+1e-6)+1)*step))yield [s,Math.min(b,(Math.floor(s/step+1e-6)+1)*step)]}
// 길을 따라 놓는 바닥 조각. 왼쪽과 오른쪽 끝은 거리마다 달라질 수 있다.
function strip(pen,frame,a,b,left,right,dy,color,name='',scale=3,shade=1,lane=false){
 const l=typeof left==='function'?left:()=>left,r=typeof right==='function'?right:()=>right
 const p=put(frame,a,l(a),dy),q=put(frame,a,r(a),dy),n=put(frame,b,r(b),dy),m=put(frame,b,l(b),dy)
 pen.face([p,q,n,m],color,name,scale,[shade,shade,shade,shade],lane?[[a/7,l(a)/3],[a/7,r(a)/3],[b/7,r(b)/3],[b/7,l(b)/3]]:[[l(a)/scale,a/scale],[r(a)/scale,a/scale],[r(b)/scale,b/scale],[l(b)/scale,b/scale]],up)
}
// 도로 쪽을 보는 벽 한 칸. face가 1이면 오른쪽, -1이면 왼쪽 가장자리다.
function wall(pen,p,q,h0,h1,face,color,name='',scale=3,low=.72){
 const [a,b]=face>0?[q,p]:[p,q],ha=face>0?h1:h0,hb=face>0?h0:h1
 pen.face([a,b,[b[0],b[1]+hb,b[2]],[a[0],a[1]+ha,a[2]]],color,name,scale,[low,low,1,1])
}
function ribbon(pen,p,q,y0,y1,color,name=''){
 const a=[p[0],p[1]+y0,p[2]],b=[q[0],q[1]+y0,q[2]],c=[q[0],q[1]+y1,q[2]],d=[p[0],p[1]+y1,p[2]]
 pen.face([a,b,c,d],color,name);pen.face([b,a,d,c],color,name)
}
function wire(pen,a,b,sag=.7,r=.014,color=ink){
 let [x,y,z]=a
 for(let i=1;i<=6;i++){
  const t=i/6,u=a[0]+(b[0]-a[0])*t,v=a[1]+(b[1]-a[1])*t-Math.sin(Math.PI*t)*sag,w=a[2]+(b[2]-a[2])*t
  ribbon(pen,[x,y,z],[u,v,w],-r,r,color)
  const n=Math.hypot(u-x,w-z)||1,ex=-(w-z)/n*r,ez=(u-x)/n*r
  pen.face([[x-ex,y,z-ez],[u-ex,v,w-ez],[u+ex,v,w+ez],[x+ex,y,z+ez]],color)
  pen.face([[x+ex,y,z+ez],[u+ex,v,w+ez],[u-ex,v,w-ez],[x-ex,y,z-ez]],color)
  x=u;y=v;z=w
 }
}

// 건물 한 채의 층수와 색, 간판을 정한다. 윤곽은 실제 자료이고 나머지는 지어낸 것이다.
const names=['고개 슈퍼','솔바람 세탁','언덕 카센터','돌담 식당','새벽 철물','남도 분식','한재 이발관','별빛 미용실','고갯길 식육점','햇살 건재','오르막 다방','봄들 꽃집','바람개비 문구','아침 두부','큰길 타이어','옹기종기 만두']
const signs=['#28565c','#8c382b','#194976','#ece0bf','#324338','#d49b33','#733840','#3c5d3b']
const tints=[['wall',0xd9cdb4],['brick',[.98,.62,.47]],['wall',0xc6c9be],['wall',0xb5aa95],['brick',[.8,.52,.41]],['wall',0xe4dcc9],['wall',0xb8c4c2],['brick',[1.1,.85,.66]]]
function facade(pen,glass,q,e){
 const yaw=Math.atan2(e.v-e.z,e.u-e.x),front=e.x===q.front?.x&&e.z===q.front?.z
 // 변의 진행 방향을 오른쪽으로 두면 바깥이 앞(+z)이 된다.
 const mx=(e.x+e.u)/2,mz=(e.z+e.v)/2
 const flip=-Math.sin(yaw)*e.nx+Math.cos(yaw)*e.nz>0?yaw:yaw+Math.PI
 pen.at(mx,q.door,mz,flip);glass.at(mx,q.door,mz,flip)
 const lift=q.shop?.45:0,shop=q.shop&&front
 if(e.n>5)for(let f=1;f<q.floors;f++)pen.panel(0x8f8c82,0,f*3.05+lift-.06,.03,e.n-.1,.17)
 const count=Math.floor((e.n-.5)/2.7)
 if(shop){
  const closed=noise(q.id,11)>.6
  pen.box(ink,0,3.17,.13,e.n-.3,.92,.25)
  pen.box(0x7f7a70,0,.07,.35,e.n-.2,.16,.7,'stone',2)
  const bays=Math.max(1,Math.round((e.n-.6)/2.4)),w=(e.n-.6)/bays
  for(let j=0;j<bays;j++){
   const x=(j-(bays-1)/2)*w
   if(closed||noise(q.id,j+30)>.72){
    pen.panel(0x7b817c,x,1.36,.05,w-.1,2.62,'metal',1.3)
    for(let k=0;k<7;k++)pen.panel(0x5b615e,x,.28+k*.37,.056,w-.12,.035)
   }else{
    pen.panel(0x3f4643,x,1.36,.035,w-.04,2.68)
    pane(glass,x,1.42,.055,w-.2,2.44,Math.floor(noise(q.id,j)*4))
    pen.panel(0x3f4643,x,2.0,.06,w-.2,.05)
   }
  }
  const c=[0x7f4a3b,0x35605c,0x88734a][q.id%3]
  if(noise(q.id,14)>.35){
   const P=(a,b,d)=>pen.point(a,b,d),a=e.n/2-.2
   pen.face([P(-a,2.42,1.25),P(a,2.42,1.25),P(a,2.76,.1),P(-a,2.76,.1)],c,'cloth',1.5)
   pen.face([P(a,2.42,1.25),P(-a,2.42,1.25),P(-a,2.76,.1),P(a,2.76,.1)],c,'cloth',1.5,[.5,.5,.5,.5])
   pen.box(c,0,2.33,1.25,e.n-.4,.2,.03)
  }
 }
 for(let f=shop?1:0;f<q.floors;f++)for(let j=0;j<count;j++){
  const x=(j-(count-1)/2)*(e.n-.4)/count,y=f*3.05+lift+1.62
  if(f===0&&front&&j===Math.floor(count/2)){
   pen.panel(0x4a3f36,x,1.06,.045,1.05,2.12,'wood',1.4);pen.panel(steel,x+.36,1.05,.06,.05,.22);continue
  }
  if(noise(q.id*7+f,j+e.n)>.86)continue
  pen.panel(0xc9c7bd,x,y,.03,1.62,1.42);pane(glass,x,y,.05,1.44,1.24,Math.floor(noise(q.id+f*3,j*5)*3.4)%4)
  pen.panel(0xc9c7bd,x,y,.06,.05,1.24);pen.box(0x9c988c,x,y-.76,.08,1.74,.09,.17)
  if(front&&noise(q.id+j,f*9)>.72){pen.box(0xb4b2a6,x+.2,y-1.12,.32,.86,.56,.36);pen.panel(0x59605d,x+.2,y-1.12,.505,.44,.44)}
 }
 if(front&&e.n>5)pen.tube(0x77807d,e.n/2-.12,(q.top-q.door)/2,.09,.05,.05,q.top-q.door,5,'',false)
}
function pane(glass,x,y,z,w,h,i){
 const a=(i+.012)*.25,b=(i+.988)*.25
 glass.panel(0xffffff,x,y,z,w,h,'',1,[[a,0],[b,0],[b,1],[a,1]])
}
const flatRoof=new Map()
function house(pen,glass,q){
 const bottom=q.low-1.2,parapet=q.gable?0:.8,top=q.top+parapet
 for(const e of q.edges){
  if(e.n<.05)continue
  const a=[e.x,bottom,e.z],b=[e.u,bottom,e.v]
  // 바깥에서 볼 때 반시계 방향.
  const n=(b[2]-a[2])*e.nx-(b[0]-a[0])*e.nz,[l,r]=n>0?[b,a]:[a,b]
  const h=top-bottom,w=e.n
  pen.face([l,r,[r[0],top,r[2]],[l[0],top,l[2]]],q.color,q.name,3.4,[.55,.55,1,1],[[0,0],[w/3.4,0],[w/3.4,h/3.4],[0,h/3.4]])
  if(parapet){
   pen.face([[r[0],q.top,r[2]],[l[0],q.top,l[2]],[l[0],top,l[2]],[r[0],top,r[2]]],0x999588)
   const ix=-e.nx*.16,iz=-e.nz*.16
   pen.face([[l[0],top,l[2]],[r[0],top,r[2]],[r[0]+ix,top,r[2]+iz],[l[0]+ix,top,l[2]+iz]],0xb5b1a5,'',3,null,null,up)
  }
  if(e.n>2.4)facade(pen,glass,q,e)
 }
 if(!flatRoof.has(q.id))flatRoof.set(q.id,T.ShapeUtils.triangulateShape(q.ring.map(([x,z])=>new T.Vector2(x,-z)),[]))
 const {box}=q,c=Math.cos(box.yaw),s=Math.sin(box.yaw)
 if(q.gable){
  const long=box.w>=box.h,a=(long?box.w:box.h)+.35,b=(long?box.h:box.w)+.45,rise=Math.min(2.1,b*.52)
  pen.at(box.x,q.top,box.z,long?box.yaw:box.yaw+Math.PI/2)
  const tile=[0x35566d,0x8a4b34,0x5d5148,0x3e6459][q.id%4],P=(x,y,z)=>pen.point(x,y,z)
  for(const d of [-1,1]){
   pen.face([P(-a*d,-.18,b*d),P(a*d,-.18,b*d),P(a*d,rise,0),P(-a*d,rise,0)],tile,'roof',2.2)
   const g=[P(a*d,-.18,b*d),P(a*d,-.18,-b*d),P(a*d,rise,0)]
   pen.face([g[0],g[1],g[2],g[2]],q.color,q.name,3.4)
   pen.face([P(a*d,-.18,b*d),P(-a*d,-.18,b*d),P(-a*d,-.05,b*d),P(a*d,-.05,b*d)],0x8d897e)
  }
  pen.box(0x5a5750,0,rise+.03,0,a*2,.13,.24)
  return
 }
 const color=noise(q.id,21)>.3?[0x4b7a5c,0x557a50,0x46705f][q.id%3]:0x8c8a80
 for(const [i,j,k] of flatRoof.get(q.id)){
  const [a,b,d]=[i,j,k].map(n=>[q.ring[n][0],q.top,q.ring[n][1]])
  pen.face([a,b,d,d],color,'stone',4,null,[[a[0]/4,a[2]/4],[b[0]/4,b[2]/4],[d[0]/4,d[2]/4],[d[0]/4,d[2]/4]],up)
  pen.face([a,d,b,b],color,'stone',4,null,[[a[0]/4,a[2]/4],[d[0]/4,d[2]/4],[b[0]/4,b[2]/4],[b[0]/4,b[2]/4]],up)
 }
 if(box.w>3&&box.h>3&&q.floors>1){
  pen.at(box.x,q.top,box.z,box.yaw)
  pen.box(q.color,box.w*.38,1.25,-box.h*.2,2.5,2.5,2.9,q.name,3.4);pen.box(0x8d897e,box.w*.38,2.56,-box.h*.2,2.8,.14,3.2)
  if(noise(q.id,17)>.4)pen.tube([0xd9b43c,0x3f78a0,0xb9b8ae][q.id%3],-box.w*.35,1.02,box.h*.15,.78,.84,1.7,9,'',true)
 }
}

const leafMap=()=>canvas(256,256,g=>{
 for(let i=0;i<900;i++){
  const a=noise(i,1)*Math.PI*2,r=Math.sqrt(noise(i,2))*(.86+.12*Math.cos(a*6)),x=128+Math.sin(a)*r*120,y=128+Math.cos(a)*r*116
  g.fillStyle=['#46552f','#5f6c38','#39482c','#6b7440','#505f34','#2f3d28'][Math.floor(noise(i,3)*6)]
  g.beginPath();g.ellipse(x,y,2+noise(i,4)*8,1.4+noise(i,5)*3.4,a*7,0,Math.PI*2);g.fill()
 }
})
function tree(pen,leaf,x,y,z,h,seed){
 pen.at(x,y,z,noise(seed)*6)
 pen.tube(0x5b4c3c,0,h*.3,0,.05*h*.32,.028*h*.32,h*.62,5,'trunk',false)
 leaf.at(x,y,z,noise(seed)*6)
 const pine=noise(seed,2)>.55,n=pine?6:7
 for(let i=0;i<n;i++){
  const a=i*2.4+seed,t=i/(n-1),w=pine?h*(.64-.42*t):h*(.66-.32*Math.abs(t-.42))*(.85+.3*noise(seed,i+4)),k=pine?w*.52:w*.86
  const ox=pine?0:Math.sin(a)*h*.13*(1-t*.6),oz=pine?0:Math.cos(a)*h*.13*(1-t*.6),oy=pine?h*(.3+.64*t):h*(.4+.09*i-.02*(i%3))
  const cx=Math.cos(a)*w*.5,cz=Math.sin(a)*w*.5,tone=pine?0x8fa189:[0xd2d2b8,0xbcc9a0,0xc9bb8e][Math.floor(noise(seed,6)*3)],shade=.7+.4*t
  const P=(b,c,d)=>leaf.point(b,c,d)
  leaf.face([P(ox-cx,oy-k/2,oz-cz),P(ox+cx,oy-k/2,oz+cz),P(ox+cx,oy+k/2,oz+cz),P(ox-cx,oy+k/2,oz-cz)],tone,'',1,[shade*.72,shade*.72,shade,shade],[[0,0],[1,0],[1,1],[0,1]],up)
  if(i%2===0)leaf.face([P(ox-cx,oy,oz-cz),P(ox+cz,oy-.1,oz-cx),P(ox+cx,oy+.15,oz+cz),P(ox-cz,oy,oz+cx)],tone,'',1,[shade,shade,shade,shade],[[0,0],[1,0],[1,1],[0,1]],up)
 }
}
function bush(leaf,x,y,z,r,seed){
 leaf.at(x,y,z,noise(seed)*6)
 for(let i=0;i<2;i++){
  const c=i?0:r,s=i?r:0,P=(b,d,e)=>leaf.point(b,d,e),t=.75+.25*noise(seed,i)
  leaf.face([P(-c,-.1,-s),P(c,-.1,s),P(c,r*1.25,s),P(-c,r*1.25,-s)],0xc6c69a,'',1,[t*.7,t*.7,t,t],[[0,.08],[1,.08],[1,1],[0,1]],up)
 }
}

// 길 가장자리가 무엇으로 막혀 있는지 고른다: 건물, 담장, 옹벽, 방호책, 골목 입구.
const lane=alleys35.map(q=>{const p=q.road.at(3,0),w=where35(p.x,p.z);return {s:w.s,sign:Math.sign(w.u),half:q.half}})
const mouth=(s,d)=>lane.some(q=>q.sign===d&&Math.abs(q.s-s)<q.half+.9)
function open(s,d){
 const list=d>0?nearest35.right:nearest35.left,edge=d>0?right35(s):left35(s)
 let n=99
 for(let k=Math.max(0,Math.floor(s)-5);k<=s+5&&k<list.length;k++)n=Math.min(n,list[k]-edge)
 return n
}
// 25 cm마다 가장 가까운 집 외벽까지의 거리. 집 사이의 좁은 틈을 찾는다.
const front35=[new Map(),new Map()]
for(const {ring} of houses35)for(const [i,[x,z]] of ring.entries()){
 const [a,b]=ring[(i+1)%ring.length],n=Math.ceil(Math.hypot(a-x,b-z)/.1)
 for(let j=0;j<=n;j++){
  const {s,u}=where35(x+(a-x)*j/n,z+(b-z)*j/n),list=front35[u>0?0:1],k=Math.floor(s*4)
  if(!(list.get(k)<=Math.abs(u)))list.set(k,Math.abs(u))
 }
}
const bankAt=[1,-1].map(d=>{
 const raw=[]
 for(let s=0;s<P0+260;s++){
  const wide=open(s,d)>13&&!lane.some(q=>q.sign===d&&Math.abs(q.s-s)<9)
  raw.push(wide&&(d>0||south35(s)>.045||s>fork35)?1:0)
 }
 return s=>{let n=0;for(let k=-5;k<=5;k++)n+=raw[clamp(Math.round(s)+k,0,raw.length-1)];n/=11;return n<.16?0:2.15*ease(n,.1,.9)}
})
const bank35=(s,d)=>s>P0-.5&&s<P1+.5?0:d<0&&s>fork35-2&&s<P0?0:bankAt[d>0?0:1](Math.min(s,P1>s?s:s-P1+P0-90))
// 건물이 서는 땅의 높이. 옹벽과 산비탈로 돋운 만큼 함께 올린다.
function rest(x,z){
 const {s,u}=where35(x,z),d=Math.sign(u)||1,out=Math.abs(u)-(d>0?right35(clamp(s,0,main35.length)):left35(clamp(s,0,main35.length)))
 return terrain35(x,z)+(field35(x,z)<-.3&&out>.4?bank35(s,d)*(1-ease(out,16,40)):0)
}
const design=houses35.map(({id,ring,area,box})=>{
 let front=null,low=Infinity,s=0,near=Infinity
 const edges=ring.map(([x,z],i)=>{
  const [u,v]=ring[(i+1)%ring.length],n=Math.hypot(u-x,v-z)||1
  return {x,z,u,v,n,nx:(v-z)/n,nz:-(u-x)/n}
 })
 for(const e of edges){
  const mx=(e.x+e.u)/2,mz=(e.z+e.v)/2,w=where35(mx,mz),p=at35(w.s,0)
  const facing=((p.x-mx)*e.nx+(p.z-mz)*e.nz)/(Math.abs(w.u)||1)
  s+=w.s/edges.length;low=Math.min(low,rest(e.x,e.z));near=Math.min(near,Math.abs(w.u))
  if(e.n>2.8&&facing>.6&&(!front||Math.abs(w.u)<front.u-.4))front={...e,u:Math.abs(w.u),mx,mz}
 }
 const door=front?rest(front.mx,front.mz):low+.4,r=noise(id,3)
 const small=area<95,floors=small?1+(r>.62):area<190?2+(r>.55):area<420?3+(r>.5):4+(r>.4)
 const gable=small&&noise(id,8)>.35&&ring.length<=8
 const shop=!!front&&front.n>4.6&&(front.u<18.5&&!gable)
 const [name,color]=tints[Math.floor(noise(id,5)*tints.length)]
 return {id,ring,edges,box,s,low,door,floors,gable,front,shop,name,color,top:door+floors*3.05+(shop?.45:0)}
})

function edgeKind(s,d){
 if(mouth(s,d))return ''
 const n=open(s,d)
 if(n<1.1)return 'face'
 if(bank35(s,d)>.3)return 'bank'
 return n<15?'yard':'rail'
}
function guard(pen,p,q,kind,face,h0,h1,s){
 const [ax,ay,az]=p,[bx,by,bz]=q,n=Math.hypot(bx-ax,bz-az)||1,ox=-(bz-az)/n*face,oz=(bx-ax)/n*face
 const back=v=>k=>[v[0]+ox*k,v[1],v[2]+oz*k],P=back(p),Q=back(q)
 const lid=(y0,y1,w,color,name='')=>{
  const a=P(0),b=Q(0),c=Q(w),d=P(w),v=face>0?[[a,y0],[d,y0],[c,y1],[b,y1]]:[[d,y0],[a,y0],[b,y1],[c,y1]]
  pen.face(v.map(([e,y])=>[e[0],e[1]+y,e[2]]),color,name,3,null,null,up)
 }
 if(kind==='bank'){
  wall(pen,p,q,h0,h1,face,grey,'stone',3.1,.66);lid(h0,h1,.34,0xa8a69b)
  if(Math.round(s/4)%2)for(let k=0;k<1;k++){const m=[(ax+bx)/2-ox*.02,(ay+by)/2,(az+bz)/2-oz*.02];pen.at(m[0],m[1],m[2],Math.atan2(bz-az,bx-ax)+(face>0?0:Math.PI));pen.panel(0x3b3f3c,0,.45,.01,.12,.12)}
 }else if(kind==='yard'){
  const h=1.15+.5*noise(Math.floor(s/12),face)
  wall(pen,p,q,h,h,face,noise(Math.floor(s/12),4)>.5?[1.05,.72,.58]:0xb4b1a4,noise(Math.floor(s/12),4)>.5?'brick':'wall',2.6,.7);lid(h,h,.2,0x9d9a8f)
  wall(pen,Q(.2),P(.2),h,h,face,0x9d9a8f)
 }else if(kind==='rail'){
  const u=Math.atan2(bz-az,bx-ax)
  pen.at((ax+bx)/2,(ay+by)/2,(az+bz)/2,u)
  pen.box(steel,0,.42,face*.06,.12,.84,.1)
  for(const [y0,y1,c] of [[.5,.62,0xb9bcb7],[.62,.7,0x7e8583],[.7,.82,0xc4c6c0]])ribbon(pen,p,q,y0,y1,c,'metal')
 }else if(kind==='jersey'){
  const h=.88
  wall(pen,p,q,h,h,face,0xb2afa4,'wall',2.4,.75);lid(h,h,.26,0xc2bfb3);wall(pen,Q(.26),P(.26),h,h,face,0x9d9a90,'wall',2.4,.75)
  if(Math.round(s/4)%3===0){pen.at((ax+bx)/2-ox*.02,(ay+by)/2+.74,(az+bz)/2-oz*.02,Math.atan2(bz-az,bx-ax)+(face>0?0:Math.PI));pen.panel(0xe7a63c,0,0,.012,.18,.1)}
 }
}

const cols=[0,.45,1.4,2.8,4.5,6.5,9,11.5,14,16.5,19,21.5,24,26.5,29,32,35,38,42,47,53,60,70,82,98,120,150,185]
const spread=(s,u)=>{
 if(Math.abs(u)<=24)return main35.at(s,u)
 const p=main35.at(s,Math.sign(u)*24),a=main35.at(s-26),b=main35.at(s+26),n=Math.hypot(b.x-a.x,b.z-a.z),r=u-Math.sign(u)*24
 return {x:p.x-(b.z-a.z)/n*r,z:p.z+(b.x-a.x)/n*r}
}
const rowsOf=(a,b)=>{
 const rows=[]
 for(let s=a;s<=b+.01;s+=ROW)rows.push(s)
 for(const p of portal35)if(p>a&&p<b){for(let i=rows.length-1;i>=0;i--)if(Math.abs(rows[i]-p)<1)rows.splice(i,1);rows.push(...p===P0?[p-.03,p+.45]:[p-.45,p+.03])}
 return rows.sort((p,q)=>p-q)
}
const earth=(x,z,y,out)=>{
 const n=noise(Math.floor(x/7),Math.floor(z/7))*.5+noise(Math.floor(x/2.3),Math.floor(z/2.3))*.5
 const f=.78+.34*n
 return out<1?[.5*f,.5*f,.42*f]:n>.74?[.52*f,.56*f,.3*f]:[.27*f,.47*f,.2*f]
}
function* land(pen,a,b){
 const rows=rowsOf(a,b),all=[a-ROW,...rows,b+ROW]
 for(const d of [1,-1,0]){
  if(d===0&&(b<P0||a>P1))continue
  const grid=[],count=d?cols.length:9
  for(const s of all){
   const line=[],pad=s>P0&&s<P1?.6:0,l=left35(clamp(s,0,main35.length))+pad,r=right35(clamp(s,0,main35.length))+pad
   for(let k=0;k<count;k++){
    const u=d>0?r+cols[k]:d<0?-l-cols[k]:-l+(l+r)*k/8,p=spread(s,u)
    let y=d&&k===0&&(s<P0||s>P1)?ground35(p.x,p.z)-.1:terrain35(p.x,p.z)
    const f=field35(p.x,p.z)
    if(d&&k>0){
     if(f>-.3)y-=.42
     else y+=(bank35(s,d)-.06)*(1-ease(cols[k],16,40))
    }
    line.push([p.x,y,p.z,-f])
   }
   grid.push(line);if(grid.length%4===0)yield
  }
  const index=[]
  for(let i=0;i<all.length;i++)for(let k=0;k<count;k++){
   if(i===0||i===all.length-1){index.push(-1);continue}
   const [x,y,z,f]=grid[i][k],p=grid[i][Math.max(0,k-1)],q=grid[i][Math.min(count-1,k+1)],m=grid[i-1][k],n=grid[i+1][k]
   const ax=q[0]-p[0],ay=q[1]-p[1],az=q[2]-p[2],bx=n[0]-m[0],by=n[1]-m[1],bz=n[2]-m[2]
   let nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx
   if(ny<0){nx=-nx;ny=-ny;nz=-nz}
   const l=Math.hypot(nx,ny,nz)||1
   index.push(pen.vertex(x,y,z,nx/l,ny/l,nz/l,x/4,(z+y*1.3)/4,earth(x,z,y,f),1,slotDirt()))
  }
  for(let i=1;i<all.length-2;i++){
   if(d===0&&(all[i]<P0||all[i+1]>P1))continue
   for(let k=0;k<count-1;k++){
    const p=index[i*count+k],q=index[i*count+k+1],n=index[(i+1)*count+k+1],m=index[(i+1)*count+k]
    if(d>=0){pen.triangle(p,q,n);pen.triangle(p,n,m)}else{pen.triangle(p,n,q);pen.triangle(p,m,n)}
   }
  }
  yield
 }
}
let dirt
const slotDirt=()=>{
 if(dirt===undefined){const p=new Pen35(8);p.panel(0,0,0,0,1,1,'dirt');dirt=p.tile[0]}
 return dirt
}

// 터널 단면. 벽에서 천장까지 안쪽을 향한 점들이다.
const arch=[]
for(const y of [0,1.05,2.9])arch.push([-tube35.half,y])
for(const u of [-4.7,-4.35,-3.6,-2.5,-1.25,0,1.25,2.5,3.6,4.35,4.7])arch.push([u,vault35(u)])
for(const y of [2.9,1.05,0])arch.push([tube35.half,y])
export const lamps35=[]
for(let s=P0+7,i=0;s<P1-4;s+=12,i++)for(const d of [-1,1]){
 const u=d*2.9,p=at35(s,u),y=ground35(p.x,p.z)+vault35(u)-.32
 lamps35.push({s,u,x:p.x,y,z:p.z,on:(i+(d>0?0:2))%4===0,yaw:p.yaw})
}
const glow=s=>{let n=0;for(const q of lamps35)if(q.on)n+=Math.exp(-(((q.s-s)/6.2)**2));return Math.min(1,n)}
function tunnel(pen,a,b){
 a=Math.max(a,P0);b=Math.min(b,P1)
 for(const [s,e] of span(a,b,3)){
  const p=main35.at(s),q=main35.at(e),y0=ground35(p.x,p.z),y1=ground35(q.x,q.z),k0=glow(s),k1=glow(e)
  const at=(o,y,[u,h])=>[o.x+Math.sin(o.yaw+Math.PI/2)*u,y+h,o.z-Math.cos(o.yaw+Math.PI/2)*u]
  // 이음매가 벌어지지 않도록 단면은 중심선의 옆 방향을 그대로 쓴다.
  const A=v=>{const n=main35.at(s,v[0]);return [n.x,y0+v[1],n.z]},B=v=>{const n=main35.at(e,v[0]);return [n.x,y1+v[1],n.z]}
  for(let i=1;i<arch.length;i++){
   const u=arch[i-1],v=arch[i],low=Math.max(u[1],v[1])
   const color=low<=1.05?[.34,.36,.35]:low<=2.9?[.72,.7,.62]:[.4,.39,.37]
   const tone=low>2.9?.62:1,w0=.55+.6*k0,w1=.55+.6*k1,name='wall'
   pen.face([A(u),B(u),B(v),A(v)],color,name,2.4,[w0*tone,w1*tone,w1*tone,w0*tone])
  }
  for(const d of [-1,1]){
   strip(pen,main,s,e,d>0?3.86:-4.7,d>0?4.7:-3.86,.012,0x7f7d74,'wall',2.4)
   const w=main35.at(s,d*4.66),v=main35.at(e,d*4.66),P=[w.x,y0,w.z],Q=[v.x,y1,v.z]
   ribbon(pen,P,Q,2.86,2.98,0x3d7a86);ribbon(pen,P,Q,1.02,1.1,0xc79a3c)
  }
 }
 for(const q of lamps35)if(q.s>=a&&q.s<b){
  pen.at(q.x,q.y,q.z,q.yaw)
  pen.box(0x5b5e5b,0,.09,0,.42,.16,1.5);pen.box(q.on?0xffb25a:0x54524a,0,-.02,0,.32,.08,1.34,q.on?'lit':'',3,true)
 }
 for(let s=P0+23,i=0;s<P1-10;s+=46,i++)if(s>=a&&s<b)for(const d of [-1,1]){
  const p=at35(s,d*4.62);pen.at(p.x,ground35(p.x,p.z),p.z,p.yaw+(d>0?-Math.PI/2:Math.PI/2))
  pen.box(0xa62f22,0,1.05,.06,.86,1.2,.14);pen.panel(0xd9d2c0,0,1.32,.14,.5,.24);pen.panel(0xe8e4d4,0,.82,.14,.22,.22)
  pen.box(0x3b4345,1.5,1.32,.05,.4,.62,.12)
 }
 for(const s of [P0+48,P0+142])if(s>=a&&s<b)for(const u of [-1.3,1.3]){
  const p=at35(s,u),y=ground35(p.x,p.z)+5.35
  pen.at(p.x,y,p.z,p.yaw)
  for(let j=0;j<8;j++){
   const t=j*Math.PI/4,t2=t+Math.PI/4,P=(k,r,z)=>pen.point(Math.cos(k)*r,Math.sin(k)*r,z)
   pen.face([P(t,.48,1.5),P(t,.48,-1.5),P(t2,.48,-1.5),P(t2,.48,1.5)],0x7f8885,'metal',2)
   for(const z of [-1.5,1.5]){const v=[P(t,.48,z),P(t2,.48,z),P(0,0,z*.8),P(0,0,z*.8)];pen.face(z>0?v:[v[1],v[0],v[2],v[3]],0x1c2022)}
  }
  pen.box(steel,0,.62,0,.12,.4,2)
 }
 for(const s of [...span(a,b,6)].map(v=>v[0])){
  const n=Math.min(b,s+6);for(const d of [-1,1]){const y=vault35(4.2)-.25,p=put(main,s,d*4.2,y),q=put(main,n,d*4.2,y);ribbon(pen,p,q,0,.16,0x454a49)}
 }
}
// 입구 옹벽. 아치 바깥을 잇고 위쪽 산비탈을 받친다.
function headwall(pen,frame,s,face,closed=false){
 const o=frame.at(s,0),y=ground35(o.x,o.z),half=11,P=(u,h,k=0)=>{const p=frame.at(s+k*face,u);return [p.x,y+h,p.z]}
 const roof=u=>{const p=frame.at(s-face*1.2,u);return Math.max(8.9,terrain35(p.x,p.z)-y+.35)}
 // 바깥에서 볼 때 오른쪽이 되는 방향. face가 -1이면 동쪽 입구다.
 const quad=(a,b,c,d,color,name,low)=>pen.face(face<0?[a,b,c,d]:[b,a,d,c],color,name,3.2,low)
 const list=[[-half,0],...arch,[half,0]]
 for(let i=1;i<list.length;i++){
  const [u,h]=list[i-1],[v,g]=list[i]
  if(Math.abs(v-u)<.01)continue
  quad(P(u,h),P(v,g),P(v,roof(v)),P(u,roof(u)),concrete,'wall',[.8,.8,1,1])
 }
 for(let i=1;i<arch.length;i++){
  const u=arch[i-1],v=arch[i],g=([a,b])=>[a*1.09,b<.01?0:b*1.05]
  quad(P(...u,.16),P(...v,.16),P(...g(v),.16),P(...g(u),.16),0x6f7472,'wall')
  pen.face(face<0?[P(...v,.16),P(...u,.16),P(...u,-1),P(...v,-1)]:[P(...u,.16),P(...v,.16),P(...v,-1),P(...u,-1)],0x7a7b74,'wall')
 }
 for(let u=-half;u<half-.1;u+=2){
  const v=u+2,a=roof(u),b=roof(v)
  quad(P(u,a,.22),P(v,b,.22),P(v,b+.42,.22),P(u,a+.42,.22),concrete,'wall')
  pen.face(face<0?[P(u,a+.42,.22),P(v,b+.42,.22),P(v,b+.42,-.5),P(u,a+.42,-.5)]:[P(v,b+.42,.22),P(u,a+.42,.22),P(u,a+.42,-.5),P(v,b+.42,-.5)],concrete,'wall',3,null,null,up)
 }
 for(const d of [-1,1])for(let k=0;k<6;k++){
  const u=d*(half+k*2.4),v=u+d*2.4
  const top=w=>{const p=frame.at(s-face*1.4,w),q=frame.at(s+face*.2,w);return [ground35(q.x,q.z)-y-.5,Math.max(terrain35(p.x,p.z),terrain35(q.x,q.z)-.2)-y+.4]}
  const [b0,t0]=top(u),[b1,t1]=top(v)
  if(t0-b0<.9&&t1-b1<.9)break
  if(d>0)quad(P(u,b0),P(v,b1),P(v,t1),P(u,t0),concrete,'wall',[.75,.75,1,1])
  else quad(P(v,b1),P(u,b0),P(u,t0),P(v,t1),concrete,'wall',[.75,.75,1,1])
 }
 if(closed)for(let i=1;i<arch.length;i++){
  const c=P(0,0,.05)
  quad(P(...arch[i],.05),P(...arch[i-1],.05),c,c,0x15191a,'')
 }

}

function* build(k,pens,high){
 const {solid,glass,road,leaf}=pens
 const a=Math.max(4,k*TILE),b=Math.min(main35.length-6,(k+1)*TILE)
 yield* land(solid,a,b)
 // 차도. 갈라지기 전에는 두 방향이 한 장으로 이어진다.
 const joined=s=>s<=fork35
 for(const [s,e] of span(a,b,ROW)){
  const mid=(s+e)/2
  strip(road,main,s,e,v=>joined(mid)?-gap35At(v)-3.86:-3.86,3.86,0,0xffffff,'',3,1,true)
  if(s>=P0&&e<=P1)continue
  if(s<P0&&e>P0)sidewalk(s,P0);else if(s<P1&&e>P1)sidewalk(P1,e);else sidewalk(s,e)
 }
 function sidewalk(s,e){
  const mid=(s+e)/2
  for(const d of [1,-1]){
   const edge=v=>d>0?right35(v):left35(v),start=v=>d>0?3.98:joined(mid)?gap35At(v)+3.98:3.86
   if(d<0&&!joined(mid)&&s<P0){strip(solid,main,s,e,v=>-Math.max(3.86,s<fork35?gap35At(v)-3.88:Math.min(left35(v),gap35At(v)-3.88)),-3.86,.004,cement,'stone',2.4);continue}
   if(edge(mid)-start(mid)<.2)continue
   strip(solid,main,s,e,v=>d>0?start(v):-edge(v),v=>d>0?edge(v):-start(v),kerb35,(Math.floor(mid/16)+d)%3?pave:[1.02,.8,.62],'stone',1.7)
   // 연석 앞면과 윗면.
   const k0=start(s)-.12,k1=start(e)-.12
   wall(solid,put(main,s,d*k0),put(main,e,d*k1),kerb35,kerb35,d,0xa9a79d,'',1.5,.85)
   strip(solid,main,s,e,v=>d>0?start(v)-.12:-start(v),v=>d>0?start(v):-start(v)+.12,kerb35+.004,0xc3c0b4)
   strip(solid,main,s,e,v=>d>0?start(v)+.55:-start(v)-.87,v=>d>0?start(v)+.87:-start(v)-.55,kerb35+.008,0xc9a23c)
  }
 }
 yield
 // 차선. 닳아서 군데군데 끊겨 있다.
 const mark=(frame,s,e,u,w,color,v=u)=>strip(solid,frame,s,e,u-w,v+w,.014,color)
 for(const [s,e] of span(a,b,8)){
  const worn=noise(Math.floor(s/8),7),inTube=s>P0&&s<P1
  if(s%8<.1)mark(main,s,Math.min(b,s+(worn>.8?2:3.2)),0,.065,0xc9c7ba)
  if(worn>.12)mark(main,s,e,3.5,.06,0xbdbbae)
  if(!joined(s))mark(main,s,e,-3.5,.06,inTube?0xbdbbae:0xc79434)
  else{
   const g=gap35At(s),h=gap35At(e)
   if(s%8<.1){const p=put(main,s,-g-.065,.014),q=put(main,s,-g+.065,.014),n=put(main,s+3.2,-gap35At(s+3.2)+.065,.014),m=put(main,s+3.2,-gap35At(s+3.2)-.065,.014);solid.face([p,q,n,m],0xc9c7ba,'',3,null,null,up)}
   for(const f of [-.16,.16])strip(solid,main,s,e,v=>-gap35At(v)/2+f-.055,v=>-gap35At(v)/2+f+.055,.014,yellow)
   strip(solid,main,s,e,v=>-gap35At(v)-3.56,v=>-gap35At(v)-3.44,.014,0xbdbbae)
   if(h>9)for(let t=s;t<e;t+=2)strip(solid,main,t,Math.min(e,t+.5),v=>-gap35At(v)/2-(gap35At(v)-8)/2,v=>-gap35At(v)/2+(gap35At(v)-8)/2,.012,yellow)
  }
 }
 // 터널로 가는 화살표와 바닥 글자 대신 쓰는 감속 표시.
 for(const s of [P0-62,P0-58,P0-54,P0-50])if(s>=a&&s<b)for(const u of [-1.75,1.75])strip(solid,main,s,s+.45,u-1.3,u+1.3,.015,0xc2c0b2)
 for(const s of [begin35+146,fork35-52])if(s>=a&&s<b)for(let i=0;i<9;i++)strip(solid,main,s,s+3.2,-gap35At(s)-3.3+i*(gap35At(s)+6.6)/8.6,-gap35At(s)-3.3+i*(gap35At(s)+6.6)/8.6+.45,.016,0xcfccbd)
 yield
 // 가장자리 시설.
 for(const [s,e] of span(a,b,ROW)){
  const mid=(s+e)/2
  if(mid>P0-.5&&mid<P1+.5)continue
  for(const d of [1,-1]){
   const wedge=d<0&&mid>fork35+4&&mid<P0,kind=wedge?'jersey':edgeKind(mid,d)
   if(d<0&&mid>fork35-1&&mid<=fork35+4)continue
   const u=v=>d*(d>0?right35(v):left35(v))
   guard(solid,put(main,s,u(s)),put(main,e,u(e)),kind,d,bank35(s,d)-.02,bank35(e,d)-.02,s)
   // 집과 집 사이가 벌어진 곳은 담으로 막는다.
   if(kind==='face')for(let v=s,w;v<e-.01;v=w){
    const far=t=>(front35[d>0?0:1].get(Math.floor(t*4))??99)-Math.abs(u(t))>1.9
    const gap=t=>far(t-.5)||far(t)||far(t+.5)
    w=v+.25
    if(!gap(v+.125))continue
    while(w<e-.01&&gap(w+.125))w+=.25
    guard(solid,put(main,v,u(v)),put(main,w,u(w)),'yard',d,0,0,s)
   }
   if(kind==='rail'||kind==='bank')for(let j=0;j<2;j++)if(noise(s+j,d*3)>.45){
    const p=main35.at(s+j*2+1,u(s)+d*(kind==='bank'?.9:.7+noise(s,j)));bush(leaf,p.x,ground35(p.x,p.z)+(kind==='bank'?bank35(mid,d)-.05:-.05),p.z,.45+.5*noise(s,j+6),s+j)
   }
  }
 }
 if(b>fork35-2&&a<P0+4){
  // 갈라진 하행선과 막힌 하행 터널.
  const p=main35.at(Math.max(a,fork35),-gap35At(Math.max(a,fork35))),q=main35.at(Math.min(b,P0+4),-gap35At(Math.min(b,P0+4)))
  if(a<=fork35)strip(road,side,forkSide-1.6,forkSide-.4,-3.86,3.86,-.006,0xffffff,'',3,1,true)
  const from=a<=fork35?forkSide-.4:side35.probe35(p.x,p.z),to=b>=P0?side35.length:Math.min(side35.length,side35.probe35(q.x,q.z))
  for(const [s,e] of span(from,to,ROW)){
   strip(road,side,s,e,-3.86,3.86,-.006,0xffffff,'',3,1,true)
   if(s<sidePortal35)strip(solid,side,s,e,3.86,4.3,.004,cement,'stone',2.4)
   if(s<sidePortal35-1){
    strip(solid,side,s,e,-5.3,-3.98,kerb35,pave,'stone',1.7)
    wall(solid,put(side,s,-3.86),put(side,e,-3.86),kerb35,kerb35,-1,0xa9a79d,'',1.5,.85);strip(solid,side,s,e,-3.98,-3.86,kerb35+.004,0xc3c0b4)
    const h=v=>1.9*ease(v,forkSide+2,forkSide+16)
    if(s>forkSide+3)guard(solid,put(side,s,4.3),put(side,e,4.3),'jersey',1,0,0,s)
    guard(solid,put(side,s,-5.3),put(side,e,-5.3),h(e)>.3?'bank':'rail',-1,h(s),h(e),s)
    if(s%8<4)mark(side,s,Math.min(e,s+3.2),0,.065,0xc9c7ba)
    mark(side,s,e,-3.5,.06,0xbdbbae);mark(side,s,e,3.5,.06,yellow)
   }
  }
  if(to>=side35.length-.1)headwall(solid,side,sidePortal35,-1,true)
  yield
 }
 for(const [i,q] of alleys35.entries()){
  if(lane[i].s<a||lane[i].s>=b)continue
  const line={at:(s,u)=>q.road.at(s,u)}
  // 골목 바닥은 보도 밑에서 시작하고 보도와 같은 높이로 잇는다.
  let from=0
  for(;from<q.to;from+=.25){const p=q.road.at(from,0),w=where35(p.x,p.z);if(Math.abs(w.u)>(w.u>0?right35(w.s):left35(w.s))-1.2)break}
  for(const [s,e] of span(from,q.to,2)){
   strip(solid,line,s,e,-q.half-.05,q.half+.05,kerb35-.012,[.95,.95,.92],'stone',2.2);strip(solid,line,s,e,-.24,.24,kerb35-.004,0x6f6d66,'metal',1)
   for(const d of [-1,1]){
    const m=q.road.at((s+e)/2,d*(q.half+.5)),near=design.some(o=>Math.hypot(o.box.x-m.x,o.box.z-m.z)<Math.hypot(o.box.w,o.box.h)+1&&inside(o.ring,m.x,m.z))
    if(near||field35(m.x,m.z)>-.1)continue
    guard(solid,put(line,s,d*q.half),put(line,e,d*q.half),'yard',d,0,0,i*40+Math.floor(s/9)*12+d)
   }
  }
  const o=q.road.at(q.to-.1);solid.at(o.x,ground35(o.x,o.z),o.z,o.yaw)
  for(let j=-3;j<=3;j++)solid.panel([0x7d857f,0x71786f,0x858b83][(j+3)%3],j*(q.half/3.2),1.2,0,q.half/3.3,2.4,'metal',1.4)
  solid.box(0xb6482a,0,.95,.08,q.half*2,.22,.05);solid.box(white,.4,.95,.11,.5,.22,.02)
 }
 yield
 for(const q of design)if(q.s>=a&&q.s<b){house(solid,glass,q);yield}
 if(b>P0&&a<P1){tunnel(solid,a,b);yield}
 if(P0>=a&&P0<b){headwall(solid,main,P0,-1);yield}
 if(P1>=a&&P1<b){headwall(solid,main,P1,1);yield}
 // 전봇대와 가로등, 전선.
 for(const [i,p] of poles35.entries()){
  if(p.s<a||p.s>=b)continue
  const y=height35(p.x,p.z);solid.at(p.x,y,p.z,p.yaw)
  if(p.kind==='pole'){
   solid.tube(0x9b978b,0,4.6,0,.17,.11,9.2,7)
   for(const h of [8.5,7.7])solid.box(0x4d5353,0,h,0,1.9,.1,.1)
   for(const x of [-.8,0,.8])solid.tube(0x8a6b57,x,8.65,0,.05,.05,.2,5)
   if(noise(p.s)>.4){solid.tube(0x7f8885,.36,6.6,.1,.27,.27,.9,8,'metal');solid.box(0x4d5353,.18,6.3,0,.5,.08,.08)}
   for(let h=1.8;h<4;h+=.45)solid.box(steel,h%0.9<.45?.2:-.2,h,0,.24,.03,.03)
   solid.box(yellow,0,.9,0,.36,.9,.36);for(let j=0;j<3;j++)solid.box(ink,0,.6+j*.3,0,.365,.13,.365)
  }else{
   solid.tube(0x7f8986,0,3.7,0,.1,.055,7.4,6,'',false);solid.box(0x767f7d,-p.side*.85,7.38,0,1.8,.08,.08);solid.box(0x3d4545,-p.side*1.8,7.36,0,.8,.12,.28);solid.box(0xd8d4bd,-p.side*1.8,7.29,0,.6,.03,.2,'',3,true)
  }
  if(p.kind==='pole'){
   const next=poles35.find((q,j)=>j>i&&q.kind==='pole'&&q.side===p.side)
   if(next&&next.s-p.s<80){
    const c=Math.cos(p.yaw),s=Math.sin(p.yaw),d=Math.cos(next.yaw),e=Math.sin(next.yaw),h=height35(next.x,next.z)
    for(const [x,v,g] of [[-.8,8.78,.8],[0,8.78,.9],[.8,8.78,.8],[.1,6.1,1]])wire(solid,[p.x+x*c,y+v,p.z+x*s],[next.x+x*d,h+v,next.z+x*e],g)
   }
   const n=design.filter(q=>q.front&&Math.hypot(q.front.mx-p.x,q.front.mz-p.z)<26).slice(0,2)
   for(const q of n)wire(solid,[p.x,y+6.4,p.z],[q.front.mx+q.front.nx*.1,Math.min(q.top-.3,q.door+5.6),q.front.mz+q.front.nz*.1],.5,.011)
  }
 }
 yield
 // 산비탈의 나무와 덤불.
 const wanted=high?64:40
 for(let i=0;i<wanted*2;i++){
  const s=a+(b-a)*noise(k*31+i,1),d=noise(k+i,2)>.5?1:-1,r=noise(k*7+i,3)**1.5*92,over=s>P0+2&&s<P1-2
  const u=over?(noise(i,9)-.5)*150:d*((d>0?right35(s):left35(s))+3.4+r)
  if(Math.abs(u)<(over?0:3))continue
  const p=spread(s,u)
  if(field35(p.x,p.z)>-2.6&&!over)continue
  if(design.some(q=>Math.abs(q.s-s)<40&&Math.hypot(q.box.x-p.x,q.box.z-p.z)<Math.hypot(q.box.w,q.box.h)+1.6))continue
  const y=terrain35(p.x,p.z)+(over?0:bank35(s,d)*(1-ease(r+3.4,16,40)))-.12
  if(noise(k+i,8)>.33)tree(solid,leaf,p.x,y,p.z,4.2+4.4*noise(i,k+5),k*100+i);else bush(leaf,p.x,y,p.z,.8+1.1*noise(i,k),k*100+i)
  if(i%12===11)yield
 }
}
function inside(ring,x,z){
 let n=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [a,b]=ring[i],[c,d]=ring[j]
  if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)n=!n
 }
 return n
}
export const plan35Town={design,edgeKind,bank35}

function signBoard(root,frame,s,u,turn=0){
 const p=frame.at(s,u),g=group(root,p.x,height35(p.x,p.z),p.z);g.rotation.y=-p.yaw+turn;return g
}
function* fixtures(scene){
 const chunks=[],zone=s=>{
  const k=Math.floor(s/90);let c=chunks.find(c=>c.k===k)
  if(!c){c={k,s:(k+.5)*90,p:group(scene)};chunks.push(c)}
  return c.p
 }
 for(const q of design)if(q.shop){
  const e=q.front,g=group(zone(q.s),e.mx,q.door,e.mz),color=signs[q.id%signs.length]
  g.rotation.y=Math.atan2(e.nx,e.nz)
  label(g,names[q.id%names.length],0,3.17,.268,Math.min(7,e.n-.45),.84,color,['#ece0bf','#d49b33'].includes(color)?'#2c2f2c':'#fff2d4')
 }
 yield '한재로 상점 간판'
 for(const [i,q] of blocks35.entries()){
  if(q.kind==='pole'||q.kind==='house')continue
  const s=where35(q.x,q.z).s,g=group(zone(s),q.x,height35(q.x,q.z),q.z)
  if(q.kind==='supply'){g.removeFromParent();continue}
  g.rotation.set(Math.atan(grade35(q.x,q.z,q.yaw)),-q.yaw,0,'YXZ')
  if(q.kind==='bus'||q.kind==='van')abandoned(g,0,0,q.w,q.h,q.kind==='bus')
  if(q.kind==='barrier')barricade(g,0,0,q.w,q.h)
  if(q.kind==='drum'){cyl(g,0xd98a2f,0,.5,0,.33,.33,1,12);cyl(g,white,0,.62,0,.34,.34,.18,12);cyl(g,ink,0,1.01,0,.3,.3,.03,12)}
  if(q.kind==='crate'){
   const c=i%2?0x8a4534:0x3d6478
   box(g,c,0,1.3,0,6,2.6,2.5)
   for(let j=-9;j<=9;j++)for(const f of [-1,1])box(g,c,j*.31,1.3,f*1.265,.13,2.36,.05)
   for(const y of [.08,2.52])for(const f of [-1,1])box(g,0x51514b,0,y,f*1.27,6.04,.16,.08)
  }
  if(i%6===5)yield '버려진 차량과 방호벽'
 }
 // 도로 표지. 실제 지명과 터널 이름만 쓴다.
 const post=(s,u,lines,h=5.2,w=3.4)=>{
  const g=signBoard(zone(s),main,s,u)
  cyl(g,steel,0,h/2,0,.09,.12,h,8);box(g,steel,-w*.32,h-.2,0,w*.8,.1,.1);box(g,0x4c5654,-w*.52,h-.75-(lines.length-1)*.3,.02,w+.12,.68*lines.length+.12,.06)
  lines.forEach((t,i)=>label(g,t,-w*.52,h-.72-i*.66,.06,w,.64,'#1d5c40','#f2f4e8'))
 }
 post(begin35+33,5.7,['한재터널  350m','↑  여서 · 문수'],6.7)
 post(fork35-30,5.7,['↑  한재터널','하행선 폐쇄'],6.7)
 {
  const g=signBoard(zone(P0-70),main,P0-70,5.5);cyl(g,steel,0,1.5,0,.05,.05,3,7)
  label(g,'터널',0,2.72,.06,.9,.46,'#d9b13b','#22282a');label(g,'전조등 켜기',0,2.24,.06,1.2,.42,'#234f86','#f4f4ea')
 }
 for(const [s,face] of [[P0,-1],[P1,1]]){
  const p=at35(s+face*.32,0),g=group(zone(s),p.x,ground35(p.x,p.z),p.z);g.rotation.y=-p.yaw+(face<0?0:Math.PI)
  box(g,0x3a4441,0,7.72,0,4.7,1.16,.1);label(g,'한재터널',0,7.72,.07,4.5,1,'#26332f','#e9dfbf')
 }
 {
  const p=side35.at(sidePortal35-.4,0),g=group(zone(P0-40),p.x,ground35(p.x,p.z),p.z);g.rotation.y=-p.yaw
  label(g,'한재터널',0,7.72,.12,4.5,1,'#26332f','#e9dfbf');label(g,'하행선 폐쇄',0,3.5,5.3,3.2,.62,'#8f2f22','#fff1dc')
 }
 for(let s=P0+34;s<P1-20;s+=34)for(const d of [-1,1]){
  const p=at35(s,d*4.6),g=group(zone(s),p.x,ground35(p.x,p.z),p.z);g.rotation.y=-p.yaw-d*Math.PI/2
  const near=s-P0<P1-s,m=Math.round(Math.min(s-P0,P1-s)/10)*10
  label(g,(near===(d>0)?'→':'←')+' 비상구 '+m+'m',0,2.25,.05,1.7,.42,'#0f6b45','#e8ffee')
 }
 yield '터널 표지와 비상구 안내'
 // 시작 지점을 막은 바리케이드와 터널 너머 초소.
 {
  const g=signBoard(zone(begin35),main,begin35-2.2,-3.6)
  for(let i=-2;i<=2;i++){const b=group(g,i*4.1,0,.4*Math.sin(i*2));barricade(b,0,0,1.95,.5)}
  const bus=group(g,-2,0,3.4);abandoned(bus,0,0,4.7,1.42,true)
  label(g,'시내 방면 통행금지',0,2.05,-.6,4.4,.72,'#8f2f22','#fff1dc',Math.PI);box(g,0x4c5654,0,2.05,-.55,4.5,.8,.06)
  for(const x of [-2,2])cyl(g,steel,x,1.2,-.52,.05,.06,2.4,7)
 }
 {
  const g=signBoard(zone(finish35),main,finish35+1.6,0)
  for(let i=-1;i<=1;i++){const b=group(g,i*4.3,0,-.3*Math.abs(i));barricade(b,0,0,2,.5)}
  for(let i=0;i<14;i++)for(let j=0;j<3-(i%2);j++)box(g,'sand:b9a274',-6+i*.92+(j%2)*.3,.14+j*.26,1.05,.86,.25,.42,.1)
  const tent=group(g,3.9,0,-5)
  for(const s of [-1,1]){box(tent,0x4e6b53,s*1.24,2.75,0,2.8,.09,4.4).rotation.z=-s*.36;for(const z of [-2,2])cyl(tent,steel,s*2.4,1.1,z,.045,.05,2.25,7)}
  box(tent,0x6a5f4d,0,.4,.4,2.8,.8,1.1);box(tent,'cloth:9a8f78',0,1.4,-2.1,4.6,2.6,.05)
  label(g,'한재 임시 초소',-2.6,2.7,.4,4.2,.8,'#174f45','#d9fff0');box(g,0x3f4a47,-2.6,2.7,.34,4.35,.94,.07)
  label(g,'여서 · 문수 방면  출입 통제',-2.6,2.05,.4,4.2,.42,'#e8d9ae','#26332f')
  for(const x of [-4.4,-.8])cyl(g,steel,x,1.5,.3,.06,.07,3,7)
  const drum=group(g,-4.9,0,-2.4);cyl(drum,0x704a35,0,.45,0,.32,.32,.9,12);cyl(drum,'lit:ff9a45',0,.92,0,.26,.26,.05,12)
 }
 yield '터널 너머 임시 초소'
 for(const c of chunks){
  packScenery(c.p);prune(c.p);c.p.updateMatrixWorld(true)
  c.p.traverse(o=>{o.matrixAutoUpdate=false})
  yield '도로 시설을 정리하고 있습니다'
 }
 return chunks
}

export function* buildTown35(scene,high=true){
 const road=mat('rock:55595a').clone();asphalt29(road)
 const leaves=new T.MeshStandardMaterial({map:leafMap(),vertexColors:true,side:T.DoubleSide,alphaTest:.42,roughness:1})
 // 잎 카드는 뒷면도 위에서 빛을 받은 것처럼 밝힌다.
 leaves.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal*=faceDirection;')}
 const panes=glass35(),pens={solid:new Pen35(24576),glass:new Pen35(4096),road:new Pen35(512),leaf:new Pen35(6144)}
 const tiles=[]
 for(let k=0;k*TILE<finish35+178&&k*TILE<main35.length-12;k++)tiles.push({k,a:k*TILE,b:(k+1)*TILE,p:null,seen:0})
 const paint=surface35(),stats={built:0,removed:0,worst:0}
 let job=null
 const begin=tile=>{for(const p of Object.values(pens))p.clear();job={tile,step:build(tile.k,pens,high)}}
 function finish(){
  const {tile}=job,p=group(scene);job=null
  for(const [key,m] of [['solid',paint],['road',road],['glass',panes],['leaf',leaves]]){
   if(!pens[key].items)continue
   const o=new T.Mesh(pens[key].geometry(),m)
   o.castShadow=key==='solid'||key==='leaf';o.receiveShadow=key!=='glass';o.matrixAutoUpdate=false;p.add(o)
  }
  p.matrixAutoUpdate=false;tile.p=p;stats.built++
 }
 // 한 프레임에 정해진 시간만큼만 만든다.
 function work(ms){
  const start=performance.now()
  do{
   if(!job)return
   if(job.step.next().done)finish()
  }while(performance.now()-start<ms)
  stats.worst=Math.max(stats.worst,performance.now()-start)
 }
 const complete=tile=>{if(tile.p)return;if(job?.tile!==tile)begin(tile);while(job)work(50)}
 const gone=tile=>{if(!tile.p)return;for(const o of tile.p.children)o.geometry.dispose();tile.p.removeFromParent();tile.p=null;stats.removed++}
 const chunks=yield* fixtures(scene)
 // 터널 위 산과 앞쪽 비탈은 멀리서도 하늘을 가리므로 처음부터 함께 만들어 둔다.
 const ridge=t=>t.b>P0-110&&t.a<P0+72
 for(const tile of tiles)if(tile.b>begin35-70&&tile.a<begin35+150||ridge(tile)){complete(tile);yield '한재로  '+(tile.k+1)+' / '+tiles.length}
 const boxes=supplies35.map(p=>{
  const g=group(scene,p.x,height35(p.x,p.z),p.z);g.rotation.set(Math.atan(grade35(p.x,p.z,p.yaw)),-p.yaw,0,'YXZ');supply(g,{x:0,z:0});return g
 })
 // 입구의 어둠과 출구의 빛. 바깥은 밝고 안은 어두운 차이를 막 하나로 만든다.
 const veil=(s,face,color)=>{
  const o=main35.at(s),y=ground35(o.x,o.z),v=[],t=[]
  for(const [u,h] of arch){const p=main35.at(s,u);v.push(p.x,y+h,p.z)}
  for(let i=1;i<arch.length-1;i++)face<0?t.push(0,i+1,i):t.push(0,i,i+1)
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(t)
  const m=mesh(scene,g,new T.MeshBasicMaterial({color,transparent:true,opacity:0,depthWrite:false,fog:false,toneMapped:color!==0xf4ead2}));m.renderOrder=3;return m
 }
 const doors=portal35.map((s,i)=>{
  const face=i?1:-1,o=main35.at(s-face*.4),y=ground35(o.x,o.z)
  const halo=flare(scene,o.x,y+3.1,o.z,15,0xfff0d0);halo.material.fog=false
  return {s,face,dark:veil(s-face*4.5,face,0x0b0c0d),bright:veil(s-face*.25,-face,0xf4ead2),halo}
 })
 const bulbs=[0,1].map(()=>{const l=new T.PointLight(0xffa04a,0,21,1.35);scene.add(l);return l})
 const spots=lamps35.filter(q=>q.on).map(q=>({...q,glow:flare(scene,q.x,q.y-.12,q.z,1.9,0xffac5a)}))
 let last=null
 return {segments:[],layout32(){},stats,tiles,visit33(d,v,sky,stressed){
  const {s}=where35(v.x,v.z),depth=tunnel35(v.x,v.z)
  // 입구의 밝은 막이 다 덮은 뒤에만 그 너머를 끈다.
  const seen=(a,b)=>!depth||!(b<=P0-6&&s-P0>66||a>=P1+6&&P1-s>66)
  const back=stressed?92:128,ahead=stressed?150:196
  if(last===null||Math.abs(s-last)>40)for(const t of tiles)if(t.b>s-70&&t.a<s+95)complete(t)
  last=s
  let next=null,best=Infinity
  for(const t of tiles){
   const far=s<t.a?t.a-s:s>t.b?s-t.b:0,want=t.a<s+Math.max(ahead,back)&&t.b>s-Math.max(ahead,back)||s<P0&&ridge(t)
   if(!want&&far>250)gone(t)
   else if(want&&!t.p&&far<best){best=far;next=t}
   if(t.p)t.p.visible=want&&seen(t.a,t.b)
  }
  if(next&&!job)begin(next)
  if(job)work(best<60?6:stressed?1.6:2.6)
  for(const c of chunks)c.p.visible=Math.abs(c.s-s)<(stressed?165:215)&&seen(c.s-45,c.s+45)
  for(let i=0;i<boxes.length;i++)boxes[i].visible=!d.road33.found.includes(i)&&Math.abs(supplies35[i].s-s)<120
  road.roughness=.79-.53*sky.rain
  for(const o of doors){
   const far=(s-o.s)*-o.face // 양수면 입구 안쪽
   const dark=depth?0:ease(-far,3,26),light=depth?ease(far,5,64):0
   o.dark.material.opacity=dark*.96;o.dark.visible=dark>.01&&-far<230
   o.bright.material.opacity=light*.97;o.bright.visible=light>.01
   o.halo.visible=light>.2;o.halo.material.opacity=.42*light
  }
  let first=null,second=null
  for(const q of spots){
   const n=Math.abs(q.s-s);q.glow.visible=n<95&&(depth>0||n<60);q.glow.material.opacity=.5*sky.power
   if(n<30){if(!first||n<first.n){second=first;first={q,n}}else if(!second||n<second.n)second={q,n}}
  }
  // 입구를 지나며 등불이 서서히 켜진다.
  const lit=n=>{const q=ease(24-n,0,20)*.4;return q+(1-q)*ease(depth,0,8)}
  for(const [i,o] of [first,second].entries()){
   bulbs[i].intensity=o?lit(o.n)*58*(1-ease(o.n,17,30))*sky.power:0
   if(o)bulbs[i].position.set(o.q.x,o.q.y-.5,o.q.z)
  }
  return {depth,shade:ease(depth,0,24)}
 }}
}
