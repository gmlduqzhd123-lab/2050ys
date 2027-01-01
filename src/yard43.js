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
