// 제공된 학교 사진의 색과 가구를 본떠 만든 모형. 사람·작품·문서를 옮기지 않는다.
// 눈에 들어오는 방을 처음 만들 때만 외곽선을 계산한다. 교구마다 별도 렌더 호출은 없다.
const tau=Math.PI*2,steel=0xa7b1b4,coal=0x333d42,ivory=0xf5f0df
const wood=(p,c,x,y,z,w,h,d)=>p.box(c,x,y,z,w,h,d,'wood',1.12,true)
const leaf=[0x4a8740,0x9cb355,0x729238,0x345b35]
function flower(p,x,y,z,c,s){
 p.tube(c,x,y+.39*s,z,.43*s,.61*s,.77*s,7)
 p.tube(0x483326,x,y+.78*s,z,.5*s,.5*s,.03*s,7)
 for(let i=0;i<8;i++){
  const a=i*2.4,k=(i%4)*.14+.27
  const tip=(l,w,h)=>p.point(x+(Math.sin(a)*l+Math.cos(a)*w)*s,y+h*s,z+(Math.cos(a)*l-Math.sin(a)*w)*s)
  const points=[tip(0,0,.78),tip(k,-.29,1.47),tip(k*1.62,0,2.1-k*1.2),tip(k,.27,1.54)]
  p.face(points,leaf[i%4],'',1,[.47,.86,1,.76])
  p.face(points.reverse(),leaf[i%4],'',1,[.7,1,.8,.46])
 }
}
export function plants43(p){
 for(const [i,z]of [-1.68,-1.33,-.74,.62,.99,1.49].entries())flower(p,0,1.06,z,[0xe8ceac,0xd68452,0xe7f0db][i%3],i%2?.19:.142)
}
export function blind43(p,id,h,b,y){
 const library=id==='library',c=library?0x744531:0x9eb397,w=h[1]-h[0]+.09,x=(h[0]+h[1])/2,t=h[3]+.06,z=b-.075
 if(library)for(const e of [-1,1])p.box([2.2,1.24,.84],x+e*(w/2+.17),y+1.415,b-.026,.36,2.83,.045,'brick',1.86)
 p.box(library?0x402f27:0xe9ecdd,x,t,z,w+.072,.076,.092,'',1,true)
 const n=(library?5:3)+(x>0?3:0)
 for(let k=0;k<n;k++)p.box(c,x,t-.073-k*.065,z,w,.057,.028,'',1,false,.7)
 p.box(c,x,t-.055-n*.065,z,w+.01,.032,.04,'',1,true)
 p.box(0xc7c1b2,x-w/2+.038,t-.49,z-.032,.009,.98,.009)
}
// 단단한 상자 모서리 대신 봉제선을 따라 앉은 자리와 두 봉우리를 잇는다.
function bean(p,x,z,color,dir){
 const rings=[[.034,.85,.9,-.02],[.125,1,1,0],[.22,.82,.85,.045],[.32,.76,.5,.17],[.65,.56,.26,.33],[.77,.5,.08,.382]]
 let prev
 for(const [i,[y,width,depth,d]]of rings.entries()){
  const row=Array.from({length:16},(_,j)=>{
   const a=tau*j/16,u=Math.cos(a),v=-Math.sin(a),seam=j%4?.955:1.04
   return p.point(x+dir*i*.012+.356*seam*width*u,y+(i<2?.02:i===2?.08:i===3?.16:.09)*(u*u-.5),z+d+.426*seam*depth*v)
  })
  for(let j=0;j<16;j++){
   const k=(j+1)%16,light=i>2?.86:1
   if(prev)p.face([prev[j],prev[k],row[k],row[j]],color,'',1,[i===1?.37:light,.73,1,.94])
   if(i===5){const mid=p.point(x+.06*dir,.73,z+d);p.face([row[j],row[k],mid,mid],color)}
  }
  prev=row
 }
}
export function reading43(p){
 const green=0xb9cc54,gold=0xf6bd26
 wood(p,0xd7ab72,0,.046,0,3.42,.092,1.805)
 for(const [y,h,c,w,d,z]of [[.215,.25,0x93a937,3.4,.745,.48],[.373,.085,green,3.4,.765,.48],[.577,.315,gold,3.4,.245,.715],[.75,.06,0xffcf45,3.4,.26,.71]]){
  p.box(c,0,y,z,w,h,d,'',2,false,.69)
  const edge=y>.4?1.57:1.31
  p.box(c,edge,y,(z-d/2-.88)/2,d,h,z-d/2+.88,'',2,false,.69)
 }
 for(let k=0;k<4;k++)p.box(0xa1b44b,-1.14+.638*k,.374,.369,.008,.089,.49)
 for(const [i,x]of [.093,.66].entries()){
  const z=i?-.33:-.245
  p.tube(ivory,x,.54,z,.271,.264,.036,14)
  for(let j=0;j<3;j++)p.tube(steel,x+Math.sin(tau*j/3)*.176,.307,z+Math.cos(tau*j/3)*.176,.015,.022,.436,5,'',false)
 }
 bean(p,-.49,-.374,0xf26f53,1);bean(p,-1.264,-.397,0x178aaf,-1)
}
// 폭이 다른 두 복도에 같은 무늬를 맞춘다. 책장은 위칸에서 아래로 내려가며 가운데가 낮아진다.
export function corner43(p,q){
 const half=q.yaw?q.h:q.w,L=half-.03,w=L/3
 const tri=(c,a,b,d)=>{
  const pt=([x,h])=>p.point(x*L,h,-.172),e=pt(d)
  p.face([pt(a),pt(b),e,e],c)
 }
 p.box(0xeedfbf,0,1.4,-.197,L*2,2.8,.04)
 tri(0x178999,[-1,0],[-.5,0],[-1,2.74])
 tri(0x99cfb3,[-1,2.74],[-.49,0],[-.53,1.94])
 tri(0xd8517d,[-.52,2.1],[0,.62],[.38,1.55])
 tri(0x56aab4,[.04,.58],[1,.015],[.39,1.54])
 tri(0xa4bc78,[.4,1.56],[1,.05],[1,2.75])
 const circle=(x,y,r,c)=>{
  const P=a=>p.point(x*L+Math.cos(a)*r,y+Math.sin(a)*r,-.165),m=p.point(x*L,y,-.165)
  for(let i=0;i<14;i++)p.face([P(tau*i/14),P(tau*(i+1)/14),m,m],c)
 }
 circle(-.865,1.44,.108,0xeafaf1);circle(.78,1.92,.052,0xecf3c7)
 p.box(0x63463c,0,2.107,-.146,.985,.99,.05)
 for(let i=0;i<8;i++)p.panel(0xeadfce,0,1.69+i*.117,-.117,.95,.04)
 p.box(0x4d3630,0,2.638,-.119,1.05,.094,.11)
 const col=[0xc04d4a,0xffdc73,0x45797b,0x768448,0xd2bb98,0x5d6ba3]
 for(let i=0;i<6;i++){
  const x=(i-2.5)*w,h=[1.36,1.36,.88,.68,.88,1.36][i],levels=Math.round(h/.42)
  p.box(0x795233,x,h/2,-.13,w-.01,h,.044)
  for(const s of [-1,1])wood(p,0xd6aa77,x+s*(w-.02)/2,h/2,.044,.021,h,.32)
  for(let j=0;j<=levels;j++){
   const y=.043+(h-.043)*j/levels
   wood(p,0xddaf72,x,y,.044,w-.04,.033,.326)
   if(j===levels)continue
   const lean=i*3+j
   for(let k=0;k<5;k++){
    const c=col[(lean+k)%6],t=.21+(lean*k+2*k+i)%4*.018
    if(lean%3===2)p.box(c,x-.01,y+.04+.045*k,.019,.266,.041,.209)
    else{
     const u=x-w*.32+k*(w-.1)/6
     p.box(c,u,y+t/2+.02,.03,.045,t,.22)
     p.panel(ivory,u,y+.072,.146,.034,.024)
    }
   }
  }
  if(i!==3)flower(p,x,h+.016,.012,[0xe4dbc0,0xcf8250,0xddd9af][i%3],.106)
 }
}
export function readerDesks43(p,tall,w){
 wood(p,0xe9ba83,0,tall-.03,0,w,.06,.76)
 for(const e of [-1,1]){
  p.box(coal,0,tall-.08,e*.33,w-.08,.05,.038)
  for(const d of [-1,1])p.box(coal,e*(w/2-.07),.338,d*.33,.044,.676,.044)
  for(let k=0;k<3;k++){
   const x=(k-1)*w/3.3,c=e<0?0xad4431:0xc9ba99
   p.box(c,x,.42,e*.52,.39,.066,.34,'',2,true)
   p.box(c,x,.607,e*.678,.385,.34,.05,'',2,true)
   for(const d of [-1,1])p.box(coal,x+d*.143,.206,e*.52,.032,.415,.25)
  }
 }
 for(const [i,c]of [0x7d3a34,0x2f5a6b,0x8a7a3a].entries()){
  const x=(i-1)*.46,z=i%2?.12:-.1
  p.box(c,x,tall+.02,z,.24,.04,.3)
  p.box(ivory,x+.018,tall+.02,z,.218,.022,.295)
 }
}
// 파란색 등받이는 위아래로 나누어 손잡이 홈을 남긴다.
export function pupil43(p,seed,y){
 const blue=seed%3?0x457ba0:0x678eaa,rim=0x789096
 p.box(0xf4f2e5,0,y-.018,0,.466,.034,.674,'',1,true)
 p.box(rim,0,y-.041,0,.462,.014,.67)
 p.box(0xcdd2cc,-.04,y-.103,0,.35,.12,.574,'',1,true)
 p.box(0x565758,.14,y-.099,0,.011,.077,.515)
 p.box(blue,.284,.419,0,.361,.046,.391,'',1,true)
 p.box(blue,.446,.608,0,.036,.169,.393,'',1,true)
 p.box(blue,.452,.773,0,.041,.049,.39,'',1,true)
 for(const e of [-1,1]){
  p.box(blue,.45,.717,e*.145,.04,.067,.101)
  p.box(steel,0,.328,e*.298,.043,.62,.044)
  p.box(rim,0,.042,e*.298,.416,.04,.044)
  p.box(steel,.286,.039,e*.16,.353,.03,.032)
  for(const d of [-1,1]){
   p.box(steel,.29+.127*d,d<0?.22:.384,e*.16,.029,d<0?.35:.668,.031)
   p.box(coal,.286+.146*d,.017,e*.16,.053,.035,.038)
   p.box(coal,d*.18,.018,e*.298,.064,.036,.046)
  }
 }
 if(seed%3===0){
  const c=seed%2?0x355064:0x9f473a
  p.box(c,-.04,y+.018,.1,.2,.035,.26);p.box(ivory,-.04,y+.018,.112,.197,.02,.251)
  p.box(ivory,-.04,y+.037,.16,.124,.004,.067)
 }
 if(seed%4===1){
  p.box(0xb0402f,.217,.34,-.36,.19,.31,.115)
  p.box(0x882c26,.21,.309,-.42,.141,.146,.035)
  p.box(0x441f22,.197,.493,-.32,.049,.06,.11)
 }
}
export function tv43(p,y){
 p.box(0xf4f4e7,-4.333,y+1.672,-3.5,.052,1.45,5.12)
 p.box(0x4d5e63,-4.289,y+1.672,-3.58,.072,1.269,2.17,'',2,true)
 p.box(0x131f28,-4.244,y+1.672,-3.58,.028,1.215,2.123)
 p.box(0x9ca9ac,-4.269,y+.929,-3.5,.174,.046,5.12)
 p.box(0x314342,-4.231,y+1.029,-3.58,.078,.034,.62)
 p.box(0x6fceaf,-4.22,y+1.084,-2.6,.008,.016,.03,'lit')
 for(const [i,c]of [0xbd4036,0x2c5353,0x3369ad].entries())p.box(c,-4.252,y+.965,-1.57-i*.19,.031,.026,.136)
 p.box(0x304a58,-4.217,y+1.006,-5.02,.07,.102,.21)
}
// 같은 나뭇결을 계속 이어 그리되 가구 밑과 벽 모서리의 간접광은 줄인다.
// 움직이는 그림자나 새 텍스처 없이 실내를 만들 때 한 번만 계산한다.
export function boards43(p,a0,a1,b0,b1,y,props){
 const n=Math.ceil((a1-a0)/.315),m=Math.ceil((b1-b0)/.322)
 const color=[1.91,1.58,1.21]
 let row=[]
 for(let j=0;j<=m;j++){
  const z=b0+(b1-b0)*j/m,v=(b1-z)/1.7,next=[]
  for(let i=0;i<=n;i++){
   const x=a0+(a1-a0)*i/n,u=(x-a0)/1.7
   let shadow=Math.min(.61,Math.min(x-a0,a1-x,z-b0,b1-z))*.49+.705
   for(const q of props){
    const dx=Math.max(0,Math.abs(x-q.a)-q.w),dz=Math.max(0,Math.abs(z-q.b)-q.h)
    const w=q.look==='pupil'||q.look==='table'?.74:.47
    shadow=Math.min(shadow,w+(dx*dx+dz*dz)*2.35)
   }
   next.push([p.point(x,y,z),[u,v],shadow])
   if(i&&j){
    const f=[next[i-1],next[i],row[i],row[i-1]]
    p.face(f.map(k=>k[0]),color,'wood',1.7,f.map(k=>k[2]),f.map(k=>k[1]))
   }
  }
  row=next
 }
}
