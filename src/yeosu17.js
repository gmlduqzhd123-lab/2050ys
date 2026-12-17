import {box,beam,cyl,ball,group,mesh,T,pi,label} from './art.js'
const zinc='metal:bfc1b6',cast='metal:454847',rust='rust:9d7244',rubber=0x2f3331
function cable(p,m,points,r){
 for(let i=1;i<points.length;i++)beam(p,m,points[i-1],points[i],r,6)
}
function compressor(g,x,y,z,n){
 const p=group(g,x,y,z)
 box(p,'metal:c6bca1',0,0,0,.98,.62,.47)
 for(const d of [-1,1]){
  box(p,rust,d*.31,-.354,0,.072,.083,.66)
  beam(p,rust,[d*.31,-.37,.19],[d*.31,-.87,-.32],.027)
 }
 const wheel=group(p,-.122,.014,.244)
 cyl(wheel,0x292b2a,0,0,.01,.242,.242,.035,16).rotation.x=pi/2
 for(let i=-3;i<=3;i++)box(wheel,0x938e80,0,i*.062,.034,.47-.015*i*i,.012,.013)
 for(let i=0;i<4;i++)box(p,cast,.33,.012*i,.239,.146,.004,.011)
 for(let j=0;j<2;j++){
  const a=.46+.095*j
  cable(p,j?cast:zinc,[[.479,-.13+j*.14,.14],[a+.18,-.13+j*.14,.14],[a+.31,-.01,.07],[a+.31,.64+.06*j,-.11],[a+.39,1.05,-.25]],.02)
 }
 box(p,n%2?0x8c4a2a:0x21505c,.302,.16,.243,.206,.078,.011)
}
function shop(g,x,n){
 const p=group(g,x,0,-6.05)
 if(n!==3)compressor(p,-.76,4.04,.07,n)
 for(let i=0;i<6;i++){
  let y=3.08+.205*Math.sin(i*1.66+n)
  box(p,i%2?0x432d1d:0x603d2b,-1.53+.5*i,y-.061,-.233,.007,.115,.024)
 }
 for(const d of [-1,1]){
  const m=d<0?'wood:513a29':cast
  box(p,m,d*1.79,1.63,-.166,.143,3.26,.43)
  box(p,rust,d*1.79,.228,-.166,.177,.445,.432)
  for(let i=0;i<3;i++)box(p,zinc,d*1.79,1.13+i*.543,.056,.166,.028,.025)
 }
 // Shelves are recessed behind the return of a solid timber frame.
 for(let j=0;j<3;j++){
  const y=.7+j*.419
  box(p,'wood:755537',-.78,y,-.192,1.38,.056,.319)
  for(let a=0;a<5;a++){
   const h=.09+.051*((a*5+j+n)%4)
   cyl(p,[0xac8751,0x566957,0xa37d52,0x543c32][(a+j+n)%4],-1.31+a*.257,y+h*.5+.03,-.151,.052,.084,h,7)
   cyl(p,0xd5c9a1,-1.31+a*.257,y+h+.044,-.151,.044,.044,.029,7)
  }
 }
 box(p,'lit:e4b279',-.76,2.14,-.197,1.27,.019,.057)
 for(let j=0;j<4;j++){
  const shade=group(p,.259+.33*j,2.355,-.042)
  shade.rotation.x=.13*Math.cos(n+j)
  box(shade,n%2?'cloth:3b5455':'cloth:833d28',0,-.318,0,.319,.63,.019)
  box(shade,0xdab689,0,-.563,.014,.319,.018,.009)
 }
}
function stair(g){
 // Draw the harbour wall in the plane of the steps, staying outside the stair treads.
 for(let j=0;j<15;j++){
  const z=-1-.36*j,h=.172*j
  box(g,'wall:d4cab4',10.196,h+.526,z,.221,1.17,.357,0,.82)
  box(g,'stone:958b74',10.177,h+1.144,z,.277,.065,.351)
  if(j%4===2){
   const p=group(g,10.073,h+.64,z);p.rotation.y=-pi/2
   for(let side of [-1,1]){
    ball(p,j%3?0x2d637b:0xbd7232,.091*side,.073,0,.077,.137,.009,8).rotation.z=-.58*side
    ball(p,0xb78c42,.064*side,-.039,0,.055,.079,.009,7)
   }
  }
  // Small areas of the older marine mural remain below the new ochre step edges.
  if(j>0){
   const x=8.94+.306*Math.cos(j*.738),r=.054+.041*Math.sin(j*.67)**2
   box(g,j%3?0x385d76:0x3d7074,x,h-.071,z+.188,.29+r,.132,.006)
   box(g,0xe9b569,x-.092,h-.053,z+.193,.042,.034,.008)
   for(const d of [-1,1])box(g,0x7c5133,x+.206,h-.067+d*.028,z+.188,.097,.033,.006).rotation.z=d*.49
  }
  if(j%2===1)box(g,'lit:dbc99b',8.218,h+.125,z,.091,.049,.119)
 }
}
function whiteWing(g){
 // Preserve the three square openings to the right of the museum lettering.
 for(let x of [5.17,6.91,8.65]){
  for(let i=0;i<3;i++)box(g,0x858988,x+(i-1)*.079,5.171-i*.039,-4.804,.011,.286+.076*i,.014)
  box(g,zinc,x,5.267,-4.66,.842,.043,.355).rotation.x=.064
 }
 // The folds in the outer skin are visible across the street.
 for(let j=0;j<6;j++){
  const h=7.1-.45*j,x=7.96+.35*j
  box(g,j%2?'wall:dedbcf':'wall:ece6d7',x,h/2,-5.03-j*.312,.318,h,.32).rotation.z=-.224
 }
 for(let j=0;j<4;j++){
  box(g,'metal:a7a79f',-1.53,3.48,-5.88+.279*j,3.48,.131,.076)
  box(g,'lit:b88c52',-1.53,3.397,-5.88+.279*j,2.89,.032,.038)
 }
}
export function waterfront17(g,k){
 if(k==='A'){
  for(let i=-7;i<=7;i++){
   let x=i*.908,y=.778+.292*(i/7)**4
   box(g,'wood:aa6c39',x,y,-2.536,.895,.313,.178).rotation.x=.31
   box(g,i%4?'lit:e29332':'lit:97572d',x,y-.158,-2.524,.854,.065,.165)
   for(let d of [-1,1])beam(g,0x56351d,[x+.43*d,y-.16,-2.49],[x+.46*d,1.867,-2.417],.023,5)
  }
 }
 if(k==='B'){
  for(let i=-2;i<=2;i++){
   const a=i*4
   for(let d of [-1,1]){
    beam(g,'wood:275249',[a,3.64,-4.43],[a+d*1.32,4.48,-4.4],.105,8)
    for(let j=0;j<3;j++)box(g,j===1?0xc3a279:0x366059,a+d*(.4+.22*j),4.16+.095*j,-4.29,.22,.082,.498)
   }
   for(let j=0;j<3;j++)cyl(g,'stone:a59982',a,.166+j*.137,-4.60,.497-j*.032,.51-j*.034,.136,10)
  }
  for(let j=0;j<27;j++)box(g,'stone:978e79',-10.44+j*.8,.239,-3.648,.79,.428,.32)
 }
 if(k==='C')stair(g)
 if(k==='D'){
  for(let i=0;i<5;i++)shop(g,-12.72+i*4.44,i)
  for(let j=0;j<7;j++){
   const x=-12.17+j*2.19
   box(g,zinc,x,.385,10.934,.127,.76,.125)
   box(g,'lit:ffe8b1',x,.815,10.934,.15,.184,.15)
   box(g,cast,x,.924,10.934,.157,.029,.157)
  }
 }
 if(k==='E')whiteWing(g)
 if(k==='F'){
  for(let d of [-1,1]){
   for(let j=0;j<7;j++){
    const q=group(g,d*2.72,0,.46+j*1.2)
    for(let m=0;m<6;m++){
     const h=v=>.69-.21*Math.sin(pi*v/6)
     beam(q,zinc,[0,h(m),m*.2],[0,h(m+1),(m+1)*.2],.022,5)
    }
    if(j%3===0)box(q,'lit:efca80',-.043*d,.172,.22,.069,.106,.244)
    box(q,'stone:b3afa6',-.29*d,.04,.293,.123,.017,1.15)
   }
  }
  let p=group(g,1.98,1.28,-3.09)
  mesh(p,new T.TorusGeometry(.299,.062,8,22),'cloth:b34220')
  for(let i=0;i<4;i++)box(p,0xe9daba,.3*Math.cos(i*pi/2),.3*Math.sin(i*pi/2),.005,.116,.109,.127)
 }
}
