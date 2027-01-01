import {at35,height35} from './street35.js'
import {gardens43,furniture43,promenade43} from './garden43.js'

// 학교 사진 속 여문공원, 여수시의 여문문화의 거리 사진을 바탕으로 만든 산책 공간.
// 보도와 바닥의 경사를 맞추고, 거리 타일과 같은 표면 묶음에 합친다.
const wood=[2.5,2.08,1.55],steel=0x77868c,black=0x293035,ivory=0xe2e2d1,red=0xcf4731,blue=0x28628f
const tau=Math.PI*2
function place(p,s,u,turn=0){
 const q=at35(s,u)
 p.at(q.x,height35(q.x,q.z),q.z,q.yaw-Math.PI/2+turn)
}
function roundel(p,s,u,r,h,c,n=16){
 const pt=(a,b)=>{const q=at35(a,b);return [q.x,height35(q.x,q.z)+h,q.z]}
 const m=pt(s,u)
 for(let i=0;i<n;i++){
  const at=j=>pt(s+r*Math.sin(j*tau/n),u+r*Math.cos(j*tau/n))
  p.face([at(i),at(i+1),m,m],c)
 }
}
function* ground({solid:p,leaf},{strip,main,bush},{a,b,play},high){
 const lane=v=>promenade43(a,v)
 const color=play?[1.38,.99,.65]:[1.36,1.37,1.35]
 for(let s=a-.18;s<b+.1;s+=1.5){
  const e=Math.min(s+1.5,b+.16)
  strip(p,main,s,e,-38.6,-12.29,.107,color,'stone',2.15)
  strip(p,main,s,e,v=>lane(v)-1.44,v=>lane(v)+1.44,.118,[1.79,.61,.4],'stone',1.8)
  for(const i of [-1.49,1.42])strip(p,main,s,e,v=>lane(v)+i,v=>lane(v)+i+.07,.122,ivory)
  if(play){
   const curve=v=>-28.5+Math.sin((v-a)*.48)*1.68
   strip(p,main,s,e,-38.4,curve,.122,[.25,1.22,.61],'stone',2.5)
   strip(p,main,s,e,curve,-24.5,.122,[.17,.85,1.68],'stone',2.5)
   strip(p,main,s,e,v=>curve(v)-.38,v=>curve(v)+.38,.13,[1.62,1.55,1.25],'stone',2.5)
  }else{
   strip(p,main,s,e,-36,-35.72,.12,[.47,.46,.43],'stone')
   if(s>3769&&s<3778)strip(p,main,s,e,-34,-22,.119,[.65,.75,.76],'stone',1.25)
  }
 }
 yield
 // 막힌 세 변에 낮은 기단, 난간, 담쟁이를 놓아 갈 수 있는 곳을 표시한다.
 for(const d of [-1,0,1]){
  const len=d?26:b-a,at=i=>d?[d<0?a:b,-12.4-i]:[a+i,-38.4]
  for(let i=0;i<=len+.01;i+=.5){
   const [s,u]=at(i),n=i%2===0
   place(p,s,u,d?Math.PI/2:0)
   if(n)p.box(black,0,.49,0,.075,1.03,.075)
   if(i<len){
    const j=i%2===0?Math.min(2,len-i):0
    if(j){
     const center=at(i+j/2)
     place(p,...center,d?Math.PI/2:0)
     p.box([.87,.87,.79],0,-.25,0,j+.02,.94,.32,'stone',1.8)
     for(const y of [.53,.95])p.box(steel,0,y,0,j+.02,.05,.066)
    }
   }
   if((high||i%1===0)&&i>1){const q=at35(s,u);bush(leaf,q.x,height35(q.x,q.z)+.25,q.z,.58+Math.sin(i)*.1,s+u)}
  }
  yield
 }
 if(play)for(let i=0;i<9;i++)roundel(p,a+1.1+i*2.38,-26.1+.64*Math.sin(i),.32+i%3*.09,.042,ivory,10)
 else for(let i=0;i<6;i++){
  const s=3774.35,u=-23.5-i*1.82
  roundel(p,s,u,.74,.029,0x728d93)
  roundel(p,s,u,.54,.033,0x85a7ad)
  roundel(p,s,u,.16,.037,0x596467,8)
  roundel(p,s,u,.09,.041,ivory,8)
 }
}
// 27개의 남색 정육면체를 두 축으로 기울인다. 축의 회전은 마당을 만들 때만 계산한다.
function sculpture(p){
 p.box(0x404245,0,.11,0,2.62,.29,2.62)
 p.box([1.6,1.61,1.59],0,.27,0,2.4,.12,2.4,'stone',2)
 const point=(x,y,z)=>{
  const a=(x-z)*.7071,b=(z+x)*.7071
  return p.point(a,2.21+y*.76-b*.65,y*.65+b*.76)
 }
 for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)for(let k=-1;k<=1;k++){
  const c=0x203678+((i+2*j+4*k+8)%4)*0x050914
  const at=(a,b,d)=>point(.78*i+.352*a,.78*j+.352*b,.78*k+.352*d)
  for(const d of [-1,1]){
   p.face([at(-d,-1,d),at(d,-1,d),at(d,1,d),at(-d,1,d)],c)
   p.face([at(d,-1,d),at(d,-1,-d),at(d,1,-d),at(d,1,d)],c)
   p.face([at(-d,d,1),at(d,d,1),at(d,d,-1),at(-d,d,-1)],c)
  }
 }
}
function holes(p){
 p.box(black,0,.07,0,2.2,.2,.86)
 for(let i=0;i<3;i++){
  const pt=(j,d,r)=>{
   const a=j*tau/16,x=Math.sin(a),y=Math.cos(a),w=Math.max(Math.abs(x),Math.abs(y))
   return p.point(r?x*.875/w:x*.235,.64+i*.99+(r?y*.5/w:y*.235),d*.26)
  }
  for(let j=0;j<16;j++){
   const a=pt(j,1),b=pt(j+1,1),c=pt(j+1,-1),d=pt(j,-1)
   p.face([a,b,pt(j+1,1,1),pt(j,1,1)],black)
   p.face([c,d,pt(j,-1,1),pt(j+1,-1,1)],black)
   p.face([d,c,b,a],steel)
   p.face([pt(j,1,1),pt(j+1,1,1),pt(j+1,-1,1),pt(j,-1,1)],0x555c63)
  }
 }
}
function gazebo(p){
 place(p,3805.2,-21.4)
 for(const x of [-1.82,1.82])for(const z of [-1.82,1.82]){
  p.box(wood,x,1.42,z,.24,2.96,.24,'wood',1.65)
  p.box(0x716356,x,.16,z,.32,.58,.32)
  p.box(0x773d21,x,2.55,z,.38,.22,.38)
 }
 for(const d of [-1,1]){
  p.box(wood,0,2.72,d*1.82,4.56,.27,.21,'wood',1.7,true)
  p.box(wood,d*1.82,2.72,0,.21,.27,4.56,'wood',1.7,true)
 }
 p.box(0x522b18,0,2.88,0,5.04,.16,5.04,'',3,true)
 for(let i=0;i<8;i++)p.box(0x3b2a21,-2.35+i*.67,2.76,0,.115,.16,5.22,'',2,true)
 for(let i=0;i<6;i++){
  const w=2.68-.405*i,h=2.91+.17*i
  for(let k=0;k<4;k++){
   const v=j=>p.point(j===0||j===3?-w:w,h,j<2?w:-w)
   const q=j=>p.point((j===0||j===3?-1:1)*(w-.5),h+.2,(j<2?1:-1)*(w-.5))
   p.face([v(k),v((k+1)%4),q((k+1)%4),q(k)],i%2?0x42444a:0x373b40)
  }
 }
 p.tube(0x3c3031,0,4.06,0,.33,.055,.42)
}
// 노란 등대, 나선 미끄럼틀, 빨간 선실과 난간을 둔 배 모양 놀이대.
function lighthouse(p,high){
 for(let i=0;i<5;i++)p.tube(i%2?ivory:0xe9ae30,0,.435+.84*i,0,1.01-.048*i,.962-.048*i,.845,16)
 p.tube(0xf0b927,0,4.2,0,1.17,1.17,.18,16)
 p.tube(blue,0,4.71,0,.6,.6,.92,12)
 for(let i=0;i<12;i++){
  const a=tau*i/12
  p.tube(ivory,.62*Math.cos(a),4.71,.62*Math.sin(a),.04,.04,.93,4)
  p.tube(steel,1.08*Math.cos(a),4.56,1.08*Math.sin(a),.026,.026,.58,4)
 }
 p.tube(ivory,0,4.88,0,1.11,1.11,.079,16)
 p.tube(0xeaae22,0,5.35,0,.87,.09,.5,16)
 p.tube(black,0,5.7,0,.055,.04,.31)
 const n=high?34:21
 const pt=(i,j)=>{
  const a=i/n*6.16-.28,h=.35+i/n*3.68,b=j*Math.PI/4
  const r=1.68+.4*Math.sin(b)
  return p.point(Math.sin(a)*r,h-.32*Math.cos(b),Math.cos(a)*r)
 }
 for(let i=0;i<n;i++)for(let j=-2;j<2;j++){
  const a=pt(i,j),b=pt(i,j+1),c=pt(i+1,j+1),d=pt(i+1,j)
  p.face([a,b,c,d],ivory)
  p.face([d,c,b,a],0xdbdbd2)
 }
}
function ship(p){
 p.box(blue,0,.45,0,5.35,.95,2.86)
 p.box(ivory,0,1.09,0,5.41,.41,2.95)
 p.box(red,0,1.35,0,5.38,.18,3.02)
 p.box(ivory,-.26,2.3,0,3.02,1.8,2.37)
 p.box(red,-.26,3.24,0,3.42,.22,2.69,'',3,true)
 for(const d of [-1,1]){
  for(let j=-2;j<3;j++)p.box(blue,-.26+j*.54,2.63,d*1.195,.42,.54,.052)
  for(const z of [-.7,0,.7])p.box(blue,-.26+d*1.52,2.63,z,.054,.54,.5)
  for(let j=-4;j<=4;j++)p.tube(ivory,j*.64,1.77,d*1.45,.031,.031,.74,5)
  p.box(red,0,2.14,d*1.45,5.22,.075,.076)
 }
 p.tube(steel,0,3.78,0,.063,.048,1.04,6)
 p.box(red,.31,4,0,.59,.37,.042)
 for(const x of [-1.65,0,1.65]){
  p.box(0x20303c,x,.48,1.45,.72,.81,.06)
  p.box(red,x,.64,1.51,.32,.28,.1)
 }
}
function bench(p,z,back){
 for(let j=-1;j<2;j++)p.box(wood,0,.51,z+j*.143,2.33,.075,.131,'wood',.6)
 for(const x of [-.86,.86]){
  p.box(black,x,.25,z,.115,.51,.39)
  if(back)p.box(steel,x,.68,z-.2,.076,.56,.08)
 }
 if(back)for(const y of [.75,.91])p.box(wood,0,y,z-.2,2.31,.135,.082,'wood',1)
}
export function* gardenScene43(pens,tools,a,b,high){
 const {solid:p,sign,leaf}=pens,{board,plain,tree}=tools
 for(const park of gardens43){
  const mid=(park.a+park.b)/2
  if(mid<a||mid>=b)continue
  yield* ground(pens,tools,park,high)
  if(park.play)gazebo(p)
  for(const [s,u,w,h,t,kind] of furniture43){
   if(s<park.a||s>park.b||kind==='post')continue
   place(p,s,u)
   if(kind==='cube')sculpture(p)
   if(kind==='art')holes(p)
   if(kind==='tower')lighthouse(p,high)
   if(kind==='boat')ship(p)
   if(kind==='seat'){place(p,s,u,-Math.PI/2);bench(p,0,true)}
   if(kind==='tree'||kind==='seatTree'){
    const q=at35(s,u)
    tree(p,leaf,q.x,height35(q.x,q.z)-.05,q.z,t,s+u,false)
    if(kind==='seatTree')for(let i=0;i<4;i++){
     place(p,s,u,i*tau/4);bench(p,1.08,false)
     p.box([1,1,.93],0,.2,.8,1.82,.48,.24,'stone',.65)
    }
   }
   if(kind==='park'||kind==='avenue'){
    const y=t-.55
    for(const x of [-w*.68,w*.68])p.box(wood,x,y/2,0,.158,y+.19,.15,'wood',1.4)
    p.box(wood,0,y,0,w*2,.86,.16,'wood',1)
    place(sign,s,u)
    board(sign,kind==='park'?plain.park43:plain.walk43,0,y,.086,2*w-.15,.63)
   }
   yield
  }
 }
}
