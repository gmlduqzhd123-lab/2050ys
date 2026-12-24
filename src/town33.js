import {T,group,mesh,box,cyl,beam,label,batch,prune,flare,shadow,canvas,mat} from './art.js'
import {shops34,fixtures34} from './services34.js'
import {turtle,tree} from './world.js'
import {pane29,asphalt29} from './harbor29.js'
import {lanes33,roadside33,supplies33,blocks33,photo33} from './route33.js'

const half=Math.PI/2,white=0xd7d4c5,yellow=0xd39934,ink=0x222c2e,steel=0x525d5e,iron='metal:3e5157',pave='stone:bcb6aa',lit='lit:ffe9b4',aqua='lit:74ffe5'
const walls=['wall:d1c5ac','brick:a46951','wall:c4c6bc','wall:9a998b','brick:805e4e','wall:e0d9c8']
const shops=[
 ['중앙사진관','바다약국','항구식당','여수 건어물','돌산 갓김치','충무 철물','중앙 다방','해양문구'],
 ['해풍 수산','서시장 반찬','남도 청과','건어물 직판','서교상회','시장 전집','봄날 떡집','수산물 도매'],
 ['여서슈퍼','문수 세탁','동백 부동산','남해 카센터','여서 분식','구두 수선','햇살 의원','한빛약국'],
 ['여문 서점','문화 극장','밤바다 노래연습장','여서 사진관','별빛 카페','골목 꽃집','여문 안경','초록 식당'],
 ['여문 문구','한려 서점','중앙 우체국','여문 도시락','거북빵','산책길 꽃집','푸른 소아과','바다 피아노']
]
const signColors=['#28565c','#ece0bf','#8c382b','#194976','#f4d588','#324338','#733840','#392d24']
const plan=(v,x,z,yaw=0)=>{const p=group(v,x,0,z);p.rotation.y=yaw;return p}
function cable(p,x0,y,z,length){
 for(let j=0;j<6;j++){
  const point=i=>[x0+length*i/6,y-Math.sin(Math.PI*i/6)*.52,z]
  beam(p,ink,point(j),point(j+1),.016,4)
 }
}
function shopWindow34(p,w,q){
 const hue=[0x247470,0x9e4b42,0x365e7d][q.id]
 box(p,pave,0,.006,-2.52,w,.044,6.2,0,1.2)
 box(p,'wall:b5b3a7',0,1.57,-5.62,w,3.17,.26)
 box(p,hue,0,.6,-5.47,w,1.2,.06)
 label(p,q.loot,0,1.95,-5.446,3.58,.74,q.color)
 label(p,q.name,0,3.32,.28,w-.24,1.05,q.color,'#fff6e1')
 for(const s of [-1,1]){
  box(p,'wall:ccbfaa',s*(4.18+w*.5)*.5,1.6,-2.87,w*.5-4.18,3.26,5.82)
  box(p,steel,s*1.68,1.49,.03,.1,3,.18)
  box(p,hue,s*2.97,.55,.018,2.47,1.1,.17)
  pane29(p,s*2.97,1.92,.12,2.47,1.64,q.id)
  box(p,lit,s*1.73,1.47,.14,.045,2.84,.048)
  box(p,0x42433c,s*1.33,2.98,-2.77,.34,.21,4.31)
  box(p,'lit:fff8dd',s*1.33,2.86,-2.77,.24,.04,4.12)
  const sign=box(p,ink,s*3.78,3.32,.9,.084,.8,1.49)
  for(const face of [-1,1])label(p,'보급',sign.position.x+face*.052,3.32,.9,1.44,.72,'#165348','#bcffe5',face*half)
  for(let j=0;j<3;j++)box(p,0x696557,s*2.98,.39+j*.168,.104,1.23,.037,.027)
 }
 box(p,lit,0,2.77,.12,3.3,.075,.19)
 for(const [side,v,u,r,h] of fixtures34){
  const x=v*side
  box(p,ink,x+side*.44,1,-u,.1,1.99,h*2)
  for(const edge of [-1,1])box(p,steel,x,1,-u+edge*(h-.025),1.02,1.99,.05)
  box(p,hue,x,1.98,-u,1.08,.13,h*2)
  for(let j=0;j<4;j++){
   const y=.22+j*.45
   box(p,steel,x,y,-u,r*2,.043,h*2)
   for(let i=0;i<8;i++){
    const z=-u+(i-3.5)*.39,c=[0xb99263,0x719993,0xb8b79e,0x7f5441][(i+j)%4]
    const a=x-side*.28
    if(q.id===0){cyl(p,c,a,y+.18,z,.072,.11,.29,7);cyl(p,white,a,y+.34,z,.055,.055,.041,7)}
    else if(q.id===1)box(p,i%3?white:c,a,y+.164,z,.32,.29,.32)
    else cyl(p,i%3?0x242525:c,a,y+.17,z,.162,.162,.32,9).rotation.z=half
   }
  }
 }
 for(let i=0;i<6;i++)box(p,0x96816b,0,.031,-.44-i,.044,.005,.73)
 for(let i=0;i<4;i++)box(p,0x61584e,0,.03,-.145*i,2.92,.014,.095)
}
function store(p,w,seed,zone,shop){
 const market=zone===1,night=zone===3
 const n=market?2+(seed%2):night?4+seed%3:2+(seed*7%4)
 const h=n*3.1+1,front=walls[seed%walls.length]
 const i=seed%8,bright=i===1||i===4
 const base=shop?3.05:0
 box(p,front,0,(base+h)*.5,-4.8,w,h-base,9.6,0,3.7)
 box(p,steel,0,h-.06,-4.75,w+.2,.2,10)
 box(p,front,0,h+.22,.01,w,.36,.23,0,3)
 if(seed%2)cyl(p,0x466b79,-w*.31,h+.75,-1.52,.89,.91,1.45,10)
 box(p,0x777870,.13,h+.71,-4.5,2,1.5,3.3)
 const count=Math.max(2,Math.round(w/2.45)),s=(w-.78)/count
 for(let fl=1;fl<n;fl++){
  const y=fl*3.1+2.14
  box(p,steel,0,y-.97,.12,w,.14,.39)
  for(let j=0;j<count;j++){
   const x=(j-(count-1)/2)*s
   box(p,0x484c47,x,y,.04,s-.12,1.94,.115)
   pane29(p,x,y,.108,s-.27,1.78,(seed*5+j+fl)%4)
   box(p,0xb2b1a6,x+.2,y,.145,.053,1.78,.09)
  }
  if((fl+seed)%2===0){
   const x=w*.29
   box(p,0xb2afa1,x,y-.72,.43,1.13,.68,.56)
   for(let m=0;m<6;m++)box(p,0x565a52,x,y-.92+m*.08,.715,.91,.035,.03)
   beam(p,steel,[x-.46,y-.9,.36],[x-.45,y-1.42,.11],.033)
  }
 }
 if(shop)return shopWindow34(p,w,shop)
 const closed=seed%4===2
 box(p,0x30302e,0,1.44,.1,w-.35,2.88,.22)
 for(let j=0;j<count;j++){
  const x=(j-(count-1)/2)*s
  if(!closed)pane29(p,x,1.39,.22,s-.085,2.46,(j+seed*3)%4)
  box(p,0xa29d8e,x-s*.5,1.44,.25,.055,2.75,.07)
  if(!closed)box(p,0xbdb7a3,x,1,.26,s-.045,.04,.063)
 }
 if(closed)for(let k=0;k<21;k++)box(p,0x636962,0,.18+.122*k,.25,w-.55,.105,.05)
 box(p,pave,0,.087,.48,w,.19,.96,0,3)
 box(p,ink,0,3.28,.18,w-.16,1.17,.46)
 label(p,shops[zone][i],0,3.28,.417,Math.min(7.6,w-.25),1.04,signColors[i],bright?'#292d30':'#ffecd0')
 const awning=market?0xc17138:i%2?0x885449:0x34575c
 box(p,awning,0,2.58,.89,w-.3,.107,1.58).rotation.x=.19
 box(p,awning,0,2.32,1.65,w-.26,.27,.094)
 box(p,lit,0,2.39,.79,w*.74,.05,.1)
 if(night||seed%3===0){
  const x=-w*.43
  box(p,ink,x,5.65,.95,.21,3.45,1.41)
  const chars=shops[zone][i].replaceAll(' ','').slice(0,4).split('')
  for(const d of [-1,1])chars.forEach((c,j)=>label(p,c,x+d*.11,6.82-j*.78,.95,.98,.8,signColors[i],bright?'#132a32':'#fff5c7',d*half))
 }
 cyl(p,0x6e7672,w*.5-.12,h*.5,.21,.061,.083,h,7)
 if(!closed){
  // A recessed doorway, handle and opening hours at street level.
  const dx=-w*.26
  box(p,0x202a29,dx,1.29,.251,1.24,2.3,.038)
  pane29(p,dx,1.31,.277,1.12,2.08,(seed+2)%4)
  cyl(p,white,dx+.37,1.12,.35,.027,.028,.66,6)
  if(seed%2===0)label(p,'영업 종료',dx,1.72,.29,.63,.27,'#614435')
 }
 if(seed%3===0){
  const rack=group(p,w*.28,0,.57)
  box(rack,0x605e56,0,.64,0,1.66,1.08,.55)
  box(rack,0xaaa79c,0,1.19,0,1.72,.066,.58)
  for(let j=0;j<9;j++)box(rack,ink,0,.39+.077*j,.293,1.31,.047,.042)
  box(rack,0x958878,.54,1.36,0,.34,.33,.46)
 }
 if(seed%2){
  cable(p,-w*.5,4.23,1.26,w)
  cable(p,-w*.5,4.36,1.31,w)
 }
 shadow(p,0,.2,.3,w*1.28,3.7)
}
function row(root,x,z,yaw,length,zone,seed=0,depth=1,shop=null){
 const g=plan(root,x,z,yaw)
 g.scale.z=depth
 const count=Math.max(1,Math.round(length/(zone===1?7.9:9.6))),w=length/count
 for(let k=0;k<count;k++)store(group(g,(k+.5-count/2)*w,0,0),w-.07,seed+k,zone,k===1?shop:null)
}
function apartments(p,x,z,yaw,seed){
 const a=plan(p,x,z,yaw),floors=8+(seed*5)%8,h=floors*2.84+2.8
 box(a,'wall:c6c4b7',0,h/2,-5,26,h,10,0,5.2)
 box(a,steel,0,h,-5,26.5,.33,10.5)
 for(const s of [-1,1]){
  box(a,seed%2?0x758e8c:0xb99178,s*6.4,h/2,.1,10,h,.33)
  box(a,0x878b87,s*8,h+.87,-3,4.5,2,6)
  for(let f=0;f<floors;f++){
   const y=2.56+f*2.84
   box(a,0xe2ded3,s*6.4,y-.93,.39,9.62,.29,.86)
   for(let j=-1;j<2;j++){
    pane29(a,s*6.4+3*j,y,.29,2.8,1.65,(f+j+seed+6)%4)
    box(a,white,s*6.4+3*j,y,.34,.065,1.67,.08)
   }
   box(a,0x929a91,s*6.4,y-.44,.79,9.5,.058,.052)
  }
 }
 label(a,String(101+seed),0,h-3.7,.025,2.3,1.56,'#c9c4b2','#344d52')
}
function lane(p,road,zone,len,w){
 const red=zone===3
 roadWear(p,len)
 box(p,road,0,-.052,-len/2,2*w,.096,len,0,5)
 for(const side of [-1,1]){
  const sx=side*(w-2.22)
  box(p,red?'brick:9d6550':pave,sx,.036,-len/2,4.44,.115,len,0,2.1)
  box(p,0x898b80,side*(w-4.44),.072,-len/2,.21,.14,len)
  for(let j=1;j<len;j+=2.5)box(p,0x8e8a7c,sx,.095,-j,4.36,.005,.029)
  box(p,yellow,side*(w-5),.002,-len/2,.11,.012,len)
  box(p,0xb09854,side*(w-2.64),.098,-len/2,.25,.008,len)
 }
 for(let j=0;j<len;j+=6){
  if(!red)box(p,white,0,.002,-j-1.22,.116,.01,2.36)
  const x=Math.sin(j*77.91+len)*3.7
  for(let k=0;k<5;k++)box(p,[0x947352,0x8f8878,0xb99879][k%3],x+Math.sin(j+k),.016,-j-.45*k,.046,.014,.088).rotation.y=j+k
 }
 const z=-len*.61
 cyl(p,0x353735,3.76,.004,z,.39,.39,.012,16)
 for(let i=-2;i<=2;i++)box(p,0x1f2120,3.76,.013,z+.083*i,.48,.009,.033)
 for(const side of [-1,1]){
  const marking=plan(p,side*2.55,-len*.69,side<0?Math.PI:0)
  box(marking,0xc2bca7,0,.009,0,.19,.009,2.35)
  for(const d of [-1,1])box(marking,0xc2bca7,d*.245,.009,-.81,.205,.009,1).rotation.y=d*.56
 }
 for(let k=0;k<3;k++)box(p,0x42433e,w-4.72,.01,-8+k*.093,.53,.012,.057)
}
function cross(root,x,z,yaw=0){
 const g=plan(root,x,z,yaw)
 for(let i=-6;i<=6;i++)box(g,0xc4c1ab,i*.76,.01,0,.42,.013,3)
 box(g,white,0,.01,3.14,9.7,.02,.31)
 for(const s of [-1,1]){
  cyl(g,steel,s*5.55,2.26,1.4,.05,.079,4.5)
  box(g,ink,s*5.55,3.5,1.4,.36,1.04,.38)
  for(let n=0;n<3;n++)cyl(g,n===1?'lit:ffae33':0x292e2c,s*5.55,3.19+.31*n,1.61,.124,.136,.08,9).rotation.x=half
 }
}
function direction(g,x,z,yaw,name,street){
 const p=plan(g,x,z,yaw)
 cyl(p,steel,5.6,3.4,0,.083,.14,6.8)
 box(p,steel,2.78,6.42,0,5.7,.15,.17)
 box(p,ink,0,5.78,0,6.63,1.68,.19)
 label(p,name,0,5.77,.099,6.52,1.59,'#205e4b','#f4f1dc')
 label(p,street,4.38,4.24,.12,2.64,.65,'#194a82','#fff')
}
function stalls(p,side){
 for(let i=0;i<7;i++){
  const x=side*(i===5?8.9:9.3),z=-4-i*6.2
  const g=group(p,x,0,z)
  if(i%2){
   cyl(g,ink,0,1.25,0,.038,.038,2.5)
   cyl(g,i%3?0xc67840:0x517561,0,2.46,0,.081,2,1.13,10)
  }
  box(g,0x66523d,0,.41,0,1.15,.82,2.95)
  for(let k=-1;k<=1;k++){
   box(g,k?0xb65939:0x7b8434,0,.92,k,1.05,.27,.92)
   for(let n=0;n<9;n++)cyl(g,[0xe4a94b,0x789547,0xc26436][k+1],(n%3-1)*.27,1.1,k+(Math.floor(n/3)-1)*.26,.11,.13,.22,6)
  }
 }
}
function market(p){
 for(let t=-1;t>-46;t-=7){
  for(const s of [-1,1]){
   box(p,'roof:b07747',s*5.2,5.82,t,9.75,.12,7.1,0,2).rotation.z=-s*.188
   beam(p,steel,[s*9,4.97,t],[s*.54,6.61,t],.097)
   box(p,lit,s*5.2,5.43,t,.056,.064,2.42)
  }
  box(p,steel,0,4.86,t,19,.111,.146)
 }
 for(const s of [-1,1])stalls(p,s)
 label(p,'여수 전통 서시장',0,5.15,2.62,8.5,1.42,'#7e3825','#ffe2ab')
 box(p,lit,0,4.36,2.6,8,.056,.09)
}

// Reuse one atlas for cracked tarmac and patched, oil-darkened tyre tracks.
let scars
function roadWear(g,len){
 if(!scars){
  const map=canvas(512,1024,(c,w,h)=>{
   let seed=132
   const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
   for(let j=0;j<49;j++){
    let x=rnd()*w,y=rnd()*h
    const angle=rnd()*Math.PI*2
    c.strokeStyle='rgba(21,18,14,.47)';c.lineWidth=.6+rnd()*1.42
    c.beginPath();c.moveTo(x,y)
    for(let k=0;k<11;k++){
     x+=Math.cos(angle)*7+rnd()*14-7;y+=Math.sin(angle)*7+rnd()*14-7
     c.lineTo(x,y)
    }
    c.stroke()
   }
   for(let j=0;j<3900;j++){
    const x=rnd()*w,y=rnd()*h
    c.fillStyle=rnd()>.35?'#4c3b2f52':'#e2d2a64d'
    c.fillRect(x,y,rnd()*3,.3+rnd()*1.95)
   }
   for(let j=0;j<38;j++){
    const x=rnd()*w,y=rnd()*h,r=rnd()*78+6
    const patch=c.createRadialGradient(x,y,0,x,y,r)
    patch.addColorStop(0,'#130f0ac9');patch.addColorStop(1,'#21171400')
    c.fillStyle=patch;c.fillRect(x-r,y-r,r*2,r*2)
   }
   for(const x of [72,148,364,440]){
    c.fillStyle='#1117190d'
    for(let j=0;j<h;j+=4)c.fillRect(x+Math.cos(j*.023)*3,j,12,3.6)
   }
  })
  scars=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,opacity:.59})
 }
 mesh(g,new T.PlaneGeometry(10.9,len),scars,0,.004,-len*.5).rotation.x=-half
}
export function abandoned(g,x,z,width,length,bus){
 const horizontal=width>length
 const p=plan(g,x,z,horizontal?half:0)
 const h=bus?3.04:1.68,l=Math.max(width,length)-.12,w=bus?1.27:.93
 shadow(p,0,.035,0,w*4,l*3.7)
 box(p,0x272b2a,0,.51,0,w*2,.42,l*2,.085)
 box(p,bus?0x477f83:0xaaa393,0,h*.5+.18,0,2*w,h-.22,2*l,.072)
 box(p,0xd4c8af,0,h*.38,0,w*2+.048,.21,l*2+.018)
 for(const s of [-1,1]){
  box(p,0x24383d,0,h*.714,s*(l+.018),w*1.88,h*.39,.09)
  for(const d of [-1,1]){
   box(p,d>0?0xdebe89:0x933225,w*s*.76,.69,d*(l+.07),.38,.18,.073)
   cyl(p,0x202124,w*s,.43,l*.65*d,.46,.46,.32,12).rotation.z=half
   cyl(p,0x696864,(w+.17)*s,.43,l*.65*d,.25,.27,.057,8).rotation.z=half
  }
  const n=bus?6:3
  for(let k=0;k<n;k++){
   const u=(k+.5)/n*2-1
   box(p,0x24353c,s*(w+.02),h*.7,l*u,.073,h*.39,2*l/n-.12)
   box(p,0x465859,s*(w+.063),h*.77,l*u,.02,h*.075,2*l/n-.14)
  }
 }
 for(const face of [-1,1]){
  const a=plan(p,0,face*(l+.08),face>0?0:Math.PI)
  box(a,0x333c40,0,h*.44,.012,2*w-.23,.17,.071)
  box(a,0x272925,0,.376,.02,w*1.95,.13,.084)
  box(a,yellow,0,.592,.031,.49,.159,.07)
  box(a,0x3c4243,0,h*.705,.037,.053,h*.4,.064)
  for(const side of [-1,1]){
   const aX=side*w*.47
   beam(a,ink,[aX,h*.52,.068],[aX+.38,h*.679,.068],.021)
   beam(a,ink,[aX-.21,h*.57,.081],[aX+.49,h*.66,.081],.017)
   if(face===1){
    box(a,0x222929,side*w*1.12,h*.68,.32,.15,.36,.14)
    beam(a,steel,[side*w*.89,h*.86,.01],[side*w*1.11,h*.86,.32],.029)
    beam(a,ink,[side*w*1.11,h*.86,.32],[side*w*1.11,h*.69,.32],.027)
   }
   for(let i=0;i<2;i++)cyl(a,face===1?0xd8d6bd:0x9d2820,aX*1.43+(.5-i)*.22,.7,.041,.079,.079,.05,8).rotation.x=half
  }
  for(let i=0;i<(bus?6:3);i++)box(a,0x263132,0,.756+i*.068,.02,w*.88,.037,.034)
  if(bus){
   const side=plan(p,face*(w+.074),0,face*half)
   for(let i=-4;i<5;i++)box(side,steel,i*.98,.81,0,.02,1.34,.012)
   for(const j of [-2.5,2.5]){
    box(side,ink,j,1.53,0,1.1,2.24,.073)
    box(side,0x3d5357,j,1.82,.04,.94,1.48,.094)
    box(side,steel,j,1.51,.09,.093,2.23,.082)
    box(side,white,j,.62,.04,.79,.076,.12)
   }
   label(side,'여수  YEOSU',0,1.17,.067,2.63,.49,'#d4d2bb','#235b69')
  }
 }
 if(bus){
  label(p,'여서동  ·  시내버스',0,h-.17,l+.083,2.04,.31,'#152328','#ffbd61')
  box(p,0xd4d1c5,0,h+.16,0,1.55,.29,2.6)
  for(let n=0;n<6;n++)box(p,steel,0,h+.315,-.79+n*.27,1.23,.025,.096)
 }
}
export function barricade(g,x,z,w,h){
 const p=plan(g,x,z,w<h?half:0),l=Math.max(w,h)
 box(p,0xb6482a,0,.51,0,l*2,.96,.7,.08)
 for(let j=-1;j<=1;j+=2)for(let i=-l+.38;i<l-.12;i+=.66)box(p,white,i,.51,.351*j,.27,.81,.03).rotation.z=-.38
 box(p,0x373a37,0,.12,0,l*2+.06,.24,1)
 for(const sign of [-1,1])cyl(p,'lit:ff9b35',sign*(l-.22),1.08,0,.084,.1,.23)
}
function school(p){
 box(p,'sand:bc9f72',0,-.1,-30,113,.22,53,0,7)
 for(let t=0;t<5;t++)box(p,white,0,.03,-15-t*1.12,62,.014,.059)
 for(const s of [-1,1]){
  for(let j=0;j<6;j++)tree(p,s*(15+3*j),-7-j*5,5.8+j%3)
  box(p,0x929389,s*22,.36,0,37.8,.72,.45)
  box(p,steel,s*22,1.8,0,37.8,.07,.1)
  for(let j=0;j<70;j++)box(p,0x46665f,s*(3.1+.46*j),1.21,0,.07,1.3,.084)
  box(p,'brick:8c5541',s*3.94,1.41,0,1.55,2.82,1.3,0,2.9)
  box(p,pave,s*3.94,2.85,0,1.79,.16,1.5)
  box(p,aqua,s*3.94,3.02,0,.77,.21,.75)
  flare(p,s*3.94,3.08,.41,1.94,0x92fff0)
  if(s<0){
   box(p,0x294449,-8.2,1.67,.27,6.9,1.61,.35)
   label(p,'여수한려초등학교',-8.2,1.68,.458,6.79,1.5,'#22474b','#f6e6b4')
  }else label(p,'여문1로  80',3.94,1.9,.658,1.33,.55,'#153b72')
 }
 const school=group(p,0,0,-40)
 for(const s of [-1,1]){
  const wing=group(school,s*17,0,s===1?1:0)
  box(wing,'brick:985240',0,8,-5,30,16,10,0,4)
  for(let floor=0;floor<4;floor++){
   const y=2.23+floor*3.78
   box(wing,white,0,y-1.4,.1,30.2,.47,.5)
   for(let j=0;j<10;j++){
    const x=(j-4.5)*2.94
    pane29(wing,x,y,.063,2.71,2.16,(j+floor)%4)
    box(wing,white,x,y,.11,.087,2.2,.12)
    box(wing,white,x,y+.56,.11,2.72,.083,.12)
   }
  }
  box(wing,0xded5c7,0,16,-5,30.6,.55,11.3)
 }
 box(school,'wall:dfd7ba',0,9.6,-4,7,19.2,14,0,4)
 box(school,0x376569,0,9.5,3.11,4.6,17,.23)
 for(let j=0;j<5;j++)pane29(school,0,2.1+j*3.15,3.26,3.84,2.57,j%4)
 label(school,'여수한려초등학교',0,17,3.38,9,1.9,'#e8d7b5','#244145')
 box(school,white,0,3.96,4.4,10,.48,4.3)
 for(let i=-1;i<=1;i+=2)cyl(school,white,i*4,1.91,6,.23,.23,3.82)
 const tent=group(p,7.1,0,-6)
 for(let s of [-1,1]){
  box(tent,0x436877,s*1.74,3.15,0,3.93,.18,5.1).rotation.z=-s*.34
  for(let j of [-1,1])cyl(tent,0xadb3b3,s*3.46,1.28,j*2.34,.049,.058,2.56)
 }
 label(tent,'임시 구호소',0,2.45,2.56,4.2,.8,'#15463f','#c6fdee')
 box(tent,pave,0,.42,1,3.7,.82,1)
 box(p,0xbe5b3c,0,.018,24,11,.021,16)
 const map=canvas(512,768,c=>{
  c.fillStyle='#9e432d';c.fillRect(0,0,512,768)
  c.strokeStyle='#eddfc8';c.lineWidth=12;c.beginPath();c.arc(256,181,148,0,Math.PI*2);c.stroke()
  c.textAlign='center';c.font='bold 184px sans-serif';c.fillStyle='#f2ead4';c.fillText('30',256,246)
  c.font='bold 89px sans-serif';c.fillText('어린이',256,496);c.fillText('보호구역',256,636)
 })
 mesh(p,new T.PlaneGeometry(4.4,8),new T.MeshStandardMaterial({map}),0,.041,24).rotation.x=-half
}
function square(g){
 const base=plan(g,-6,-3,half)
 turtle(base)
 box(g,pave,0,-.059,0,40,.14,34,0,2.77)
 for(let x=-19;x<=19;x+=1.4)box(g,0x918c7c,x,.013,0,.013,.007,34)
 for(let z=-16;z<17;z+=1.35)box(g,0x918c7c,0,.013,z,40,.007,.016)
 for(let x=-19;x<=19;x+=2.2){
  cyl(g,iron,x,.55,16,.063,.085,1.07)
  box(g,steel,x,.91,16,2.22,.057,.063)
 }
 for(let i=0;i<4;i++)tree(g,18+i%2,-12+i*7,5+i%3)
 const board=group(g,photo33.x,0,photo33.z)
 box(board,iron,0,.49,-.077,.12,.98,.12)
 box(board,0x3a4b47,0,1.21,0,1.14,.68,.08)
 label(board,'이순신광장',0,1.32,.05,1.08,.34,'#284946')
 label(board,'기록 사진',0,1.024,.05,.89,.19,'#f3d7a2','#384c49')
 row(g,-19.36,0,half,34,0,3)
 row(g,19.36,0,-half,34,0,4)
 for(const s of [-1,1])row(g,s*14.8,-17.4,0,9.4,0,s+4)
}
export function supply(g,p){
 const a=group(g,p.x,0,p.z)
 box(a,0x3d5146,0,.42,0,1,.8,.76,.06)
 box(a,0x89987d,0,.84,0,1.09,.12,.84,.036)
 for(const s of [-1,1]){
  box(a,ink,.35*s,.45,0,.084,.92,.82)
  box(a,aqua,0,.46,.389*s,.34,.074,.027)
  box(a,aqua,0,.46,.389*s,.074,.34,.028)
 }
 box(a,lit,0,.938,0,.62,.032,.27)
 shadow(a,0,.116,0,2.14,1.61)
 batch(a);return a
}

export function* buildTown33(scene){
 const road=mat('rock:55595a').clone()
 asphalt29(road)
 const chunks=[],lamps=[]
 const add=(x,z,r)=>{
  const p=group(scene)
  chunks.push({x,z,r,p})
  return p
 }
 const finish=p=>{batch(p);prune(p);p.updateMatrixWorld(true);p.traverse(o=>{o.matrixAutoUpdate=false})}
 const ground=group(scene)
 box(ground,road,-69,-.162,-173,253,.286,378,0,5)
 finish(ground)
 const plaza=add(0,0,29)
 square(plaza);finish(plaza)
 yield '이순신광장 · 거북선과 중앙동 상가'
 const stage=['중앙동 상가','서시장과 먹거리 골목','여서동 진입로','여문문화의 거리','여문1로']
 for(const [x,z,west,len,w,zone] of lanes33){
  const yaw=west?half:0,begin=zone===0?0:zone===4?10:11,end=zone===4?len:len-11
  const slices=Math.ceil((end-begin)/35)
  for(let i=0;i<slices;i++){
   const size=(end-begin)/slices,t=begin+size*i,mid=t+size*.5
   const c=add(x-west*mid,z-(1-west)*mid,26)
   const path=plan(c,x-west*t,z-(1-west)*t,yaw)
   lane(path,road,zone,size,w)
   for(const side of [-1,1]){
    if(zone===1&&side===1)continue
    const seed=zone*6+i*3+(side===1?4:0)
    if(zone===4&&i===slices-1){
     box(path,pave,side*(w+.36),1.08,-size*.5,.68,2.2,size,0,3)
     for(let j=2;j<size;j+=5)tree(path,side*(w+2.42),-j,6.55)
    }else{
     // The first east-facing block borders the west exit of the market.
     // Neither a deep shell nor a raised apartment terrace fits behind it.
     const alley=zone===2&&side===1&&i===0
     row(path,side*(w+.54),-size*.5,-side*half,size,zone,seed,alley?.21:1,shops34.find(q=>q.zone===zone&&q.slice===i&&q.side===side))
     if(!alley&&(zone===2||zone===4||zone===3&&i===1)){
      const terrace=group(path,0,zone===2?i*2.4+2:2,0)
      apartments(terrace,side*(w+13),-size*.5,-side*half,seed)
      box(path,'stone:737364',side*(w+19),.5,-size*.5,13,terrace.position.y*2,size,0,4)
     }
    }
   }
   finish(c)
   yield stage[zone]+'  '+(i+1)+' / '+slices
  }
 }
 const corners=add(-37,-66,63)
 row(corners,-44,-78.54,0,45.6,1,3,.35)
 row(corners,-42,-87.55,0,64,1,6)
 label(corners,'←  서시장 출구',-72.13,2.2,-84.3,3.45,.75,'#214b46','#ffe7ab',half)
 label(corners,'서시장 출구  →',-15.94,2.2,-84.3,3.45,.75,'#214b46','#ffe7ab',-half)
 box(corners,steel,-15.88,2.19,-84.3,.106,.79,3.53)
 for(const s of [-1,1])cyl(corners,steel,-15.88,1.01,-84.3+1.54*s,.049,.066,2.02)
 for(const x of [-18.4,-69.4]){
  label(corners,'샛길  ↑',x,3.4,-78.08,3.6,.8,'#2c5b56','#fff6de')
  box(corners,steel,x,3.38,-78.16,5.73,.84,.11)
 }
 row(corners,10.54,-68,-half,22,0,4)
 row(corners,-1,-78.51,0,24,0,3)
 row(corners,-86,-57.5,Math.PI,22,1,2)
 row(corners,-97.55,-68,half,22,2,2)
 market(plan(corners,-21.6,-68,half))
 cross(corners,0,-54)
 direction(corners,0,-54,0,'←  서시장','중앙로')
 direction(corners,-70,-68,half,'여서동  →','서교동')
 finish(corners)
 yield '서교동 · 시장 아케이드와 샛길'
 const skyline=add(-72,-103,115)
 for(let i=0;i<6;i++){
  const deck=group(skyline,0,4+3*Math.sin(i*1.3),0)
  if([0,1,2,4,5].includes(i))apartments(deck,-183+i*32,-117,.19,2+i)
  if(i<4&&i!==1)apartments(deck,-186+i*27,-258,.15,6+i)
 }
 finish(skyline)
 const lights=add(-111,-210,57)
 row(lights,-74.42,-210,-half,22,2,1)
 row(lights,-86,-220.58,0,22,3,5)
 row(lights,-148,-199.43,Math.PI,22,3,2)
 row(lights,-159.58,-210,half,22,4,2)
 cross(lights,-86,-193);cross(lights,-131,-210,half)
 direction(lights,-86,-194,0,'←  여문문화의 거리','여서동')
 direction(lights,-132,-210,half,'여문1로  →','여서동')
 for(let j=0;j<6;j++){
  const x=-100-j*6.5
  beam(lights,ink,[x,6,-218],[x,6,-202],.018)
  for(let i=-7;i<=7;i+=1.4)cyl(lights,j%2?'lit:ffdaa2':'lit:e3f2ff',x,5.92,-210+i,.067,.057,.18,7)
 }
 finish(lights)
 yield '여문문화의 거리 · 보행로와 상점'
 const campus=add(-148,-346,67)
 school(group(campus,-148,0,-338))
 cross(campus,-148,-299)
 direction(campus,-148,-292,0,'↑  여수한려초등학교','여문1로')
 finish(campus)
 yield '여수한려초등학교 · 정문과 임시 구호소'
 for(let chunk=0;chunk<10;chunk++){
  const center=chunk*37+9
  const p=add(center<58?0:center<207?-86:-148,-center,center<96||Math.abs(center-210)<25?108:43)
  for(const [x,z,kind,area,side,west] of roadside33){
   if(Math.floor((-z+9.5)/37)!==chunk)continue
   const a=plan(p,x,z,west?half:0)
   if(kind==='tree'){
    tree(a,0,0,area===3?6.6:5.4+Math.sin(x-z)*.64)
    box(a,0x504e40,0,.115,0,1.14,.05,1.34)
    continue
   }
   cyl(a,steel,0,3.43,0,.064,.139,6.9)
   cyl(a,ink,0,.42,0,.153,.24,.74)
   beam(a,steel,[0,6.87,0],[-side*1.79,7.5,0],.056)
   box(a,ink,-side*2,7.46,0,1.12,.148,.37)
   box(a,lit,-side*2,7.38,0,.87,.05,.32)
   const glow=flare(a,-side*2,7.22,0,2.84)
   lamps.push({x,z,glow})
  }
  for(const [x,z,w,h,,kind] of blocks33){
   if(Math.floor((-z+9.5)/37)!==chunk)continue
   if(kind==='van'||kind==='bus')abandoned(p,x,z,w,h,kind==='bus')
   if(kind==='barrier')barricade(p,x,z,w,h)
  }
  finish(p)
  yield '가로수와 도로 시설  '+(chunk+1)+' / 10'
 }
 const boxes=supplies33.map(p=>supply(scene,p))
 const beacon=new T.PointLight(0x89ffdd,51,19,1.7)
 beacon.position.set(-148,4,-337);scene.add(beacon)
 const street=new T.PointLight(0xffd090,0,21,1.55);scene.add(street)
 return {segments:[],layout32(){},visit33(d,v,sky,stressed){
  const radius=stressed?94:139
  for(const c of chunks){
   const dx=c.x-v.x,dz=c.z-v.z,r=c.r+radius
   c.p.visible=dx*dx+dz*dz<r*r
  }
  for(let i=0;i<boxes.length;i++)boxes[i].visible=!d.road33.found.includes(i)
  road.roughness=.79-.53*sky.rain
  street.intensity=0
  let nearest=20
  for(const l of lamps){
   const dist=Math.hypot(l.x-v.x,l.z-v.z)
   l.glow.visible=dist<61&&sky.sky>.22
   if(l.glow.visible&&dist<nearest){
    nearest=dist;street.position.set(l.x,6,l.z);street.intensity=57*sky.sky
   }
  }
 }}
}
