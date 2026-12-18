import {box,beam,group,cyl,ball,label,pi,flare,shadow} from './art.js'
import {line,town,interiors,fieldDoors} from './city.js'
const steel='rust:78817f',tin='rust:454e50',white='wall:d7d3c5',pine='wood:79523d'
function service(g,x,z,name,scale=1){
 const a=group(g,x,0,z);a.scale.setScalar(scale)
 cyl(a,tin,0,1.26,0,.034,.067,2.52)
 cyl(a,steel,0,.152,0,.111,.174,.304)
 box(a,0x284240,0,2.19,0,1.67,.631,.076)
 label(a,name,0,2.237,.042,1.613,.388,'#145754')
 label(a,name,0,2.237,-.042,1.613,.388,'#145754','#fff2cd',pi)
 box(a,'lit:ffeaca',0,1.949,.042,1.49,.042,.03)
 box(a,steel,0,1.254,0,.48,.788,.105)
 for(let j=0;j<7;j++)box(a,j%2?0x386c70:0xe5dabe,0,1.578-.108*j,.057,.41,.086,.011)
}
function span(g,x,z,u,v,h,n=3){
 for(let d=0;d<n;d++){
  let p=t=>[x+t*(u-x),h+d*.289-3.2*t*(1-t)-.46*t,z+t*(v-z)+d*.144]
  for(let j=0;j<12;j++)beam(g,0x29272b,p(j/12),p((j+1)/12),.017,4)
 }
}
function bench(g,x,z,a){
 const b=group(g,x,0,z);b.rotation.y=a
 for(let d of [-1,1]){
  box(b,steel,d*.89,.226,0,.056,.45,.61)
  beam(b,tin,[d*.89,.16,-.28],[d*.89,.83,-.38],.037)
 }
 for(let i=-2;i<3;i++)box(b,pine,0,.443,i*.116,2.16,.057,.099)
 for(let i=0;i<3;i++)box(b,pine,0,.588+.104*i,-.316-.02*i,2.16,.088,.061).rotation.x=-.19
 shadow(b,0,.027,.01,3.47,1.4)
}
export function enrich(g,k){
 service(g,k==='B'?12.7:7,k==='B'?1.72:4,town(line(k))+'행',k==='B'?.83:1)
 if(k==='A'){
  for(let d of [-1,1]){
   for(let j=0;j<2;j++)bench(g,d*11.37,2.15+j*3.2,-d*pi/2)
   for(let j=0;j<5;j++){
    const x=d*(2.2+j*1.36)
    cyl(g,steel,x,.38,-1.83,.043,.061,.76)
    if(j!==4)for(let t=0;t<6;t++){
     const point=i=>[x+d*1.36*i,.72-.68*i*(1-i),-1.83]
     beam(g,pine,point(t/6),point((t+1)/6),.016)
    }
   }
  }
  for(let j=-5;j<=5;j++)box(g,0x847868,0,.014,5.3+j*1.14,14.67,.009,.026)
 }
 if(k==='B'){
  for(let i=-2;i<=2;i++){
   let p=group(g,i*4,0,-10.14)
   cyl(p,'wood:ac4434',0,2.54,0,.253,.291,4.56,12)
   box(p,0x386352,0,4.47,0,3.99,.21,1.22)
   for(let z of [-.7,.7])box(p,'wood:ab5038',0,4.21,z,3.99,.2,.18)
   for(let j=-4;j<=4;j++)box(p,'wood:506250',j*.418,4.76,.78,.113,.19,4.16)
   if(i!==2){
    for(let j=0;j<3;j++)box(p,pine,2,.7+j*.198,0,3.71,.085,.124)
    for(let j=1;j<=13;j++)box(p,0x804a34,j*.28,.93,0,.036,.7,.072)
   }
  }
  for(let i=0;i<3;i++)box(g,'stone:acaaa4',0,.069+.14*i,-3.13-i*.31,3.45,.13,.313)
 }
 if(k==='C'){
  for(let d of [-1,1]){
   cyl(g,'wall:8c8982',d*7.6,3.845,-5.12,.127,.196,7.69)
   for(let y of [6.54,7.07])box(g,steel,d*7.6,y,-5.12,1.49,.069,.113)
  }
  span(g,-7.6,-5.09,7.6,-5.12,7.09);span(g,7.6,-5.12,12.19,-12,6.87)
  box(g,'stone:aaa79e',8.94,1.29,-7.32,2.16,2.59,1.57)
  label(g,'카페  ·  암실',8.96,3.57,-7.99,1.78,.4,'#763b2e')
  for(let j=0;j<7;j++){
   const x=-7+j*.58
   cyl(g,'brick:b27553',x,.19,-4.02,.22,.164,.38)
   ball(g,0x405139,x,.414,-4,.249,.218,.257,7)
  }
 }
 if(k==='D'){
  for(let d of [-1,1]){
   let p=group(g,-4+d*3.85,.79,-4.01)
   for(let j=0;j<2;j++){
    box(p,tin,0,j*.97+.48,0,.785,.963,.62,.05)
    cyl(p,0x151b22,0,j*.97+.43,.325,.299,.236,.048,16).rotation.x=pi/2
    for(let m=-4;m<5;m++)box(p,0x3d4040,0,j*.97+.464+m*.091,.352,.694,.018,.013)
   }
   bench(g,d*7.86,10.84,pi)
  }
  span(g,-9.25,-3.79,1.22,-3.79,3.38,1)
  for(let j=0;j<16;j++){
   const t=j/15,x=-9.25+t*10.47,h=3.27-3.2*t*(1-t)-.46*t
   cyl(g,tin,x,h,-3.79,.052,.045,.145)
   ball(g,j%4?'lit:ffcf84':0x282823,x,h-.103,-3.79,.067,.097,.067,9)
  }
  for(let j=0;j<35;j++){
   const a=.12+j*.083
   const p=group(g,-4+10.65*Math.cos(a),.024,-3.6+10.65*Math.sin(a));p.rotation.y=-a
   for(let i=0;i<4;i++)box(p,i%2?'brick:a85139':'brick:ac6c4e',i*.31,0,0,.297,.014,.865+i*.024)
  }
 }
 if(k==='E'){
  for(let d of [-1,1]){
   const p=group(g,d*6.87,0,-4.284)
   for(let j=0;j<6;j++)box(p,steel,-1.25+j*.5,.976,.02,.038,1.95,.051)
   for(let h of [.27,1.45,1.93])box(p,tin,0,h,0,2.65,.045,.116)
   for(let j=0;j<2;j++)box(p,'stone:aaafa6',0,.077+.149*j,.471-.26*j,3.07,.145,.408)
  }
  label(g,'기획전시  ·  1653',4.21,2.72,-4.29,3.41,.72,'#304d5b')
 }
 if(k==='F'){
  for(let d of [-1,1]){
   for(let j=0;j<12;j++){
    const z=-1.6-j
    cyl(g,steel,d*3.36,.507,z,.036,.041,1.013)
    box(g,j%3?0xe7d8c5:'lit:ffb867',d*3.36,.93,z,.096,.077,.097)
   }
   for(let y of [.33,.64,1])box(g,steel,d*3.36,y,-7.06,.048,.055,11.08)
   for(let i=0;i<9;i++)box(g,'stone:9a9789',d*3.22,.076,1-i*1.5,.214,.146,1.49)
  }
  for(let j=0;j<9;j++)box(g,0x676d6d,0,.022,1.35-j*1.5,6.32,.008,.025)
 }
}
export function outlying(g,c){
 const color=interiors[c+'1'][3]
 for(let [i,p] of fieldDoors.entries()){
  let u=c+(i+1),m=group(g,p.x,0,p.z-1.7)
  box(m,i?'brick:967965':white,0,1.76,0,4.22,3.52,2.33,0,1.9)
  box(m,tin,0,3.47,0,4.58,.211,2.72)
  box(m,0x324040,0,1.136,1.19,3.97,2.249,.152)
  for(let j=-3;j<=3;j++)box(m,steel,j*.644,1.144,1.285,.065,2.296,.096)
  for(let j=0;j<3;j++)box(m,0x7c8376,0,.363+j*.74,1.288,3.94,.038,.059)
  for(let j=-5;j<=5;j++)box(m,j%2?white:i?0x864837:0x265866,j*.383,2.454,1.584,.384,.096,.965).rotation.x=.22
  label(m,interiors[u][0],0,2.963,1.192,3.83,.738,i?'#7f3a21':color)
  box(m,'lit:ffdda1',0,2.264,1.511,1.51,.028,.115)
  flare(m,0,2.206,1.632,1.1)
  for(let j=0;j<3;j++)box(g,'wood:af8551',p.x+(i?2.76:-2.76),.24+.49*j,p.z-.12,.97,.48,.82)
 }
 service(g,0,11.67,'구항으로 귀환',1.16)
 for(let j=-4;j<=4;j++)box(g,steel,j*2.97,.071,12.35,2.95,.142,.29)
}
export function roof(g,u){
 box(g,'stone:acab9d',0,-.141,0,10.23,.28,10.23,0,3)
 for(let i=0;i<4;i++){
  let r=group(g);r.rotation.y=pi*i*.5
  box(r,'wall:c4b9ac',0,.31,-4.86,10,.62,.23)
  box(r,tin,0,.94,-4.86,10,.056,.079)
  for(let j=-4;j<=4;j++)box(r,steel,j,.78,-4.86,.042,.42,.042)
  for(let j=-3;j<=3;j++){
   const h=2.64+Math.cos(j*97+i*15+u.charCodeAt(0)*5)*3.75
   box(r,j%3?white:'brick:99877c',j*5.83,-4+h*.5,-18.8,5.8,8+h,5)
   box(r,steel,j*5.83,h,-18.8,6,.21,5.16)
   box(r,j%2?0x455f65:0x796356,j*5.83,h+.083,-18.8,5.91,.24,5.28)
   if(j%2){
    cyl(r,0x4b777e,j*5.83+.41,h+.779,-18.6,.49,.51,1.28,10)
    for(let hh of [.32,.84,1.36])cyl(r,steel,j*5.83+.41,h+hh,-18.6,.524,.524,.056,10)
    beam(r,tin,[j*5.83-1.3,h,-18.6],[j*5.83-1.3,h+2.63,-18.6],.03)
    box(r,steel,j*5.83-1.3,h+2.43,-18.6,1.02,.04,.04)
   }
   for(let b=0;b<3;b++){
    const y=h-1.36-b*2.51
    for(let d of [-1,1]){
     const x=j*5.83+d*1.35
     box(r,0x253337,x,y,-16.26,1.97,1.34,.15)
     box(r,(i+b+j*d)%4?'metal:4b636a':'lit:996334',x,y,-16.17,1.78,1.17,.043)
     box(r,white,x,y,-16.113,.047,1.23,.064)
     box(r,tin,x,y-.673,-16.09,2.15,.131,.35)
    }
   }
  }
 }
 for(let z of [-3.61,-1.19]){
  box(g,white,3.8,.68,z,1.67,1.347,1.557)
  for(let j=0;j<8;j++)box(g,steel,3.8,.27+j*.111,z+.805,1.34,.058,.049)
 }
 box(g,pine,0,.44,0,1.89,.88,.95)
 label(g,'비상 물자',0,.636,.494,1.37,.316)
 if(['C2','D2','E2'].includes(u)){
  const mail=group(g,-2.53,0,-4.33)
  const pole=group(g,-3.94,0,-4.25)
  cyl(pole,steel,0,1.87,0,.042,.064,3.73)
  for(let i=0;i<4;i++)box(pole,tin,0,2.43+i*.261,0,1.23-i*.16,.028,.036)
  cyl(pole,'lit:ff7042',0,3.77,0,.039,.047,.094)
  for(let j=0;j<11;j++){
   const h=v=>2.95-.39*Math.sin(v*pi)-v*.37
   beam(g,tin,[-3.94+j*.7,h(j/11),-4.31],[-3.94+(j+1)*.7,h((j+1)/11),-4.31],.008)
  }
  cyl(g,tin,3.76,1.32,-4.25,.036,.04,2.63)
  for(let i=0;i<3;i++){
   const c=i===0?'cloth:c4bba4':i===1?'cloth:5a7276':'cloth:8b6352'
   box(g,c,.38+i*.811,1.82+i*.049,-4.27,.76,.894-i*.093,.029).rotation.x=.16+i*.073
   box(g,c,.38+i*.811,2.22,-4.315,.76,.119,.084)
  }
  for(let d of [-1,1])cyl(mail,steel,d*.237,.56,0,.031,.055,1.07)
  box(mail,'metal:1c6a68',0,1.27,0,.81,.722,.481,.054)
  box(mail,'lit:89fde5',0,1.47,.239,.64,.056,.037)
  box(mail,steel,0,1.4,.254,.56,.053,.025)
  label(mail,'우 편 함',0,1.17,.25,.635,.196,'#224c4a')
  box(mail,tin,0,1.67,0,.906,.11,.568).rotation.x=.12
 }
}
