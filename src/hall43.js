import {court43,tables43} from './court43.js'
import {place35} from './street35.js'
// 사진에 보이는 쿠션 벽과 접이식 의자, 바닥 경기선과 커튼. 통로는 게임 속 대피소에 맞췄다.
const blue=0x245694,cream=0xe8cb92,green=0x175f50,white=0xecece3,metal=0xaab4ba,frame=0x2c333c
const {door:D,half:R,edge:E,h:H,w:W,level:F}=court43
const plane=(p,c,x0,y,z0,x1,z1)=>p.face([p.point(x0,y,z1),p.point(x1,y,z1),p.point(x1,y,z0),p.point(x0,y,z0)],c)
function boards(p){
 const n=34,m=25
 for(let j=0;j<m;j++)for(let i=0;i<n;i++){
  const a=(2*i/n-1)*W,b=(2*j/m-1)*H,u=a+2*W/n,v=b+2*H/m
  const shade=(k,l)=>{
    const wall=Math.min(1,Math.min(W-Math.abs(k),H-Math.abs(l))*.54)
    const sun=Math.max(0,Math.cos((k+.22*l)*1.37))**4
    return (.42+.58*wall)*(.88+.23*sun*Math.max(0,(4-l)*.085))
   }
  p.face([p.point(a,0,v),p.point(u,0,v),p.point(u,0,b),p.point(a,0,b)],[3.48,2.82,1.87],'wood',1.74,[shade(a,v),shade(u,v),shade(u,b),shade(a,b)],[[a*.36,v*.58],[u*.36,v*.58],[u*.36,b*.58],[a*.36,b*.58]])
 }
 const line=(x,z,w,d,c=blue)=>plane(p,c,x-w/2,c===blue?.009:.006,z-d/2,x+w/2,z+d/2)
 for(const d of [-1,1]){
  line(0,d*5.16,23.64,.065);line(d*11.8,0,.065,10.32)
  line(0,d*3.1,18,.055,white);line(d*9,0,.055,6.25,white)
  line(d*5.74,0,.055,6.25,white);line(d*7.42,0,3.1,.052,white)
 }
 line(0,0,.07,10.32)
 const ring=(a,r)=>p.point(Math.cos(a)*r,.012,Math.sin(a)*r)
 for(let j=0;j<36;j++){
  const u=j*Math.PI/18,v=(j+1)*Math.PI/18
  p.face([ring(u,1.38),ring(v,1.38),ring(v,1.44),ring(u,1.44)],white)
 }
}
// 3차원 띠를 둘러 시야가 위로 향할 때도 골대가 보인다.
function basket(p){
 p.box(0x2f4490,0,.94,.36,3,1.87,.522)
 p.panel(0x354fa4,0,1.65,.63,2.8,.367)
 p.box(metal,0,3.71,.22,.36,.18,.45)
 p.box(0xbcb599,0,3.46,.48,1.86,1.19,.079,'',1,true)
 for(const e of [-1,1]){
  p.panel(white,0,3.46+e*.568,.531,1.854,.05);p.panel(white,e*.89,3.46,.531,.05,1.14)
  p.panel(white,0,3.268+e*.214,.54,.626,.058);p.panel(white,e*.287,3.26,.542,.05,.46)
  p.box(0xdc742c,e*.1,3.07,.586,.04,.04,.165)
 }
 p.tube(0xe1622e,0,3.055,.834,.25,.25,.047,14,'',false)
 for(let k=0;k<12;k++){
  const t=Math.PI*k/6
  const P=(a,r,y)=>p.point(Math.sin(a)*r,y,.834+Math.cos(a)*r)
  p.face([P(t,.15,2.72),P(t+.084,.15,2.72),P(t+.31,.245,3.046),P(t+.246,.245,3.046)],white)
 }
 p.tube(white,0,2.741,.834,.161,.165,.024,10,'',false)
}
function sash(p,x,wide){
 const w=wide?1.47:.83
 p.box(0x705537,x,3.8,.046,w+.09,3.98,.08)
 p.face([p.point(x-w/2,1.89,.096),p.point(x+w/2,1.89,.096),p.point(x+w/2,5.712,.096),p.point(x-w/2,5.712,.096)],0xb4dfed,'',1,[.41,.61,1.59,1.84])
 for(const e of [-1,0,1])p.box(metal,x,3.8+e*.977,.109,w,.036,.037)
 p.box(metal,x,5.771,.117,w+.314,.112,.218,'',1,true)
 // 녹색 커튼에 접힌 주름을 넣는다.
 for(const e of [-1,1]){
  const pleat=(t,k)=>{
   const w0=wide?.52:.355,W=w0*(.63+.43*Math.cos(t*4.62)+t*.43)
   return p.point(x+e*(w*.5+.092-k*W/8),5.684-t*(3.98+.06*Math.cos(k*2)),.152+(k%2)*.081)
  }
  for(let k=0;k<8;k++)for(const [a,b] of [[0,.657],[.657,1]]){
   const v=[pleat(b,k),pleat(b,k+1),pleat(a,k+1),pleat(a,k)]
   p.face(e===1?v.reverse():v,k%2?0x74795d:0x50583e,'',1,[.62,.86,1,.83])
  }
  p.box(0x969171,x+e*(w/2-.012),3.056,.215,.27,.066,.132,'',1,true)
 }
}
function wall(p,a,b){
 const x=(a+b)/2,w=b-a
 p.box(cream,x,3.99,-.071,w,4.99,.135)
 p.box(green,x,.86,.006,w,1.708,.089)
 p.box(0x905c35,x,1.681,.066,w,.085,.066)
 p.box(0x79472a,x,.065,.052,w,.13,.07)
 const cols=Math.round(w/.225)
 for(let k=0;k<cols;k++)p.panel(k%3?0x1e705c:0x105346,a+w*(k+.5)/cols,.867,.057,.033,1.51)
}
function seat(p,x,z,c){
 p.box(frame,x,.413,z,.478,.048,.413)
 p.box(c,x,.452,z,.472,.048,.409)
 p.box(0x262a32,x,.763,z-.217,.465,.174,.052)
 for(const e of [-1,1]){
  const side=x+e*.201
  p.box(0x68777b,side,.392,z-.175,.019,.768,.026)
  p.box(0x727d81,side,.207,z+.151,.019,.412,.026)
 }
}
export function chairRow43(box){
 const p={box}
 for(const i of [-1,1])for(let j=-3;j<=3;j++)seat(p,j*.61,i*.346,(j*i+1)%3?0xc34b48:0x29659a)
}
export function* gymInside43(p,sign,box,level,board,plain){
 const set=(x,z,t=0)=>{const a=place35(box,x,z);for(const pen of [p,sign])pen.at(a.x,level+F,a.z,box.yaw+t)}
 set(0,0);boards(p)
 yield
 for(const e of [-1,1]){
  set(e*W,0,e*Math.PI/2)
  wall(p,-H,H)
  // 양쪽 골대의 보호 패드와 벽면 음향 시설
  for(const side of [-1,1]){
   p.box(0x29323c,side*2.73,4.87,.182,.415,.702,.335,'',2,true)
   for(let k=0;k<6;k++)p.panel(0x465059,side*2.73,4.637+k*.09,.359,.333,.027)
   for(let k=0;k<5;k++)p.box(0x314c93,side*(1.64+k*.217),.82,.152,.21,1.56,.192,'',1,false,.68)
  }
  basket(p)
  for(const side of [-1,1]){
   sash(p,side*5.4,false)
   p.box(0xb99f6f,side*3.85,3.94,.046,.039,4.81,.042)
  }
  yield
  set(0,e*H,e<0?0:Math.PI)
  if(e===1){
   wall(p,-W,-D-R);wall(p,-D+R,W)
   p.box(cream,-D,4.72,-.08,2*R,3.53,.18)
   for(const s of [-1,1])p.box(0xa69a7d,-D+s*(R+.01),1.44,.004,.13,2.97,.148)
   p.box(0x266658,-D,3.18,.012,.76,.26,.072)
   p.panel(white,-D,3.18,.052,.52,.056)
   p.panel(white,-D,3.18,.054,.072,.173)
   for(let k=0;k<26;k++){
    const x=-9.556+.596*k,h=.77+.153*Math.sin(k*1.263)
    p.box(k%2?0x526148:0x636f53,x,5.636-h/2,.076,.613,h,k%2?.174:.109,'',1,true)
   }
   p.box(metal,-1.98,5.714,.109,16.286,.094,.1)
  }else{
   wall(p,-W,W)
   // 한려관 쿠션 벽에 붙인 흰 행사 안내지. 실제 참가자 명단은 담지 않는다.
   for(let i=-2;i<=2;i++){
    const x=i*4.46+(i>0?-1.92:1.92)
    if(Math.abs(x)<1.3)continue
    for(const j of [-1,1]){
     const a=x+j*.192
     p.panel(0xe9e6db,a,1.11,.098,.339,.511)
     p.panel(j===1?0x47809a:0xb75c41,a,1.294,.1,.291,.061)
     for(let k=0;k<4;k++)p.panel(k===1?0xc99a66:0x929b9b,a,1.201-k*.073,.105,k===3?.143:.257,k===1?.051:.018)
    }
   }
  }
  for(const u of e>0?[-11.7,9.88,11.86]:[-11.79,-8.34,-4.7,0,4.7,8.34,11.79])sash(p,u,u===0)
  yield
 }
 set(0,0)
 // 높은 천장과 조명. 기둥의 가로 간격이 조명과 맞물린다.
 p.face([p.point(-W,6.4,-H),p.point(W,6.4,-H),p.point(W,6.4,H),p.point(-W,6.4,H)],0xd5c3a7)
 for(let j=-2;j<=2;j++){
  p.box(0x937c55,5.18*j,6.261,0,.146,.246,2*H,'',1,true)
  for(let i=-1;i<=1;i++){
   p.box(metal,5.18*j,6.08,i*4.52,1.61,.154,.55,'',1,true)
   p.box([4.5,4.34,3.92],5.18*j,5.973,i*4.52,1.55,.062,.498,'',1,true)
  }
 }
 // 의자는 좌석과 침상을 교대할 수 있도록 shelterScene44에서 같은 위치에 따로 그린다.
 // 입구와 반대편 관람석을 향하는 급수대
 const [x,z]=tables43.at(-1);set(x,z,Math.PI)
 p.box(0x909b9c,0,.494,0,2.65,.96,.66)
 p.box(0xd6e3df,0,1.04,0,2.72,.125,.734)
 for(const e of [-1,0,1]){
  p.panel(0x747f81,e*.86,.534,.347,.813,.775)
  p.box(0x517077,e*.86,1.106,.08,.642,.013,.322)
  p.box(0xcbd3d5,e*.86,1.263,-.158,.044,.34,.048)
  p.box(0xcbd3d5,e*.86,1.408,-.038,.049,.055,.259,'',1,true)
 }
 board(sign,plain.water,0,1.899,-.314,1.164,.333)
 // 한려관 입구. 벽과 같은 폭을 비우고 교정 바닥까지 완만하게 잇는다.
 set(D,E)
 const len=E-H
 plane(p,0xbdb69a,-R,0,-len,R,0)
 p.face([p.point(-R,-F+.012,1.08),p.point(R,-F+.012,1.08),p.point(R,0,0),p.point(-R,0,0)],0xbfbba9,'wall',2.6)
 p.box(0xd7cfba,0,2.888,-len/2,2*R,.104,len,'',1,true)
 for(const e of [-1,1]){
  p.box(0xe6dfc8,e*(R+.034),1.47,-len/2,.076,2.94,len)
  p.box(0x34685d,e*(R-.014),.567,-len/2,.036,1.134,len)
  p.box(metal,e*R,1.468,.038,.098,2.936,.142)
 }
}
