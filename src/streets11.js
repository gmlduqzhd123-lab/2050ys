import {roofWorks,blockDetail,fieldDetail} from './blocks12.js'
import {group,box,cyl,beam,mesh,ball,T,pi,label} from './art.js'
import {detours} from './sideways.js'
import {lightCycle} from './evening.js'
const steel='metal:69777a',teal='metal:347072',panel='wall:c9c4b2',ash='wood:635542',dark=0x182628
function gate(g,x,z,title,n=0){
 const p=group(g,x,0,z),w=1.54
 for(const d of [-1,1]){
  box(p,steel,d*w*.5,1.13,0,.093,2.28,.12)
  box(p,teal,d*.37,1.11,-.046,.71,2.22,.075)
  box(p,0x143138,d*.37,1.53,.015,.57,.93,.031)
  box(p,n?'lit:f9bb71':'lit:76e0c9',d*.37,1.946,.034,.48,.026,.013)
  box(p,steel,d*.092,.99,.094,.035,.336,.047)
 }
 label(p,title,0,2.43,.06,2.02,.44,n?'#873b22':'#114d4a')
 box(p,steel,0,2.753,.255,2.42,.091,.85)
 box(p,'lit:fce5ac',0,2.676,.39,.98,.035,.08)
 for(let j=0;j<3;j++)box(p,0x779085,0,.036,.27+j*.12,1.47,.035,.071)
}
function shelves(g,x,y,z,d,id){
 const s=group(g,x,y,z);s.rotation.y=d
 box(s,0x293332,0,1.26,-.31,1.94,2.5,.08)
 for(const d of [-1,1])box(s,steel,.96*d,1.18,-.1,.038,2.36,.49)
 for(let j=0;j<4;j++){
  const b=.25+j*.52
  box(s,steel,0,b,-.05,1.96,.047,.53)
  for(let i=-3;i<=3;i++){
   let k=Math.abs(id*3+i*7+j*4),c=[0x9f6b43,0x668985,0xbdc2b5,0x9f4632,0xad995d][k%5]
   let h=.19+.068*(k%4)
   if(k%6===0)continue
   if(k%3===1)cyl(s,c,i*.26,b+h/2+.028,.02,.077,.092,h,7)
   else box(s,c,i*.26,b+h/2+.028,.036,.224,h,.23)
   box(s,0xded4bb,i*.26,b+.12,.152,.131,.061,.007)
  }
 }
}
function canopy(p,x,y,z,w,c){
 const q=group(p,x,y,z)
 box(q,c,0,.12,.3,w,.079,1.07).rotation.x=.34
 for(let k=0;k<9;k++){
  let px=(k-4)*w/9
  box(q,k%3?c:0xc7b89c,px,0,.719,w/9,.26,.067)
  beam(q,steel,[px,-.13,.69],[px,.28,-.13],.012,4)
 }
}
// A translucent sheet remains separate from the baked geometry. Vary the normal
// at the folds and leave an eye-level band transparent enough to see the tables.
function curtain(p,x,z,side,len){
 const geo=new T.PlaneGeometry(len,1.89,26,4),v=geo.attributes.position
 for(let i=0;i<v.count;i++){
  const a=v.getX(i),b=v.getY(i)
  v.setZ(i,.038*Math.sin(a*25+b)+.012*Math.sin(a*67-b))
 }
 geo.computeVertexNormals()
 const m=new T.MeshStandardMaterial({color:0xc6d9d2,roughness:.29,metalness:.42,side:T.DoubleSide,transparent:true,opacity:.25,depthWrite:false})
 const f=mesh(p,geo,m,x,1.29,z);f.rotation.y=side
}
function market(g){
 // The visitor can walk the full length of this passage between the stalls.
 for(let k=0;k<5;k++){
  const z=-3.26-k*2.09
  for(const d of [-1,1]){
   box(g,steel,2.15*d,1.82,z,.073,3.66,.105)
   beam(g,steel,[d*2.15,3.43,z],[0,4.57,z],.052)
   box(g,k%2?'metal:758c92':'metal:63777e',1.15*d,4.07,z,2.68,.048,2.09).rotation.z=-d*.46
   box(g,'lit:c6ded6',.94*d,3.87,z,.063,.052,1.38)
   if(k===0)continue
   const q=group(g,d*2.57,0,z+.58);q.rotation.y=-d*pi/2
   const names=['선어','꽃게','민어','낙지','홍합','멸치','문어','건어물','돌게','새우']
   label(q,names[(k-1)*2+(d>0?1:0)],-.19,2.37,.31,1.37,.39,k%2?'#1f535f':'#943f25')
   box(q,0x203c3d,0,1.49,-.219,2.09,2.98,.18)
   box(q,'metal:637979',0,.46,.12,1.97,.91,.62)
   for(let i=-1;i<=1;i++){
    box(q,0xa7b4a6,i*.611,1,.108,.594,.22,.59)
    box(q,k%2?0x466d75:0x879f9e,i*.611,1.125,.135,.51,.046,.49)
    for(let n=-1;n<=1;n++)ball(q,n===0?0xb5b4a0:0x9baeb4,i*.611,1.17,n*.137+.117,.183,.045,.051,5).rotation.y=.1*n
   }
   if(k%2)curtain(q,.73,.421,0,.41)
  }
  box(g,steel,0,3.36,z,4.47,.052,.072)
  if(k%2===0)for(let d of [-1,1])beam(g,steel,[d*1.68,3.36,z],[d*.61,3.36,z-.96],.022)
 }
 for(const d of [-1,1])for(let i=0;i<22;i++){
  let z=-.92-i*.49
  box(g,'metal:747873',d*1.62,.041,z,.185,.055,.46)
  for(let n=0;n<4;n++)box(g,0x252d2e,d*1.62,.071,z+.106*n-.15,.133,.008,.046)
 }
 label(g,'여수 수산시장　·　하역 통로',0,3.33,-2.66,4.17,.55,'#194777')
 box(g,'brick:72716c',0,1.87,-11.78,5,3.75,.17)
 gate(g,0,-11.57,'하역장　↗')
}
export function districtLife(g,c){
 fieldDetail(g,c)
 const p=detours[c+'3'];if(!p)return
 if(c==='G'){market(g);return}
 gate(g,p.x,p.z-.67,p.sign,c==='P')
 if(c==='P'){
  for(let d of [-1,1])for(let j=0;j<3;j++){
   const h=group(g,d*3.82,0,9.6-3.08*j)
   h.rotation.y=-d*pi/2
   canopy(h,0,2.27,.08,2.93,['cloth:913123','cloth:c38947','cloth:346558'][(j+(d>0?1:0))%3])
   curtain(h,-1.02,.12,0,.76)
   for(let k=0;k<3;k++){
    const x=.26*k+.24
    cyl(h,0x922c22,x,.32,-.19,.156,.163,.083,9)
    for(let n=0;n<3;n++)cyl(h,0x86241b,x+.121*Math.sin(n*2.09),.15,-.19+.121*Math.cos(n*2.09),.022,.036,.31,5)
   }
   for(let n=0;n<3;n++)box(h,'lit:ffd5a4',n*.71-.73,2.1,.17,.44,.038,.057)
  }
 }
 if(c==='H'){
  for(let d of [-1,1]){
   for(let j=0;j<6;j++)box(g,'stone:d9b14e',d*3.49,.039,4.68+j*1.01,.32,.041,.967)
   for(let j=0;j<8;j++)box(g,steel,d*7.64,1.25,-3.7+j*.78,.07,2.5,.073)
   box(g,'metal:374e57',d*7.51,3.07,-1.38,4.28,.163,5.7)
  }
  label(g,'여수엑스포　　대합실  →',0,3.15,-2.51,4.4,.58,'#183d69')
 }
 if(c==='K'){
  for(let d of [-1,1])for(let n=0;n<9;n++){
   const x=d*(10.88+n*.81)
   beam(g,steel,[x,0,-4],[x,1.27,-4],.04)
   beam(g,'lit:e3b173',[x,1.21,-4],[x+d*.8,1.21,-4],.019)
  }
 }
}
export function storeroom(g,u){
 const p=detours[u]
 if(!p)return
 gate(g,0,-4.29,'연결 통로  ↗')
 const roof=u==='C3'||u==='J3',dock=u==='G3'||u==='K3'
 const tint=({G3:0x386469,K3:0x735442,C3:0x8d573c,J3:0x706348,H3:0x324965,P3:0x286358,L3:0x469887})[u]
 for(let d of [-1,1]){
  box(g,tint,d*2.83,2.97,-4.48,3.72,.23,.14)
  for(let h of [.12,.86])box(g,tint,d*2.81,h,-4.48,3.72,.066,.126)
  if(roof){
   for(let i=-3;i<4;i++)box(g,ash,d*2.74+i*.385,2.08,-4.43,.026,1.45,.07)
   for(let h of [1.65,2.36])box(g,ash,d*2.74,h,-4.42,2.73,.027,.07)
   for(let i=0;i<9;i++)box(g,i%2?0xaa845f:0xb89978,d*(3.54+i*.081),2.05,-4.31+.047*Math.sin(i*2),.096,1.74+.055*Math.cos(i),.062)
  }else{
   for(let i=0;i<3;i++)box(g,steel,d*(1.6+i*1.14),3.28,-1.04,.031,.49,.031)
   box(g,steel,d*2.77,3.04,-1.04,2.7,.11,.22)
   box(g,dock?'lit:ffd487':'lit:dcfff8',d*2.77,2.98,-1.04,2.56,.034,.136)
  }
 }
 if(dock){
  for(let i=0;i<5;i++){
   const x=i*1.53-3.06
   box(g,steel,x,3.42,0,.091,.17,9.38)
   for(let j=0;j<3;j++)box(g,i%2?0xe5a23c:0x293332,x+.23*j,.013,-2.57,.186,.013,.09)
  }
  for(let d of [1])for(let j=0;j<4;j++){
   const x=d*(1.83+.74*(j%2)),y=.184+Math.floor(j/2)*.369
   box(g,j%2?0x588282:0xccc5ac,x,y,-3.91,.692,.34,.6)
   box(g,0xe8e6d4,x,y+.157,-3.91,.718,.034,.62)
   box(g,0x273632,x,y+.084,-3.601,.19,.046,.017)
  }
 }
 if(u==='P3'||u==='L3'){
  for(let d of [-1,1])for(let j=0;j<7;j++)box(g,d===1?0xe2c964:tint,d*(1.41+j*.4),2.79,-4.37,.39,.08,.09)
  shelves(g,2.84,0,-3.87,0,u==='L3'?3:5)
 }
 if(u==='H3')for(let d of [-1,1]){
  for(let i=0;i<3;i++){
   let x=d*(1.97+i*.78)
   box(g,0x395771,x,.46,-3.84,.745,.11,.59)
   box(g,0x485f78,x,.87,-4.13,.745,.76,.106).rotation.x=-.15
   box(g,steel,x,.22,-3.79,.06,.44,.15)
  }
 }
 if(roof)label(g,u==='J3'?'고소동　/　옥상집':'바다 보이는 방',0,2.98,-4.38,2.39,.38,'#634f37')
 for(let d of [-1,1]){
  if(u==='H3'||u==='J3'||u==='C3'){
   for(let y of [1.2,1.9,2.6])box(g,ash,d*4.37,y,.34,.31,.051,2.28)
   for(let j=0;j<9;j++)box(g,j%2?0x494635:0x866341,d*4.29,1.39,.21*j-.55,.19,.33,.168)
  }else shelves(g,d*4.34,0,.51,-d*pi/2,u.charCodeAt(0)+d)
 }
 if(u==='L3')for(let n=0;n<2;n++)box(g,'lit:72ccb1',2.64,2.15,-4.41,n?.34:1.1,n?1.1:.34,.08)
 if(u==='G3'||u==='K3')for(let j=0;j<3;j++)box(g,'metal:798888',3.97,.26+.52*j,3.96,.72,.49,.92)
 if(u==='P3')label(g,'24시　항구마트',0,2.99,-4.35,3.81,.39,'#2d705f')
 if(u==='H3')label(g,'마지막 열차　운행 중지',0,2.99,-4.35,3.42,.41,'#163959')
}
function townhouse(g,x,y,z,hue,i){
 const p=group(g,x,y,z);p.rotation.y=-.3+.19*Math.sin(i)
 const width=3.95+(i%2)*.71
 box(p,hue,0,-.73,0,width,7.81,4.12,0,2.3)
 box(p,0x72736a,0,3.24,0,width+.25,.21,4.41)
 for(let d of [-1,1]){
  box(p,steel,d*1.82,1.03,2.138,.052,4.71,.086)
  for(let j=0;j<2;j++){
   let y=1.68-2.61*j
   box(p,ash,d*.94,y,2.127,1.49,1.44,.151)
   box(p,(i+j+d)%4===0?'lit:a89161':0x344450,d*.94,y,2.216,1.25,1.22,.046)
   box(p,steel,d*.94,y,2.26,.053,1.25,.073)
   box(p,panel,d*.94,y-.69,2.32,1.53,.086,.31)
  }
 }
 roofWorks(p,width,i)
 if(i%2===0&&i%3!==0){
  box(p,panel,.75,3.98,0,1.95,1.35,2.31)
  box(p,steel,.75,4.69,0,2.17,.088,2.53)
  cyl(p,i%3?0x486973:0x413c34,-.94,3.83,1,.48,.48,.88,10)
 }
}
export function streetLife(g,k){
 blockDetail(g,k)
 if(k==='F'){
  for(let row=0;row<2;row++)for(let j=0;j<11;j++){
   const x=12+j*4.11,y=1.33+row*5.42+Math.sin(j*.33)*4.27+j*.21,z=-21-row*23-j%3*1.35
   townhouse(g,x,y,z,['wall:babcb5','brick:906e5c','wall:918f7e','wall:dec9af'][(j+row)%4],j+row)
   box(g,'rock:6b7160',x,y-6.84,z,4.4,9.26,4.31)
  }
  for(let d of [-1,1]){
   for(let j=0;j<8;j++)cyl(g,steel,d*2.61,.49,j*.69,.024,.039,.89,6)
   for(let y of [.42,.88])beam(g,0x98a4a2,[d*2.61,y,.01],[d*2.61,y,4.93],.026)
  }
 }
 if(k==='D'){
  for(let i=0;i<5;i++){
   const p=group(g,-12.72+4.44*i,0,-6.47)
   for(let d of [-1,1]){
    box(p,d===1?0x363f43:0x344c4b,d*.814,1.49,-.38,1.55,2.56,.037)
    for(let y of [.39,1.19,2.35])box(p,'metal:677372',.813*d,y,-.2,1.69,.061,.36)
    for(let n=0;n<4;n++)box(p,n%2?0x986745:0x877347,.813*d+.28*(n-1.5),.591,-.18,.211,.35,.167)
   }
   canopy(p,0,2.78,0,4.28,i%2?'cloth:634839':'cloth:406965')
   box(p,steel,1.88,1.51,-.08,.08,3.1,.12)
   box(p,'lit:fdb25d',.08,2.58,.07,1.92,.056,.075)
  }
  for(let j=0;j<12;j++){
   const x=-13.38+j*.74
   box(g,'stone:ada797',x,.054,9.58,.714,.101,1.16)
   box(g,0xd9b857,x,.109,9.08,.701,.013,.085)
  }
 }
 if(k==='C'){
  // Keep the mural beside the staircase and its entrance open.
  // Leave both hillside approaches open, including the route from the square.
  for(let i=0;i<5;i++)townhouse(g,[-22,-17,-12,.2,5][i],.49+i*.43,[14,15,16,19,20][i],'wall:ac9982',i)
 }
}
export function roofLink(g){
 gate(g,2.5,-3.67,'골목집')
 box(g,panel,2.5,1.37,-4.09,2.55,2.76,.76)
}
