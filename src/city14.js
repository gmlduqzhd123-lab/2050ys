import {glaze} from './streets.js'
import {group,box,ball,cyl,beam,label,pi} from './art.js'
const coal=0x242a2a,steel='metal:7a8580',light='metal:e3e4d8',wood='wood:89563b'
function wire(p,x,y,z,l,sag,dy=0){
 let prev=[x,y,z]
 for(let j=1;j<=12;j++){
  const t=j/12,a=[x+l*t,y+t*dy-4*sag*t*(1-t),z+.061*Math.sin(2*pi*t)]
  beam(p,coal,prev,a,.014,4);prev=a
 }
}
function carrier(p,x,z,rot){
 const g=group(p,x,.022,z);g.rotation.y=rot
 const blue='metal:456273'
 box(g,blue,0,.48,0,1.65,.43,3.94,.056)
 box(g,blue,0,.93,1.14,1.69,.58,1.23,.105)
 box(g,coal,0,1.431,1.19,1.52,.6,1.09,.05)
 box(g,'metal:36484a',0,1.45,1.743,1.53,.48,.04).rotation.x=-.14
 box(g,blue,0,1.78,1.14,1.72,.133,1.31,.04)
 box(g,0x292c2c,0,.51,1.99,1.76,.16,.116)
 for(let i=0;i<4;i++)box(g,steel,0,.74+.055*i,1.986,1,.024,.043)
 box(g,0xc7bb8c,0,.621,2.02,.42,.104,.04)
 for(let s of [-1,1]){
  for(let k of [-1.19,1.26]){
   const a=group(g,s*.802,.32,k);a.rotation.z=pi/2
   cyl(a,'leather:25282a',0,0,0,.326,.326,.197,16)
   cyl(a,steel,0,0,0,.176,.176,.202,12)
  }
  box(g,blue,s*.813,1.42,1.64,.076,.641,.12).rotation.x=-.14
  box(g,'metal:b8b6a4',s*.83,.941,-.688,.045,.51,2.45)
  for(let j=0;j<3;j++)box(g,steel,s*.864,.78+j*.147,-.688,.027,.027,2.43)
  box(g,steel,s*.745,1.46,1.76,.038,.58,.046).rotation.x=-.14
  box(g,steel,s*.92,1.35,1.62,.18,.24,.092,.021)
  box(g,0xaaa88d,s*.643,.81,1.98,.26,.17,.045)
  box(g,'rust:934523',s*.73,.64,1.986,.12,.067,.036)
 }
 for(let j=0;j<5;j++){
  let q=group(g,(j%2-.55)*.617,.87+(j>>1)*.306,-.75+(j%2)*.32);q.rotation.y=.07*j
  box(q,'wood:946337',0,0,0,.54,.291,.72)
  for(let d of [-1,1])box(q,coal,0,.141,d*.16,.558,.025,.03)
 }
}
function glass(p,x,y,z,w,i){
 // Deep bays with an interior reveal, offset mullions and an exterior sill.
 let q=group(p,x,y,z)
 box(q,coal,0,0,0,w,1.36,.061)
 for(let d of [-1,1]){
  box(q,(i+d)%3?'metal:344549':'lit:775232',w*d*.239,0,.052,w*.446,1.16,.055)
  box(q,steel,d*(w/2-.028),0,.114,.066,1.43,.218)
  if((i+d)%3)glaze(q,w*d*.239,0,.087,w*.439,1.135,.011)
  if((i+d)%2)for(let j=0;j<6;j++)box(q,0x697775,w*d*.239,.52-j*.119,.092,w*.44,.028,.025)
 }
 box(q,steel,-w*.043,0,.125,.045,1.3,.116)
 box(q,'stone:918b7f',0,-.73,.138,w+.18,.119,.425)
 box(q,'rust:6a6259',0,.73,.12,w+.15,.065,.388)
}
// Designed from the project photo survey. All dimensions below are in game metres.
export function district14(g,k){
 if(k==='A'){
  for(let x=-8;x<8;x+=.92){
   box(g,'wood:744727',x,.527,-2.18,.87,.099,.213)
   box(g,'lit:e99039',x,.622,-2.196,.88,.026,.067)
   for(let n of [0,1])cyl(g,0x544738,x+.232*n,.68,-2.174,.038,.039,.11,6)
  }
  for(let i=-6;i<=6;i++){
   box(g,'stone:a99e8a',i*1.1,.027,-1.764,1.088,.023,.45,0,.8)
   for(let j=0;j<3;j++)box(g,coal,i*1.1,.046,-1.91+j*.053,.913,.009,.027)
  }
  // Follow the rising timbers at the bow and stern, fastening each strake.
  for(let j=-9;j<=9;j++){
   const q=j*.82
   const y=.83+.37*Math.pow(j/9,4)
   beam(g,'wood:613a26',[q*.88,y,-3.34],[q,2.96,-2.561],.063,7)
   for(let n=0;n<5;n++){
    const u=n/5
    ball(g,steel,q*(.88+.12*u),y+(2.96-y)*u,-3.27+u*.78,.031,.034,.034,6)
   }
  }
  for(let d of [-1,1]){
   const post=group(g,8.04*d,0,-5.8)
   for(let j=0;j<6;j++)box(post,j%2?'wood:bc8843':'wood:925c2e',d*.051*j,1.43+.285*j,0,.17,.253,4.51+.226*j)
  }
  carrier(g,-10.74,-4.47,-.18)
  for(let i=-2;i<=2;i++)wire(g,-14,7.2+.14*i,-10.06,26,.68,.47)
 }
 if(k==='B'){
  for(let i=-5;i<=5;i++){
   let x=i*2
   box(g,'stone:ab9f88',x,.144,-3.36,1.967,.28,.628,0,1.28)
   for(let j=0;j<4;j++)box(g,wood,x+(j-1.5)*.39,4.86,-3.32,.124,.141,1.14).rotation.x=.17
  }
  for(const side of [-1,1])for(let j=0;j<4;j++){
   const z=-5.32-j*2.67
   cyl(g,'wood:984639',side*11.25,2.67,z,.248,.32,4.55,16)
   cyl(g,'stone:b2a594',side*11.25,.55,z,.449,.508,.42,8)
   for(let n=0;n<4;n++)box(g,n%2?'wood:27554a':'wood:aa5540',side*(11.21+n*.154),4.22+.166*n,z,.76+n*.22,.152,.271)
  }
  for(let i=-2;i<=2;i++){
   const p=group(g,i*4,0,-4.58)
   for(let y of [.72,.81,3.35,3.61])cyl(p,'wood:452a22',0,y,0,.287,.282,.066,14)
  }
 }
 if(k==='C'){
  for(let i=0;i<15;i++){
   let y=.173*i,z=-.87-i*.354
   box(g,'stone:918877',8.91,y+.018,z,1.21,.032,.067)
   box(g,coal,8.22,y+.031,z,.126,.023,.25)
   if(i%3===0)cyl(g,steel,8.154,y+.473,z,.026,.042,.935,6)
  }
  beam(g,'rust:725444',[8.154,.94,-.87],[8.154,3.37,-5.83],.036)
  for(let j=0;j<5;j++)wire(g,-4,5.84+.149*j,-1.59,15,.82,.81)
  for(let j=0;j<4;j++){
   const p=group(g,10.126,1.57+j*.176,-1.99-j*.839)
   for(let q=0;q<5;q++)box(p,j%2?'wood:61473b':'wood:487168',0,.317*q,0,.09,.128,.735)
  }
 }
 if(k==='D'){
  for(let i=0;i<5;i++){
   const x=-12.72+i*4.44
   glass(g,x,5.51,-6.72,3.47,i)
   const p=group(g,x,0,-6.15)
   // Recessed lit transoms, scalloped canvas and folding shop fronts.
   for(let k=-2;k<=2;k++){
    const c=(i+k)%2?'cloth:83503a':'cloth:d0b682'
    box(p,c,k*.681,3.08,.074,.677,.078,1.17).rotation.x=.24
    box(p,c,k*.681,2.824,.637,.677,.209,.055,.015)
    box(p,'lit:e4a668',k*.68,2.729,.496,.591,.033,.06)
    box(p,'metal:3c4845',k*.685,1.56,-.338,.047,2.12,.18)
   }
   for(let v of [-1,1]){
    beam(p,steel,[v*1.65,2.34,-.416],[v*1.65,2.9,.634],.021)
    glaze(p,v*.76,2.36,-.327,1.43,.36,.045)
   }
   for(let j=0;j<2;j++){
    box(p,wood,1.69,3.8+j*.41,.23,.111,.087,.77)
    box(p,0x7f8175,-1.95,4.8+j*.74,.03,.072,.61,.112)
   }
   box(p,coal,1.693,3.962,.616,.116,1.19,.876)
   const title=['건어물','장어탕','회센터','여수밤','갓김치'][i]
   for(let d of [-1,1])label(p,title,1.693+d*.065,3.976,.61,.88,.36,i%2?'#732c20':'#174549','#f0e0ba',d*pi/2)
  }
  for(let i=0;i<3;i++)wire(g,-15,6.47+i*.11,-5.82,23,.71,.56)
  for(let i=0;i<7;i++){
   let x=-12.1+i*2.23
   box(g,'wood:826c53',x,.078,11,2.21,.097,.51)
   for(let j=0;j<4;j++)box(g,coal,x-.88+.58*j,.134,11,.022,.015,.456)
  }
  carrier(g,-13.92,-3.46,-.32)
 }
 if(k==='E'){
  for(let i=0;i<5;i++)glass(g,1.26+i*1.36,2.47,-4.792,1.286,2+i)
  for(let j=-3;j<1;j++){
   box(g,'metal:93a8a4',j,2.11,-5.49,.063,3.84,.191)
   box(g,'lit:ab9362',j,3.14,-5.21,.061,.7,.088)
  }
  for(let i=0;i<22;i++)box(g,'stone:b7b4a7',1+i*.318,.025,-4.36,.297,.037,.573)
 }
 if(k==='F'){
  for(let i=0;i<8;i++){
   const p=group(g,0,0,-4);p.rotation.y=i*pi/4
   box(p,'metal:a92a1b',0,1.17,2.14,1.51,.13,.19)
   for(let y of [2.7,4.28,7.79,9.69])box(p,'metal:90251f',0,y,2.19-.09*y,1.78-.063*y,.042,.063)
   for(let j=0;j<6;j++)box(p,'metal:d64a29',.702,1.82+j*1.37,2.03-.127*j,.048,.046,.052)
  }
  for(let d of [-1,1]){
   for(let j=0;j<=11;j++){
    let z=.14+j*.78
    box(g,light,2.72*d,.455,z,.055,.921,.046)
    box(g,'stone:aca69b',2.72*d,.076,z,.42,.15,.758)
    if(j%3===0){
      cyl(g,steel,2.72*d,.93,z,.069,.044,.09,10)
      box(g,'lit:ddb376',2.72*d,.756,z,.061,.08,.06)
     }
     if(j<11)for(let q of [1,2,3,4,5])beam(g,light,[2.72*d,.148+q*.13,z],[2.72*d,.148+q*.13,z+.78],.012,4)
   }
   beam(g,light,[2.72*d,.95,.1],[2.72*d,.95,8.76],.042)
   for(let z of [2.89,6.53]){
    cyl(g,'rust:67493d',d*2.24,.179,z,.117,.143,.347,11)
    cyl(g,coal,d*2.24,.343,z,.187,.197,.06,11)
   }
  }
  for(let j=0;j<13;j++)box(g,'stone:79766b',0,.029,.29+j*.656,4.96,.012,.022)
 }
}
export function ties(g,w,l,id){
 for(let j=3.4;j<l-2;j+=8.2){
  const d=(Math.floor(j/8)%2===0?1:-1)
  if(id==='DF'||id==='EF'){
   box(g,steel,j,.029,w*d*.85,.964,.048,.491)
   for(let i=0;i<8;i++)box(g,coal,j-.37+i*.106,.059,w*d*.85,.049,.012,.392)
   for(let u of [-1,1])box(g,'stone:9a9180',j,.013,w*u*.61,.027,.018,w*.629)
  }else{
   const p=group(g,j,.011,d*(w-.62))
   box(p,steel,0,0,0,1.166,.026,.352)
   for(let i=0;i<11;i++)box(p,coal,-.5+i*.1,.018,0,.043,.012,.262)
  }
 }
}
