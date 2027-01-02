// 학교 사진 0005, 0007, 0009, 0014, 0032의 형태와 질감. 모든 전시물은 새로 그린다.
// 정적 가구는 기존 방의 기하 버퍼에 합치며, 충돌 범위는 rooms35의 같은 항목을 쓴다.
const pine=0xd6b284,steel=0x767b78,teal=0x37818c,wood=(p,x,y,z,w,h,d,c=pine)=>p.box(c,x,y,z,w,h,d,'wood',1.04,true,.7)
const paper=[0xe0b34e,0x80aa91,0xc86354,0x4c7591]
export function alcove44(p,bean){
 // 창가 좌석 옆 벽에 두 칸짜리 독서 다락. 낮은 칸은 기둥 아래에서 살펴보는 곳이다.
 wood(p,-.39,.646,-.544,2.72,1.25,.057,0x966942)
 wood(p,-.39,1.313,0,2.75,.126,1.156)
 wood(p,-.39,.072,0,2.7,.116,1.15,0xb68255)
 for(const x of [-1.695,-.39,.915])wood(p,x,.713,-.015,.063,1.25,1.12)
 for(const [i,x] of [-1.037,.26].entries()){
  p.box(0x84ac36,x,.173,.008,1.235,.082,1.08,'',2,true,.69)
  // 빈백의 낮은 부분부터 등받이까지 실제 좌석 기울기를 따라 층을 쌓는다.
  bean(p,x,-.021,i?0x85899f:0x18387a,i?1:-1,.188,-1)
  p.box(0xb1ba75,x,1.421,0,1.226,.1,1.06)
  p.box(i?0xd8b383:0x505779,x,1.57,-.26,.68,.235,.345,'',1,true,.65)
 }
 p.box(0xf5d358,-.39,2.033,-.543,2.639,1.302,.063)
 // 목재가 겹치는 곳에 낮은 그림자와 매입등을 함께 굽는다.
 for(const x of [-1.037,.26]){
  p.box(0x47352c,x,1.213,-.497,1.24,.045,.037)
  p.box([2.65,2.05,1.35],x,1.195,-.493,1.212,.012,.031)
  p.face([p.point(x-.61,.212,-.505),p.point(x+.61,.212,-.505),p.point(x+.61,1.193,-.505),p.point(x-.61,1.193,-.505)],0xb08a67,'wood',.93,[.33,.45,1.43,1.11])
 }
 for(const x of [-1.7,.92])wood(p,x,2.044,-.507,.084,1.341,.077)
 for(const z of [-.527,.512])wood(p,-.386,2.69,z,2.757,.062,.074)
 for(const x of [-1.7,.915])wood(p,x,2.69,0,.075,.076,1.09)
 wood(p,-.39,2.589,.523,2.722,.096,.075)
 for(let i=0;i<11;i++){
  const x=-1.684+i*.258
  wood(p,x,1.97,.521,i%5===0?.07:.04,1.21,.051)
  if(i===0||i===10)continue
  const r=i%2?.143:.08,y=i%2?2.031+.011*Math.sin(i*1.34):1.876
  const tip=(k,s,z)=>p.point(x+Math.cos(k*Math.PI/8)*s,y+Math.sin(k*Math.PI/8)*s,z)
  for(let j=0;j<16;j++){
   const mid=p.point(x,y,.569)
   p.face([tip(j,r,.565),tip(j+1,r,.565),mid,mid],i%2?0x7dbaba:0xa5cb87)
  }
  for(let j=0;j<3;j++)p.panel(0xeef5d4,x,y+(j-1)*r*.32,.57,r*(j===1?1.09:.74),.009)
 }
 for(let i=0;i<6;i++){
  const z=.48-i*.19,h=(i+1)*.229
  wood(p,1.348,h/2,z,.765,h,.185,0x9f734d)
  wood(p,1.348,h,z,.793,.048,.202,0xbb8d68)
  p.box(0x795338,1.348,h+.025,z+.069,.685,.004,.021)
 }
}
// 긴 의자의 수납함, 봉제선, 도서 반납용 가방과 돌출된 책갈피.
export function bench44(p,w){
 wood(p,0,.211,0,w,.412,.466)
 for(const e of [-1,1]){
  wood(p,e*w*.248,.212,.237,w*.49,.356,.025,0xbb9066)
  p.box(0x624633,e*w*.248,.309,.254,.131,.026,.013)
  p.box(0x806052,e*w*.248,.447,0,w*.493,.082,.489,'',1,true,.7)
  p.box(0x9b7760,e*w*.248,.477,.241,w*.475,.008,.008)
 }
 const x=-w*.23
 for(let j=0;j<3;j++){
  const u=x+.023*((j*2)%3)
  p.box(paper[j],u,.505+.034*j,-.026,.32,.034,.216)
  p.box(0xfaf2db,u,.507+.034*j,-.02,.312,.022,.214)
 }
 p.box(0xb44935,x,.572,.111,.029,.004,.1)
}
// 3차원으로 접힌 공책, 두꺼운 책등과 연필. 책상 위에만 그린다.
export function writing44(p,seed,y){
 const x=-.034,z=.054-(seed%3)*.065
 if(seed%3===2){
  p.box(paper[seed%4],x,y+.009,z,.268,.017,.385)
  for(const e of [-1,1]){
   const v=(a,b)=>p.point(x+a,y+.02+.012*Math.abs(b),z+b*.18)
   const face=[v(-.123,0),v(.123,0),v(.123,e),v(-.123,e)]
   p.face(e===1?face.reverse():face,0xfffae3,'',1,[.82,.86,1,.96])
   for(let i=0;i<4;i++){
    const t=.71-i*.154
    p.box(0xb2b1a1,x,y+.022+.012*t,z+e*.18*t,.16,.002,.003)
   }
  }
 }else if(seed%3===1){
  p.box(seed%2?teal:0xc6764a,x,y+.029,.192,.095,.057,.237,'',1,true,.56)
  p.box(0xdabf89,x,y+.059,.192,.011,.004,.217)
 }
 if(seed%2===0)p.box(0xd39435,.119,y+.007,z,.012,.012,.171)
}
export function classroom44(p,y){
 // 창가 쪽 게시판과 벽시계 테두리, 나무 수납장. 사진의 실명·학급 표기는 쓰지 않는다.
 const at=(c,h,z,w,t,d=.015)=>p.box(c,4.34-d*.5,y+h,z,d,t,w)
 at(0x7d7d6d,1.92,-3.184,4.93,1.75,.028)
 for(let j=0;j<3;j++){
  const z=-1.555-1.63*j
  at(0xe4e7dc,2.025,z,1.61,1.438,.041)
  at(0xc5c7c2,2.751,z,1.633,.103,.079)
  at(0x858f8a,1.322,z,1.605,.037,.066)
  at(0xb9bda2,2.045,z+.783,.012,1.55,.062)
 }
 at(0xf3f2e8,1.151,-3.184,4.85,.258,.073)
 for(let i=0;i<12;i++)at(0x657471,1.096,-1.53-i*.304,.246,.312,.179)
 for(let i=0;i<3;i++){
  const z=-5.887-i*.348
  wood(p,4.131,y+.572,z,.41,1.118,.338)
  at([teal,0xb29a66,0x6d97ae][i],1.17,z,.242,.061,.353)
 }
 // 매입등 프레임과 천장 흡음판 줄눈. 밝은 실내에도 깊이를 남긴다.
 for(let i=-3;i<=3;i++)p.box(0xbdbab0,i*1.2,y+2.85,-3.75,.014,.014,6.78)
 for(let i=0;i<5;i++)p.box(0xbdbab0,0,y+2.849,-.922-1.41*i,8.65,.016,.014)
 for(const x of [-2.175,2.175])for(const z of [-5.45,-2.05])p.box(0x838887,x,y+2.837,z,1.385,.025,.409,'',1,true)
 p.box(0xc9c7c3,0,y+2.793,-3.58,1.01,.112,.984,'',1,true)
 p.box(0xefeee9,0,y+2.719,-3.58,.814,.062,.796,'',1,true)
 for(let j=-4;j<=4;j++)p.box(0x6c7274,0,y+2.686,-3.58+.049*j,.588,.007,.023,'',1,true)
}
export function showcase44(p,y){
 // 계단참에 전시된 작은 모형과 이젤. 학생 작품 대신 항구를 모티브로 삼았다.
 for(let i=0;i<3;i++){
  const x=18.89+i*1.1,b=-.622
  for(const e of [-1,1])p.box(steel,x+e*.19,y+.333,b,.02,.69,.023)
  p.box(0x24373f,x,y+.516,b,.442,.425,.028)
  p.box(0xf8edcd,x,y+.517,b-.018,.397,.369,.013)
  p.box(paper[i],x,y+.461,b-.029,.325,.084,.007)
  const a=p.point(x+.113,y+.518,b-.03)
  const tip=p.point(x-.096,y+.671,b-.03);p.face([a,p.point(x-.098,y+.518,b-.03),tip,tip],teal)
 }
}

// 뒷벽의 숲 무늬 롤스크린. 같은 표지판 아틀라스의 빈 띠를 쓰므로 새 요청과 그리기 호출이 없다.
export function woodland44(g,x,y){
 g.save();g.translate(x,y);g.beginPath();g.rect(0,0,568,90);g.clip()
 const wash=g.createLinearGradient(0,0,0,90)
 if(wash){
  wash.addColorStop(0,'#e2e5de');wash.addColorStop(.69,'#f1f1de');wash.addColorStop(1,'#78a77a')
 }
 g.fillStyle=wash||'#e2e5de';g.fillRect(0,0,568,90)
 for(let i=0;i<74;i++){
  const x=i*7.8,h=11+Math.abs(Math.sin(i*.63)*Math.cos(i*.22))*37,r=5+i%5
  g.fillStyle='#70774f';g.fillRect(x,85-h,1.5,h)
  g.fillStyle=['#4d7845','#74a34b','#3e714d','#a8bf71','#799346'][i%5]
  g.beginPath();g.ellipse(x,84-h,r,r*1.43,-.32,0,Math.PI*2);g.fill()
 }
 for(let i=0;i<210;i++){
  g.fillStyle=['#407558','#7fac76','#afb953','#5a9e54'][i%4]
  g.beginPath();g.arc(i*2.72,87-5*Math.sin(i*1.74),4+i%5,0,Math.PI*2);g.fill()
 }
 for(const i of [190,380]){
  g.fillStyle='#aaa99d';g.fillRect(i-2,0,4,90)
  g.fillStyle='#fcfaed';g.fillRect(i+1,0,2,90)
 }
 g.restore()
}
