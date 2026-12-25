// 34.17.0에서 더한 길가 볼거리의 모습. 모두 구역 조각에 바로 적으므로 그리기 수가 늘지 않는다.
// 지금 자리 기준으로 x는 오른쪽, z는 뒤쪽이고 앞은 -z다.
const noise=(a,b=0)=>{const n=Math.sin(a*127.1+b*311.7)*43758.5453;return n-Math.floor(n)}
const ink=0x252b2d,steel=0x6c7678,glassy=0x24353c,cream=0xdedbce
function wheel(p,x,z,r=.42,w=.26){
 // 옆으로 누운 원통. 면은 여덟 개면 넉넉하다.
 const n=10,ring=(k,s)=>Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n;return p.point(x+s*w/2,r+k*Math.sin(a),z+k*Math.cos(a))})
 const a=ring(r,-1),b=ring(r,1),side=Math.sign(x)||1,hub=ring(r*.55,side*1.04),mid=p.point(x+side*w*.52,r,z)
 for(let i=0;i<n;i++){
  const j=(i+1)%n
  p.face([a[j],a[i],b[i],b[j]],0x202124)
  const rim=side>0?b:a
  p.face(side>0?[rim[j],rim[i],mid,mid]:[rim[i],rim[j],mid,mid],0x202124)
  p.face(side>0?[hub[j],hub[i],mid,mid]:[hub[i],hub[j],mid,mid],0x8b8d88)
 }
}
const lamps=(p,y,z,w=1.2)=>{p.box(ink,0,y,z,w,.08,.32);p.box(0xb3241e,-w*.27,y+.1,z,w*.4,.15,.24);p.box(0x1e4fa8,w*.27,y+.1,z,w*.4,.15,.24)}
// 뭉툭한 바위. 네모난 충돌 자리를 크게 벗어나지 않는다.
function rock(p,q){
 const n=8,color=[0x7b766b,0x6d6a62,0x857c6d][q.seed%3],ring=(k,y,o)=>Array.from({length:n},(_,i)=>{const a=(i+o)*2*Math.PI/n,r=k*(.86+.26*noise(q.seed+i,k*7));return p.point(Math.cos(a)*q.w*r,y*(.93+.12*noise(q.seed+i*3,y)),Math.sin(a)*q.h*r)})
 const a=ring(1.12,-.25,0),b=ring(1.05,q.height*.46,.2),c=ring(.62,q.height*.86,.35),top=p.point(q.w*.08,q.height*.98,-q.h*.06)
 for(let i=0;i<n;i++){const j=(i+1)%n;p.face([a[j],a[i],b[i],b[j]],color,'rock',1.6,[.62,.62,.92,.92]);p.face([b[j],b[i],c[i],c[j]],color,'rock',1.6);p.face([c[j],c[i],top,top],color,'rock',1.6)}
}
function patrol(p){
 p.box(cream,0,.62,0,1.8,.56,4.55);p.box(ink,0,.36,0,1.7,.2,4.3);p.box(cream,0,1.42,.25,1.5,.1,1.9)
 p.box(glassy,0,1.14,.25,1.56,.5,2.25);for(const z of [-.86,.25,1.36])p.box(cream,0,1.14,z,1.6,.5,.07)
 for(const d of [-1,1]){p.box(0x1f4c86,d*.905,.7,0,.02,.2,4.4);p.box(0xe0b13c,d*.905,.55,0,.02,.07,4.4);p.box(0xe9e2c4,d*.6,.7,-2.29,.36,.16,.05);p.box(0x8f2b22,d*.6,.74,2.29,.36,.16,.05);for(const z of [-1.42,1.42])wheel(p,d*.8,z,.34,.22)}
 lamps(p,1.52,.2)
 // 열려 있는 앞문.
 const c=p.c,s=p.s,a=p.point(-.9,0,-.72),o=[p.ox,p.oy,p.oz];p.ox=a[0];p.oy=a[1];p.oz=a[2];p.c=c*Math.cos(-.9)-s*Math.sin(-.9);p.s=s*Math.cos(-.9)+c*Math.sin(-.9)
 p.box(cream,0,.72,.5,.06,.62,1);p.box(glassy,0,1.2,.55,.05,.36,.8);[p.ox,p.oy,p.oz]=o;p.c=c;p.s=s
}
function ambulance(p){
 p.box(cream,0,.98,-1.75,1.9,1.02,1.55);p.box(glassy,0,1.55,-1.72,1.78,.52,1.12);p.box(cream,0,1.86,-1.5,1.8,.12,1.3)
 p.box(cream,0,1.42,.75,2.02,1.95,3.5);p.box(ink,0,.4,0,1.86,.24,5)
 for(const d of [-1,1]){
  p.box(0xb7352a,d*1.015,1.05,.75,.02,.3,3.46);p.box(0xb7352a,d*.955,1.05,-1.75,.02,.22,1.5)
  // 옆면의 붉은 십자.
  p.box(0xb7352a,d*1.017,1.82,.7,.02,.66,.2);p.box(0xb7352a,d*1.017,1.82,.7,.02,.2,.66)
  p.box(0xe9e2c4,d*.66,.92,-2.54,.36,.2,.05);p.box(0x8f2b22,d*.84,.95,2.52,.2,.34,.05)
  for(const z of [-1.7,1.6])wheel(p,d*.86,z,.4,.26)
 }
 // 뒷문은 열려 있고 안에 들것이 보인다.
 p.box(0x26302f,0,1.4,2.51,1.66,1.62,.03);p.box(0xe9e6dc,0,1.02,2.6,.56,.1,.5);p.box(0x9fb4b0,0,.96,2.56,.62,.06,.5)
 for(const d of [-1,1]){p.box(cream,d*1.3,1.42,2.72,.62,1.7,.06);p.box(glassy,d*1.3,1.78,2.76,.36,.42,.02)}
 lamps(p,1.96,-1.5,1.4)
}
function engine(p){
 const red=0xa32a20
 p.box(ink,0,.5,0,2.2,.34,7.4);p.box(red,0,1.5,-2.95,2.4,1.9,1.75);p.box(glassy,0,1.98,-3.03,2.3,.72,1.68);for(const x of [-1.16,1.16])p.box(red,x,1.98,-2.6,.1,.76,.14)
 p.box(red,0,1.58,.95,2.42,1.86,5.7);p.box(0xe5dfcb,0,1.06,-3.86,2.34,.2,.03)
 for(const d of [-1,1]){
  p.box(0xe5dfcb,d*1.215,1.02,0,.02,.18,7.4)
  // 옆 공구함의 은색 셔터.
  for(let i=0;i<4;i++){const z=-1.15+i*1.36;p.box(0xa9adaa,d*1.216,1.78,z,.02,1.06,1.18);p.box(0x6d7371,d*1.23,1.3,z,.02,.05,1.1)}
  p.box(0xe9e2c4,d*.86,.98,-3.86,.4,.24,.05);p.box(0xe0a23c,d*1,2.36,3.82,.22,.12,.05)
  for(const z of [-2.75,1.55,2.75])wheel(p,d*.98,z,.5,.32)
 }
 // 지붕 위 사다리와 뒤쪽 호스.
 for(const x of [-.42,.42])p.box(0xc3c4bd,x,2.66,.75,.07,.1,6.1);for(let i=0;i<13;i++)p.box(0xc3c4bd,0,2.66,-2.1+i*.47,.84,.05,.06)
 p.box(0x3a3f40,0,1.6,3.815,1.7,1.3,.02);p.tube(0xb7a06a,-.3,1.35,3.95,.3,.3,.5,10);p.box(red,.5,1.35,3.9,.5,.6,.2)
 lamps(p,2.52,-2.9,1.7)
}
function camp(p,sign,board,plain){
 const c=0x4d5a43,P=(x,y,z)=>p.point(x,y,z),w=1.5,h=1.7,e=1.75,t=2.42
 p.box(c,0,e/2,0,w*2,e,h*2,'cloth',1.2)
 for(const d of [-1,1]){p.face(d>0?[P(w+.14,e-.05,h+.1),P(w+.14,e-.05,-h-.1),P(0,t,-h-.1),P(0,t,h+.1)]:[P(-w-.14,e-.05,-h-.1),P(-w-.14,e-.05,h+.1),P(0,t,h+.1),P(0,t,-h-.1)],0x59684c,'cloth',1.2)
  const z=d*(h+.02);p.face(d>0?[P(-w,e,z),P(w,e,z),P(0,t-.04,z),P(0,t-.04,z)]:[P(w,e,z),P(-w,e,z),P(0,t-.04,z),P(0,t-.04,z)],c,'cloth',1.2)}
 // 길 쪽으로 걷어 올린 문과 안내판.
 p.box(0x1b211d,w+.01,.86,0,.02,1.62,1.1);for(const z of [-.62,.62])p.box(0x6b7a5b,w+.05,.9,z,.1,1.7,.16,'cloth')
}
function nook(p,q){
 // 담요를 씌운 상자 더미와 배낭.
 const c=[0x8a6b47,0x9a7a50,0x7c6244][q.seed%3],b=[0x7c3d33,0x3c5a63,0x59623f][q.seed%3]
 p.box(c,-.16,.2,0,.5,.4,.58,'wood',.8);p.box(0xb99868,-.13,.52,.03,.42,.24,.46);p.box(0x6d5a3a,-.13,.645,.03,.44,.015,.08)
 p.box(b,.27,.27,.04,.32,.5,.42,'cloth',.6);p.box(b,.27,.2,-.2,.24,.24,.1,'cloth',.6);p.box(0x2b2f2c,.27,.54,.04,.2,.05,.1)
}
function post(p){
 p.box(0x1f3f66,0,.32,0,1.12,.6,.56);p.box(0x27507f,0,.66,0,1.14,.1,.58);p.box(0xe0b13c,0,.4,0,1.13,.1,.57);p.box(0xd9d6c8,0,.52,-.285,.3,.12,.02);p.box(0xd9d6c8,0,.52,.285,.3,.12,.02)
}
function bin(p,q){
 // 의류 수거함. 뒤에 한 사람이 숨을 만하다.
 const c=[0x4a7a57,0x3d6478,0x9a4b35][q.seed%3]
 p.box(c,0,.68,0,1.18,1.2,.94);p.box(c,0,1.3,-.04,1.22,.1,1.02);for(const d of [-1,1]){p.box(ink,0,1.02,d*.475,.72,.2,.02);p.box(0xe4dcc8,0,.62,d*.475,.66,.24,.015)}
 p.box(ink,0,.06,0,1.1,.12,.86)
}
export function drawProp35(q,{solid,sign},board,plain){
 const p=solid
 if(q.kind==='rock')rock(p,q);else if(q.kind==='patrol')patrol(p);else if(q.kind==='ambulance')ambulance(p);else if(q.kind==='engine')engine(p)
 else if(q.kind==='camp')camp(p,sign,board,plain);else if(q.kind==='nook')nook(p,q);else if(q.kind==='post')post(p);else if(q.kind==='bin')bin(p,q)
 else return false
 return true
}
// 전망 쉼터. 기둥 넷 위에 얇은 지붕을 얹고 길 바깥을 보는 긴 의자를 둔다.
export function drawHut35(h,y,lean,{solid,sign},board,plain){
 solid.at(h.x,y,h.z,h.yaw,lean)
 solid.box(0x8d8a80,0,.03,0,2.3,.1,4.1,'stone',2)
 for(const x of [-.85,.85])for(const z of [-1.7,1.7])solid.tube(0x6d4f36,x,1.28,z,.07,.07,2.5,6,'wood')
 const P=(x,y,z)=>solid.point(x,y,z)
 for(const d of [-1,1]){const r=d>0?[P(1.3,2.46,2.15),P(1.3,2.46,-2.15),P(0,2.98,-2.15),P(0,2.98,2.15)]:[P(-1.3,2.46,-2.15),P(-1.3,2.46,2.15),P(0,2.98,2.15),P(0,2.98,-2.15)];solid.face(r,0x8a4b34,'roof',1.6);solid.face([r[1],r[0],r[3],r[2]],0x6d4f36,'wood',1.6,[.6,.6,.6,.6])
  const z=d*2.1;solid.face(d>0?[P(-1.25,2.46,z),P(1.25,2.46,z),P(0,2.96,z),P(0,2.96,z)]:[P(1.25,2.46,z),P(-1.25,2.46,z),P(0,2.96,z),P(0,2.96,z)],0x7a5a3d,'wood',1.4)}
 const x=h.side*.62;solid.box(0x8a6a45,x,.46,0,.42,.07,2.16,'wood',1.2);for(const z of [-.8,.8])solid.box(0x5b5f5c,x,.22,z,.34,.44,.1)
 // 바깥쪽 난간.
 for(const z of [-1.7,0,1.7])solid.box(0x6d4f36,h.side*1.05,.5,z,.08,1,.08,'wood');for(const v of [.55,.98])solid.box(0x7a5a3d,h.side*1.05,v,0,.06,.09,3.5,'wood')
 for(const d of [-1,1]){for(const o of [solid,sign])o.at(h.x,y,h.z,h.yaw+(d<0?Math.PI:0),d*lean);solid.box(0x5b4632,0,2.3,2.08,1.4,.34,.05,'wood');board(sign,plain.view,0,2.3,2.112,1.3,.26)}
}
// 비탈에서 흘러내린 흙. 길 위에서는 발목 높이보다 낮아 걸리지 않는다.
export function drawSlide35(at,s0,face,ground,tile){
 const row=s=>{const k=Math.max(0,1-((s-s0)/7.5)**2),wob=.5*noise(Math.round(s*2),3);return [[2.3+(1-k)*2.4+wob,.0],[3.5+(1-k)*1.8+wob,.1*k],[4.7+(1-k),.3*k],[6,.75*k],[8.2,1.9*k+.02]].map(([u,h])=>{const p=at(s,u);return [p.x,ground(p.x,p.z)+h+.012,p.z]})}
 let a=row(s0-7.5)
 for(let i=1;i<=10;i++){const b=row(s0-7.5+i*1.5);for(let j=0;j<4;j++)face([a[j],a[j+1],b[j+1],b[j]],[0x7a6448,0x73603f,0x806a4c][(i+j)%3],'rock',2.2,[.8,.92,.92,.8]);a=b}
}
