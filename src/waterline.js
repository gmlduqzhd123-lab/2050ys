// Close-range scenery on the existing Yeosu paths. All coordinates below are district-local.
import {T,group,box,beam,ball,cyl,pi,label,mesh,shadow} from './art.js'
import {shrub} from './foliage.js'
import {lightCycle} from './evening.js'
const iron='metal:454e51',tin='metal:b1b5aa',stone='stone:aeb1ab',umber='wood:755038'
function line(g,a,b,slack,n=12){
 let prev=a
 for(let j=1;j<=n;j++){
  let u=j/n,p=a.map((x,i)=>x+(b[i]-x)*u-(i===1?4*slack*u*(1-u):0))
  beam(g,iron,prev,p,.012,4);prev=p
 }
}
function crate(p,x,y,z,hue){
 box(p,hue,x,y+.14,z,.58,.276,.43)
 for(let j=0;j<8;j++)box(p,0x292f31,x-.235+.067*j,y+.166,z+.217,.039,.137,.014)
 box(p,hue,x,y+.273,z,.61,.044,.46)
}
export function harborBlock(g,k){
 if(k==='D'){
  // A shaded edge to the stairs. Keep the running line between the seats and promenade.
  for(let j=0;j<3;j++){
   const x=-12.6+j*3.06,z=11.66
   const tree=group(g,x,.49,z)
   for(let d of [-1,1]){
    beam(tree,'trunk:665343',[0,1.6,0],[d*.75,3.29,.09*d],.108)
    shrub(tree,d*.87,3.62-.07*d,.11,1.33,j+2*d)
    beam(tree,iron,[d*.15,1.82,0],[d*.65,.12,-.28],.036)
   }
   cyl(tree,'trunk:79614b',0,1.56,0,.102,.186,3.07,9)
   shrub(tree,0,4.38,.13,1.63,j)
   for(let a=0;a<7;a++){
    const dx=1.12*Math.sin(2.4*a),dz=.72*Math.cos(2.4*a)
    beam(tree,'trunk:776349',[0,2.81,0],[dx,3.21+.11*(a%3),dz],.058)
    shrub(tree,dx,3.21+.11*(a%3),dz,.997,a+j)
    const under=shrub(tree,dx,3.12+.08*(a%3),dz,.91,a+j+2)
    under.rotation.x=pi
    beam(tree,'trunk:7b684f',[0,2.04,0],[dx,3.21+.11*(a%3),dz],.041)
    ball(tree,0x334333,dx,3.23+.11*(a%3),dz,.69,.522,.64,7)
   }
   shadow(g,x,.046,z-1.45,5.1,3.94)
  }
  for(let j=0;j<3;j++)for(let i=0;i<15;i++)box(g,'stone:f4b94e',-13.1+.49*i,.18+j*.161,10.27+j*.48,.474,.014,.038)
  // Disused fish stall, awning guide, cable loop, stacks of delivery crates.
  for(let i=0;i<3;i++)crate(g,9.38,.282*i,-5.02,i===1?0x47616a:0x9d6341)
  for(let i=0;i<7;i++)box(g,i%2?0xcbab85:0x9a4836,5.74+i*.59,2.833,-4.566,.584,.083,1.16).rotation.x=.235
  for(let x of [5.47,9.5])beam(g,iron,[x,3.76,-4.86],[x,2.72,-4.08],.019)
  line(g,[4.2,5.56,-4.84],[10.45,4.8,-4.84],1.18)
  label(g,'오늘 경매 마감',8.24,1.51,-4.76,.98,.242,'#68311f')
 }
 if(k==='C'){
  // Stepped garden walls, external pipes and recessed residential doors.
  for(let j=0;j<3;j++){
   const z=-1.71-j*1.73,y=.4+j*.86
   const h=group(g,7.78,y,z);h.rotation.y=pi/2
   box(h,j===1?'brick:bd8364':'wall:e4d5af',0,.747,-.051,1.71,2.55,.159,0,1.8)
   box(h,'roof:646454',0,2.06,.011,1.78,.114,.319)
   box(h,iron,0,.8,.059,1.08,1.87,.033)
   for(let m=-3;m<=3;m++)box(h,j===1?'wood:516e65':'wood:856950',m*.143,.78,.095,.14,1.85,.052)
   box(h,iron,.316,1.09,.132,.071,.23,.04)
   box(h,tin,.316,1.12,.165,.103,.027,.038)
   cyl(h,0xbebcb1,-.712,.75,.134,.035,.041,2.35)
   for(let a of [.23,1.57])cyl(h,iron,-.712,a,.134,.051,.051,.041)
   label(h,['고소동  17','고소동  19','고소동  21'][j],.65,1.54,.097,.32,.111,'#305a73')
   shrub(h,.37,2.286,-.28,.491,j+1)
  }
  line(g,[7.67,3.25,-1],[7.7,5.48,-7],.72)
  for(let i=0;i<3;i++){
   const z=-1.62-i*1.69
   box(g,0xd1cdc1,10.04,4.34,z,.37,.63,1.01)
   for(let j=0;j<5;j++)box(g,iron,9.845,4.14+j*.1,z,.021,.027,.87)
  }
 }
 if(k==='F'){
  // The narrow deck line and the gathering area remain separately passable.
  for(let i=0;i<17;i++){
   const z=.47+i*.51
   box(g,i%3?'stone:abada0':'stone:a0a399',0,.024,z,5.48,.026,.501,0,2)
   for(const d of [-1,1])box(g,0xccaa62,d*2.43,.043,z,.077,.018,.478)
  }
  for(let d of [-1,1]){
   for(let i=0;i<3;i++){
    const z=5.24+i*1.19
    for(let a=0;a<8;a++){
     const t=a/8
     beam(g,tin,[d*2.84,.76-.29*Math.sin(t*pi),z+t*1.18],[d*2.84,.76-.29*Math.sin((t+.125)*pi),z+(t+.125)*1.18],.019,5)
    }
   }
   for(let a=0;a<4;a++)box(g,iron,2.19*d,1.34+a*.84,-2.91,.19,.083,.32)
  }
  // Fill the outline between distant hills with stepped roofs.
  for(let j=0;j<23;j++){
   let x=16+j*3.28,y=1.38+6.52*Math.sin(j*.118)+j*.18,z=-35-(j%4)*2.5
   let h=group(g,x,y,z);h.rotation.y=-.41
   box(h,['wall:ae9f8c','wall:c5c7bc','brick:b8a99c'][j%3],0,-1.4,0,3.74,7.91,3.951)
   box(h,j%3?0x6a7b78:0x844735,0,2.57,0,4.08,.193,4.16)
   for(let d of [-1,1])for(let n=0;n<2;n++)box(h,(j+n)%5?0x384551:'lit:89623d',d*.83,1.32-2.32*n,1.996,1.08,1.17,.054)
   if(j%2)cyl(h,0x718994,.6,3.19,0,.39,.43,1.16,8)
  }
 }
}
function pavement(g){
 // Emissive streaks seen through broken standing water, over the solid pavement.
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  uniforms:{light:lightCycle.power,dusk:lightCycle.dusk,t:lightCycle.time,rain:lightCycle.wet},
  vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 v;uniform float t,light,dusk,rain;
  void main(){
   vec2 p=v*vec2(7.3,8.2);
   float grain=fract(sin(dot(floor(p*vec2(83.,119.)),vec2(41.17,13.51)))*7184.33);
   float ripple=sin(p.y*96.+2.8*sin(p.x*6.+t*2.3)+t*.9);
   float x=v.x+.029*ripple+.031*grain;
   float strip=pow(.5+.5*cos(x*21.+p.y*.33),8.);
   vec3 ink=mix(vec3(1.,.26,.066),vec3(.19,.69,.84),smoothstep(.46,.5,v.x));
   float band=abs(v.x-.5)*1.8+.12;
   float edge=smoothstep(.0,.09,min(v.x,1.-v.x))*smoothstep(0.,.08,min(v.y,1.-v.y));
   float mask=smoothstep(.0,1.8,sin(p.x*1.9+sin(p.y*1.3))+cos(p.y*4.2+p.x)+grain);
   gl_FragColor=vec4(ink,edge*light*(.19+dusk)*(.52+.4*rain)*(.1+strip*.65)*band*(.21+grain)*mask);
  }`})
 mesh(g,new T.PlaneGeometry(7.3,8.2),m,0,.082,7.46).rotation.x=-pi/2
}
export function nightStalls(g,c){
 if(c==='P'){
  pavement(g)
  for(const d of [-1,1])for(let j=0;j<3;j++){
   const p=group(g,3.73*d,0,9.6-j*3.08);p.rotation.y=-d*pi/2
   const h=2.36+.18*Math.sin(j*8+d)
   const shade=[0x883831,0xb15535,0x397e76][(j+(d>0?1:0))%3]
   label(p,['해물 삼합','서대회  ·  돌문어','오늘의 생선','항구 국밥','멸치 쌈밥','여수 갓김치'][j+(d>0?3:0)],0,h+.21,.123,2.27,.384,d>0?'#175558':'#9d3625')
   for(let i=-5;i<=5;i++){
    const u=i*.274
    box(p,shade,u,h-.03,.068,.28,.25,.071)
    ball(p,shade,u,h-.143,.068,.14,.084,.042,6)
   }
   const x=d>0?1.13:-1.16
   beam(p,iron,[x,2.54,.22],[x,1.99,.22],.009)
   cyl(p,d===1?'lit:92e9ed':'lit:ff9248',x,1.864,.22,.133,.127,.351,10)
   for(let n=0;n<4;n++)cyl(p,iron,x,1.703+n*.106,.22,.14,.14,.014,10)
   crate(p,-x,0,-.17,shade)
   if((j+d)%2)crate(p,-x,.29,-.17,0x5e7d71)
  }
 }
 if(c==='G'){
  for(let d of [-1,1])for(let n=0;n<3;n++){
   if(n===0)continue
   let p=group(g,d*(2.18+n*2.68),0,-3.14)
   label(p,['선어 경매','새벽 어시장','얼음 창고'][n],0,1.71,.04,1.23,.344,d>0?'#337786':'#9d483d')
   crate(p,.93,0,-.05,0x648da0)
   for(let j=0;j<6;j++)ball(p,0xb9d5da,.79+.23*Math.sin(j*12),.318,.08*Math.cos(j),.071,.057,.066,5)
  }
 }
 if(c==='L'){
  for(let d of [-1,1])for(let j=0;j<18;j++){
   const x=d*(7.45+2.67*Math.abs(Math.sin(j*.95))),z=-1.6+j*.735
   if(z>1&&z<4)continue
   const y=1.62+1.16*Math.cos(j*2.11)
   shrub(g,x,y,z,1.32+.47*Math.sin(j),j+1)
   for(let i=0;i<5;i++)ball(g,j%3?0xbe343a:0xe98c88,x-d*(.66+.13*i),y+.38*Math.sin(i*1.67),z+Math.cos(i+j)*.49,.047,.042,.068,6)
  }
 }
}
