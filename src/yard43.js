// 제공 사진의 교정 벤치, 그늘막과 창호를 입체로 만든다. 현관과 창틀의 기준은 school35와 같다.
const red=0xde3727,inside=0x8b1c1c,edge=0xb22621
// 비스듬한 부재도 별도 메시를 만들지 않고 같은 묶음에 넣는다.
function strip(p,x,y,x2,y2,z,w,d,color,shade){
 const n=Math.hypot(x2-x,y2-y),ux=(y2-y)*w/(2*n),uy=(x-x2)*w/(2*n)
 const top=(a,b,t)=>p.point(a+ux,b+uy,t),low=(a,b,t)=>p.point(a-ux,b-uy,t)
 const a=top(x,y,z),b=top(x2,y2,z),c=low(x2,y2,z),e=low(x,y,z)
 p.face([a,b,c,e],color)
 p.face([b,a,top(x,y,z-d),top(x2,y2,z-d)],shade)
 p.face([e,c,low(x2,y2,z-d),low(x,y,z-d)],shade)
 p.face([low(x,y,z-d),low(x2,y2,z-d),top(x2,y2,z-d),top(x,y,z-d)],color)
}
export function heart43(p){
 // 사진 속 비대칭 두 봉우리, 앞뒷면의 꽃 세 송이와 긴 나무 좌석
 const path=[[-.75,.29],[-1.72,1.1,-1.31,2.16,-.54,2.18],[.1,2.24,.27,1.4,.48,1.52],[1.38,1.94,1.81,.84,1.04,.29]]
 let [a,b]=path[0]
 for(const [r,s,m,n,u,v]of path.slice(1)){
  const [x,y]=[a,b]
  for(let j=1;j<=14;j++){
   const t=j/14,k=1-t,arc=(f,l,h,g)=>k**3*f+3*t*k*k*l+3*t*t*k*h+t**3*g
   const i=arc(x,r,m,u),h=arc(y,s,n,v)
   strip(p,a,b,i,h,.145,.235,.29,red,inside)
   // 각 절단면의 미세한 틈을 같은 색으로 메운다.
   if(j<14){
    const c=p.point(i,h,.143)
    const ring=t=>p.point(i+Math.cos(t)*.118,h+Math.sin(t)*.118,.143)
    for(let j=0;j<8;j++){const k=ring((j+1)*Math.PI/4);p.face([c,ring(j*Math.PI/4),k,k],red)}
   }
   a=i;b=h
  }
 }
 p.box(edge,.12,.215,0,2.14,.34,.46,'',3,true,.53)
 for(let i=0;i<5;i++)p.box([1.07,.76,.47],.12,.42,.22-i*.113,2.23,.068,.11,'wood',1.05,true)
 for(const [x,y,c]of [[-1.17,1.46,0xffded7],[-1.02,1.86,0xffc23a],[-.83,2.07,0x9bd645]]){
  for(let k=0;k<5;k++){
   const petal=t=>p.point(x+Math.cos(t)*.14,y+Math.sin(t)*.14,.17),a=k*2*Math.PI/5
   p.face([p.point(x,y,.18),petal(a-.3),p.point(x+.196*Math.cos(a),y+.196*Math.sin(a),.18),petal(a+.3)],c)
  }
  p.panel(0xf9e468,x,y,.187,.08,.08)
 }
}
export function shade43(p){
 const iron=0x514a45
 for(const x of [-1.42,1.42])for(const z of [-1.17,1.17]){
  p.box(iron,x,1.3,z,.13,2.6,.13,'',2,false,.58)
  p.box(0x898780,x,.24,z,.21,.36,.21,'',1,true)
 }
 for(const z of [-1.17,1.17])p.box(iron,0,2.54,z,3.1,.13,.16,'',3,true)
 for(let k=-7;k<=7;k++)p.box(0x727875,k*.22,2.77-.0057*k*k,0,.11,.14,2.96,'',3,true)
 for(const z of [-1.46,1.55])for(let i=-6;i<6;i++){
  strip(p,i*.29,2.88-.011*i*i,(i+1)*.29,2.88-.011*(i+1)**2,z,.15,.105,0xb2b6ad,0x636967)
 }
}
export function braces43(p,x,y,w){
 for(const d of [-1,1]){
  const a=x+d*(w/2-.4),k=.285
  strip(p,a,y+.41,x,y+2.87,k,.137,.103,0xbfbfba,0x807e74)
  p.box(0x8b908d,a,y+.43,k,.194,.21,.056)
 }
 p.box(0xced0ce,x,y+2.75,.28,.43,.31,.086)
}
export function entryTrim43(p){
 const dark=0x34383a
 for(let i=-14;i<=14;i++){
  p.box(0x66605a,i*.217,2.935,1.35,.031,.045,2.54,'',1,true)
 }
 for(let i=-2;i<=2;i++)p.box(0xffedbc,i*1.28,2.891,1.7,.17,.021,.17,'',1,true)
 for(const d of [-1,1]){
  p.box(dark,d*1.68,1.32,.063,.094,2.64,.15)
  p.box(0xacb9b6,d*1.68,1.32,.148,.027,2.64,.031)
  p.tube(0x959593,d*2.7,.15,2.4,.155,.14,.27,12)
 }
 p.box(0x354243,0,2.579,.004,3.46,.09,.15,'',3,true)
 for(let j=0;j<9;j++)p.box(j%3===0?0xb08a4c:0x323e43,(j-4)*.119,.034,1.61,.115,.012,2.6)
}

// 중앙 현관 사진 1455·1460. 반사광을 얹은 측창과 문틀은 바깥 양옆에 고정한다.
// 실제 출입 폭 3 m는 유지한다. 바닥 음영은 캐노피의 투영 범위로 제한한다.
export function canopy44(p){
 const sill=0x535e60,metal=0x99a7a7
 for(const e of [-1,1]){
  const x=e*1.828
  p.box(0x363f40,x,1.352,.171,.487,2.69,.194,'',2,true,.37)
  for(const [a,b]of [[.17,1.002],[1.098,2.1],[2.187,2.519]]){
   p.face([p.point(x-.203,a,.272),p.point(x+.203,a,.272),p.point(x+.203,b,.272),p.point(x-.203,b,.272)],0x66818a,'',1,[.33,.5,1.1,.81])
   p.panel(metal,x,(a+b)/2,.278,.019,b-a)
  }
  for(const t of [-1,1])p.box(0xa3acad,x+t*.223,1.358,.282,.037,2.609,.036)
  p.box(0xbec2be,x,1.05,.283,.49,.075,.048)
  p.box(0x444e4d,e*1.546,1.48,.179,.073,2.42,.221)
  for(const y of [1,1.38])p.box(metal,e*1.595,y,.319,.076,.029,.156)
  p.tube(0xcdcfc4,e*1.595,1.19,.388,.018,.018,.424,8)
  p.tube(0x656359,e*2.7,2.89,2.4,.175,.177,.064,14)
  p.tube(0xb4b1a9,e*2.7,2.933,2.4,.223,.24,.065,14)
  p.tube(0x6b6760,e*2.7,.054,2.4,.192,.185,.092,14)
  p.box(0x514e47,e*2.704,2.869,1.38,.087,.068,2.545,'',1,true)
 }
 for(const y of [2.207,2.55])p.box(sill,0,y,.143,3.22,.093,.197,'',1,true)
 for(let j=0;j<6;j++){
  const x=(j-2.5)*.507
  p.box(0x496579,x,2.38,.135,.454,.26,.019)
  p.box(metal,x-.25,2.38,.185,.05,.286,.071)
  p.panel(0xa3b5b4,x,2.464,.151,.449,.027)
 }
 // 사진 속 현관 오른쪽의 둥근 입간판은 기둥에 붙이고 무전과 같은 구호 표식으로 그린다.
 const x=2.64,z=2.671
 p.box(0x5b5a55,x,.072,z-.024,.593,.081,.22,'',1,true)
 p.box(0xe29936,x,.713,z,.59,1.187,.048)
 p.panel(0xedeada,x,.827,z+.028,.532,.816)
 p.panel(0x397965,x,.494,z+.031,.527,.148)
 p.panel(0xf1e5c4,x,.488,z+.035,.382,.032)
 for(let i=0;i<10;i++){
  const arc=j=>p.point(x+.294*Math.cos(j*Math.PI/10),1.285+.25*Math.sin(j*Math.PI/10),z+.022)
  const m=p.point(x,1.285,z+.022)
  p.face([arc(i),arc(i+1),m,m],0xe5a94f,'',1,[1,.98,.79,.79])
 }
 p.panel(0xc65039,x,.987,z+.036,.223,.074)
 p.panel(0xc65039,x,.987,z+.037,.074,.216)
 for(let j=0;j<3;j++)p.panel(0x626969,x,.692+j*.048,z+.036,j===1?.298:.432,.017)
 // 빗물받이와 방향 전환을 알리는 촉각 포장
 p.box(0x2f3330,0,.026,.234,3.12,.012,.182)
 for(let i=-22;i<=22;i++)p.box(0x788079,i*.068,.035,.234,.021,.009,.171)
 for(let i=-4;i<=4;i++)for(let j=0;j<4;j++){
  const x=i*.696,z=.661+j*.7,t=.48+.055*j+.06*Math.abs(i)
  p.face([p.point(x-.345,.026,z+.345),p.point(x+.345,.026,z+.345),p.point(x+.345,.026,z-.345),p.point(x-.345,.026,z-.345)],0xaeaaa1,'wall',1,[t*1.08,t*1.08,t,t])
 }
 for(let i=-3;i<=3;i++)for(let j=0;j<3;j++)p.tube(0xd2a745,i*.12,.052,2.654+.083*j,.017,.016,.009,6)
}
// 창살과 그 아래로 흐르는 그을림. 얼굴 가까이서 보이는 본관 저층에 한정한다.
export function patina44(p,x,y,w,i){
 const l=x-w*.5,r=x+w*.5
 p.face([p.point(l,y+2.41,.081),p.point(r,y+2.41,.081),p.point(r,y+2.8,.081),p.point(l,y+2.8,.081)],0x6d8389,'',1,[.85,.98,.35,.27])
 p.box(0xf2f2e8,x,y+2.411,.113,w+.03,.046,.061)
 for(let k=-1;k<=1;k++)p.box(0xd4dddc,x+w*k*.25,y+2.604,.122,.039,.369,.046)
 p.box(0x5a5250,x,y+.762,.073,w+.09,.041,.067)
 for(const e of [-1,1]){
  const a=x+e*(w*.5-.07),h=.102+.201*Math.abs(Math.sin(i*2+e))
  p.face([p.point(a-.024,y+.737-h,.009),p.point(a+.021,y+.72-.85*h,.009),p.point(a+.069,y+.742,.009),p.point(a-.051,y+.742,.009)],0x69453a,'wall',.53,[1,.84,.55,.49])
 }
}
export function seesaw44(p){
 p.box(0x585854,0,.257,0,.28,.5,.262,'',1,false,.55)
 p.box(0xa9abaa,0,.508,0,.387,.089,.17)
 for(const e of [-1,1]){
  const z=e*1.4,y=.54-z*.147,c=e===1?0x24619c:0xc83d34
  for(const a of [-1,1]){
   const pt=(t,s)=>p.point(a*.087,.508-t*.147+s,t)
   const v=[pt(e*.04,-.036),pt(1.62*e,-.036),pt(1.62*e,.04),pt(e*.04,.04)]
   p.face(v,0x848e89);p.face(v.reverse(),0x818b82)
  }
  const top=[p.point(-.088,.548,e*.04),p.point(.088,.548,e*.04),p.point(.088,.548-.237*e,1.62*e),p.point(-.088,.548-.237*e,1.62*e)]
  p.face(e>0?top.reverse():top,0xa1aaa6)
  p.box(c,0,y+.044,z,.382,.084,.461,'',1,true,.58)
  p.box(c,0,y+.143,z+e*.21,.36,.177,.04,'',1,true,.72)
  p.tube(c,0,y+.202,z-e*.314,.023,.021,.315,7)
  p.box(c,0,y+.35,z-e*.314,.397,.061,.058)
  p.tube(0x333a3e,0,y-.103,z,.089,.089,.162,8)
 }
}
