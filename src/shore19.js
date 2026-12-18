import {T,group,box,beam,ball,cyl,mesh,pi,label,shadow} from './art.js'

const tin='metal:909998',edge='metal:d5d0bd',oxide='metal:8b4735',iron='metal:303737'
const wire=0x312f2c,glass=['metal:39657c:.21','metal:517588:.22','metal:234454:.23']
const warm='lit:ffdb99',white='lit:e2f6ef'
function sag(g,a,b,bow=.54){
 let p=a
 for(let n=1;n<=9;n++){
  const u=n/9,q=a.map((v,j)=>v+(b[j]-v)*u-(j===1?4*u*(1-u)*bow:0))
  beam(g,wire,p,q,.019,5);p=q
 }
}
function arcade(g,x,y,z,r,depth){
 for(let d of [0,-depth])for(let i=0;i<18;i++){
  const pt=n=>[x+r*Math.cos(n*pi/18),y+r*.61*Math.sin(n*pi/18),z+d]
  beam(g,edge,pt(i),pt(i+1),.096,8)
  if(!d)beam(g,i%3===1?glass[1]:tin,pt(i),[...pt(i).slice(0,2),z-depth],.058)
 }
}
function portico(g){
 // Both supports sit on existing stall foundations, leaving the centre aisle clear.
 const portal=group(g,0,0,10.98)
 box(portal,'wall:d3c4a9',-9.54,5.25,-1.1,8.82,3.26,2.3,0,1.9)
 label(portal,'여수수산시장',-9.14,5.23,.07,7.82,1.84,'#123c78','#ffe59d')
 label(portal,'활어　·　선어　·　건어물',-9.14,3.88,.12,7.84,.65,'#157b91','#f0fbf2')
 for(let d of [-1,1]){
  const x=d===1?3.09:-5.11
  const z=d===1?-2:-.2
  box(portal,'wall:b7b29e',x,2.04,z,.57,4.08,.83,0,1.1)
  box(portal,edge,x,3.86,-1,.64,.24,2.93)
  for(let n=0;n<3;n++)box(portal,d<0?0x334c52:0x677980,x+.088*n,2.17,z+.47,.063,3.52,.062)
 }
 arcade(portal,-1.01,3.72,.22,4.13,3.53)
 for(let j=-4;j<=4;j++){
  const h=Math.sqrt(1-(j/4.25)**2)*2.37
  box(portal,tin,-1.01+j*.94,3.7+h/2,0,.053,h,.067)
 }
 box(portal,tin,-1,3.71,0,8.12,.19,.26)
 for(const [j,ch] of [...'여수수산시장'].entries()){
  const a=(2.5-j)*.304
  const glyph=group(portal,3.83*Math.sin(-a)-1.01,3.36+2.14*Math.cos(a),.55)
  glyph.rotation.z=a*.61
  label(glyph,ch,0,0,0,.89,.87,'#0e3b61','#ffe8a6')
 }
 label(portal,'동 문',-1.01,3.85,.28,1.65,.41,'#16445c')
 for(let j=-3;j<=3;j++){
  box(portal,j===0?warm:white,-1.06+j,3.57,-.02,.56,.041,.081)
  box(portal,iron,j+6.91,4,-1.93,.084,1.75,.096)
 }
 box(portal,'metal:526669',8.7,3.83,-1.7,10.59,1.37,.49)
 label(portal,'남해 활어　 경매장',8.6,3.82,-1.42,7.03,.93,'#197579')
 for(let j=0;j<3;j++)sag(g,[-14,6.9+j*.28,14],[14,6.7,10+j],1.47-j*.47)
 for(const [x,z] of [[-6.4,11.19],[5.58,9.19],[-10,-2.89]]){
  for(let d of [-1,1]){
   const p=group(g,x+d*.641,1.16,z)
   box(p,'metal:467d83:.16',0,.221,0,1.23,.449,.47)
   for(let y of [0,.452])box(p,tin,0,y,0,1.256,.032,.482)
   for(let k=0;k<3;k++){
    ball(p,k===2?0x988675:0x849da3,k*.366-.38,.27+.074*Math.sin(k),.234,.119,.052,.019,7)
    ball(p,iron,k*.366-.309,.28+.074*Math.sin(k),.254,.011,.011,.006,6)
   }
  }
 }
}
function crossing(g){
 for(let d of [-1,1]){
  const a=[d*14.21,0,-19],b=[d*.96,22.8,-19]
  const truss=group(g,(a[0]+b[0])/2,11.4,-19);truss.rotation.z=d*.527
  box(truss,'wall:d7d4c2',0,0,0,1.39,27.4,1.37,.04,1.4)
  for(let t of [-1,1])box(truss,oxide,t*.55,0,.714,.137,27.39,.072)
  for(let i=0;i<10;i++){
   const u=.48+.046*i
   beam(g,tin,[d*(14.21-13.25*u),22.8*u,-18.41],[d*14.22,1.24,-14+i*4.19],.05)
   beam(g,tin,[d*(14.21-13.25*u),22.8*u,-19.43],[d*14.22,1.24,-24-i*3.18],.045)
  }
  box(g,'lit:e86549',d*.86,23.42,-19,.33,.38,.33)
  for(let j=0;j<9;j++){
   const z=21-j*5.3
   box(g,'road:dbd4b5',d*5.67,.021,z,.16,.009,2.7)
   box(g,iron,d*12.3,.017,z,.075,.009,5.37)
   box(g,warm,d*13.99,.713,z,.145,.228,.19)
  }
 }
 box(g,'wall:dbd5c6',0,22.4,-19,2.84,1.39,1.37)
 box(g,'wall:c8c8bd',0,13.43,-19,13.14,.7,1.24)
}
function horizon(g,c){
 for(let i=-6;i<=6;i++){
  const h=7+11*Math.sin(1+i*.66)**2
  ball(g,i%2?0x425846:0x3c5147,i*13,-3,-87+Math.cos(i*5)*8,25,h,19,9)
  for(let n=0;n<6;n++){
   const x=i*11+Math.sin(n*31.7+i)*6,z=-57-(n%3)*5
   const y=(n>2?4:0)+1.8*Math.sin(i+n*2),shade=[0xb6a997,0xc7c6b9,0x939894][n%3]
   box(g,shade,x,y,z,4.2,5.6,3.53)
   box(g,n%2?0x384649:0x804631,x,y+2.81,z,4.34,.32,3.65)
   for(let j=-1;j<=1;j++)box(g,(n+i*3+j)%7===0?warm:0x364749,x+j*1.165,y+1.44,z+1.774,.85,.86,.053)
  }
 }
}
function roof(g,c){
 const rail=c==='H',z=rail?10.9:9.7
 arcade(g,0,4.16,z,12,6.73)
 for(let i=-11;i<=11;i++){
  const h=7.3*Math.sqrt(1-((Math.abs(i)+.5)/12)**2)
  box(g,i%3===2?'lit:35566a':glass[(i+12)%3],i,4.19+h/2,z,.977,h,.115)
  box(g,edge,i-.49,4.19+h/2,z+.09,.059,h,.119)
 }
 for(let i=0;i<7;i++){
  const w=11.86*Math.sqrt(1-(i/7.31)**2)
  box(g,edge,0,4.21+i,z+.11,w*2,.075,.117)
 }
 for(let d of [-1,1]){
  const x=d*(rail?9.38:9.82)
  box(g,rail&&d===1?oxide:'wall:d0ba8c',x,5.54,z-2,rail&&d===1?1.58:.627,10.99,.83)
  box(g,iron,x,3.41,z-1,.82,.36,6)
 }
 box(g,edge,0,3.88,z,24,.48,1.61)
 label(g,rail?'여수EXPO역　│　맞이방':'여수해상케이블카　 탑승장',0,4.41,z+.91,7.5,.981,rail?'#125286':'#675338')
 if(rail){
  for(let i=-3;i<=3;i++)box(g,white,i*2.14,3.584,z,1.83,.047,.12)
  for(let i of [-1,1])box(g,tin,i*3.06,3.34,z-1,.052,.87,.056)
  label(g,'1　　↑　　　2　　↑　　　3',0,3.07,z-1,6.53,.614,'#233142')
 }else for(let j of [-9,2,10]){
  for(let k=0;k<3;k++){
   const p=group(g,j,5.49,6-k*3.5)
   for(let d of [-1,1])cyl(p,oxide,d*.335,0,0,.353,.353,.13,14).rotation.z=pi*.5
   box(p,iron,0,1.23,0,.16,2.72,.16)
  }
  box(g,0xb39e3d,j,.025,0,.11,.011,46)
 }
}
export function skyline19(g,c){
 if(c==='G')portico(g)
 if(c==='K')crossing(g)
 if('HJ'.includes(c))roof(g,c)
 if('KPJ'.includes(c))horizon(g,c)
 if(c==='P'){
  for(let i=0;i<6;i++){
   const z=i*7-17
   cyl(g,tin,14.13,3.18,z,.067,.091,6.36,8)
   beam(g,tin,[14.13,5.77,z],[12,6.17,z],.064)
   box(g,white,12.09,6.11,z,.76,.061,.225)
   if(i<5)sag(g,[14,5.51,z],[14,5.51,z+7])
  }
 }
}

// Small details are batched apart from the collision-bearing construction.
// They can disappear at low frame rates without changing the route.
export function wear19(g,c){
 if(c==='L'){
  for(let i=0;i<950;i++){
   const x=12.8*Math.sin(i*1.831),z=23*Math.cos(i*3.14/17.21)
   const red=Math.sin(x*.56+z*.47)+Math.sin(z*1.35-x*.54)>.31
   const o=box(g,red?i%3?0x9c342b:0xd2514d:i%4?0x6f4c2a:0xb4934a,x,.031+(i%4)*.001,z,.067+(i%9)*.009,.006,.046)
   o.rotation.y=i*7.531;o.rotation.x=.17*Math.sin(i)
  }
  return
 }
 for(let side of [-1,1])for(let n=0;n<12;n++){
  let x=side*(c==='G'?3.45:11.86),z=n*4-22
  box(g,iron,x,.014,z,.247,.012,3.99)
  for(let j=0;j<21;j++)box(g,tin,x,.022,z-1.75+.18*j,.203,.012,.042)
  if(n%2)continue
  const p=group(g,x-side*.54,.021,z)
  cyl(p,'metal:454343',0,0,0,.367,.367,.018,18)
  for(let i=-3;i<=3;i++)box(p,iron,0,.012,i*.087,.639-.029*i*i,.008,.026)
 }
 for(let i=0;i<142;i++){
  const x=Math.sin(3.24*i)*12.23,z=Math.cos(i*2.4)*22
  const scrap=box(g,i%3?0x897563:0xb6b19a,x,.029,z,.087*(1+Math.sin(i)*.5),.008,.056+(i%5)*.023)
  scrap.rotation.y=i*.94
 }
}
export function port19(g,k){
 if(k==='A'){
  for(let j=-7;j<=7;j++){
   const x=j*.95
   box(g,'lit:f9bb62',x,.681,-2.166,.701,.06,.039)
   for(let i=0;i<3;i++)box(g,'metal:77502d',x,.236+i*.109,-2.22,.448,.039,.084)
  }
 }
 if(k==='B'){
  for(let d of [-1,1])for(let j=1;j<5;j++){
   const z=-4.6-j*1.69,x=d*10.92
   cyl(g,'wood:934337',x,2.47,z,.184,.283,4.01,16)
   cyl(g,'stone:8d8372',x,.613,z,.364,.383,.438)
   for(let n=0;n<3;n++)box(g,n===1?0x974635:0x225950,x,4.27+n*.127,z,.59+.154*n,.124,.53+.114*n)
  }
  for(let j=-4;j<=4;j++){
   box(g,0x766e63,j*2.563,.026,-3.681,2.49,.011,.19).userData.walkSurface=true
  }
 }
 if(k==='C'){
  for(const [x,z,h] of [[10.18,-4.18,7.8],[13.33,6.43,6.1],[-4,-5.35,7.31]]){
   cyl(g,'wall:948c78',x,h*.5,z,.086,.148,h,12)
   for(let y of [h-.13,h-.836]){
    box(g,tin,x,y,z,1.64,.081,.07)
    for(let d of [-1,1])cyl(g,0xbeb79d,x+.651*d,y+.067,z,.066,.055,.16,8)
   }
   box(g,iron,x,h-1.54,z,.42,.326,.391)
  }
  for(let i=0;i<5;i++){
   const t=.33*i-.66,h=i%2?.131:.824
   sag(g,[10.18+t,7.8-h,-4.18],[13.33+t,6.1-h,6.43],.58-.089*i)
   sag(g,[-4+t,7.31-h,-5.35],[10.18+t,7.8-h,-4.18],.65-.099*i)
  }
  for(let i=0;i<14;i++){
   const y=.172*i+.061,z=-.831-.36*i
   box(g,0x514e44,8.27,y,z,.137,.033,.326).userData.walkSurface=true
   for(let j=0;j<5;j++)box(g,tin,8.27,y+.017,z+.056*j-.109,.097,.011,.019).userData.walkSurface=true
  }
 }
 if(k==='E'){
  const plinth=group(g,3.24,0,-4.36)
  box(plinth,'stone:918b7e',0,.476,0,2.35,.926,.761,.024,1)
  box(plinth,'stone:cec6b3',0,.946,0,2.46,.115,.782)
  const bronze='metal:5d5847',q=group(plinth,0,1,0)
  cyl(q,bronze,0,.66,0,.24,.314,1.32,9)
  ball(q,bronze,0,1.48,0,.154,.201,.155,12)
  cyl(q,bronze,0,1.62,0,.265,.271,.06,14)
  for(let d of [-1,1])beam(q,bronze,[.2*d,1.23,0],[.331*d,.764,.162],.076)
  for(let j=-2;j<=2;j++)box(g,warm,-1.66+j*.58,2.54,-5.511,.391,.052,.047)
 }
 if(k==='F'){
  for(let d of [-1,1])for(let i=0;i<9;i++){
   const z=.49+i*.956,x=2.8*d
   cyl(g,edge,x,.63,z,.035,.054,.926,8)
   if(i<8){
    for(let y of [.459,.667,1.007])beam(g,edge,[x,y,z],[x,y,z+.956],.026)
    beam(g,edge,[x,.41,z],[x,.942,z+.956],.024)
   }
  }
 }
}
