// 여수시 관광 사진의 은색 마감과 푸른 유리, 연안여객선터미널의 2층 규모를 참고했다.
// 건물 자리는 기존 지도 윤곽이다. 간판은 확인 가능한 건물명만 직접 조판했다.
const navy=0x223746,silver=0xb6bec3,white=0xdadbd6,sea=0x245680,red=0xb34130
export function terminal43({solid:p,sign,glass},q,board,plain){
 const {x,z,w,h,yaw}=q.box,floor=q.door
 p.at(x,floor,z,yaw)
 p.box(0x636c70,0,-1,0,w*2+.22,2.72,h*2+.24)
 p.box(0x355879,0,4.43,0,w*2,8.35,2*h)
 p.box(silver,0,8.76,0,2*w+.68,.8,2*h+.68,'',1,true)
 p.box(0x6a797f,0,9.17,0,2*w-.65,.13,2*h-.65)
 for(let side=0;side<4;side++){
  const a=side%2?h:w,b=side%2?w:h,angle=yaw+side*Math.PI/2
  for(const o of [p,sign,glass])o.at(x,floor,z,angle)
  const n=side%2?12:22,span=a*2/n
  for(let i=0;i<n;i++){
   const cx=-a+(i+.5)*span
   for(const [y,t]of [[2.1,3.5],[6.34,3.95]]){
    const odd=(i+side)%3
    p.panel(y<3?navy:[0x568bb1,0x5690b9,0x5a93b9][odd],cx,y,b+.038,span-.012,t)
    if(y<3||i%6===3){
     const l=odd*.25
     glass.panel(y<3?0x8ac5e6:0x98cbf7,cx,y,b+.049,span-.076,t-.04,'',1,[[l,0],[l+.249,0],[l+.249,1],[l,1]])
    }
   }
   p.box(0x899aa4,cx-span/2,4.33,b+.072,.076,8.29,.11)
   if(i%3===2)p.box(silver,cx+span/2,2.24,b+.18,.49,4.2,.45)
  }
  for(const y of [2.89,5.42,7.64])p.box(0x96a8b4,0,y,b+.083,a*2,.053,.087)
  p.box(white,0,4.1,b+.17,a*2+.38,.52,.48,'',2,true)
  for(const d of [-1,1])p.box(silver,d*(a-.32),4.55,b+.08,.69,8.9,.69)
  if(side===3)continue
  const cx=side%2?0:5
  p.box(navy,cx,6.55,b+.18,13.7,3.25,.32)
  p.box(silver,cx,6.57,b+.4,13.52,3.13,.19)
  for(let j=-23;j<=23;j++)p.box(0x7e8586,cx+j*.282,6.56,b+.506,.044,3.1,.05)
  board(sign,plain.ferry43,cx,6.59,b+.54,12.76,2.78)
  p.box(navy,cx,3.59,b+1.33,14.3,.21,2.75,'',1,true)
  p.box(silver,cx,3.71,b+1.33,14.4,.13,2.8)
  for(let j=-3;j<=3;j++){
   p.box(silver,cx+j*2,1.61,b+.39,.09,3.18,.16)
   p.box(0xede0ad,cx+j*2,3.45,b+2,.65,.09,.16,'lit',1,true)
  }
  for(const d of [-1,1])p.tube(silver,cx+d*6.84,1.72,b+2.38,.15,.15,3.6)
 }
 p.at(x,floor,z,yaw)
 for(const i of [-1,1,3]){
  p.box(0x838a88,i*4,9.84,-1,3.8,1.5,3.4)
  for(let j=-2;j<=2;j++)p.box(navy,i*4,9.86+j*.19,.72,3.6,.083,.13)
 }
 for(const i of [-1,1]){
  p.tube(0x555b60,i*18,10.83,4,.17,.094,3.2,6)
  for(let j=-1;j<=1;j++)p.box(white,i*18+j*.62,11.98,4,.22,1.21,.28)
 }
}
// 방파제 너머의 여객선과 계류용 잔교. 접근 가능한 차도와 H2 이착륙장은 비워 둔다.
export function quayEdge43(p){
 // 터미널까지 이어지는 직립식 안벽과 차막이, 주차면.
 p.at(-297,3.35,-921)
 p.box(0x898880,0,-1.955,0,52,3.84,82)
 p.box(0x696c6c,0,.032,0,51.78,.104,81.94)
 p.box(silver,25.6,.117,0,.79,.139,82)
 for(let i=0;i<20;i++){
  const z=-39+i*4.06
  p.box(i%2===0?0xd59d30:0x33393d,25.57,.27,z,.55,.28,4)
  p.tube(navy,26.21,-1.39,z,.48,.48,2.73,7)
  p.box(white,18,.097,z,7,.028,.139)
  if(i%2===0){
   p.tube(navy,24.55,.38,z,.29,.23,.57,7)
   p.tube(navy,24.55,.75,z,.39,.39,.18,8)
  }
 }
 for(const z of [-38,-21,6,26,38]){
  p.tube(silver,21.7,3.11,z,.065,.046,6.12,6)
  p.box(navy,21.7,6.21,z,1.85,.16,.34)
  p.box(0xeedcb3,21.7,6.11,z,1.66,.1,.32,'lit',2,true)
 }
}
export function berth43(pen,{p,v},sea){
 dock43(pen,p.x,sea,p.z,p.yaw+Math.PI)
 liner43(pen,v.x,sea,v.z,p.yaw+Math.PI)
}
function dock43(p,x,y,z,yaw){
 p.at(x,y,z,yaw)
 p.box(0x77716b,-16.72,.85,0,7.12,2.35,4.1)
 for(let i=0;i<7;i++){
  const t=-14+i*4.5
  p.box(0x736e64,t,.94,0,4.53,1.83,4.3)
  p.box(silver,t,1.91,0,4.52,.16,4.47)
  for(const d of [-1,1]){
   p.tube(0x212526,t,1.08,d*2.23,.34,.32,2.16,8)
   p.tube(0xd69f43,t,2.12,d*2.23,.33,.33,.28,8)
   p.tube(0x526069,t,2.6,d*1.82,.039,.039,1.39,6)
  }
 }
 for(const d of [-1,1])p.box(silver,-.58,3.28,1.82*d,27.14,.066,.065)
}
function liner43(p,x,y,z,yaw){
 p.at(x,y,z,yaw)
 const stops=[[-17,3.67],[-10,4.1],[9,4.1],[15,3.15],[19,.1]]
 for(let i=0;i<stops.length-1;i++){
  const [a,w]=stops[i],[b,r]=stops[i+1]
  for(const d of [-1,1]){
   const q=(v,h,t)=>p.point(v,h,(t+h*.062)*d)
   const face=(l,h,c)=>{
    const f=[q(a,l,w),q(b,l,r),q(b,h,r),q(a,h,w)]
    p.face(d===1?f:f.reverse(),c)
   }
   face(-.56,.6,red);face(.6,2.55,navy);face(2.55,3.14,white)
  }
  p.face([p.point(a,3.13,w+.2),p.point(b,3.13,r+.2),p.point(b,3.13,-r-.2),p.point(a,3.13,-w-.2)],silver)
 }
 p.box(navy,-16.95,1.26,0,.16,3.4,7.45)
 for(const [offset,y,l,b]of [[-2,4.37,27,7.57],[-.8,6.78,21,6.64],[6,9.06,5.2,5.88]]){
  p.box(white,offset,y,0,l,2.33,b)
  p.box(0x1d435f,offset,y+.34,0,l+.06,1.01,b+.06)
  p.box(0xd4d6ca,offset,y+1.14,0,l+.76,.21,b+.6,'',1,true)
  for(let i=0;i<l;i+=1.6)p.box(white,offset-l*.5+i,y+.34,0,.19,1.02,b+.12)
  for(const d of [-1,1])p.box(sea,offset,y-.65,(b/2+.02)*d,l,.23,.1)
 }
 for(let i=0;i<15;i++)for(const d of [-1,1]){
  p.tube(silver,-15+i*2,3.71,d*4.19,.033,.033,1.09,5)
  if(i%3===0)p.tube(0xe07322,-13+i*1.76,8.35,d*2.28,.68,.67,.64,8)
 }
 for(const d of [-1,1])p.box(white,-1,4.25,d*4.19,28,.069,.062)
 p.tube(navy,-6,9.51,0,1.21,1.04,3.29)
 p.tube(red,-6,10.54,0,1.14,1.11,.71)
 p.tube(white,5,11.96,0,.16,.08,4.86)
 p.box(silver,5,13,0,3.21,.15,.2)
 p.box(white,5,11.72,0,1.16,.28,.41)
}
function awning(p,style){
 const colors=[[3.14,.19,.082],[.19,1.54,.69],[2.2,1.18,.31],[.17,.71,1.43]]
 const polar=(i,r,y)=>p.point(Math.cos(i*Math.PI/6)*r,y,Math.sin(i*Math.PI/6)*r)
 p.tube(0x535953,0,1.95,0,.033,.027,1.93,6)
 for(let i=0;i<12;i++){
  const c=i%3===0?[2.1,1.97,1.44]:colors[style]
  const top=polar(i,0,2.94),m=polar(i,.77,2.79),a=polar(i,1.63,2.4)
  const l=polar(i+1,.77,2.79),b=polar(i+1,1.63,2.4),low=polar(i+.5,1.575,2.11)
  for(const v of [[m,top,top,l],[a,m,l,b],[a,b,low,low]]){
   p.face(v,c,'cloth',1.6)
   p.face(v.slice().reverse(),c,'cloth',1.6,[.95,.95,.95,.95])
  }
  if(i%3===0){
   const t=i*Math.PI/6
   p.tube(0xedd28b,Math.cos(t),2.36,Math.sin(t),.063,.094,.16,6,'lit')
  }
 }
 p.tube(0x9d9c8d,0,2.98,0,.075,.04,.18,6)
}
export function stall43(p,q){
 const style=q.seed%4
 p.box(0x786352,0,.38,0,1.2,.79,2.98)
 for(const d of [-1,1]){
  p.box(0xe1dfcd,0,.41,d*1.496,1.17,.69,.058)
  p.box(0x8b612a,0,.49,d*1.54,1.18,.083,.026)
  for(let i=0;i<6;i++)p.box(i%3?0xddd8c6:0x96b7b9,d*.615,.43,-1.24+i*.496,.06,.73,.45)
 }
 p.box(0xb0b4a8,0,.82,0,1.31,.116,3.11)
 // 삼색 소쿠리, 얼음을 채운 생선 상자와 주황색 과일, 채소 꾸러미.
 for(let j=0;j<4;j++){
  const z=-1.11+j*.73,fish=(q.seed+j)%3===0
  if(fish){
   p.box(0x28839b,0,.946,z,1.07,.181,.61)
   p.box(0xcfdfdc,0,1.046,z,.99,.054,.55)
   for(let i=0;i<4;i++){
    const x=-.38+i*.25
    p.box(0x6d8692,x,1.103,z,.13,.081,.37)
    p.box(0x364e5e,x,1.131,z-.16,.06,.056,.12)
    p.box(0x9eafb0,x,1.115,z+.2,.15,.033,.058)
   }
  }else for(const d of [-1,1]){
   const x=d*.284,green=(d+j+q.seed)%3===0
   p.tube(d===1?red:0x2c8764,x,.93,z,.232,.295,.176,8)
   for(let i=0;i<6;i++){
    const y=i*Math.PI*.4,ox=x+(i<5?Math.sin(y)*.143:0),oz=z+(i<5?Math.cos(y)*.137:0),h=1.079+(i===5?.074:0)
    const tint=green?0x7f9f48:i%2?0xe29532:0xec6734
    p.tube(tint,ox,h-.03,oz,.058,.092,.092,6,'',false)
    p.tube(tint,ox,h+.055,oz,.092,.042,green?.156:.079,6)
    if(i===5)p.tube(0x456536,ox,h+.11,oz,.022,.009,.052,4)
   }
  }
  p.box(0xf2dfbe,.582,1.083,z,.033,.18,.241)
  p.box(red,.603,1.09,z,.02,.055,.205)
 }
 awning(p,style)
}

export function arch43(p,sign,w,key,board){
 const width=2*w
 for(const d of [-1,1]){
  p.tube(silver,d*(w-.1),2.429,0,.103,.105,4.87,8)
  p.tube(red,d*(w-.1),.72,0,.128,.113,1.44,8)
  for(let i=0;i<3;i++)p.box(i===1?red:white,d*(w-.05-i*.137),4.78,0,.138,1.05,.57)
  for(let i=0;i<8;i++){
   const angle=j=>Math.PI*.5*j/8
   const pt=(j,r)=>p.point(d*Math.sin(angle(j))*w*r,5.3+Math.cos(angle(j))*.62*r,.08)
   p.face([pt(i,.65),pt(i+1,.65),pt(i+1,1),pt(i,1)],sea)
   p.face([pt(i,1),pt(i+1,1),pt(i+1,.65),pt(i,.65)],sea)
  }
 }
 p.box(white,0,4.76,0,width+.09,1.14,.46,'',1,true)
 p.box(navy,0,4.8,0,width-.52,1,.56)
 board(sign,key,0,4.78,.3,width-.57,.85)
 sign.at(sign.ox,sign.oy,sign.oz,Math.atan2(sign.s,sign.c)+Math.PI)
 board(sign,key,0,4.78,.3,width-.57,.85)
}
