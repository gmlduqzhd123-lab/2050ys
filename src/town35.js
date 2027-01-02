import {ferries43} from './airspace43.js'
import {quayEdge43,terminal43,berth43,arch43,stall43} from './waterfront43.js'
import {jets43} from './waterjets43.js'
import {gardenScene43} from './yeomun43.js'
import {crate35} from './loot35.js'
import {box35} from './items35.js'
import {T,group,mesh,flare,canvas,mat,label,box as block} from './art.js'
import {surface35,signs35,packScenery} from './batching.js'
import {glass35,asphalt29} from './harbor29.js'
import {abandoned,barricade} from './town33.js'
import {turtle} from './world.js'
import {Pen35,tint35} from './pen35.js'
import {clearance35,main35,side35,west35,portal35,sidePortal35,westPortal35,places35,rotary35,plazas35,gatePath35,ship35,stage35,begin35,finish35,fork35,merge35,split35,alleys35,houses35,left35,right35,asphalt35,gap35At,north35,south35,shore35,sea35,inStream35,stream35,cuts35,cut35,footprint35,at35,where35,field35,ground35,height35,terrain35,tunnel35,vault35,tube35,kerb35,blocks35,poles35,supplies35,grade35,campus35,pitch35,halls35,huts35,slide35At,post35} from './street35.js'
import {drawSchool35,pieces35,from35} from './school35.js'
import {drawProp35,drawHut35,drawSlide35} from './props35.js'
import {fronts35} from './spots35.js'
import {breaker35} from './scenes35.js'
import {scenes44} from './scene44.js'
import {inside35Parts,drawInside35,insideSigns35,insideLight35} from './inside35.js'
// 가까운 구간만 조각으로 나눠 만들고 멀어지면 지운다. 전체 길이가 4km로
// 늘어나도 기억 공간과 그리기 수가 늘지 않게 하는 것이 목적이다.
const [P0,P1]=portal35,{quay,turn,bridge,cross,bend,gate,trial:T0}=places35,[R1,R2]=rotary35,TILE=48,ROW=4
const clamp=(v,a,b)=>v<a?a:v>b?b:v
const ease=(v,a,b)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)}
const noise=(a,b=0)=>{const n=Math.sin(a*127.1+b*311.7)*43758.5453;return n-Math.floor(n)}
const grey=[1.02,1.12,1.2],cement=[1.05,1.12,1.12],pave=[1.0,.98,.95],white=0xd6d3c4,yellow=0xd9a035,concrete=[.72,.77,.82],ink=0x252b2d,steel=0x6c7678
const up=[0,1,0]
const main={at:(s,u)=>main35.at(s,u)},side={at:(s,u)=>side35.at(s,u)},west={at:(s,u)=>west35.at(s,u)}
const put=(frame,s,u,dy=0,high=ground35)=>{const p=frame.at(s,u);return [p.x,high(p.x,p.z)+dy,p.z]}
const alongOf=(road,s)=>{const p=at35(s,-gap35At(s));return road.probe35(p.x,p.z)}
const forkSide=alongOf(side35,fork35),mergeSide=alongOf(west35,merge35)
// 도심인지 산길인지에 따라 땅 색과 나무, 건물 높이가 달라진다.
const town=s=>s<cross[1]+20||s>R2.s-30
const M0=cross[1]+20

function* span(a,b,step){for(let s=a;s<b-.01;s=Math.min(b,(Math.floor(s/step+1e-6)+1)*step))yield [s,Math.min(b,(Math.floor(s/step+1e-6)+1)*step)]}
// 길을 따라 놓는 바닥 조각. 왼쪽과 오른쪽 끝은 거리마다 달라질 수 있다.
function strip(pen,frame,a,b,left,right,dy,color,name='',scale=3,shade=1,lane=false){
 const l=typeof left==='function'?left:()=>left,r=typeof right==='function'?right:()=>right
 const p=put(frame,a,l(a),dy),q=put(frame,a,r(a),dy),n=put(frame,b,r(b),dy),m=put(frame,b,l(b),dy)
 pen.face([p,q,n,m],color,name,scale,[shade,shade,shade,shade],lane?[[a/7,l(a)/3],[a/7,r(a)/3],[b/7,r(b)/3],[b/7,l(b)/3]]:[[l(a)/scale,a/scale],[r(a)/scale,a/scale],[r(b)/scale,b/scale],[l(b)/scale,b/scale]],up)
}
// 도로 쪽을 보는 벽 한 칸. face가 1이면 오른쪽, -1이면 왼쪽 가장자리다.
function wall(pen,p,q,h0,h1,face,color,name='',scale=3,low=.72){
 const [a,b]=face>0?[q,p]:[p,q],ha=face>0?h1:h0,hb=face>0?h0:h1
 pen.face([a,b,[b[0],b[1]+hb,b[2]],[a[0],a[1]+ha,a[2]]],color,name,scale,[low,low,1,1])
}
function ribbon(pen,p,q,y0,y1,color,name=''){
 const a=[p[0],p[1]+y0,p[2]],b=[q[0],q[1]+y0,q[2]],c=[q[0],q[1]+y1,q[2]],d=[p[0],p[1]+y1,p[2]]
 pen.face([a,b,c,d],color,name);pen.face([b,a,d,c],color,name)
}
function wire(pen,a,b,sag=.7,r=.014,color=ink){
 let [x,y,z]=a
 for(let i=1;i<=6;i++){
  const t=i/6,u=a[0]+(b[0]-a[0])*t,v=a[1]+(b[1]-a[1])*t-Math.sin(Math.PI*t)*sag,w=a[2]+(b[2]-a[2])*t
  ribbon(pen,[x,y,z],[u,v,w],-r,r,color)
  const n=Math.hypot(u-x,w-z)||1,ex=-(w-z)/n*r,ez=(u-x)/n*r
  pen.face([[x-ex,y,z-ez],[u-ex,v,w-ez],[u+ex,v,w+ez],[x+ex,y,z+ez]],color)
  pen.face([[x+ex,y,z+ez],[u+ex,v,w+ez],[u-ex,v,w-ez],[x-ex,y,z-ez]],color)
  x=u;y=v;z=w
 }
}


// 간판 글씨는 한 장에 모아 그린다. 상점 이름은 모두 지어냈고, 도로와 공공
// 장소의 이름만 실제 이름을 쓴다.
const names={
 port:['파도 건어물','은갈치 상회','선창 식당','등대 낚시','바닷길 여행사','해무 커피','물결 횟집','닻 선구점','남풍 민박','갈매기 분식'],
 old:['별사탕 안경','단추 양복점','골목 사진관','초롱 약국','봄비 의류','오늘 신발','나무새 서점','한낮 다방','모퉁이 시계','보름달 제과','새길 전자','빨간 우산'],
 market:['아침 두부','두레 반찬','통통 떡집','햇볕 고추방앗간','싱싱 청과','바지락 상회','참깨 기름집','푸짐 국밥','할매 전집','파릇 채소'],
 hill:['고개 슈퍼','솔바람 세탁','언덕 카센터','돌담 식당','새벽 철물','남도 분식','고갯길 식육점','햇살 건재','오르막 다방','바람개비 문구'],
 mun:['글벗 문구','튼튼 태권도','또박 수학학원','도레미 피아노','구름빵','포근 소아과','함께 부동산','책나무 서점','달콤 와플','초록 화원','깨끗 세탁','동네 김밥','반짝 미용실','늘봄 약국']
}
const signs=['#28565c','#8c382b','#194976','#ece0bf','#324338','#d49b33','#733840','#3c5d3b']
const pale=c=>['#ece0bf','#d49b33'].includes(c)?'#2c2f2c':'#fff2d4'
const G='#1d5c40',B='#1f4c86',W='#f2f4e8'
const slotsOf=new Map(),plates=[],stacks=[]
// bare는 테두리와 얼룩 없이 벽에 붙인 글자다.
const plate=(text,bg=G,ink=W,bare=false)=>{const key=text+bg;if(!slotsOf.has(key)){slotsOf.set(key,plates.length);plates.push([text,bg,ink,bare])}return key}
const shopKeys={},stackKeys={}
for(const [k,list] of Object.entries(names)){
 shopKeys[k]=list.map((t,i)=>{const c=signs[(i*3+k.length)%signs.length];return plate(t,c,pale(c))})
 if(k!=='hill')stackKeys[k]=list.slice(0,5).map((t,i)=>{const c=signs[(i*5+2)%signs.length];stacks.push([t.replace(' ',''),c,pale(c)]);return stacks.length-1})
}
stacks.push(['여수한려초등학교','#55644a','#e9e4c8']);const gateStack=stacks.length-1
// 가게 이름을 늘리는 낱말. 앞말과 업종을 짝지어 이름을 짓고, 낱말은 작은 그림 한 장에 따로 그린다.
// 모두 지어낸 이름이다. 낱말마다 밝은 판과 어두운 판 두 벌을 두고 색은 그릴 때 입힌다.
const heads=['노을','물안개','돌고래','동백','솔잎','반달','은하수','토담','새참','보리','달팽이','민들레','종달새','징검돌','옹달샘','감나무']
const trades={port:['횟집','건어물','낚시점','민박','선구점','찻집'],old:['양복점','사진관','금은방','이발관','다방','서점'],market:['반찬','떡집','정육점','청과','생선','국밥'],hill:['슈퍼','세탁소','철물점','카센터','식당','분식'],mun:['문구','학원','빵집','미용실','약국','꽃집']}
const words=[...heads,...Object.values(trades).flat()],tails=Object.values(trades).flat()
const WC=5,WW=204,WH=51,TW=51,TH=204,TY=1024,MW=341,MH=200,MY=1640
const muralUV=i=>{const x=i%3*MW,y=MY+Math.floor(i/3)*MH;return [[(x+1)/1024,1-(y+MH-1)/2048],[(x+MW-1)/1024,1-(y+MH-1)/2048],[(x+MW-1)/1024,1-(y+1)/2048],[(x+1)/1024,1-(y+1)/2048]]}
const lightTint=[[1,.95,.82],[.84,.93,.88],[.98,.86,.78],[.86,.9,.97],[.97,.93,.7]],darkTint=[[1.25,1,.55],[.6,1.12,1],[1.3,.68,.58],[.68,.88,1.3],[.85,1.15,.62],[1.15,1.1,.98]]
function drawWords(){
 return canvas(1024,2048,g=>{
  g.textAlign='center';g.textBaseline='middle'
  for(const dark of [0,1]){
   const bg=dark?'#4b4b4b':'#f6f3ea',ink=dark?'#ffffff':'#23272a'
   words.forEach((t,i)=>{
    const n=i+dark*words.length,x=n%WC*WW,y=Math.floor(n/WC)*WH
    // 앞말은 오른쪽으로, 업종은 왼쪽으로 붙여 두 칸을 나란히 놓으면 한 이름으로 읽힌다.
    g.fillStyle=bg;g.fillRect(x,y,WW,WH);g.fillStyle=ink;g.font='900 36px "Malgun Gothic",sans-serif';g.textAlign=i<heads.length?'right':'left';g.fillText(t,i<heads.length?x+WW-12:x+12,y+WH/2+2,WW-20);g.textAlign='center'
    for(let k=0;k<26;k++){g.fillStyle='rgba(30,26,22,'+noise(n,k)*.3+')';g.fillRect(x+noise(k,n)*WW,y+noise(k,n+3)*WH,noise(k,7)*8,noise(k,9)*3)}
   })
   tails.forEach((t,i)=>{
    const n=i+dark*tails.length,x=n%20*TW,y=TY+Math.floor(n/20)*TH,step=(TH-16)/t.length
    g.fillStyle=bg;g.fillRect(x,y,TW,TH);g.strokeStyle=ink;g.lineWidth=2;g.strokeRect(x+3,y+3,TW-6,TH-6)
    g.fillStyle=ink;g.font='900 '+Math.min(40,step*.84).toFixed(0)+'px "Malgun Gothic",sans-serif';[...t].forEach((k,j)=>g.fillText(k,x+TW/2,y+10+step*(j+.5),TW-10))
   })
  }
  // 고갯길 담장에 그린 벽화 여섯 점. 사람은 그리지 않고 바다와 꽃, 물고기, 등대, 언덕 마을, 연을 그린다.
  for(let i=0;i<6;i++){
   const x=i%3*MW,y=MY+Math.floor(i/3)*MH,R=(k,a,b)=>a+noise(i*31+k,7)*(b-a)
   g.save();g.beginPath();g.rect(x,y,MW,MH);g.clip();g.translate(x,y)
   g.fillStyle=['#bfe0e6','#f3e3c4','#cfe6ee','#f1d9b8','#dcebd2','#cfe0f2'][i];g.fillRect(0,0,MW,MH)
   const blob=(cx,cy,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(cx,cy,r,0,7);g.fill()}
   if(i===0){blob(262,58,30,'#f2b25a');for(const [cx,w,c] of [[70,90,'#6f9a7a'],[190,120,'#57866c']]){g.fillStyle=c;g.beginPath();g.ellipse(cx,118,w,46,0,Math.PI,0);g.fill()}for(let k=0;k<4;k++){g.fillStyle=['#3f86a8','#4d97b6','#2f7396','#5aa5c0'][k];g.beginPath();g.moveTo(0,118+k*22);for(let a=0;a<=MW;a+=20)g.quadraticCurveTo(a+10,108+k*22,a+20,118+k*22);g.lineTo(MW,MH);g.lineTo(0,MH);g.fill()}}
   if(i===1){for(let k=0;k<7;k++){const cx=30+k*47,cy=R(k,60,140);g.strokeStyle='#4d6b3f';g.lineWidth=5;g.beginPath();g.moveTo(cx,MH);g.quadraticCurveTo(cx+R(k+9,-20,20),cy+50,cx,cy);g.stroke();for(let a=0;a<5;a++)blob(cx+Math.cos(a*1.257)*13,cy+Math.sin(a*1.257)*13,12,'#c8403a');blob(cx,cy,8,'#f0c64a');g.fillStyle='#4d7a45';g.beginPath();g.ellipse(cx+16,cy+44,16,7,.6,0,7);g.fill()}}
   if(i===2){for(let k=0;k<9;k++){const cx=R(k,30,310),cy=R(k+20,30,170),c=['#e0714a','#f2b040','#3f7fa0','#d95f6e'][k%4],w=R(k+40,20,34);g.fillStyle=c;g.beginPath();g.ellipse(cx,cy,w,w*.45,0,0,7);g.fill();g.beginPath();g.moveTo(cx+w*.8,cy);g.lineTo(cx+w*1.5,cy-w*.4);g.lineTo(cx+w*1.5,cy+w*.4);g.fill();blob(cx-w*.5,cy-w*.1,3,'#1f2a30')}for(let k=0;k<12;k++){g.strokeStyle='#ffffffaa';g.lineWidth=2;g.beginPath();g.arc(R(k+60,10,330),R(k+80,10,190),R(k,3,7),0,7);g.stroke()}}
   if(i===3){g.fillStyle='#4b93b0';g.fillRect(0,138,MW,62);g.fillStyle='#8a8f8c';g.fillRect(0,128,150,14);g.fillStyle='#f4f1e8';g.beginPath();g.moveTo(84,128);g.lineTo(92,44);g.lineTo(116,44);g.lineTo(124,128);g.fill();g.fillStyle='#c8463c';g.fillRect(88,70,32,14);g.fillRect(90,30,28,16);g.fillStyle='#f6d766';g.beginPath();g.moveTo(118,38);g.lineTo(330,4);g.lineTo(330,74);g.fill();g.strokeStyle='#3b4a52';g.lineWidth=3;for(let k=0;k<5;k++){const cx=R(k,170,320),cy=R(k+9,90,125);g.beginPath();g.moveTo(cx-10,cy);g.quadraticCurveTo(cx-5,cy-8,cx,cy);g.quadraticCurveTo(cx+5,cy-8,cx+10,cy);g.stroke()}}
   if(i===4){for(const [cx,w,h,c] of [[60,130,90,'#8fb37a'],[200,170,120,'#7aa56a'],[310,120,80,'#9bbd84']]){g.fillStyle=c;g.beginPath();g.ellipse(cx,MH,w,h,0,Math.PI,0);g.fill()}for(let k=0;k<9;k++){const cx=20+k*36,cy=R(k,108,160),c=['#e9d9b8','#f0c9a0','#d9e3ea'][k%3];g.fillStyle=c;g.fillRect(cx,cy,26,22);g.fillStyle=['#c0503c','#3f6f8f','#d08a3a'][k%3];g.beginPath();g.moveTo(cx-4,cy);g.lineTo(cx+13,cy-14);g.lineTo(cx+30,cy);g.fill();g.fillStyle='#5a4a3a';g.fillRect(cx+9,cy+9,8,13)}blob(290,40,22,'#f6d766')}
   if(i===5){for(let k=0;k<5;k++){const cx=40+k*64,cy=R(k,34,96),c=['#e0564a','#f2b040','#4f9a6a','#4a86c0','#b667a8'][k];g.fillStyle=c;g.beginPath();g.moveTo(cx,cy-26);g.lineTo(cx+20,cy);g.lineTo(cx,cy+30);g.lineTo(cx-20,cy);g.fill();g.strokeStyle='#5a5a5a';g.lineWidth=2;g.beginPath();g.moveTo(cx,cy+30);g.bezierCurveTo(cx+18,cy+60,cx-18,cy+90,cx+8,MH);g.stroke()}for(let k=0;k<3;k++){g.fillStyle='#ffffffcc';g.beginPath();g.ellipse(R(k+30,40,300),R(k+50,20,60),36,12,0,0,7);g.fill()}}
   // 오래된 벽화처럼 군데군데 벗겨졌다.
   for(let k=0;k<70;k++){g.fillStyle='rgba(120,116,104,'+(.15+noise(i,k)*.35)+')';g.fillRect(noise(k,i)*MW,noise(k,i+5)*MH,2+noise(k,3)*16,1+noise(k,4)*5)}
   g.strokeStyle='#f3efe2';g.lineWidth=6;g.strokeRect(3,3,MW-6,MH-6);g.restore()
  }
 })
}
const wordUV=(i,dark)=>{const n=i+dark*words.length,x=n%WC*WW,y=Math.floor(n/WC)*WH;return [[(x+1)/1024,1-(y+WH-1)/2048],[(x+WW-1)/1024,1-(y+WH-1)/2048],[(x+WW-1)/1024,1-(y+1)/2048],[(x+1)/1024,1-(y+1)/2048]]}
const tailUV=(i,dark)=>{const n=i+dark*tails.length,x=n%20*TW,y=TY+Math.floor(n/20)*TH;return [[(x+1)/1024,1-(y+TH-1)/2048],[(x+TW-1)/1024,1-(y+TH-1)/2048],[(x+TW-1)/1024,1-(y+1)/2048],[(x+1)/1024,1-(y+1)/2048]]}
// 도로 표지: 길 거리, 옆 거리(양수면 오른쪽), 여러 줄의 글.
const R=(s,u,lines)=>({s,u,keys:lines.map(([t,c])=>plate(t,c==='B'?B:G))})
const posts=[
 R(begin35+34,8.6,[['이순신광장로','B'],['↑  충무로 · 서시장']]),R(quay[0]+42,-12,[['여객선터미널','B']]),R(turn-52,5,[['→  충무로','B'],['↗  서시장 · 여서동']]),
 R(turn+60,7.1,[['충무로','B'],['↑  서시장 · 한재터널']]),R(R1.s-46,7.1,[['↖  진남로 · 서시장'],['충무동로터리','B']]),R(R1.s+44,7.7,[['진남로','B'],['↑  한재터널 · 여서동']]),
 R(bridge[0]-15,7.7,[['범민교','B'],['연등천','B']]),R(cross[0]-34,7.7,[['↑  한재로 · 한재터널'],['↔  좌수영로']]),R(cross[1]+44,4.6,[['한재로','B'],['한재터널  1.1km']]),
 R(T0+33,5.7,[['한재터널  350m'],['↑  여서 · 문수']]),R(fork35-30,5.7,[['↑  한재터널'],['상행선 이용']]),R(merge35+30,5.4,[['↓  여서동 · 문수동'],['로터리 앞 감속','B']]),
 R(R2.s-52,5.4,[['↖  여서로 · 문수동'],['한재터널로터리','B']]),R(R2.s+52,9.9,[['여서로','B'],['↑  여문1로 · 문수로']]),R(bend-48,9.9,[['→  여문1로'],['여수한려초등학교  0.8km']]),
 R(bend+44,6.9,[['여문1로','B'],['여수한려초등학교  700m']]),R(gate-262,6.9,[['여문문화의 거리','B'],['여수한려초등학교  250m']]),R(gate-160,6.9,[['↑  문수로','B']]),R(gate-52,6.9,[['학교 앞 천천히'],['여수한려초등학교 정문','B']])
]
const plain={
 ferry43:plate('여수연안여객선터미널','#d5d3c6','#1c3043',true),
 park43:plate('여 문 공 원','#723e31','#fffde9'),walk43:plate('여문문화의 거리','#25384c','#fbe6ba'),
 motto43:plate('정·꿈·끼를 키우는 행복한학교','#ebece8','#4b5661',true),view:plate('전망 쉼터','#5b4632','#fbeccb'),check:plate('검문소 · 서행','#1f4c86'),power:plate('비상 전원','#8f2f22','#fff1dc'),gate:plate('여수한려초등학교','#e9e2cc','#2a3b35'),school:plate('여수한려초등학교 ','#2c5c4c','#f6f2df'),market:plate('←  서시장 전통시장','#204d92','#ffeabb'),shut:plate('통행금지','#8f2f22','#fff1dc'),city:plate('광장 동쪽 통행금지','#8f2f22','#fff1dc'),far:plate('문수동 방면 통행금지','#8f2f22','#fff1dc'),tube:plate('한재터널','#26332f','#e9dfbf'),closed:plate('하행선 폐쇄','#8f2f22','#fff1dc'),tunnel:plate('터널','#d9b13b','#22282a'),lamp:plate('전조등 켜기',B,'#f4f4ea'),plaza:plate('이순신광장','#28493f'),safe:plate('안전지대 · 걸어서 정문으로','#174f45','#d9fff0'),kids:plate('어린이보호구역','#d9b13b','#22282a'),hall:plate('한    려    관','#eeece3','#b23a55',true),wall:plate('여 수 한 려 초 등 학 교','#eee9da','#1c4aa0',true),gym43:plate('한려관 · 쉼터와 급수대','#15645a','#fff6d2'),open:plate('본관 1층으로 오세요','#2c5c4c','#f6f2df'),relief:plate('임시 구호소','#1f6a78','#f0fbf6'),water:plate('급수','#1f4c86','#f2f4e8'),foot:plate('차는 정문 밖에 세우세요','#d9b13b','#22282a')}
const exits=[];for(let m=30;m<=100;m+=10)for(const a of ['→','←'])exits.push(plate(a+' 비상구 '+m+'m','#0f6b45','#e8ffee'))
const COLS=5,ROWS=27,CW=409,CH=60,SW=81,SH=408
if(plates.length>COLS*ROWS||stacks.length>25)throw Error('간판 자리가 모자랍니다')
function drawSigns(high){
 return canvas(2048,2048,g=>{
  g.textAlign='center';g.textBaseline='middle'
  const speck=(g,x,y,w,h,n)=>{for(let i=0;i<n;i++){g.fillStyle='rgba(20,18,16,'+noise(x+i,y)*.42+')';g.fillRect(x+noise(i,x)*w,y+noise(i,y+3)*h,noise(i,7)*9,noise(i,9)*3)}}
  // 때 자국은 크기마다 세 벌만 그려 두고 돌려 쓴다. 수만 번 칠하던 일을 간판마다 한 번으로 줄인다.
  const sheets=new Map()
  const worn=(x,y,w,h,n)=>{
   if(n<100){speck(g,x,y,w,h,n);return}
   const key=w+'/'+(x/w+y/h)%3
   if(!sheets.has(key))sheets.set(key,canvas(w,h,g=>{g.translate(-x,-y);speck(g,x,y,w,h,n)}).image)
   g.drawImage(sheets.get(key),x,y)
  }
  // 간판의 윗단 반사와 아랫단 음영을 만들 때 한 번만 그린다.
  const rim=high?canvas(CW,CH,g=>{
   const light=g.createLinearGradient(0,0,0,CH)
   light.addColorStop(0,'#ffffff58');light.addColorStop(.12,'#ffffff13')
   light.addColorStop(.55,'#14120900');light.addColorStop(1,'#100e0970')
   g.fillStyle=light;g.fillRect(0,0,CW,CH)
   for(const x of [10,CW-11])for(const y of [10,CH-12]){
    g.fillStyle='#0807059c';g.fillRect(x,y,3,4)
    g.fillStyle='#e7e3c7d0';g.fillRect(x,y,3,2)
   }
  }).image:null
  plates.forEach(([t,bg,c,bare],i)=>{
   const x=i%COLS*CW,y=Math.floor(i/COLS)*CH
   g.fillStyle=bg;g.fillRect(x,y,CW,CH);g.strokeStyle=c;g.lineWidth=2;if(!bare)g.strokeRect(x+5,y+5,CW-10,CH-10)
   if(rim&&!bare)g.drawImage(rim,x,y)
   if(t==='여수연안여객선터미널'){
    g.font='900 32px "Malgun Gothic",sans-serif'
    g.fillStyle='#ffffed';g.fillText(t,x+CW/2-1,y+19,CW-18)
    g.fillStyle=c;g.fillText(t,x+CW/2,y+21,CW-18)
    g.font='bold 16px Arial';g.fillStyle='#79551a';g.fillText('YEOSU COASTAL FERRY TERMINAL',x+CW/2,y+46,CW-16)
    return
   }
   if(t==='정·꿈·끼를 키우는 행복한학교'){
    g.font='900 32px "Malgun Gothic",sans-serif'
    const groups=[['정','#227d66'],['·꿈·','#b23733'],['끼','#245fa9'],['를 키우는 행복한학교','#41536b']]
    let at=x+21
    g.textAlign='left'
    for(const [str,ink]of groups){
     const w=[...str].reduce((m,ch)=>m+(ch===' '?8:ch==='·'?9:27),0)
     g.fillStyle='#898a87';g.fillText(str,at+1,y+34,w)
     g.fillStyle=ink;g.fillText(str,at,y+32,w);at+=w+1
    }
    g.textAlign='center'
    return
   }
   g.font='900 '+(bare?52:42)+'px "Malgun Gothic",sans-serif';g.fillStyle=c;if(bare){g.lineWidth=2.4;g.strokeText(t.trim(),x+CW/2,y+CH/2+2,CW-20)}g.fillText(t.trim(),x+CW/2,y+CH/2+2,CW-(bare?20:34));worn(x,y,CW,CH,bare?24:260)
  })
  stacks.forEach(([t,bg,c],i)=>{
   const x=i*SW,y=2048-SH
   g.fillStyle=bg;g.fillRect(x,y,SW,SH);g.strokeStyle=c;g.lineWidth=2;g.strokeRect(x+4,y+4,SW-8,SH-8)
   g.fillStyle=c;const n=t.length,step=(SH-24)/n;g.font='900 '+Math.min(58,step*.86).toFixed(0)+'px "Malgun Gothic",sans-serif'
   ;[...t].forEach((k,j)=>g.fillText(k,x+SW/2,y+14+step*(j+.5),SW-18));worn(x,y,SW,SH,220)
  })
 })
}
const uvOf=(x,y,w,h)=>[[(x+2)/2048,1-(y+h-2)/2048],[(x+w-2)/2048,1-(y+h-2)/2048],[(x+w-2)/2048,1-(y+2)/2048],[(x+2)/2048,1-(y+2)/2048]]
const plateUV=key=>{const i=slotsOf.get(key);return uvOf(i%COLS*CW,Math.floor(i/COLS)*CH,CW,CH)}
const stackUV=i=>uvOf(i*SW,2048-SH,SW,SH)
const board=(sign,key,x,y,z,w,h)=>sign.panel(0xffffff,x,y,z,w,h,'',1,plateUV(key))

const leafMap=()=>canvas(256,256,g=>{
 for(let i=0;i<900;i++){
  const a=noise(i,1)*Math.PI*2,r=Math.sqrt(noise(i,2))*(.86+.12*Math.cos(a*6)),x=128+Math.sin(a)*r*120,y=128+Math.cos(a)*r*116
  g.fillStyle=['#46552f','#5f6c38','#39482c','#6b7440','#505f34','#2f3d28'][Math.floor(noise(i,3)*6)]
  g.beginPath();g.ellipse(x,y,2+noise(i,4)*8,1.4+noise(i,5)*3.4,a*7,0,Math.PI*2);g.fill()
 }
})
function tree(pen,leaf,x,y,z,h,seed,type){
 pen.at(x,y,z,noise(seed)*6)
 pen.tube(0x5b4c3c,0,h*.3,0,.05*h*.32,.028*h*.32,h*.62,5,'trunk',false)
 leaf.at(x,y,z,noise(seed)*6)
 const pine=type===undefined?noise(seed,2)>.55:!!type,n=pine?6:7
 for(let i=0;i<n;i++){
  const a=i*2.4+seed,t=i/(n-1),w=pine?h*(.64-.42*t):h*(.66-.32*Math.abs(t-.42))*(.85+.3*noise(seed,i+4)),k=pine?w*.52:w*.86
  const ox=pine?0:Math.sin(a)*h*.13*(1-t*.6),oz=pine?0:Math.cos(a)*h*.13*(1-t*.6),oy=pine?h*(.3+.64*t):h*(.4+.09*i-.02*(i%3))
  const cx=Math.cos(a)*w*.5,cz=Math.sin(a)*w*.5,tone=pine?0x8fa189:[0xd2d2b8,0xbcc9a0,0xc9bb8e][Math.floor(noise(seed,6)*3)],shade=.7+.4*t
  const P=(b,c,d)=>leaf.point(b,c,d)
  leaf.face([P(ox-cx,oy-k/2,oz-cz),P(ox+cx,oy-k/2,oz+cz),P(ox+cx,oy+k/2,oz+cz),P(ox-cx,oy+k/2,oz-cz)],tone,'',1,[shade*.72,shade*.72,shade,shade],[[0,0],[1,0],[1,1],[0,1]],up)
  if(i%2===0)leaf.face([P(ox-cx,oy,oz-cz),P(ox+cz,oy-.1,oz-cx),P(ox+cx,oy+.15,oz+cz),P(ox-cz,oy,oz+cx)],tone,'',1,[shade,shade,shade,shade],[[0,0],[1,0],[1,1],[0,1]],up)
 }
}
function bush(leaf,x,y,z,r,seed){
 leaf.at(x,y,z,noise(seed)*6)
 for(let i=0;i<2;i++){
  const c=i?0:r,s=i?r:0,P=(b,d,e)=>leaf.point(b,d,e),t=.75+.25*noise(seed,i)
  leaf.face([P(-c,-.1,-s),P(c,-.1,s),P(c,r*1.25,s),P(-c,r*1.25,-s)],0xc6c69a,'',1,[t*.7,t*.7,t,t],[[0,.08],[1,.08],[1,1],[0,1]],up)
 }
}


// 건물 한 채의 층수와 색, 간판을 정한다. 윤곽은 실제 자료이고 나머지는 지어낸 것이다.
const tints=[['wall',0xd9cdb4],['brick',[.98,.62,.47]],['wall',0xc6c9be],['wall',0xb5aa95],['brick',[.8,.52,.41]],['wall',0xe4dcc9],['wall',0xb8c4c2],['brick',[1.1,.85,.66]]]
const bankAt=[1,-1].map(d=>{
 const list=new Map(),raw=s=>{
  if(!list.has(s)){
   const slope=(d>0?north35:south35)(s)>.045||d<0&&s>fork35&&s<P0
   list.set(s,slope&&open(s,d)>13&&!cut35(s,d*20)&&!alleys35.some(q=>Math.abs(q.road.seg[0].s0-s)<9&&q.sign===d)?1:0)
  }
  return list.get(s)
 }
 return s=>{let n=0;for(let k=-5;k<=5;k++)n+=raw(clamp(Math.round(s)+k,0,Math.floor(main35.length)));n/=11;return n<.16?0:2.15*ease(n,.1,.9)}
})
for(const q of alleys35){const p=q.road.at(Math.min(3,q.road.length*.5),0),w=where35(p.x,p.z);q.road.seg[0].s0=w.s;q.sign=Math.sign(w.u)}
function open(s,d){
 const e=d>0?right35(s):left35(s);let n=99
 for(const k of [-4,0,4])for(const out of [.4,4,8,12]){const p=at35(clamp(s+k,0,main35.length),d*(e+out));n=Math.min(n,out+footprint35(p.x,p.z))}
 return n>16?99:n
}
const bank35=(s,d)=>town(s)||s>P0-.5&&s<P1+.5?0:d<0&&(s>fork35-2&&s<P0||s>P1&&s<merge35+2)?0:bankAt[d>0?0:1](s)
// 건물이 서는 땅의 높이. 옹벽과 산비탈로 돋운 만큼 함께 올린다.
function rest(x,z){
 const {s,u}=where35(x,z);if(town(s))return terrain35(x,z)
 const d=Math.sign(u)||1,out=Math.abs(u)-(d>0?right35(clamp(s,0,main35.length)):left35(clamp(s,0,main35.length)))
 return terrain35(x,z)+(field35(x,z)<-.3&&out>.4?bank35(s,d)*(1-ease(out,16,40)):0)
}
const district=(s,u)=>s<turn-20?'port':s<bridge[0]-40?'old':s<cross[1]+10?'market':s<R2.s?'hill':'mun'
import {floors43 as storeys} from './airspace43.js'
// 건물은 가까이 갔을 때 한 채씩 정하고 기억해 둔다.
const known=new Map()
// 가게 이름. 구역마다 길을 따라 차례를 매겨, 같은 이름이 가까이에서 되풀이되지 않게 한다.
// 구역 어귀에서는 네 집에 한 집이 예전부터 쓰던 이름이고, 나머지는 앞말과 업종을 짝지은 이름이다.
const order35=new Map(),lined=new Set()
// 한 구역의 가게만 길 따라 차례를 매긴다. 집을 모두 살펴야 하므로 길을 올릴 때 구역마다 한 번씩 해 둔다.
function lineUp(zone){
 if(lined.has(zone))return
 lined.add(zone);let n=0
 for(const h of [...houses35].filter(h=>district(h.s,h.u)===zone).sort((a,b)=>a.s-b.s||a.id-b.id))if(design(h).shop)order35.set(h.id,n++)
}
function nameOf(q){
 lineUp(q.zone)
 const list=names[q.zone],n=order35.get(q.id)||0,L=list.length
 if(n%4===0&&n<L*4)return {text:list[n/4],old:n/4}
 const c=(n<L*4?n-Math.floor(n/4)-1:n-L)*37%96,head=c%16,tail=Math.floor(c/16),dark=noise(q.id,61)>.45?1:0,tones=dark?darkTint:lightTint
 return {text:heads[head]+' '+trades[q.zone][tail],head,tail:heads.length+Object.keys(trades).indexOf(q.zone)*6+tail,dark,tint:tones[Math.floor(noise(q.id,62)*tones.length)]}
}
function design(h){
 if(known.has(h.id))return known.get(h.id)
 const {id,ring,area,box,kind,s,u}=h
 let front=null,low=Infinity
 const edges=ring.map(([x,z],i)=>{
  const [a,b]=ring[(i+1)%ring.length],n=Math.hypot(a-x,b-z)||1,e={x,z,u:a,v:b,n,nx:(b-z)/n,nz:-(a-x)/n}
  const mx=(x+a)/2,mz=(z+b)/2,w=where35(mx,mz),p=at35(clamp(w.s,0,main35.length),0)
  e.facing=((p.x-mx)*e.nx+(p.z-mz)*e.nz)/(Math.abs(w.u)||1);e.far=Math.abs(w.u);low=Math.min(low,rest(x,z))
  // 학교 담 너머로 보이는 벽에도 창을 낸다.
  if(s>from35-60){const X=pitch35.x-mx,Z=pitch35.z-mz,m=Math.hypot(X,Z);e.seen=m<150&&(X*e.nx+Z*e.nz)/m>.15}
  if(n>2.8&&e.facing>.6&&(!front||e.far<front.far-.4||e.far<front.far+.6&&n>front.n))front=Object.assign(e,{mx,mz})
  return e
 })
 const floors=storeys(h),city=town(s),door=front?rest(front.mx,front.mz):low+(city?0:.4)
 // 네모반듯하지 않은 집에 맞배지붕을 얹으면 지붕 모서리가 허공에 뜬다.
 const gable=!city&&!kind&&area<95&&area>box.w*box.h*4*.86&&noise(id,8)>.35&&ring.length<=8
 const shop=!!front&&front.n>(city?3.4:4.6)&&front.far<(city?26:18.5)&&!gable&&!kind
 const [name,color]=kind===1||kind===2?['wall',[0xd8d2c3,0xcfd3cf,0xe0d8c6][id%3]]:kind===4?['wall',0xe2d5b8]:tints[Math.floor(noise(id,5)*tints.length)]
 // 학교 바로 뒤에 선 흰 아파트. 앞면에 승강기 탑 세 개가 튀어나와 있다.
 const white=kind===1&&s>from35-60
 const q={id,kind,white,mark:id===ship35.id?'ship':id===stage35.id?'stage':'',ring,edges,box,s,u,low,door,floors,gable,front,shop,name:white?'':name,color:white?0xeceeec:color,zone:district(s,u),top:door+floors*3.05+(shop?.45:0)}
 known.set(id,q);return q
}
const rows=new Map()
for(const h of houses35){const k=Math.floor(h.s/TILE);if(!rows.has(k))rows.set(k,[]);rows.get(k).push(h)}
const around=(k,r=1)=>{const out=[];for(let i=k-r;i<=k+r;i++)out.push(...rows.get(i)||[]);return out}
function pane(glass,x,y,z,w,h,i){
 const a=(i+.012)*.25,b=(i+.988)*.25
 glass.panel(0xffffff,x,y,z,w,h,'',1,[[a,0],[b,0],[b,1],[a,1]])
}
function facade(pens,q,e){
 const {solid:pen,glass,sign,word}=pens,yaw=Math.atan2(e.v-e.z,e.u-e.x),front=e===q.front
 // 길 반대쪽 벽에는 창을 내지 않는다. 볼 수 없는 자리다.
 if(!front&&!e.seen&&(e.facing<-.25||e.far>70))return
 const mx=(e.x+e.u)/2,mz=(e.z+e.v)/2,flip=-Math.sin(yaw)*e.nx+Math.cos(yaw)*e.nz>0?yaw:yaw+Math.PI
 for(const p of [pen,glass,sign,word])p.at(mx,q.door,mz,flip)
 const lift=q.shop?.45:0,shop=q.shop&&front,near=e.far<34&&!(e.seen&&!front)
 // 한 채 안에서는 같은 색 처마와 배수관을 사용한다. 길에서 보이는 벽만 대상이다.
 if(e.n>4&&(e.far<86||e.seen)&&!q.gable){
  const height=q.top-q.door,frame=[0x6a726d,0x786559,0x53626a,0x877862][q.id%4]
  pen.panel(frame,0,height-.08,.065,e.n-.12,.24)
  pen.panel(0xc2baa8,0,height+.08,.07,e.n-.12,.055)
  if(!shop){
   pen.panel(frame,0,.22,.04,e.n-.15,.44)
   pen.panel(0x696967,-e.n*.5+.24,height*.5,.065,.102,height)
  }
 }
 if(q.kind===1||q.kind===2||q.kind===4){
  // 아파트와 학교는 층마다 길게 이어지는 창으로 그린다.
  const wide=q.kind===4?3.4:4.1,n=Math.max(1,Math.floor((e.n-1)/wide)),w=(e.n-1)/n
  if(e.n<7){for(let f=0;f<q.floors;f+=2)pane(glass,0,f*3.05+1.7,.04,1.2,1.1,(q.id+f)%4);return}
  if(q.white){
   const tall=q.floors*3.05;for(let j=0;j<n;j++){const x=(j-(n-1)/2)*w;pen.panel(0x59636b,x,tall/2,.04,w-.9,tall-.6);for(let f=0;f<q.floors;f++){pane(glass,x,f*3.05+1.75,.06,w-1.3,1.45,(q.id+f*3+j)%4);pen.panel(0xc9cfd2,x,f*3.05+.55,.07,w-.9,.7)}}
   if(e.n>40)for(const k of [-.3,0,.3]){pen.box(0xf4f5f3,k*e.n,tall/2+2.4,1.1,3.4,tall+4.8,2.2);pen.panel(0x59636b,k*e.n,tall/2,2.21,1.1,tall-2);pen.box(0x7d878d,k*e.n,tall+4.9,1.1,3.9,.4,2.7)}
   return
  }
  for(let f=0;f<q.floors;f++){
   const y=f*3.05
   if(q.kind!==4&&e.facing>.2)pen.box(0xbfbab0,0,y+.52,.42,e.n-.6,.92,.09)
   for(let j=0;j<n;j++)pane(glass,(j-(n-1)/2)*w,y+1.72,.05,w-.5,1.5,Math.floor(noise(q.id+f*3,j*5)*3.6)%4)
   if(near)for(let j=0;j<n;j++)pen.panel(0xd3d0c4,(j-(n-1)/2)*w,y+1.72,.06,.07,1.5)
   if(q.kind===4)pen.panel(f?0x9fb8a6:0x8a5f4a,0,y+.42,.03,e.n-.2,.5)
  }
  if(q.kind===4&&front){pen.box(0xe9e2cc,0,3.02,.7,4.8,.24,1.4,'wall');pen.panel(0xe9e2cc,0,1.5,.05,4.4,3,'wall');pen.panel(0x3a4a4a,0,1.2,.08,3,2.3);board(sign,plain.school,0,3.68,.12,5.4,.9)}
  if(q.kind!==4&&front)for(let j=0;j<Math.min(3,n);j++)pen.panel(0x4c5654,(j-1)*w*2,1.05,.07,1.3,2.1)
  return
 }
 if((near||e.seen)&&e.n>5)for(let f=1;f<q.floors;f++)pen.panel(0x8f8c82,0,f*3.05+lift-.06,.03,e.n-.1,.17)
 const count=Math.floor((e.n-.5)/(near?2.7:3.3))
 if(shop){
  const shut=noise(q.id,11)>.6,list=shopKeys[q.zone],name=nameOf(q),wide=Math.min(6.6,e.n-.45)
  pen.box(ink,0,3.17,.13,e.n-.3,.92,.25)
  if(name.old!==undefined)board(sign,list[name.old],0,3.17,.268,wide,.84)
  else{const w=Math.min(wide,5.2)/2;word.panel(name.tint,-w/2,3.17,.268,w,.84,'',1,wordUV(name.head,name.dark));word.panel(name.tint,w/2,3.17,.268,w,.84,'',1,wordUV(name.tail,name.dark));if(wide>w*2+.1)for(const d of [-1,1])pen.panel(name.tint.map(v=>v*(name.dark?.07:.9)),d*(w+(wide/2-w)/2),3.17,.266,wide/2-w,.84)}
  pen.box(0x7f7a70,0,.07,.3,e.n-.2,.16,.6,'stone',2)
  const bays=Math.max(1,Math.round((e.n-.6)/2.6)),w=(e.n-.6)/bays
  for(let j=0;j<bays;j++){
   const x=(j-(bays-1)/2)*w
   if(shut||noise(q.id,j+30)>.72){
    shutter(pen,q.id,j,x,.05,2.67,w-.1,.05)
    // 닫은 가게 셔터에 붙여 둔 안내문. 글자는 읽히지 않는 줄로만 그린다.
    if(near&&noise(q.id,j+70)>.62){const nx=x+(noise(q.id,j+71)-.5)*(w-.7),ny=1.5+noise(q.id,j+72)*.3;pen.panel(0xe9e4d2,nx,ny,.082,.3,.42);for(let k=0;k<4;k++)pen.panel(k?0x55595a:0x8f2f22,nx-(k===3?.04:0),ny+.13-k*.085,.086,k===3?.14:.22,k?.022:.04)}
   }else{
    pen.panel(0x3f4643,x,1.36,.035,w-.04,2.68)
    pane(glass,x,1.42,.055,w-.2,2.44,Math.floor(noise(q.id,j)*4))
    pen.panel(0x3f4643,x,2.0,.06,w-.2,.05)
    if(near){
     const frame=noise(q.id,8)>.5?0x9ba09a:0x48525a
     pen.panel(frame,x,.24,.064,w-.2,.09)
     pen.panel(frame,x,1.1,.065,.053,1.78)
     if(j===Math.floor(bays/2)){
      pen.panel(0xc4b9a8,x+.105,1.14,.075,.034,.39)
      pen.panel(0xc4b9a8,x-.105,1.14,.075,.034,.39)
      pen.panel(0xf7eee0,x-.29,1.64,.078,.31,.17)
      pen.panel(0x924a39,x-.29,1.66,.08,.21,.043)
     }
    }
   }
  }
  // 뒤질 수 있는 가게는 가운데 셔터가 반쯤 들려 있고 안에서 불빛이 새어 나온다.
  if(openShop.has(q.id)){
   shutter(pen,q.id,1,0,1.72,2.68,1.7,.07)
   pen.panel(0x14191a,0,.94,.072,1.7,1.6);pen.panel(0xffc46a,0,1.62,.08,1.5,.1,'lit');pen.panel(0x8a6a3a,0,.62,.078,1.3,.62);for(const x of [-.4,0,.42])pen.panel([0xb7a07a,0x6f8b4a,0xc0683a][(q.id+Math.round(x*3)+3)%3],x,.98,.08,.28,.24)
   pen.box(0x4c5654,-.89,1.3,.1,.08,2.62,.12);pen.box(0x4c5654,.89,1.3,.1,.08,2.62,.12);pen.box(0x8a6b47,.62,.24,.36,.46,.38,.36,'wood',.8)
  }
  // 차양과 튀어나온 간판은 보도 위에만 걸리고 차도로 나오지 않는다.
  const {s:es,u:eu}=where35(mx,mz),reach=Math.min(1.25,Math.abs(eu)-asphalt35(es,eu)-.3)
  const c=[0x7f4a3b,0x35605c,0x88734a][q.id%3]
  if(reach>.45&&noise(q.id,14)>.45){
   const P=(a,b,d)=>pen.point(a,b,d),a=e.n/2-.2
   pen.face([P(-a,2.42,reach),P(a,2.42,reach),P(a,2.76,.1),P(-a,2.76,.1)],c,'cloth',1.5)
   pen.face([P(a,2.42,reach),P(-a,2.42,reach),P(-a,2.76,.1),P(a,2.76,.1)],c,'cloth',1.5,[.5,.5,.5,.5])
   pen.panel(c,0,2.33,reach+.01,e.n-.4,.2)
  }
  // 벽에서 튀어나온 세로 간판과 이층 창 위의 간판.
  // 예전 이름은 그 이름을 세로로 쓴 간판이 있을 때만, 새 이름은 업종만 적어 건다. 걸린 간판이 다른 가게를 가리키지 않는다.
  if(reach>.8&&q.floors>1&&noise(q.id,41)>.3&&(name.old===undefined||name.old<5&&q.zone!=='hill')){
   const x=(noise(q.id,42)>.5?1:-1)*(e.n/2-.35),y=5.1,tall=name.old===undefined?1.9:2.44,uv=name.old===undefined?tailUV(name.tail-heads.length,name.dark):stackUV(stackKeys[q.zone][name.old]),to=name.old===undefined?word:sign
   pen.box(steel,x,y,.62,.16,tall+.06,.72)
   for(const d of [-1,1]){const P=(z,b)=>to.point(x+d*.09,b,z),z0=.27,z1=.97;to.face(d>0?[P(z1,y-tall/2),P(z0,y-tall/2),P(z0,y+tall/2),P(z1,y+tall/2)]:[P(z0,y-tall/2),P(z1,y-tall/2),P(z1,y+tall/2),P(z0,y+tall/2)],name.old===undefined?name.tint:0xffffff,'',1,null,uv)}
  }
  if(q.floors>2&&e.n>6&&q.zone!=='hill'&&noise(q.id,44)>.45)board(sign,list[((name.old??order35.get(q.id)??0)+3)%list.length],-e.n*.12,6.62,.09,Math.min(4.6,e.n*.6),.62)
 }
 for(let f=shop?1:0;f<q.floors;f++)for(let j=0;j<count;j++){
  const x=(j-(count-1)/2)*(e.n-.4)/count,y=f*3.05+lift+1.62
  if(f===0&&front&&j===Math.floor(count/2)){
   pen.panel(0x4a3f36,x,1.06,.045,1.05,2.12,'wood',1.4);pen.panel(steel,x+.36,1.05,.06,.05,.22);continue
  }
  if(noise(q.id*7+f,j+e.n)>.86)continue
  const i=Math.floor(noise(q.id+f*3,j*5)*3.4)%4
  if(!near){
   if(e.seen||e.far<86)pen.panel(0x514f47,x,y-.035,.026,1.66,1.49)
   pane(glass,x,y,.048,1.5,1.3,i)
   if(e.seen||e.far<86)pen.panel(0xb0b6aa,x-.09,y,.076,.075,1.34)
   if(e.seen){
    pen.panel(0xd3c9b4,x,y-.727,.088,1.841,.104)
    pen.panel(0x555044,x,y+.706,.073,1.791,.081)
    if(j===0&&f>0&&q.id%2){
     pen.box(0xcdc8ba,x+.702,y-.953,.194,.709,.443,.32)
     pen.panel(0x5a6361,x+.731,y-.955,.362,.421,.313)
    }
   }
   continue
  }
  pen.panel(0xc9c7bd,x,y,.03,1.62,1.42);pane(glass,x,y,.05,1.44,1.24,i)
  pen.panel(0xc9c7bd,x,y,.06,.05,1.24)
  if(!front)continue
  pen.box(0x9c988c,x,y-.76,.08,1.74,.09,.17)
  if(noise(q.id+j,f*9)>.76){pen.box(0xb4b2a6,x+.2,y-1.12,.32,.86,.56,.36);pen.panel(0x59605d,x+.2,y-1.12,.505,.44,.44)}
 }
 if(front&&e.n>5)pen.tube(0x77807d,e.n/2-.12,(q.top-q.door)/2,.09,.05,.05,q.top-q.door,5,'',false)
}
// 내려진 셔터. 금속 무늬는 어두워서 구멍처럼 보이므로 바랜 색 위에 골과 때를 직접 그린다.
const shutterTone=[0x6e7571,0x5f6d76,0x7f7766,0x54675f,0x6f6057].map(tint35)
function shutter(pen,id,j,x,low,top,w,z){
 const tone=shutterTone[Math.floor(noise(id,51)*shutterTone.length)],worn=.86+.2*noise(id,j+52),P=(a,b,d=0)=>pen.point(x+a*w/2,b,z+d),dark=k=>tone.map(v=>v*worn*k)
 pen.face([P(-1,low),P(1,low),P(1,top),P(-1,top)],dark(1),'',3,[.58,.52,1,.94])
 for(let y=low+.2;y<top-.05;y+=.31)pen.face([P(-1,y,.006),P(1,y,.006),P(1,y+.045,.006),P(-1,y+.045,.006)],dark(.52))
 pen.face([P(-1,low,.012),P(1,low,.012),P(1,low+.09,.012),P(-1,low+.09,.012)],dark(.4))
 // 녹물이 흘러내린 자국 한 줄.
 if(noise(id,j+61)>.45){const a=(noise(id,j+62)-.5)*1.5,h=(top-low)*(.35+.4*noise(id,j+63)),b=.05+.08*noise(id,j+64);pen.face([P(a-b*.4,top-h,.009),P(a+b*.4,top-h,.009),P(a+b,top,.009),P(a-b,top,.009)],tint35(0x5a3d2c).map(v=>v*worn))}
}
const openShop=new Set(fronts35.map(q=>q.house))
const flatRoof=new Map()
// 광장의 거북선과 둥근 전시관은 실제 윤곽 자리에 따로 그린다.
function landmark(pens,q){
 const {solid:pen,glass,sign}=pens,y=q.door,cap=(h,color,name,grow=0)=>{
  const c=q.ring.reduce((o,p)=>[o[0]+p[0]/q.ring.length,o[1]+p[1]/q.ring.length],[0,0]),r=q.ring.map(([x,z])=>[c[0]+(x-c[0])*(1+grow),c[1]+(z-c[1])*(1+grow)])
  for(const [i,j,k] of T.ShapeUtils.triangulateShape(r.map(([x,z])=>new T.Vector2(x,-z)),[])){
   const v=[i,j,k].map(n=>[r[n][0],y+h,r[n][1]]),uv=v.map(a=>[a[0]/3,a[2]/3])
   pen.face([...v,v[2]],color,name,3,null,[...uv,uv[2]],up);pen.face([v[0],v[2],v[1],v[1]],color,name,3,null,[uv[0],uv[2],uv[1],uv[1]],up)
  }
  return r
 }
 const band=(r,h0,h1,color,name='')=>r.forEach(([x,z],i)=>{const [a,b]=r[(i+1)%r.length],e=q.edges[i],flip=(b-z)*e.nx-(a-x)*e.nz>0,[l,m]=flip?[[a,b],[x,z]]:[[x,z],[a,b]];if(Math.hypot(a-x,b-z)>.05)pen.face([[l[0],y+h0,l[1]],[m[0],y+h0,m[1]],[m[0],y+h1,m[1]],[l[0],y+h1,l[1]]],color,name,3)})
 if(q.mark==='ship'){
  band(cap(.24,0x786856,'stone',.014),.14,.24,0xb8a687,'stone')
  stamp(pen,'ship',ship35.x,y+.32,ship35.z,0,[0,0],[1.55,1.3,1.18])
  return band(cap(.34,0xa39f93,'stone'),-.4,.34,0x8d8a80,'stone')
 }
 band(cap(.3,0xb9b5a8,'stone',.05),-.5,.3,0x9b978c,'stone')
 for(const e of q.edges){
  if(e.n<.5)continue
  const yaw=Math.atan2(e.v-e.z,e.u-e.x),flip=-Math.sin(yaw)*e.nx+Math.cos(yaw)*e.nz>0?yaw:yaw+Math.PI,n=Math.max(1,Math.round(e.n/2.4)),w=e.n/n
  for(const o of [pen,glass])o.at((e.x+e.u)/2,y,(e.z+e.v)/2,flip)
  pen.panel(0x3f4643,0,2.1,-.02,e.n,3.7)
  for(let j=0;j<n;j++){pane(glass,(j-(n-1)/2)*w,2.05,.03,w-.24,3.1,(q.id+j)%4);pen.tube(0xd3cfc2,(j-n/2)*w,2.1,.16,.13,.13,3.7,7,'',false)}
 }
 const roof=cap(4.7,0x5d7f78,'roof',.13);band(roof,3.9,4.7,0xd3cfc2,'wall')
 const r=cap(3.9,0xb9b5a8,'',.13);void r
 for(const e of q.edges)if(e===q.front){
  const yaw=Math.atan2(e.v-e.z,e.u-e.x),flip=-Math.sin(yaw)*e.nx+Math.cos(yaw)*e.nz>0?yaw:yaw+Math.PI
  sign.at((e.x+e.u)/2,y,(e.z+e.v)/2,flip);board(sign,plain.plaza,0,4.3,1.75,Math.min(4,e.n),.62)
 }
}
// 옥탑이 지붕 밖으로 나가지 않는지 네 귀를 살핀다.
const attic=({box,ring})=>[[-1,-1],[-1,1],[1,-1],[1,1]].every(([i,j])=>{const u=box.w*.38+i*1.4,v=-box.h*.2+j*1.6,c=Math.cos(box.yaw),s=Math.sin(box.yaw);return inside(ring,box.x+u*c-v*s,box.z+u*s+v*c)})
function house(pens,q){
 if(q.id===144){quayEdge43(pens.solid);return terminal43(pens,q,board,plain)}
 if(q.mark)return landmark(pens,q)
 const pen=pens.solid,bottom=q.low-1.2,parapet=q.gable?0:q.kind===1?1.4:.8,top=q.top+parapet,far=Math.min(...q.edges.map(e=>e.far))
 for(const e of q.edges){
  if(e.n<.05)continue
  const a=[e.x,bottom,e.z],b=[e.u,bottom,e.v]
  // 바깥에서 볼 때 반시계 방향.
  const n=(b[2]-a[2])*e.nx-(b[0]-a[0])*e.nz,[l,r]=n>0?[b,a]:[a,b]
  const h=top-bottom,w=e.n
  pen.face([l,r,[r[0],top,r[2]],[l[0],top,l[2]]],q.color,q.name,3.4,[.55,.55,1,1],[[0,0],[w/3.4,0],[w/3.4,h/3.4],[0,h/3.4]])
  if(parapet&&far<40){
   pen.face([[r[0],q.top,r[2]],[l[0],q.top,l[2]],[l[0],top,l[2]],[r[0],top,r[2]]],0x999588)
   const ix=-e.nx*.16,iz=-e.nz*.16
   pen.face([[l[0],top,l[2]],[r[0],top,r[2]],[r[0]+ix,top,r[2]+iz],[l[0]+ix,top,l[2]+iz]],0xb5b1a5,'',3,null,null,up)
  }
  if(e.n>2.4)facade(pens,q,e)
 }
 if(!flatRoof.has(q.id))flatRoof.set(q.id,T.ShapeUtils.triangulateShape(q.ring.map(([x,z])=>new T.Vector2(x,-z)),[]))
 const {box}=q
 if(q.gable){
  const long=box.w>=box.h,a=(long?box.w:box.h)+.35,b=(long?box.h:box.w)+.45,rise=Math.min(2.1,b*.52)
  pen.at(box.x,q.top,box.z,long?box.yaw:box.yaw+Math.PI/2)
  const tile=[0x35566d,0x8a4b34,0x5d5148,0x3e6459][q.id%4],P=(x,y,z)=>pen.point(x,y,z)
  for(const d of [-1,1]){
   pen.face([P(-a*d,-.18,b*d),P(a*d,-.18,b*d),P(a*d,rise,0),P(-a*d,rise,0)],tile,'roof',2.2)
   const g=[P(a*d,-.18,b*d),P(a*d,-.18,-b*d),P(a*d,rise,0)]
   pen.face([g[0],g[1],g[2],g[2]],q.color,q.name,3.4)
   pen.face([P(a*d,-.18,b*d),P(-a*d,-.18,b*d),P(-a*d,-.05,b*d),P(a*d,-.05,b*d)],0x8d897e)
  }
  pen.box(0x5a5750,0,rise+.03,0,a*2,.13,.24)
  return
 }
 const color=noise(q.id,21)>.3?[0x4b7a5c,0x557a50,0x46705f][q.id%3]:0x8c8a80
 for(const [i,j,k] of flatRoof.get(q.id)){
  const [a,b,d]=[i,j,k].map(n=>[q.ring[n][0],q.top,q.ring[n][1]])
  pen.face([a,b,d,d],color,'stone',4,null,[[a[0]/4,a[2]/4],[b[0]/4,b[2]/4],[d[0]/4,d[2]/4],[d[0]/4,d[2]/4]],up)
  pen.face([a,d,b,b],color,'stone',4,null,[[a[0]/4,a[2]/4],[d[0]/4,d[2]/4],[b[0]/4,b[2]/4],[b[0]/4,b[2]/4]],up)
 }
 if(q.kind===3){
  // 붉은 십자가를 세운 뾰족탑.
  pen.at(box.x,q.top,box.z,box.yaw)
  pen.box(q.color,-box.w*.4,2.6,0,2.4,5.2,2.4,q.name,3.4);pen.tube(0x4d5a58,-box.w*.4,7,0,1.6,.08,3.6,4)
  pen.box(0xc23a2c,-box.w*.4,9.7,0,.14,1.9,.14,'lit');pen.box(0xc23a2c,-box.w*.4,10,0,1.1,.14,.14,'lit')
 }else if(box.w>3&&box.h>3&&q.floors>1&&q.kind!==4&&attic(q)){
  pen.at(box.x,q.top,box.z,box.yaw)
  pen.box(q.color,box.w*.38,1.25,-box.h*.2,2.5,2.5,2.9,q.name,3.4);pen.box(0x8d897e,box.w*.38,2.56,-box.h*.2,2.8,.14,3.2)
  if(noise(q.id,17)>.4&&q.kind!==1)pen.tube([0xd9b43c,0x3f78a0,0xb9b8ae][q.id%3],-box.w*.35,1.02,box.h*.15,.78,.84,1.7,9,'',true)
 }
}

// 벽화를 그릴 담장 토막. 24 m마다 많아야 한 점이고, 벽돌담은 빼고 밋밋한 회색 담에만 그린다.
const mural35=(g,h)=>{const b=Math.floor(g/24),at=b*24+5+noise(b,20)*12;return g>1250&&h<1700&&noise(b,19)>.2&&g<=at&&at<h}
function guard(pen,p,q,kind,face,h0,h1,s,word){
 const [ax,ay,az]=p,[bx,by,bz]=q,n=Math.hypot(bx-ax,bz-az)||1,ox=-(bz-az)/n*face,oz=(bx-ax)/n*face
 const back=v=>k=>[v[0]+ox*k,v[1],v[2]+oz*k],P=back(p),Q=back(q)
 const lid=(y0,y1,w,color,name='')=>{
  const a=P(0),b=Q(0),c=Q(w),d=P(w),v=face>0?[[a,y0],[d,y0],[c,y1],[b,y1]]:[[d,y0],[a,y0],[b,y1],[c,y1]]
  pen.face(v.map(([e,y])=>[e[0],e[1]+y,e[2]]),color,name,3,null,null,up)
 }
 if(kind==='bank'){
  wall(pen,p,q,h0,h1,face,grey,'stone',3.1,.66);lid(h0,h1,.34,0xa8a69b)
  if(Math.round(s/4)%2)for(let k=0;k<1;k++){const m=[(ax+bx)/2-ox*.02,(ay+by)/2,(az+bz)/2-oz*.02];pen.at(m[0],m[1],m[2],Math.atan2(bz-az,bx-ax)+(face>0?0:Math.PI));pen.panel(0x3b3f3c,0,.45,.01,.12,.12)}
 }else if(kind==='yard'){
  const h=1.15+.5*noise(Math.floor(s/12),face)
  wall(pen,p,q,h,h,face,noise(Math.floor(s/12),4)>.5?[1.05,.72,.58]:0xb4b1a4,noise(Math.floor(s/12),4)>.5?'brick':'wall',2.6,.7);lid(h,h,.2,0x9d9a8f)
  wall(pen,Q(.2),P(.2),h,h,face,0x9d9a8f)
  // 고갯길의 밋밋한 담장에 벽화를 드문드문 그린다.
  const piece=Math.floor(s/12)
  if(word&&n>2.6&&noise(piece,4)<=.5){
   const w=Math.min(3.1,n-.5),tall=Math.min(h-.2,w*.586)
   word.at((ax+bx)/2-ox*.03,(ay+by)/2,(az+bz)/2-oz*.03,Math.atan2(bz-az,bx-ax)+(face>0?Math.PI:0));word.panel([1,1,1],0,h/2+.02,0,tall/.586,tall,'',1,muralUV((piece*7+(face>0?0:3))%6))
  }
 }else if(kind==='rail'){
  const u=Math.atan2(bz-az,bx-ax)
  pen.at((ax+bx)/2,(ay+by)/2,(az+bz)/2,u)
  pen.box(steel,0,.42,face*.06,.12,.84,.1)
  for(const [y0,y1,c] of [[.5,.62,0xb9bcb7],[.62,.7,0x7e8583],[.7,.82,0xc4c6c0]])ribbon(pen,p,q,y0,y1,c,'metal')
 }else if(kind==='quay'){
  wall(pen,p,q,.34,.34,face,0xa9a69b,'wall',2.4,.7);lid(.34,.34,.55,0xbab7ab);wall(pen,Q(.55),P(.55),.34,.34,face,0x8d8a80,'wall',2.4,.6)
  wall(pen,back([ax,ay-3.4,az])(.55),back([bx,by-3.4,bz])(.55),3.4,3.4,-face,0x7d7b72,'stone',3)
  if(Math.floor(s/4)%2===0){pen.at((ax+bx)/2+ox*.28,(ay+by)/2+.34,(az+bz)/2+oz*.28,0);pen.tube(0x33393a,0,.22,0,.16,.13,.44,8);pen.tube(0x33393a,0,.48,0,.22,.2,.12,8)}
 }else if(kind==='bridge'){
  wall(pen,p,q,.3,.3,face,0xa9a69b,'wall',2.4,.8);lid(.3,.3,.4,0xbab7ab);wall(pen,Q(.4),P(.4),.3,.3,face,0x99968b,'wall');wall(pen,back([bx,by-2.6,bz])(.4),back([ax,ay-2.6,az])(.4),2.6,2.6,face,0x8a887e,'wall',3,.5)
  const c=back([(ax+bx)/2,(ay+by)/2,(az+bz)/2])(.2),m=Math.max(1,Math.round(n/.36));pen.at(c[0],c[1],c[2],Math.atan2(bz-az,bx-ax))
  for(let i=0;i<m;i++)pen.box(0x5f7f86,(i-(m-1)/2)*n/m,.68,0,.05,.76,.05);pen.box(0x5f7f86,0,1.1,0,n,.09,.14);pen.box(0x4c666c,n/2,.72,0,.14,.95,.18)
 }else if(kind==='post'||kind==='hedge'){
  pen.at((ax+bx)/2,(ay+by)/2,(az+bz)/2,Math.atan2(bz-az,bx-ax))
  if(kind==='hedge'){pen.box(0x8b887c,0,.12,face*.1,n,.24,.2);return}
  pen.tube(0x3e4a4c,-n/2,.48,0,.09,.08,.96,7);pen.box(0x7d8788,0,.8,0,n,.06,.06);pen.box(0x7d8788,0,.46,0,n,.05,.05)
 }else if(kind==='jersey'){
  const h=.88
  wall(pen,p,q,h,h,face,0xb2afa4,'wall',2.4,.75);lid(h,h,.26,0xc2bfb3);wall(pen,Q(.26),P(.26),h,h,face,0x9d9a90,'wall',2.4,.75)
  if(Math.round(s/4)%3===0){pen.at((ax+bx)/2-ox*.02,(ay+by)/2+.74,(az+bz)/2-oz*.02,Math.atan2(bz-az,bx-ax)+(face>0?0:Math.PI));pen.panel(0xe7a63c,0,0,.012,.18,.1)}
 }
}

const cols=[0,.45,1.4,2.8,4.5,6.5,9,11.5,14,16.5,19,21.5,24,26.5,29,32,35,38,42,47,53,60,70,82,98,120,150,185]
const spread=(s,u)=>{
 if(Math.abs(u)<=24)return main35.at(s,u)
 const p=main35.at(s,Math.sign(u)*24),a=main35.at(s-26),b=main35.at(s+26),n=Math.hypot(b.x-a.x,b.z-a.z),r=u-Math.sign(u)*24
 return {x:p.x-(b.z-a.z)/n*r,z:p.z+(b.x-a.x)/n*r}
}
const rowsOf=(a,b)=>{
 const rows=[]
 for(let s=a;s<=b+.01;s+=ROW)rows.push(s)
 if(b-rows.at(-1)>.05)rows.push(b)
 for(const p of portal35)if(p>a&&p<b){for(let i=rows.length-1;i>=0;i--)if(Math.abs(rows[i]-p)<1)rows.splice(i,1);rows.push(...p===P0?[p-.03,p+.45]:[p-.45,p+.03])}
 return rows.sort((p,q)=>p-q)
}
function inside(ring,x,z){
 let n=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [a,b]=ring[i],[c,d]=ring[j]
  if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)n=!n
 }
 return n
}
// 땅 색. 산길은 풀과 흙, 도심은 콘크리트와 자갈이다.
const earth=(x,z,y,out,s)=>{
 const n=noise(Math.floor(x/7),Math.floor(z/7))*.5+noise(Math.floor(x/2.3),Math.floor(z/2.3))*.5
 const f=.78+.34*n
 if(s>bridge[0]-60&&s<bridge[1]+60){const {u}=where35(x,z);if(Math.min(Math.abs(s-stream35.east.s-stream35.east.k*u),Math.abs(s-stream35.west.s-stream35.west.k*u))<9||inStream35(s,u))return [.5*f,.62*f,.74*f]}
 if(s<cross[1]+40)return n>.8?[.42*f,.47*f,.3*f]:[.52*f,.52*f,.48*f]
 if(s>R2.s-20)return out<2||n<.42?[.5*f,.51*f,.46*f]:[.32*f,.47*f,.24*f]
 return out<1?[.5*f,.5*f,.42*f]:n>.74?[.52*f,.56*f,.3*f]:[.27*f,.47*f,.2*f]
}
const sink=(s,f)=>f>-.3?.42:town(s)?.1:.06
function* land(pen,a,b){
 const list=rowsOf(a,b),all=[a-ROW,...list,b+ROW],end=main35.length
 for(const d of [1,-1,0]){
  // 학교 쪽 땅은 school35.js가 한 장으로 깐다.
  if(d===0&&(b<P0||a>P1)||d>0&&a>=from35)continue
  const grid=[],count=d?cols.length:9
  for(const s of all){
   const line=[],pad=s>P0&&s<P1?.6:0,l=left35(clamp(s,0,end))+pad,r=right35(clamp(s,0,end))+pad
   for(let k=0;k<count;k++){
    const u=d>0?r+cols[k]:d<0?-l-cols[k]:-l+(l+r)*k/8,p=spread(s,u)
    let y=d&&k===0&&(s<P0||s>P1)?ground35(p.x,p.z)-(town(s)?.12:.1):terrain35(p.x,p.z)
    const f=field35(p.x,p.z)
    if(d<0&&s<quay[0]+30&&p.z>-945.6&&f<0)y=-1.4
    else if(d&&k>0)y+=f>-.3?-.42:bank35(clamp(s,0,end),d)*(1-ease(cols[k],16,40))-sink(s,f)
    line.push([p.x,y,p.z,-f])
   }
   grid.push(line);if(grid.length%2===0)yield
  }
  const index=[]
  for(let i=0;i<all.length;i++)for(let k=0;k<count;k++){
   if(i===0||i===all.length-1){index.push(-1);continue}
   const [x,y,z,f]=grid[i][k],p=grid[i][Math.max(0,k-1)],q=grid[i][Math.min(count-1,k+1)],m=grid[i-1][k],n=grid[i+1][k]
   const ax=q[0]-p[0],ay=q[1]-p[1],az=q[2]-p[2],bx=n[0]-m[0],by=n[1]-m[1],bz=n[2]-m[2]
   let nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx
   if(ny<0){nx=-nx;ny=-ny;nz=-nz}
   const l=Math.hypot(nx,ny,nz)||1
   index.push(pen.vertex(x,y,z,nx/l,ny/l,nz/l,x/4,(z+y*1.3)/4,earth(x,z,y,f,all[i]),1,slotDirt()))
  }
  for(let i=1;i<all.length-2;i++){
   if(d===0&&(all[i]<P0||all[i+1]>P1))continue
   for(let k=0;k<count-1;k++){
    const p=index[i*count+k],q=index[i*count+k+1],n=index[(i+1)*count+k+1],m=index[(i+1)*count+k]
    if(d>=0){pen.triangle(p,q,n);pen.triangle(p,n,m)}else{pen.triangle(p,n,q);pen.triangle(p,m,n)}
   }
  }
  yield
 }
}
let dirt
const slotDirt=()=>{
 if(dirt===undefined){const p=new Pen35(8);p.panel(0,0,0,0,1,1,'dirt');dirt=p.tile[0]}
 return dirt
}

// 터널 단면. 벽에서 천장까지 안쪽을 향한 점들이다.
const arch=[]
for(const y of [0,1.05,2.9])arch.push([-tube35.half,y])
for(const u of [-4.7,-4.35,-3.6,-2.5,-1.25,0,1.25,2.5,3.6,4.35,4.7])arch.push([u,vault35(u)])
for(const y of [2.9,1.05,0])arch.push([tube35.half,y])
export const lamps35=[]
for(let s=P0+7,i=0;s<P1-4;s+=12,i++)for(const d of [-1,1]){
 const u=d*2.9,p=at35(s,u),y=ground35(p.x,p.z)+vault35(u)-.32
 lamps35.push({s,u,x:p.x,y,z:p.z,on:(i+(d>0?0:2))%4===0,yaw:p.yaw})
}
const glow=s=>{let n=0;for(const q of lamps35)if(q.on)n+=Math.exp(-(((q.s-s)/6.2)**2));return Math.min(1,n)}
function tunnel(pen,a,b){
 a=Math.max(a,P0);b=Math.min(b,P1)
 for(const [s,e] of span(a,b,3)){
  const p=main35.at(s),q=main35.at(e),y0=ground35(p.x,p.z),y1=ground35(q.x,q.z),k0=glow(s),k1=glow(e)
  const at=(o,y,[u,h])=>[o.x+Math.sin(o.yaw+Math.PI/2)*u,y+h,o.z-Math.cos(o.yaw+Math.PI/2)*u]
  // 이음매가 벌어지지 않도록 단면은 중심선의 옆 방향을 그대로 쓴다.
  const A=v=>{const n=main35.at(s,v[0]);return [n.x,y0+v[1],n.z]},B=v=>{const n=main35.at(e,v[0]);return [n.x,y1+v[1],n.z]}
  for(let i=1;i<arch.length;i++){
   const u=arch[i-1],v=arch[i],low=Math.max(u[1],v[1])
   const color=low<=1.05?[.34,.36,.35]:low<=2.9?[.72,.7,.62]:[.4,.39,.37]
   const tone=low>2.9?.62:1,w0=.55+.6*k0,w1=.55+.6*k1,name='wall'
   pen.face([A(u),B(u),B(v),A(v)],color,name,2.4,[w0*tone,w1*tone,w1*tone,w0*tone])
  }
  for(const d of [-1,1]){
   strip(pen,main,s,e,d>0?3.86:-4.7,d>0?4.7:-3.86,.012,0x7f7d74,'wall',2.4)
   const w=main35.at(s,d*4.66),v=main35.at(e,d*4.66),P=[w.x,y0,w.z],Q=[v.x,y1,v.z]
   ribbon(pen,P,Q,2.86,2.98,0x3d7a86);ribbon(pen,P,Q,1.02,1.1,0xc79a3c)
  }
 }
 for(const q of lamps35)if(q.s>=a&&q.s<b){
  pen.at(q.x,q.y,q.z,q.yaw)
  pen.box(0x5b5e5b,0,.09,0,.42,.16,1.5);pen.box(q.on?0xffb25a:0x54524a,0,-.02,0,.32,.08,1.34,q.on?'lit':'',3,true)
 }
 for(let s=P0+23,i=0;s<P1-10;s+=46,i++)if(s>=a&&s<b)for(const d of [-1,1]){
  const p=at35(s,d*4.62);pen.at(p.x,ground35(p.x,p.z),p.z,p.yaw+(d>0?-Math.PI/2:Math.PI/2))
  pen.box(0xa62f22,0,1.05,.06,.86,1.2,.14);pen.panel(0xd9d2c0,0,1.32,.14,.5,.24);pen.panel(0xe8e4d4,0,.82,.14,.22,.22)
  pen.box(0x3b4345,1.5,1.32,.05,.4,.62,.12)
 }
 for(const s of [P0+48,P0+142])if(s>=a&&s<b)for(const u of [-1.3,1.3]){
  const p=at35(s,u),y=ground35(p.x,p.z)+5.35
  pen.at(p.x,y,p.z,p.yaw)
  for(let j=0;j<8;j++){
   const t=j*Math.PI/4,t2=t+Math.PI/4,P=(k,r,z)=>pen.point(Math.cos(k)*r,Math.sin(k)*r,z)
   pen.face([P(t,.48,1.5),P(t,.48,-1.5),P(t2,.48,-1.5),P(t2,.48,1.5)],0x7f8885,'metal',2)
   for(const z of [-1.5,1.5]){const v=[P(t,.48,z),P(t2,.48,z),P(0,0,z*.8),P(0,0,z*.8)];pen.face(z>0?v:[v[1],v[0],v[2],v[3]],0x1c2022)}
  }
  pen.box(steel,0,.62,0,.12,.4,2)
 }
 for(const s of [...span(a,b,6)].map(v=>v[0])){
  const n=Math.min(b,s+6);for(const d of [-1,1]){const y=vault35(4.2)-.25,p=put(main,s,d*4.2,y),q=put(main,n,d*4.2,y);ribbon(pen,p,q,0,.16,0x454a49)}
 }
}
// 입구 옹벽. 아치 바깥을 잇고 위쪽 산비탈을 받친다.
function headwall(pen,frame,s,face,closed=false){
 const o=frame.at(s,0),y=ground35(o.x,o.z),half=11,P=(u,h,k=0)=>{const p=frame.at(s+k*face,u);return [p.x,y+h,p.z]}
 const roof=u=>{const p=frame.at(s-face*1.2,u);return clamp(terrain35(p.x,p.z)-y+.35,8.9,10.4)}
 // 바깥에서 볼 때 오른쪽이 되는 방향. face가 -1이면 동쪽 입구다.
 const quad=(a,b,c,d,color,name,low)=>pen.face(face<0?[a,b,c,d]:[b,a,d,c],color,name,3.2,low)
 const list=[[-half,0],...arch,[half,0]]
 for(let i=1;i<list.length;i++){
  const [u,h]=list[i-1],[v,g]=list[i]
  if(Math.abs(v-u)<.01)continue
  quad(P(u,h),P(v,g),P(v,roof(v)),P(u,roof(u)),concrete,'wall',[.8,.8,1,1])
 }
 for(let i=1;i<arch.length;i++){
  const u=arch[i-1],v=arch[i],g=([a,b])=>[a*1.09,b<.01?0:b*1.05]
  quad(P(...u,.16),P(...v,.16),P(...g(v),.16),P(...g(u),.16),0x6f7472,'wall')
  pen.face(face<0?[P(...v,.16),P(...u,.16),P(...u,-1),P(...v,-1)]:[P(...u,.16),P(...v,.16),P(...v,-1),P(...u,-1)],0x7a7b74,'wall')
 }
 for(let u=-half;u<half-.1;u+=2){
  const v=u+2,a=roof(u),b=roof(v)
  quad(P(u,a,.22),P(v,b,.22),P(v,b+.42,.22),P(u,a+.42,.22),concrete,'wall')
  pen.face(face<0?[P(u,a+.42,.22),P(v,b+.42,.22),P(v,b+.42,-.5),P(u,a+.42,-.5)]:[P(v,b+.42,.22),P(u,a+.42,.22),P(u,a+.42,-.5),P(v,b+.42,-.5)],concrete,'wall',3,null,null,up)
 }
 for(const d of [-1,1])for(let k=0;k<6;k++){
  const u=d*(half+k*2.4),v=u+d*2.4
  // 날개벽은 바깥으로 갈수록 낮아지고 그 위로는 깎인 비탈이 드러난다.
  const top=w=>{const p=frame.at(s-face*1.4,w),q=frame.at(s+face*.2,w);return [ground35(q.x,q.z)-y-.5,Math.min(10.4-(Math.abs(w)-half)*.45,Math.max(terrain35(p.x,p.z),terrain35(q.x,q.z)-.2)-y+.4)]}
  const [b0,t0]=top(u),[b1,t1]=top(v)
  if(t0-b0<.9&&t1-b1<.9)break
  if(d>0)quad(P(u,b0),P(v,b1),P(v,t1),P(u,t0),concrete,'wall',[.75,.75,1,1])
  else quad(P(v,b1),P(u,b0),P(u,t0),P(v,t1),concrete,'wall',[.75,.75,1,1])
 }
 if(closed)for(let i=1;i<arch.length;i++){
  const c=P(0,0,.05)
  quad(P(...arch[i],.05),P(...arch[i-1],.05),c,c,0x15191a,'')
 }

}


// 교차로와 로터리에서는 차선을 지우고, 큰 교차로 앞뒤에 횡단보도를 둔다.
const quietList=[...rotary35.map(q=>[q.s-q.outer-4,q.s+q.outer+4]),...cuts35.flat().filter(q=>q.half>=4.5).map(q=>[q.s-q.w-1.4,q.s+q.w+1.4])]
const quiet=(a,b)=>quietList.some(([l,r])=>b>l&&a<r)
const zebras=[]
for(const s of [...cuts35.flat().filter(q=>q.half>=4.5).flatMap(q=>[q.s-q.w-3.4,q.s+q.w+3.4]),...rotary35.flatMap(q=>[q.s-q.outer-7,q.s+q.outer+7]),quay[0]+3,gate-17,gate-226].sort((a,b)=>a-b))
 if(!zebras.some(v=>Math.abs(v-s)<17)&&!quiet(s-1.4,s+1.4)&&s<gate-6&&(s<P0-40||s>merge35+40))zebras.push(s)
const nearZebra=(a,b)=>zebras.some(v=>b>v-3.4&&a<v+3.4)

// 그 자리에서 바깥으로 곧장 나가면 건물에 닿는가. 옆에 선 건물은 틈을 막아 주지 못한다.
function backed(x,z,X,Z,far=1.3){
 const n=Math.hypot(X-x,Z-z)||1
 for(let t=0;t<=far;t+=.2)if(footprint35(x+(X-x)/n*t,z+(Z-z)/n*t)<.1)return true
 return false
}
// 로터리 둘레는 길과 샛길이 비스듬히 만나 가장자리 선이 접힌다.
// 이 안에서는 걸을 수 있는 땅의 테두리를 직접 따라가며 담을 세운다.
const RIM=9,ringed=(x,z,k=0)=>rotary35.some(r=>Math.hypot(x-r.x,z-r.z)<r.outer+RIM+k)
function outline(q){
 const R=q.outer+RIM,n=Math.ceil(R)+1,w=n*2+1,f=[],next=new Map(),list=[]
 for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++)f.push(field35(q.x+i,q.z+j))
 // 1 m 칸마다 열린 쪽을 왼쪽에 두고 지나는 선을 찾아 잇는다.
 const at=(i,j)=>f[(j+n)*w+i+n]
 // 열린 점과 막힌 점 사이를 반씩 좁혀 경계를 찾는다. 길이 갈리는 곳에서는 폭이 갑자기 바뀐다.
 const cut=(a,b)=>{
  const k=Math.min(a[0],b[0])+'/'+Math.min(a[1],b[1])+(a[1]===b[1]?'x':'z');if(at(...a)<=0)[a,b]=[b,a]
  let lo=0,hi=1;for(let i=0;i<5;i++){const t=(lo+hi)/2;if(field35(q.x+a[0]+(b[0]-a[0])*t,q.z+a[1]+(b[1]-a[1])*t)>0)lo=t;else hi=t}
  const t=(lo+hi)/2;return [k,[q.x+a[0]+(b[0]-a[0])*t,q.z+a[1]+(b[1]-a[1])*t]]
 }
 for(let j=-n;j<n;j++)for(let i=-n;i<n;i++){
  const c=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]],open=c.map(p=>at(...p)>0),enter=[],leave=[]
  for(let k=0;k<4;k++){const o=(k+1)%4;if(open[k]&&!open[o])leave.push(cut(c[k],c[o]));else if(!open[k]&&open[o])enter.push(cut(c[k],c[o]))}
  enter.forEach((e,k)=>next.set(e[0],{p:e[1],to:leave[k]}))
 }
 const starts=new Set(next.keys());for(const v of next.values())starts.delete(v.to[0])
 const ends=alleys35.map(o=>({o,p:o.road.at(o.to,0)}))
 while(next.size){
  let k=[...starts].find(k=>next.has(k))??next.keys().next().value;const line=[]
  while(next.has(k)){const v=next.get(k);next.delete(k);if(!line.length)line.push(v.p);line.push(v.to[1]);k=v.to[0]}
  // 선을 반 미터 간격으로 고르고 토막마다 무엇이 막는지 정한다.
  const dots=[line[0]];let left=.5
  for(let i=1;i<line.length;i++){
   let [a,b]=line[i-1];const [c,e]=line[i];let m=Math.hypot(c-a,e-b)
   while(m>=left){a+=(c-a)/m*left;b+=(e-b)/m*left;dots.push([a,b]);m-=left;left=.5}
   left-=m
  }
  dots.push(line.at(-1))
  const part=[]
  for(let i=1;i<dots.length;i++){
   const [a,b]=dots[i-1],[c,e]=dots[i],m=Math.hypot(c-a,e-b)||1,x=(a+c)/2,z=(b+e)/2,ox=(b-e)/m,oz=(c-a)/m;let kind='rail'
   if(!ringed(x,z)||Math.hypot(x-q.x,z-q.z)<q.road-2||ends.some(({o,p})=>Math.hypot(x-p.x,z-p.z)<o.half+1&&Math.abs(Math.sin(p.yaw)*(x-p.x)-Math.cos(p.yaw)*(z-p.z))<.7))kind=''
   else if(backed(x,z,x+ox,z+oz))kind='face'
   else for(let t=1.5;t<9;t+=.5)if(footprint35(x+ox*t,z+oz*t)<.1){kind='yard';break}
   part.push(kind)
  }
  // 몇 걸음마다 담과 방호책이 번갈아 나오지 않게 짧은 토막은 담으로 맞춘다.
  for(let i=0;i<part.length;){let j=i;while(j<part.length&&part[j]===part[i])j++;if(part[i]==='rail'&&j-i<12)part.fill('yard',i,j);i=j}
  for(let i=0;i<part.length;){
   const kind=part[i];let j=i+1
   const turn=k=>Math.atan2(dots[k+1][1]-dots[k][1],dots[k+1][0]-dots[k][0])
   while(j<part.length&&part[j]===kind&&j-i<5&&Math.abs(Math.sin(turn(j)-turn(i)))<.16)j++
   if(kind&&kind!=='face'){const [x,z]=dots[i+(j-i>>1)];list.push({a:dots[i],b:dots[j],face:1,kind,s:where35(x,z).s})}
   i=j
  }
 }
 return list
}
// 길 가장자리가 무엇으로 막혀 있는지 고른다: 건물, 담장, 옹벽, 방호책, 물가, 갈림길 입구.
function edgeKind(s,d){
 const e=d>0?right35(s):left35(s),p=at35(s,d*(e+.45))
 if(field35(p.x,p.z)>.02||ringed(p.x,p.z))return ''
 if(s>bridge[0]-1&&s<bridge[1]+1)return 'bridge'
 if(d<0&&s>quay[0]&&shore35(s)>0)return 'quay'
 const q=at35(s,d*e)
 if(footprint35(q.x,q.z)<1.25&&backed(q.x,q.z,p.x,p.z))return 'face'
 if(bank35(s,d)>.3)return 'bank'
 const n=open(s,d)
 if(town(s))return n<9?'yard':s>R2.s&&s<bend?'hedge':'rail'
 return n<15?'yard':'rail'
}
// 광장과 로터리, 갈림길의 가장자리. 바깥쪽이 막힌 자리에만 담을 세운다.
const rims=new Map()
function rim(q){
 if(rims.has(q))return rims.get(q)
 if(q.island){const list=outline(q);rims.set(q,list);return list}
 const line=[],list=[]
 if(q.kind==='plaza')for(const [x,z] of [[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]])line.push([q.x+x*q.w,q.z+z*q.h])
 else for(const d of [-1,1]){
  const pts=[]
  for(let t=0;t<q.to-.1;t+=1.5)pts.push(t);pts.push(q.to)
  const row=pts.map(t=>{const p=q.road.at(t,d*q.half);return [p.x,p.z]});line.push(...(d>0?row:row.reverse()),null)
 }
 for(let i=1;i<line.length;i++){
  if(!line[i]||!line[i-1])continue
  // 반 미터마다 살펴 바깥쪽이 막힌 토막만 2 m 남짓씩 이어 붙인다.
  const [a,b]=line[i-1],[c,e]=line[i],n=Math.hypot(c-a,e-b),m=Math.max(1,Math.round(n/.5)),ox=(e-b)/n*.4,oz=-(c-a)/n*.4;let last=null,k=0
  for(let j=0;j<m;j++){
   const x=a+(c-a)*j/m,z=b+(e-b)*j/m,X=a+(c-a)*(j+1)/m,Z=b+(e-b)*(j+1)/m,mx=(x+X)/2,mz=(z+Z)/2
   const f=field35(mx+ox,mz+oz),g=field35(mx-ox,mz-oz),face=g>f?-1:1
   if(Math.max(f,g)<.02||Math.min(f,g)>.02||footprint35(mx,mz)<.9&&backed(mx,mz,mx-ox*face,mz-oz*face)||ringed(mx,mz)){last=null;continue}
   if(last&&last.face===face&&k<5){last.b=[X,Z];k++;continue}
   list.push(last={a:[x,z],b:[X,Z],face,s:where35(mx,mz).s});k=1
  }
 }
 rims.set(q,list);return list
}
const stubs=alleys35.map(q=>{const p=q.road.at(Math.min(3,q.road.length*.5),0);return {q,s:where35(p.x,p.z).s}}),stubAt=new Map()
for(const v of stubs){const k=Math.floor(v.s/TILE);if(!stubAt.has(k))stubAt.set(k,[]);stubAt.get(k).push(v)}
const lot=(k,list,at)=>{const m=new Map();for(const v of list){const i=Math.floor(at(v)/TILE);if(!m.has(i))m.set(i,[]);m.get(i).push(v)}return m}
const poleAt=lot(0,poles35.map((p,i)=>({...p,i})),p=>p.s),blockAt=lot(0,blocks35.filter(q=>!['pole','tree','supply','hut','hutseat','garden43'].includes(q.kind)),q=>clamp(where35(q.x,q.z).s,begin35,finish35)),postAt=lot(0,posts,p=>p.s)
const nextPole=new Map();{const last={};for(let i=poles35.length-1;i>=0;i--){const p=poles35[i];if(p.kind!=='pole')continue;nextPole.set(i,last[p.side]);last[p.side]=p}}

function lamp(pen,p,y){
 pen.at(p.x,y,p.z,p.yaw)
 pen.tube(0x7f8986,0,3.7,0,.1,.055,7.4,6,'',false);pen.box(0x767f7d,-p.side*.85,7.38,0,1.8,.08,.08);pen.box(0x3d4545,-p.side*1.8,7.36,0,.8,.12,.28);pen.box(0xd8d4bd,-p.side*1.8,7.29,0,.6,.03,.2,'',3,true)
}
function boat(pen,x,y,z,yaw,seed){
 pen.at(x,y,z,yaw)
 const c=[0xd8d6cb,0x2f5f74,0xb9c4c1,0x7d3f33][seed%4],P=(a,b,d)=>pen.point(a,b,d),l=4.2,w=1.35,h=.85
 for(const d of [-1,1]){
  const v=[[-l,w*.8],[l*.45,w],[l,0]]
  for(let i=1;i<3;i++){const [a,b]=v[i-1],[e,f]=v[i],q=[P(a,-.3,d*b*.8),P(e,-.3,d*f*.8),P(e,h+(i===2?.35:0),d*f),P(a,h,d*b)];pen.face(d>0?q:[q[1],q[0],q[3],q[2]],c,'',3,[.6,.6,1,1])}
 }
 pen.face([P(-l,h-.12,w*.8),P(l*.45,h-.12,w),P(l,h+.2,0),P(-l,h-.12,0)],0x8a7a5f,'wood',2,null,null,up);pen.face([P(-l,h-.12,0),P(l,h+.2,0),P(l*.45,h-.12,-w),P(-l,h-.12,-w*.8)],0x8a7a5f,'wood',2,null,null,up)
 pen.face([P(-l,-.3,-w*.64),P(-l,-.3,w*.64),P(-l,h,w*.8),P(-l,h,-w*.8)],c)
 pen.box(0xe2dfd2,-1.2,h+.75,0,1.9,1.5,1.7);pen.box(0x2b3a40,-1.2,h+1.05,0,1.94,.5,1.74);pen.box(0x456b74,-1.2,h+1.56,0,2.2,.12,2);pen.tube(steel,.4,h+1.6,0,.04,.03,3.2,5)
}

// 직각으로 꺾이는 두 모퉁이는 안쪽 한 점에서 부챗살로 나눠 그린다. 옆으로
// 잰 폭을 그대로 이으면 안쪽은 겹치고 바깥쪽은 비기 때문이다.
const corners=[[turn-10,turn+14],[bend-19,bend+21]]
const turning=s=>corners.some(([a,b])=>s>a&&s<b)
// 어린이 보호구역. 정문 앞 차도는 붉게 포장했다.
const zone35=[gate-34,gate+26]
const breaks=[...zone35,...cuts35.flat().filter(q=>q.flat).flatMap(q=>[q.s-q.w,q.s+q.w]),...places35.cross,rotary35[1].s-16,fork35,merge35,P0,P1,...corners.flat()].sort((a,b)=>a-b)
const lip=(v,d)=>cuts35[d>0?0:1].some(q=>q.flat&&Math.abs(Math.abs(v-q.s)-q.w)<.01)
// 폭이 고르게 이어지는 곳은 길게, 갑자기 바뀌는 곳은 1m씩 나눈다.
function* pieces(a,b){
 for(const [s,e] of span(a,b,ROW)){
  const at=[s,...breaks.filter(v=>v>s+.01&&v<e-.01),e]
  for(let i=1;i<at.length;i++){
   const x=at[i-1],y=at[i];if(turning((x+y)/2))continue
   const rough=[v=>asphalt35(v,1),v=>asphalt35(v,-1),right35,left35].some(f=>[.25,.5,.75].some(t=>Math.abs(f(x+(y-x)*t)-f(x+.02)*(1-t)-f(y-.02)*t)>.07))
   if(rough)yield* span(x,y,1);else yield [x,y] // 폭 표가 1m 간격이라 정수에서 끊으면 꼭 맞는다.
  }
 }
}
function* corner(pens,[sa,sb]){
 const {solid,road}=pens,A=at35(sa,0),B=at35(sb,0),A1=at35(sa,1),B1=at35(sb,1),ax=A1.x-A.x,az=A1.z-A.z,bx=B1.x-B.x,bz=B1.z-B.z
 const t=((B.x-A.x)*bz-(B.z-A.z)*bx)/(ax*bz-az*bx),cx=A.x+ax*t,cz=A.z+az*t,from=Math.atan2(-az,-ax)
 let sweep=Math.atan2(-bz,-bx)-from;sweep=Math.atan2(Math.sin(sweep),Math.cos(sweep))
 const n=Math.ceil(Math.abs(sweep)/.04),rays=[]
 for(let i=0;i<=n;i++){
  const c=Math.cos(from+sweep*i/n),q=Math.sin(from+sweep*i/n),line=[]
  for(let r=0;r<t+20;r+=.4)line.push({r,...where35(cx+c*r,cz+q*r)})
  // 바깥으로 나가며 옆 거리가 정해진 폭과 같아지는 곳.
  const cross=width=>{for(let j=line.length-1;j>0;j--){const p=line[j-1],o=line[j],f=p.u-width(p.s),g=o.u-width(o.s);if(f>=0&&g<0)return p.r+.4*f/(f-g)}return 0}
  rays.push({at:(r,dy=0)=>{const x=cx+c*r,z=cz+q*r;return [x,ground35(x,z)+dy,z]},cross});if(i%2)yield
 }
 const band=(pen,left,right,dy,color,name,scale=3,skip)=>{
  for(let i=1;i<=n;i++){
   const [p,q]=[rays[i-1],rays[i]],a=p.cross(left),b=p.cross(right),d=q.cross(right),e=q.cross(left)
   if(skip?.(p.at((a+b)/2),q.at((d+e)/2)))continue
   const v=[p.at(a,dy),p.at(b,dy),q.at(d,dy),q.at(e,dy)];pen.face(v,color,name,scale,null,v.map(o=>[o[0]/scale,o[2]/scale]),up)
  }
 }
 const out=d=>v=>d*(d>0?right35(v):left35(v)),lane=(d,k=0)=>v=>d*(asphalt35(v,d)+k)
 band(road,lane(-1),lane(1),0,0xffffff,'');yield
 for(const f of [-.13,.13])band(solid,()=>f-.05,()=>f+.05,.014,yellow,'')
 for(const d of [1,-1]){
  const side=(a,b)=>d>0?[a,b]:[b,a],cut=(p,q)=>{const x=(p[0]+q[0])/2,z=(p[2]+q[2])/2,w=where35(x,z);return !!cut35(w.s,w.u)}
  band(solid,...side(lane(d,-.36),lane(d,-.24)),.014,0xbdbbae,'')
  band(solid,...side(lane(d,.12),out(d)),kerb35,pave,'stone',1.7,cut)
  band(road,...side(lane(d,-.1),out(d)),-.03,0xffffff,'',3,(p,q)=>!cut(p,q))
  band(solid,...side(lane(d),lane(d,.12)),kerb35+.004,0xc3c0b4,'',3,cut);yield
  for(let i=1;i<=n;i++){
   const [p,q]=[rays[i-1],rays[i]],a=p.cross(lane(d)),b=q.cross(lane(d)),e=p.cross(out(d)),f=q.cross(out(d))
   if(!cut(p.at(a-d*.4),q.at(b-d*.4)))wall(solid,p.at(a),q.at(b),kerb35,kerb35,d,0xa9a79d,'',1.5,.85)
   const o=p.at((e+f)/2-d*.45),g=q.at((e+f)/2-d*.45),x=(o[0]+g[0])/2,z=(o[2]+g[2])/2,w=where35(x,z)
   if(field35(x,z)>.02)continue
   const m=p.at((e+f)/2),t=q.at((e+f)/2);if(footprint35(x,z)<1.1&&backed((m[0]+t[0])/2,(m[2]+t[2])/2,x,z))continue
   guard(solid,p.at(e),q.at(f),open(w.s,d)<9?'yard':'rail',d,0,0,w.s)
  }
  yield
 }
}
function* build(k,pens,high){
 const {solid,glass,road,leaf,sign}=pens,length=main35.length
 const a=Math.max(4,k*TILE),b=Math.min(length-6,(k+1)*TILE)
 yield* land(solid,a,b)
 // 차도. 두 방향이 나란한 곳은 한 장으로 잇는다.
 for(const zone of corners)if(zone[0]>=a&&zone[0]<b)yield* corner(pens,zone)
 for(const [s,e] of pieces(a,b)){
  yield
  // 경계에서 값이 갑자기 바뀌므로 끝점은 조각 안쪽에서 잰다.
  const width=(v,d)=>{const n=asphalt35(Math.min(e-.002,Math.max(s+.002,v)),d),o=asphalt35(v,d);return Math.abs(n-o)>.05?n:o}
  if((s+e)/2>zone35[0]&&(s+e)/2<zone35[1])strip(solid,main,s,e,v=>-width(v,-1),v=>width(v,1),0,[.33,.105,.088],'wall',3)
  else strip(road,main,s,e,v=>-width(v,-1),v=>width(v,1),0,0xffffff,'',3,1,true)
  if(s<P0-.01||e>P1+.01)sidewalk(s,e)
 }
 // 샛길이 만나는 자리는 보도 폭만큼 길바닥을 먼저 깔아 틈을 없앤다.
 for(const [i,d] of [[0,1],[1,-1]])for(const q of cuts35[i])if(!q.flat&&q.s>=a&&q.s<b&&!turning(q.s)){
  const v0=asphalt35(q.s,d)-.3,v1=(d>0?right35:left35)(q.s)+.3
  for(let j=0;j<4;j++){
   const P=(t,w)=>{const v=v0+(v1-v0)*t/4;return put(main,q.s+q.k*d*v+w*q.w,d*v,-.03)},v=d>0?[P(j,-1),P(j+1,-1),P(j+1,1),P(j,1)]:[P(j+1,-1),P(j,-1),P(j,1),P(j+1,1)]
   road.face(v,0xffffff,'',3,null,v.map(p=>[p[0]/3,p[2]/3]),up)
  }
 }
 // 보도. 넓은 갈림길 앞에서는 턱을 끊고, 광장과 로터리에서는 바닥을 고르게 잇는다.
 function sidewalk(s,e){
  const mid=(s+e)/2
  for(const d of [1,-1]){
   const keep=split35(mid),wedge=d<0&&!keep&&(mid>fork35&&mid<P0||mid>P1&&mid<merge35)
   if(wedge){strip(solid,main,s,e,v=>-Math.max(3.86,Math.min(left35(v),gap35At(v)-3.88)),-3.86,.004,cement,'stone',2.4);continue}
   const edge=v=>d>0?right35(v):left35(v),start=v=>d<0&&keep?gap35At(v)+3.98:Math.max(asphalt35(v,d)+.12,0)
   if(edge(mid)-start(mid)<.03)continue
   const cuts=cuts35[d>0?0:1].filter(q=>Math.abs(q.s-mid)<q.w+Math.abs(q.k)*20+4),flat=cuts.find(q=>q.flat&&Math.abs(mid-q.s)<q.w)
   if(flat){
    // 로터리와 광장 안쪽은 따로 깔린다.
    const far=d<0&&mid>quay[0]-26,round=rotary35.find(q=>Math.abs(q.s-mid)<q.outer+8)
    for(const [x,y] of span(s,e,2)){
     const l=d>0?v=>asphalt35(v,1):v=>-edge(v),r=d>0?edge:v=>-asphalt35(v,-1),n=round||plazas35.length&&mid<quay[0]+40&&!far?Math.max(1,Math.ceil((r(mid)-l(mid))/2)):1
     for(let j=0;j<n;j++){
      const at=t=>v=>l(v)+(r(v)-l(v))*t,L=at(j/n),R=at((j+1)/n),box=[[x,L],[x,R],[y,L],[y,R]].map(([v,f])=>at35(v,f(v)))
      if(round&&box.every(p=>Math.hypot(p.x-round.x,p.z-round.z)<round.outer-.05)||plazas35.some(q=>box.every(p=>Math.abs(p.x-q.x)<q.w-.05&&Math.abs(p.z-q.z)<q.h-.05)))continue
      strip(far?road:solid,main,x,y,L,R,-.02,far?0xffffff:pave,far?'':'stone',far?3:1.9,1,far)
     }
    }
    continue
   }
   const open=cuts.filter(q=>!q.flat).sort((x,y)=>x.s-y.s),tone=(Math.floor(mid/16)+d)%3?pave:[1.02,.8,.62]
   const inner=start(mid),outer=edge(mid),lines=[q=>q.s+q.k*d*inner,q=>q.s+q.k*d*outer]
   let parts=[[[s,s],[e,e]]]
   for(const q of open){
    const lo=lines.map(f=>f(q)-q.w),hi=lines.map(f=>f(q)+q.w),next=[]
    for(const [p,r] of parts){
     const left=[p,r.map((v,i)=>Math.min(v,lo[i]))],right=[p.map((v,i)=>Math.max(v,hi[i])),r]
     for(const c of [left,right])if(c[1][0]-c[0][0]>.03||c[1][1]-c[0][1]>.03)next.push([c[0].map((v,i)=>Math.min(v,c[1][i])),c[1]])
    }
    parts=next
   }
   for(const [p,r] of parts){
    const at=(v,i,dy)=>put(main,v,d*(i?edge(v):start(v)),dy),pts=[at(p[0],0,kerb35),at(p[1],1,kerb35),at(r[1],1,kerb35),at(r[0],0,kerb35)],uv=[[start(p[0])/1.7,p[0]/1.7],[edge(p[1])/1.7,p[1]/1.7],[edge(r[1])/1.7,r[1]/1.7],[start(r[0])/1.7,r[0]/1.7]]
    solid.face(d>0?pts:[pts[1],pts[0],pts[3],pts[2]],tone,'stone',1.7,null,d>0?uv:[uv[1],uv[0],uv[3],uv[2]],up)
    const [x,y]=[p[0],r[0]]
    if(y-x>.05){
     // 연석 앞면과 윗면, 노란 점자 블록.
     const k0=start(x)-.12,k1=start(y)-.12
     wall(solid,put(main,x,d*k0),put(main,y,d*k1),kerb35,kerb35,d,0xa9a79d,'',1.5,.85)
     strip(solid,main,x,y,v=>d>0?start(v)-.12:-start(v),v=>d>0?start(v):-start(v)+.12,kerb35+.004,0xc3c0b4)
     if(edge(mid)-start(mid)>1.7)strip(solid,main,x,y,v=>d>0?start(v)+.95:-start(v)-1.25,v=>d>0?start(v)+1.25:-start(v)-.95,kerb35+.008,0xc9a23c)
    }
    if(p[0]>s+.05||p[1]>s+.05||lip(s,d))wall(solid,put(main,p[0],d*start(p[0])),put(main,p[1],d*edge(p[1])),kerb35,kerb35,-d,0xa9a79d,'',1.5,.85)
    if(r[0]<e-.05||r[1]<e-.05||lip(e,d))wall(solid,put(main,r[0],d*start(r[0])),put(main,r[1],d*edge(r[1])),kerb35,kerb35,d,0xa9a79d,'',1.5,.85)
   }
  }
 }
 yield
 yield* markings(solid,a,b)
 // 가장자리 시설. 반 미터마다 살펴 같은 것끼리 이어 세운다.
 for(const [s,e] of pieces(a,b)){
  yield
  const mid=(s+e)/2
  if(mid>P0-.5&&mid<P1+.5||s>finish35)continue
  for(const d of [1,-1]){
   const u=v=>d*(d>0?right35(v):left35(v)),wedge=d<0&&(mid>fork35+4&&mid<P0||mid>P1&&mid<merge35-4)
   if(d<0&&(mid>fork35-1&&mid<=fork35+4||mid>=merge35-4&&mid<merge35+1))continue
   if(wedge){guard(solid,put(main,s,u(s)),put(main,e,u(e)),'jersey',d,0,0,s);continue}
   // 조각 길이가 반 미터로 떨어지지 않아도 마지막 토막까지 세운다.
   const n=Math.max(1,Math.ceil((e-s)/.5-.02)),kindAt=j=>edgeKind(Math.min(s+j*.5+.25,(s+j*.5+e)/2),d)
   let from=s,kind=kindAt(0),last=null
   for(let j=1;j<=n;j++){
    const v=j<n?s+j*.5:e,next=j<n?kindAt(j):null
    if(next===kind)continue
    if(kind&&kind!=='face'){
     // 건물과 맞닿는 쪽은 살짝 겹쳐 틈을 남기지 않는다.
     const g=last==='face'?Math.max(s,from-.25):from,h=next==='face'?Math.min(e,v+.25):v
     guard(solid,put(main,g,u(g)),put(main,h,u(h)),kind,d,bank35(g,d)-.02,bank35(h,d)-.02,s,mural35(g,h)&&pens.word)
    }
    if(kind==='hedge'||kind==='rail'&&town(mid)&&mid>R2.s)for(let t=from;t<v;t+=1.3){const p=main35.at(t+.6,u(t)+d*.55);bush(leaf,p.x,ground35(p.x,p.z)-.05,p.z,.62+.25*noise(t,d),t+d)}
    from=v;last=kind;kind=next
   }
   const wild=!town(mid)&&edgeKind(mid,d)
   if(wild==='rail'||wild==='bank')for(let j=0;j<2;j++)if(noise(s+j,d*3)>.45){
    const p=main35.at(s+j*2+1,u(s)+d*(wild==='bank'?.9:.7+noise(s,j)));bush(leaf,p.x,ground35(p.x,p.z)+(wild==='bank'?bank35(mid,d)-.05:-.05),p.z,.45+.5*noise(s,j+6),s+j)
   }
  }
 }
 yield
 yield* carriage(pens,side,side35,sidePortal35,forkSide,fork35,P0,a,b,-1)
 yield* carriage(pens,west,west35,westPortal35,mergeSide,merge35,P1,a,b,1)
 yield* squares(pens,a,b)
 for(const {q,s} of stubAt.get(k)||[])if(q.kind!=='gate'){crossing(pens,q,s);yield}
 if(a<3823&&b>3762)yield* gardenScene43(pens,{board,plain,tree,bush,strip,main},a,b,high)
 if(b>quay[0]&&a<quay[1]+4)harbour(pens,a,b)
 if(bridge[0]>=a&&bridge[0]<b)river(pens)
 yield
 for(const h of rows.get(k)||[])if(h!==halls35.main&&h!==halls35.hall){house(pens,design(h));yield}
 if(b>P0&&a<P1){tunnel(solid,a,b);yield}
 for(let s=P0+34;s<P1-20;s+=34)if(s>=a&&s<b)for(const d of [-1,1]){
  const p=at35(s,d*4.6),near=s-P0<P1-s,m=Math.round(Math.min(s-P0,P1-s)/10)*10
  sign.at(p.x,ground35(p.x,p.z),p.z,p.yaw+d*Math.PI/2+Math.PI);board(sign,slotsOf.has((near===(d>0)?'→':'←')+' 비상구 '+m+'m#0f6b45')?(near===(d>0)?'→':'←')+' 비상구 '+m+'m#0f6b45':exits[0],0,2.25,.05,1.7,.42)
 }
 for(const [s,face,open] of [[P0,-1],[P1,1]])if(s>=a&&s<b){
  headwall(solid,main,s,face);yield
  const p=at35(s+face*.32,0),y=ground35(p.x,p.z),yaw=p.yaw+(face<0?0:Math.PI)
  solid.at(p.x,y,p.z,yaw);solid.box(0x3a4441,0,7.72,0,4.7,1.16,.1);sign.at(p.x,y,p.z,yaw);board(sign,plain.tube,0,7.72,.07,4.5,1)
 }
 // 전봇대와 가로등, 가로수, 전선.
 for(const p of poleAt.get(k)||[]){
  yield
  const y=height35(p.x,p.z)
  if(p.kind==='tree'){tree(solid,leaf,p.x,y-.05,p.z,5+1.6*noise(p.i),p.i+4000,0);solid.at(p.x,y,p.z,p.yaw);solid.box(0x57504a,0,.02,0,1.1,.05,1.1);continue}
  if(p.kind==='lamp'){lamp(solid,p,y);continue}
  solid.at(p.x,y,p.z,p.yaw)
  solid.tube(0x9b978b,0,4.6,0,.17,.11,9.2,7)
  for(const h of [8.5,7.7])solid.box(0x4d5353,0,h,0,1.9,.1,.1)
  for(const x of [-.8,0,.8])solid.tube(0x8a6b57,x,8.65,0,.05,.05,.2,5)
  if(noise(p.s)>.4){solid.tube(0x7f8885,.36,6.6,.1,.27,.27,.9,8,'metal');solid.box(0x4d5353,.18,6.3,0,.5,.08,.08)}
  for(let h=1.8;h<4;h+=.45)solid.box(steel,h%0.9<.45?.2:-.2,h,0,.24,.03,.03)
  solid.box(yellow,0,.9,0,.36,.9,.36);for(let j=0;j<3;j++)solid.box(ink,0,.6+j*.3,0,.365,.13,.365)
  const next=nextPole.get(p.i)
  if(next&&next.s-p.s<80&&(p.s>P1||next.s<P0)&&Math.hypot(next.x-p.x,next.z-p.z)<62){
   const c=Math.cos(p.yaw),s=Math.sin(p.yaw),d=Math.cos(next.yaw),e=Math.sin(next.yaw),h=height35(next.x,next.z)
   for(const [x,v,g] of [[-.8,8.78,.8],[0,8.78,.9],[.8,8.78,.8],[.1,6.1,1]])wire(solid,[p.x+x*c,y+v,p.z+x*s],[next.x+x*d,h+v,next.z+x*e],g)
  }
  for(const q of around(k).filter(h=>Math.abs(h.s-p.s)<30&&h.u*p.side>0).map(design).filter(q=>q.front&&Math.hypot(q.front.mx-p.x,q.front.mz-p.z)<22).slice(0,2))
   wire(solid,[p.x,y+6.4,p.z],[q.front.mx+q.front.nx*.1,Math.min(q.top-.3,q.door+5.6),q.front.mz+q.front.nz*.1],.5,.011)
 }
 yield
 for(const q of blockAt.get(k)||[]){fixture(pens,q);yield}
 // 저사양에서는 종이와 상자를 놓지 않는다.
 if(high){litter(solid,a,b);yield}
 for(const h of huts35)if(h.s>=a&&h.s<b){drawHut35(h,height35(h.x,h.z),grade35(h.x,h.z,h.yaw),pens,board,plain);yield}
 if(slide35At>=a&&slide35At<b){drawSlide35(at35,slide35At,(...v)=>solid.face(...v),height35);yield}
 // 터널 벽의 비상 전원함.
 if(breaker35.s>=a&&breaker35.s<b){
  const q=breaker35,y=ground35(q.x,q.z);for(const o of [solid,sign])o.at(q.x,y,q.z,q.yaw+Math.PI/2)
  solid.box(0x9aa19d,0,1.3,-.02,.74,1,.22,'metal',1);solid.box(0xb3241e,0,1.3,.1,.5,.62,.03);solid.box(0xe0b13c,.12,1.32,.14,.08,.26,.06);solid.tube(steel,.24,2.4,-.04,.03,.03,1.3,5);board(sign,plain.power,0,1.98,.06,.96,.26)
 }
 for(const [s,u] of [[post35.s-26,5.6],[post35.s+32,-6.2]])if(s>=a&&s<b){
  const p=at35(s,u),y=height35(p.x,p.z);for(const o of [solid,sign])o.at(p.x,y,p.z,p.yaw+(u<0?Math.PI:0));solid.tube(steel,0,1.3,0,.04,.04,2.6,6);solid.box(0x4c5654,0,2.3,.03,2.1,.52,.04);board(sign,plain.check,0,2.3,.056,2,.44)
 }
 for(const {s,u,keys} of postAt.get(k)||[]){
  yield
  const p=at35(s,u),y=height35(p.x,p.z),d=Math.sign(u)||1,w=3.5,x=-d*w*.52,h=6.1
  for(const o of [solid,sign])o.at(p.x,y,p.z,p.yaw)
  solid.tube(steel,0,h/2,0,.11,.09,h,8);solid.box(steel,x*.6,h-.2,0,w*.8,.1,.1);solid.box(0x4c5654,x,h-.55-(keys.length-1)*.33,.02,w+.12,.68*keys.length+.12,.06)
  keys.forEach((key,i)=>board(sign,key,x,h-.55-i*.66,.06,w,.62))
 }
 ends(pens,a,b)
 yield
 yield* woods(k,pens,a,b,high)
}

// 차선. 닳아서 군데군데 끊겨 있다.
function* markings(solid,a,b){
 const mark=(s,e,u,w,color)=>strip(solid,main,s,e,typeof u==='function'?v=>u(v)-w:u-w,typeof u==='function'?v=>u(v)+w:u+w,.014,color)
 const pale=0xbdbbae,dash=0xc9c7ba
 for(let [s,e] of span(a,b,8)){
  const zone=corners.find(z=>e>z[0]&&s<z[1])
  if(zone){if(s<zone[0])e=zone[0];else if(e>zone[1])s=zone[1];else continue}
  const inTube=s>P0&&s<P1,mid=(s+e)/2
  if(!inTube&&(quiet(s,e)||nearZebra(s,e)))continue
  const worn=noise(Math.floor(s/8),7),short=Math.min(b,s+(worn>.8?2:3.2)),start=s%8<.1
  const two=s<turn||mid>cross[1]&&mid<R2.s-20
  if(two&&s>cross[1]){
   if(start)mark(s,short,0,.065,dash)
   if(worn>.12)mark(s,e,3.5,.06,pale)
   if(!split35(mid)){mark(s,e,-3.5,.06,inTube?pale:0xc79434);continue}
   const h=gap35At(e)
   if(start)mark(s,Math.min(b,s+3.2),v=>-gap35At(v),.065,dash)
   for(const f of [-.16,.16])mark(s,e,v=>-gap35At(v)/2+f,.055,yellow)
   mark(s,e,v=>-gap35At(v)-3.5,.06,pale)
   if(h>9)for(let t=s;t<e;t+=2)strip(solid,main,t,Math.min(e,t+.5),v=>-gap35At(v)/2-(gap35At(v)-8)/2,v=>-gap35At(v)/2+(gap35At(v)-8)/2,.012,yellow)
   continue
  }
  // 한 장으로 된 도심 길: 가운데 노란 두 줄, 넓은 길은 차로마다 점선.
  const half=Math.min(asphalt35(s,1),asphalt35(s,-1))
  if(half<2.4)continue
  if(worn>.08)for(const f of two?[0]:[-.13,.13])mark(s,e,f,two?.07:.05,yellow)
  if(worn>.2)for(const d of [-1,1])mark(s,e,v=>d*(asphalt35(v,d)-.3),.06,s<turn?0xc79434:pale)
  if(!two&&start)for(const u of half>8.5?[3.1,6.1]:[Math.min(3.3,half*.52)])for(const d of [-1,1])mark(s,short,d*u,.06,dash)
 }
 for(const v of zebras)if(v>=a&&v<b){
  const l=asphalt35(v,-1),r=asphalt35(v,1)
  for(let u=-l+.35;u<r-.5;u+=.92)strip(solid,main,v-1.6,v+1.6,u,u+.46,.015,0xcfccbd)
  strip(solid,main,v-3,v-2.65,.2,r-.4,.015,0xcfccbd)
 }
 for(const s of [P0-62,P0-58,P0-54,P0-50])if(s>=a&&s<b)for(const u of [-1.75,1.75])strip(solid,main,s,s+.45,u-1.3,u+1.3,.015,0xc2c0b2)
 // 학교 앞 붉은 바닥과 감속 무늬.
 for(let s=gate-64;s<gate-22;s+=7)if(s>=a&&s<b){strip(solid,main,s,s+3.4,-5.4,5.4,.01,0x7f4238,'road',3);for(const d of [-1,1])for(let j=0;j<3;j++)strip(solid,main,s+j*1.1,s+j*1.1+.5,d>0?.6+j*.3:-3.4+j*.3,d>0?3.4-j*.3:-.6-j*.3,.016,0xcfccbd)}
 yield
}

// 갈라진 반대 방향 길과 막힌 하행 터널. out은 바깥쪽이 오른쪽이면 1이다.
function* carriage(pens,frame,line,portal,joint,from,tunnelAt,a,b,out){
 const {solid,road,sign}=pens,forward=from<tunnelAt,low=Math.max(a,Math.min(from,tunnelAt)-6),high=Math.min(b,Math.max(from,tunnelAt)+6)
 if(low>=high)return
 const t0=alongOf(line,clamp(forward?low:high,Math.min(from,tunnelAt),Math.max(from,tunnelAt))),near=forward?a<=from:b>=from
 const begin=near?joint-.4:t0,tip=forward?b>=tunnelAt-.1:a<=tunnelAt+.1
 const p=at35(clamp(forward?high:low,Math.min(from,tunnelAt),Math.max(from,tunnelAt)),0),q=at35(clamp(forward?high:low,Math.min(from,tunnelAt),Math.max(from,tunnelAt)),-gap35At(clamp(forward?high:low,Math.min(from,tunnelAt),Math.max(from,tunnelAt))))
 const to=tip?line.length:Math.min(line.length,line.probe35(q.x,q.z))
 if(near)strip(road,frame,joint-1.6,joint-.4,-3.86,3.86,-.006,0xffffff,'',3,1,true)
 for(const [s,e] of span(begin,to,ROW)){
  strip(road,frame,s,e,-3.86,3.86,-.006,0xffffff,'',3,1,true)
  if(s<portal)strip(solid,frame,s,e,out<0?3.86:-4.3,out<0?4.3:-3.86,.004,cement,'stone',2.4)
  if(s<portal-1){
   strip(solid,frame,s,e,out<0?-5.3:3.98,out<0?-3.98:5.3,kerb35,pave,'stone',1.7)
   wall(solid,put(frame,s,out*3.86),put(frame,e,out*3.86),kerb35,kerb35,out,0xa9a79d,'',1.5,.85);strip(solid,frame,s,e,out<0?-3.98:3.86,out<0?-3.86:3.98,kerb35+.004,0xc3c0b4)
   const h=v=>1.9*ease(v,joint+2,joint+16)
   if(s>joint+3)guard(solid,put(frame,s,-out*4.3),put(frame,e,-out*4.3),'jersey',-out,0,0,s)
   guard(solid,put(frame,s,out*5.3),put(frame,e,out*5.3),h(e)>.3?'bank':'rail',out,h(s),h(e),s)
   if(s%8<4)strip(solid,frame,s,Math.min(e,s+3.2),-.065,.065,.014,0xc9c7ba)
   strip(solid,frame,s,e,out*3.5-.06,out*3.5+.06,.014,0xbdbbae);strip(solid,frame,s,e,-out*3.5-.06,-out*3.5+.06,.014,yellow)
  }
 }
 if(tip){
  headwall(solid,frame,portal,-1,true)
  const p=frame.at(portal-.4,0),y=ground35(p.x,p.z);sign.at(p.x,y,p.z,p.yaw);board(sign,plain.tube,0,7.72,.12,4.5,1);board(sign,plain.closed,0,3.5,5.3,3.2,.62)
 }
 yield
}

// 광장과 두 로터리의 바닥, 가운데 섬.
function* squares(pens,a,b){
 const {solid,road,leaf,sign}=pens,mine=(x,z)=>{const {s}=where35(x,z);return s>=a&&s<b||a<5&&s<a}
 for(const q of plazas35){
  const l=where35(q.x+q.w,q.z).s,r=where35(q.x-q.w,q.z).s;if(r<a-20||l>b+20)continue
  const n=Math.round(q.w/2),m=Math.round(q.h/2)
  for(let i=0;i<n;i++){for(let j=0;j<m;j++){
   const x0=q.x-q.w+i*2*q.w/n,z0=q.z-q.h+j*2*q.h/m,x1=x0+2*q.w/n,z1=z0+2*q.h/m
   if(!mine((x0+x1)/2,(z0+z1)/2))continue
   const y=(x,z)=>ground35(x,z)-.026,c=(i+j)%6===0||(i-j+60)%6===0?[.72,.74,.76]:[1.02,1,.95]
   solid.face([[x0,y(x0,z1),z1],[x1,y(x1,z1),z1],[x1,y(x1,z0),z0],[x0,y(x0,z0),z0]],c,'stone',2.6,null,[[x0/2.6,-z1/2.6],[x1/2.6,-z1/2.6],[x1/2.6,-z0/2.6],[x0/2.6,-z0/2.6]],up)
  }if(i%6===5)yield}
 }
 for(const q of rotary35){
  if(q.s+q.outer<a-10||q.s-q.outer>b+10)continue
  // 섬 안쪽은 어느 쪽 길에 가까운지에 따라 높이가 튀므로 한 높이로 고른다.
  let heart=-1e9;for(let i=0;i<24;i++)heart=Math.max(heart,ground35(q.x+Math.cos(i*Math.PI/12)*q.island,q.z+Math.sin(i*Math.PI/12)*q.island))
  const n=96,ring=[q.island,(q.island+q.road)/2,q.road,(q.road+q.outer)/2,q.outer]
  for(let i=0;i<n;i++){
   const t=i*Math.PI*2/n,t1=(i+1)*Math.PI*2/n,P=(r,k,dy)=>{const x=q.x+Math.cos(k)*r,z=q.z+Math.sin(k)*r;return [x,(dy>.1?heart:ground35(x,z))+dy,z]}
   if(!mine(q.x+Math.cos(t)*q.ring,q.z+Math.sin(t)*q.ring))continue
   for(let j=1;j<ring.length;j++){
    const r0=ring[j-1],r1=ring[j],tar=j<3,dy=tar?-.02:-.03,v=[P(r0,t,dy),P(r0,t1,dy),P(r1,t1,dy),P(r1,t,dy)],uv=[[t*q.ring/3,r0/3],[t1*q.ring/3,r0/3],[t1*q.ring/3,r1/3],[t*q.ring/3,r1/3]]
    ;(tar?road:solid).face(v,tar?0xffffff:pave,tar?'':'stone',2,null,uv,up)
   }
   {
    // 바깥 둘레와 큰길 보도 사이의 좁은 틈.
    const v=[P(q.outer-.1,t,-.05),P(q.outer-.1,t1,-.05),P(q.outer+2.6,t1,-.05),P(q.outer+2.6,t,-.05)],w=where35((v[2][0]+v[3][0])/2,(v[2][2]+v[3][2])/2)
    if(Math.abs(w.u)<(w.u>0?right35:left35)(w.s)+.4)solid.face(v,pave,'stone',2,null,v.map(p=>[p[0]/2,p[2]/2]),up)
   }
   // 가운데 섬: 연석, 잔디, 꽃나무.
   solid.face([P(q.island,t1,-.02),P(q.island,t,-.02),P(q.island,t,.34),P(q.island,t1,.34)],0xb5b2a7,'stone',1.4,[.8,.8,1,1])
   solid.face([P(q.island,t,.34),P(q.island-.4,t,.34),P(q.island-.4,t1,.34),P(q.island,t1,.34)],0xc3c0b4,'',3,null,null,up)
   solid.face([P(q.island-.4,t,.3),P(q.island*.5,t,.8),P(q.island*.5,t1,.8),P(q.island-.4,t1,.3)],[.3,.5,.22],'dirt',3,null,null,up)
   const c=P(0,0,1.1);solid.face([P(q.island*.5,t,.8),c,c,P(q.island*.5,t1,.8)],[.32,.53,.24],'dirt',3,null,null,up)
   if(i%3===0)bush(leaf,...P(q.island-1.1,t,.3),.5+.3*noise(i,q.s),i)
  }
  if(mine(q.x,q.z)){
   const y=heart
   for(let i=0;i<5;i++){const r=q.island*(i?.52:0),t=i*Math.PI/2+.4;tree(solid,leaf,q.x+Math.cos(t)*r,y+.7,q.z+Math.sin(t)*r,(i?4:6)+noise(i,q.s),900+i+Math.round(q.s),i?1:0)}
  }
  yield
 }
 for(const q of [...plazas35,...rotary35])for(const o of rim(q))if(o.s>=a&&o.s<b||a<5&&o.s<a){
  const P=([x,z])=>[x,ground35(x,z),z],sea=q.kind==='plaza'&&o.a[1]>-950&&o.b[1]>-950
  guard(solid,P(o.a),P(o.b),o.kind||(sea?'quay':'post'),o.face,0,0,o.s)
 }
 yield
}

// 큰길에서 갈라지는 길. 스무 걸음쯤 들어가면 막혀 있고 그 너머는 보이기만 한다.
function crossing(pens,q,s){
 const {solid,road,sign}=pens,line={at:(t,u)=>{if(t>=0)return q.road.at(t,u);const a=q.road.at(0,u),b=q.road.at(1,u);return {x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t,yaw:a.yaw}}},far=Math.min(q.road.length-1,q.to+(q.wide?30:3))
 // 비스듬히 만나도 빈틈이 없도록 양쪽 모서리가 모두 큰길에 덮인 곳부터 깐다.
 const under=(t,u)=>{const p=line.at(t,u),w=where35(p.x,p.z);return Math.abs(w.u)<(q.wide?asphalt35(w.s,w.u)-.4:(w.u>0?right35(w.s):left35(w.s))-.9)||rotary35.some(r=>Math.hypot(p.x-r.x,p.z-r.z)<r.road-.6)}
 const hid=t=>[-1,0,1].every(j=>under(t,j*q.half))
 let from=0
 if(hid(0))while(from<q.to&&hid(from+.25))from+=.25
 else while(from>-9&&!hid(from))from-=.25
 if(from<=-9)from=0
 if(q.wide)for(const [t,e] of span(from,far,ROW)){
  const wide=q.half+(t<(q.edge||0)?.4:0);strip(road,line,t,e,-wide,wide,-.01,0xffffff,'',3,1,true)
  if(t>=(q.edge||0)+1&&q.half>3){if(q.half>4.5)for(const u of [-.12,.12])strip(solid,line,t,e,u-.05,u+.05,.002,yellow);else if(t%8<4)strip(solid,line,t,Math.min(e,t+2.6),-.06,.06,.002,0xc9c7ba)}
 }
 else for(const [t,e] of span(from,q.to,2)){strip(solid,line,t,e,-q.half-.05,q.half+.05,kerb35-.012,[.95,.95,.92],'stone',2.2);strip(solid,line,t,e,-.24,.24,kerb35-.004,0x6f6d66,'metal',1)}
 // 큰길 담과 만나는 모퉁이에서는 큰길 담과 같은 재료를 쓴다.
 const tone=o=>{const w=where35((o.a[0]+o.b[0])/2,(o.a[1]+o.b[1])/2);return Math.abs(Math.abs(w.u)-(w.u>0?right35(w.s):left35(w.s)))<1.6?w.s:s+Math.floor(o.a[0]/9)*12}
 for(const o of rim(q)){const P=([x,z])=>[x,ground35(x,z),z];guard(solid,P(o.a),P(o.b),'yard',o.face,0,0,tone(o))}
 const o=q.road.at(q.to-.05),y=ground35(o.x,o.z)
 solid.at(o.x,y,o.z,o.yaw);sign.at(o.x,y,o.z,o.yaw)
 if(q.wide){
  // 바리케이드 줄과 통행금지 표지, 뒤에 버려진 차.
  const n=Math.max(1,Math.round(q.half/2)),w=q.half/n
  for(let j=0;j<n;j++)stamp(solid,'barricade',o.x,y,o.z,o.yaw,[(j*2+1-n)*w,-.45],w/2)
  board(sign,plain.shut,0,1.62,-.02,2,.42);solid.box(0x4c5654,0,1.62,-.07,2.1,.5,.05);for(const x of [-.9,.9])solid.box(steel,x,.95,-.1,.05,1.5,.05)
  if(q.half>3&&noise(s,5)>.35){const r=q.road.at(Math.min(q.road.length-6,q.to+7+4*noise(s,6)),(noise(s,8)-.5)*(q.half-1.4)*1.6);stamp(solid,noise(s,9)>.8?'bus':'van'+Math.floor(noise(s,3)*3),r.x,ground35(r.x,r.z),r.z,r.yaw+(noise(s,4)-.5)*.9)}
  return
 }
 for(let j=-3;j<=3;j++)solid.panel([0x7d857f,0x71786f,0x858b83][(j+3)%3],j*(q.half/3.2),1.2,0,q.half/3.3,2.4,'metal',1.4)
 solid.box(0xb6482a,0,.95,.08,q.half*2,.22,.05);solid.box(white,.4,.95,.11,.5,.22,.02)
}

// 바닷가 주차장의 구획선과 안벽에 묶인 배.
function harbour(pens,a,b){
 const {solid}=pens
 for(const q of ferries43)if(a<=q.s&&q.s<b)berth43(solid,q,sea35)
 for(let s=quay[0]+52,i=0;s<quay[1]-30;s+=2.7,i++)if(s>=a&&s<b)for(const u of [-9.5,-19.5])if(shore35(s)>-u+7)strip(solid,main,s,s+.12,u-5.2,u,-.004,0xc2c0b2)
 for(let s=quay[0]+24,i=0;s<quay[1]-10;s+=17+8*noise(i,3),i++)if(s>=a&&s<b&&noise(i,9)>.2){const e=shore35(s);if(!e)continue;const p=at35(s,-e-2.9);boat(solid,p.x,sea35,p.z,p.yaw-Math.PI/2+(noise(i)-.5)*.12,i)}
}
// 범민교 아래 연등천. 양쪽 기슭 선 사이에 물을 채운다.
function river(pens){
 const {solid}=pens,{east,west}=stream35,y=1.15
 for(let u=-126;u<126;u+=9){
  const v=u+9,P=(q,u)=>{const p=spread(q.s+q.k*u,u);return [p.x,y,p.z]}
  solid.face([P(east,u),P(east,v),P(west,v),P(west,u)],[.045,.085,.085],'',5,null,[[u/6,0],[v/6,0],[v/6,2],[u/6,2]],up)
 }
}

// 자주 쓰는 모형은 한 번만 만들어 두고 조각마다 베껴 넣는다.
const stock=new Map()
const makers={
 van:g=>abandoned(g,0,0,.98,2.42,false),bus:g=>abandoned(g,0,0,1.42,4.7,true),barricade:g=>barricade(g,0,0,2,.5),ship:g=>turtle(group(g,0,0,6))
}
function model(name){
 if(stock.has(name))return stock.get(name)
 const tint={van0:null,van1:[[.4,.36,.29],[.13,.24,.29]],van2:[[.4,.36,.29],[.3,.09,.07]],bus1:[0,[.12,.27,.2]],bus2:[0,[.42,.3,.1]],bus3:[0,[.16,.24,.4]]}[name],g=group(null),base=makers[name.replace(/\d/,'')]
 base(g);packScenery(g)
 let found=null
 g.updateMatrixWorld(true);g.traverse(o=>{if(o.isMesh&&o.geometry.attributes.atlasIndex&&!found)found=o.geometry})
 const {position,normal,uv,color,atlasIndex}=found.attributes,out={n:position.count,index:found.index.array,position:position.array,normal:normal.array,uv:uv.array,color:color.array.slice(),tile:atlasIndex.array}
 if(tint){
  // 차체 색만 바꾼다. 가장 넓게 쓰인 밝은 색이 차체다.
  const body=new T.Color(name.startsWith('bus')?0x477f83:0xaaa393);for(let i=0;i<out.color.length;i+=3)if(Math.abs(out.color[i]-body.r)+Math.abs(out.color[i+1]-body.g)+Math.abs(out.color[i+2]-body.b)<.01)out.color.set(tint[1],i)
 }
 stock.set(name,out);return out
}
export function stamp(pen,name,x,y,z,yaw,[dx,dz]=[0,0],wide=1,lean=0){
 const m=model(name),c=Math.cos(yaw),s=Math.sin(yaw),[kx,ky,kz]=Array.isArray(wide)?wide:[wide,1,1];if(pen.count+m.n>pen.size)pen.grow(m.n)
 const {position:P,normal:N}=pen,at=pen.count
 for(let i=0;i<m.n;i++){
  const k=(at+i)*3,j=i*3,X=m.position[j]*kx+dx,Y=m.position[j+1]*ky,Z=m.position[j+2]*kz+dz,a=m.normal[j]/kx,b=m.normal[j+1]/ky,d=m.normal[j+2]/kz
  P[k]=x+X*c-Z*s;P[k+1]=y+Y-Z*lean;P[k+2]=z+X*s+Z*c
  const n=1/(Math.hypot(a,b,d)||1);N[k]=(a*c-d*s)*n;N[k+1]=(b+d*lean)*n;N[k+2]=(a*s+d*c)*n
 }
 pen.uv.set(m.uv,at*2);pen.color.set(m.color,at*3);pen.tile.set(m.tile,at)
 while(pen.items+m.index.length>pen.index.length)pen.grow(pen.size-pen.count+1)
 for(const i of m.index)pen.index[pen.items++]=at+i
 pen.count+=m.n
}
// 급히 떠난 흔적. 보도에 흩어진 종이와 벽에 기대 둔 상자다. 걸리지 않게 낮고, 항구와 옛 도심에 많다.
function litter(pen,a,b){
 for(let s=Math.ceil(a/3)*3;s<b;s+=3){
  if(s>P0-12&&s<P1+12||s>gate-40||s<begin35+8)continue
  const rate=s<bridge[0]-40?.5:s<cross[1]+10?.36:.16
  for(const d of [1,-1]){
   const r=noise(s,d+11);if(r>rate)continue
   const edge=d>0?right35(s):left35(s),road=asphalt35(s,d*edge);if(edge-road<1.2)continue
   const n=1+Math.floor(noise(s,d+12)*3)
   for(let j=0;j<n;j++){
    const p=at35(s+noise(s,j+d)*2.6,d*(road+.35+noise(s,j+d+20)*(edge-road-.7)));if(clearance35(p.x,p.z)<.25)continue
    pen.at(p.x,height35(p.x,p.z),p.z,noise(s,j+30)*6.28)
    const w=.105+.05*noise(s,j+3),l=.15+.06*noise(s,j+4),P=(x,z)=>pen.point(x,.018,z),c=[0xe6e1d2,0xd8d2bd,0xc9c4b0,0xe9dcae][Math.floor(noise(s,j+5)*4)]
    pen.face([P(-w,-l),P(-w,l),P(w,l),P(w,-l)],c,'',1,null,null,up);pen.face([P(w,-l),P(w,l),P(-w,l),P(-w,-l)],c,'',1,null,null,up)
   }
   // 벽 쪽에 쌓아 둔 종이 상자.
   if(r<rate*.3&&edge-road>1.8){
    const p=at35(s+1.3,d*(edge-.42));if(clearance35(p.x,p.z)<.2)continue
    pen.at(p.x,height35(p.x,p.z),p.z,p.yaw+(noise(s,d+40)-.5)*.7)
    pen.box(0xa9895c,0,.17,0,.5,.34,.4);pen.box(0x8f7350,0,.345,0,.52,.012,.42);if(noise(s,d+41)>.45)pen.box(0xb39566,.06,.49,.02,.36,.28,.3);if(noise(s,d+42)>.6)pen.box(0x9c7f55,-.52,.13,.05,.38,.26,.34)
   }
  }
 }
}
function fixture(pens,q){
 const {solid,sign}=pens,y=height35(q.x,q.z),lean=grade35(q.x,q.z,q.yaw)
 if(q.kind==='van'||q.kind==='bus'){
  // 차 밑은 어둡다. 바닥에 어두운 판을 깔아 차가 떠 보이지 않게 한다.
  const [w,l]=q.kind==='bus'?[1.36,4.6]:[.93,2.34]
  solid.at(q.x,y,q.z,q.yaw,lean);const P=(a,b)=>solid.point(a,.035,b),dark=[.035,.036,.04]
  solid.face([P(-w,-l),P(-w,l),P(w,l),P(w,-l)],dark,'',1,null,null,up);solid.face([P(w,-l),P(w,l),P(-w,l),P(-w,-l)],dark,'',1,null,null,up)
  return stamp(solid,q.kind==='bus'?'bus'+(['','1','2','3'][q.seed%4]):'van'+q.seed%3,q.x,y,q.z,q.yaw,[0,0],1,lean)
 }
 if(q.kind==='barrier')return stamp(solid,'barricade',q.x,y,q.z,q.yaw,[0,0],q.w/2,lean)
 solid.at(q.x,y,q.z,q.yaw,lean)
 if(drawProp35(q,pens,board,plain))return
 if(q.kind==='stone'){sign.at(q.x,y,q.z,q.yaw);solid.box(0x6b6d68,0,.75,0,6.4,1.5,.7,'stone',2);board(sign,plain.plaza,0,.86,.37,5.6,.93)}
 if(q.kind==='drum'){solid.tube(0xd98a2f,0,.5,0,.33,.33,1,10);solid.tube(white,0,.62,0,.34,.34,.18,10,'',false);solid.tube(ink,0,1.01,0,.3,.3,.03,10)}
 if(q.kind==='crate'){
  const c=q.seed%2?0x8a4534:0x3d6478
  solid.box(c,0,1.3,0,6,2.6,2.5,'metal',2)
  for(let j=-9;j<=9;j++)for(const f of [-1,1])solid.box(c,j*.31,1.3,f*1.265,.13,2.36,.05)
  for(const h of [.08,2.52])for(const f of [-1,1])solid.box(0x51514b,0,h,f*1.27,6.04,.16,.08)
 }
 if(q.kind==='stall'){
  stall43(solid,q)
 }
}
// 길의 양 끝을 막은 줄과 시장 어귀의 간판, 교문 앞 안내.
function ends(pens,a,b){
 const {solid,sign}=pens
 for(const [s,turn,key] of [[begin35-1.4,0,plain.city],[finish35+1.4,Math.PI,plain.far]])if(s>=a-5&&s<b&&(s>=a||a<5)){
  const p=at35(s),y=ground35(p.x,p.z),l=left35(s),r=right35(s),yaw=p.yaw+turn
  for(let u=-l+1.6;u<r;u+=4){const q=at35(s,u);stamp(solid,'barricade',q.x,ground35(q.x,q.z),q.z,p.yaw)}
  const q=at35(s+(turn?5:-5),1);stamp(solid,'bus',q.x,ground35(q.x,q.z),q.z,p.yaw+Math.PI/2)
  for(const o of [solid,sign])o.at(p.x,y,p.z,yaw+Math.PI)
  solid.box(0x4c5654,0,2.05,-.55,4.7,.86,.06);board(sign,key,0,2.05,-.5,4.6,.76);for(const x of [-2,2])solid.tube(steel,x,1.2,-.6,.06,.05,2.4,7)
 }
 for(const [s,u,key,w] of [[bridge[1]+30,-1,plain.market,5.4]])if(s>=a&&s<b){
  const l=left35(s),p=at35(s,-(l+asphalt35(s,-1))/2),y=height35(p.x,p.z),half=(l-asphalt35(s,-1))/2+.1
  for(const o of [solid,sign])o.at(p.x,y,p.z,p.yaw)
  arch43(solid,sign,half,key,board)
 }
 for(const [s,u,key,w,h] of [[P0-70,5.5,plain.tunnel,.95,.5],[P0-70,5.5,plain.lamp,1.3,.44],[gate-70,6.8,plain.kids,2.2,.5],[gate-12,6.8,plain.safe,3,.52]])if(s>=a&&s<b){
  const p=at35(s,u),y=height35(p.x,p.z),low=key===plain.lamp?2.24:2.74;for(const o of [solid,sign])o.at(p.x,y,p.z,p.yaw)
  solid.tube(steel,0,1.5,0,.05,.05,3,7);solid.box(0x4c5654,0,low,.03,w+.08,h+.08,.04);board(sign,key,0,low,.06,w,h)
 }
}
function* woods(k,pens,a,b,high){
 const {solid,leaf}=pens,mid=(a+b)/2,city=town(mid),near=around(k),wanted=city?mid>R2.s?high?22:14:high?9:6:high?56:36
 for(let i=0;i<wanted*2;i++){
  const s=a+(b-a)*noise(k*31+i,1),d=noise(k+i,2)>.5?1:-1,r=noise(k*7+i,3)**1.5*92,over=s>P0+2&&s<P1-2
  const u=over?(noise(i,9)-.5)*150:d*((d>0?right35(s):left35(s))+(city?1.4:3.4)+r)
  if(Math.abs(u)<(over?0:3)||d>0&&s>=from35)continue
  // 전망 쉼터 앞과 산사태 자리는 트여 있다.
  if(!over&&(huts35.some(h=>h.side===d&&Math.abs(h.s-s)<13&&r<34)||d>0&&Math.abs(s-slide35At)<8&&r<7))continue
  const p=spread(s,u)
  if(!over&&(field35(p.x,p.z)>(city?-1.1:-2.6)||inStream35(s,u)||shore35(s)>0&&-u>shore35(s)-2))continue
  if(near.some(q=>Math.hypot(q.box.x-p.x,q.box.z-p.z)<Math.hypot(q.box.w,q.box.h)+1.6)||city&&(campus35(p.x,p.z)>-1||stubs.some(({q})=>Math.abs(q.road.seg[0].x-p.x)+Math.abs(q.road.seg[0].z-p.z)<100&&(o=>Math.hypot(o.x-p.x,o.z-p.z)<q.half+1.5)(q.road.at(q.road.probe35(p.x,p.z)))))){if(i%3===2)yield;continue}
  const y=terrain35(p.x,p.z)+(over?0:bank35(s,d)*(1-ease(r+3.4,16,40)))-.12
  if(y<2)continue
  if(noise(k+i,8)>.33)tree(solid,leaf,p.x,y,p.z,4.2+4.4*noise(i,k+5),k*100+i);else bush(leaf,p.x,y,p.z,.8+1.1*noise(i,k),k*100+i)
  if(i%6===5)yield
 }
}
// 학교와 담 너머 이웃. 큰길 구역보다 넓어 따로 한 구역으로 만든다.
const neighbours=houses35.filter(h=>Math.floor(h.s/TILE)*TILE>=main35.length-8&&h!==halls35.main)
function* campus(pens,i){
 if(i<pieces35)yield* drawSchool35({pens,tree,bush,pane,board,plain,earth,slot:slotDirt(),stack:(sign,x,y,z,w,h)=>sign.panel(0xffffff,x,y,z,w,h,'',1,stackUV(gateStack))},i)
 else for(const h of neighbours.slice((i-pieces35)*12,(i-pieces35+1)*12)){house(pens,design(h));yield}
}
export const plan35Town={nameOf,words,litter,mural35,campus,get design(){return houses35.map(design)},edgeKind,bank35,rim}

import {distant35} from './lightBudget35.js'
export function* buildTown35(scene,high=true,prime44=null){
 const road=mat('rock:55595a').clone();asphalt29(road)
 const leaves=new T.MeshStandardMaterial({map:leafMap(),vertexColors:true,side:T.DoubleSide,alphaTest:.42,roughness:1})
 // 잎 카드는 뒷면도 위에서 빛을 받은 것처럼 밝힌다.
 leaves.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal*=faceDirection;')}
 for(const zone of Object.keys(names)){lineUp(zone);yield '거리의 간판을 준비하고 있습니다.'}
 const panes=glass35(),texts=signs35(drawSigns(high))
 yield '거리의 간판을 준비하고 있습니다.'
 const texts2=signs35(insideSigns35()),pens={solid:new Pen35(49152,true),glass:new Pen35(8192),road:new Pen35(1024),leaf:new Pen35(8192),sign:new Pen35(512),word:new Pen35(256),lit:new Pen35(256)}
 const glow=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.62,depthWrite:false,toneMapped:false})
 const lettering=new T.MeshStandardMaterial({map:drawWords(),vertexColors:true,roughness:.74});lettering.emissiveMap=lettering.map;lettering.emissive.set(0x2c2820)
 const tiles=[]
 for(let k=0;k*TILE<main35.length-8;k++)tiles.push({k,a:k*TILE,b:(k+1)*TILE,p:null,seen:0})
 for(let i=0;i<pieces35+Math.ceil(neighbours.length/12);i++)tiles.push({k:'school'+i,school:i,a:from35,b:main35.length+90,p:null,seen:0})
 // 본관 안은 들어가거나 문 앞에 왔을 때만 보이는 구역이다. 길과 건물 겉을 먼저 만든다.
 inside35Parts.forEach((floor,i)=>tiles.push({k:'inside'+i,inside:i,floor,a:gate-40,b:main35.length+90,p:null,seen:0}))
 const paint=surface35(),stats={built:0,removed:0,worst:0}
 // 로터리 테두리는 달리는 동안 끊기지 않게 미리 구해 둔다.
 for(const q of rotary35){yield '로터리와 샛길을 준비하고 있습니다.';rim(q)}
 let job=null
 const begin=tile=>{for(const p of Object.values(pens))p.clear();job={tile,step:pack(tile)}}
 function* pack(tile){
  if(tile.inside!==undefined)yield* drawInside35(pens,tile.inside)
  else if(tile.school===undefined)yield* build(tile.k,pens,high)
  else yield* campus(pens,tile.school)
  yield
  // 그리기 직전에 모든 재질의 경계와 버퍼를 한 번에 계산하지 않는다.
  const p=new T.Group()
  for(const [key,m] of [['solid',paint],['road',road],['glass',panes],['leaf',leaves],['sign',tile.inside===undefined?texts:texts2],['word',lettering],['lit',glow]]){
   if(!pens[key].items)continue
   const o=new T.Mesh(pens[key].geometry(),m)
   if(o.geometry.attributes.position.count>5000)yield
   o.geometry.computeBoundingSphere()
   yield
   o.castShadow=o.userData.caster35=key==='solid'||key==='leaf';o.receiveShadow=key!=='glass'&&key!=='lit';o.matrixAutoUpdate=false;p.add(o)
   if(key==='lit'){o.userData.lit35=true;o.visible=false;o.renderOrder=2}
  }
  p.matrixAutoUpdate=false;p.visible=false;tile.p=p;tile.far=false;scene.add(p);stats.built++
 }
 // 한 프레임에 정해진 시간만큼만 만든다.
 function work(ms){
  const start=performance.now()
  do{
   if(!job)return
   // 만들다 멈춘 구역을 다 된 것으로 두지 않는다.
   let step
   try{step=job.step.next()}catch(e){job=null;throw e}
   if(step.done)job=null
  }while(performance.now()-start<ms)
  stats.worst=Math.max(stats.worst,performance.now()-start)
 }
 const complete=tile=>{if(tile.p)return;if(job?.tile!==tile)begin(tile);while(job)work(50)}
 // 시야 밖 구역은 즉시 떼고 버퍼는 여러 프레임에 나눠 반환한다.
 const retired=[]
 function gone(tile){
  for(const o of tile.p.children)retired.push(o.geometry)
  tile.p.removeFromParent();tile.p=null;stats.removed++
 }
 for(const name of ['van0','van1','van2','bus','bus1','bus2','bus3','barricade','ship']){model(name);yield '버려진 차량과 거북선을 준비하고 있습니다.'}
 // 터널 위 산은 멀리서도 하늘을 가리므로 가까워지면 뒤쪽이라도 남겨 둔다.
 const ridge=t=>t.b>P0-110&&t.a<P0+72
 const boxes=supplies35.map((p,i)=>{
  const g=group(scene,p.x,height35(p.x,p.z),p.z);g.rotation.set(Math.atan(grade35(p.x,p.z,p.yaw)),-p.yaw,0,'YXZ');crate35(g,box35(i));return g
 })
 // 입구의 어둠과 출구의 빛. 바깥은 밝고 안은 어두운 차이를 막 하나로 만든다.
 const veil=(s,face,color)=>{
  const o=main35.at(s),y=ground35(o.x,o.z),v=[],t=[]
  for(const [u,h] of arch){const p=main35.at(s,u);v.push(p.x,y+h,p.z)}
  for(let i=1;i<arch.length-1;i++)face<0?t.push(0,i+1,i):t.push(0,i,i+1)
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(t)
  const m=mesh(scene,g,new T.MeshBasicMaterial({color,transparent:true,opacity:0,depthWrite:false,fog:false,toneMapped:color!==0xf4ead2}));m.renderOrder=3;return m
 }
 const doors=portal35.map((s,i)=>{
  const face=i?1:-1,o=main35.at(s-face*.4),y=ground35(o.x,o.z)
  const halo=flare(scene,o.x,y+3.1,o.z,15,0xfff0d0);halo.material.fog=false
  return {s,face,dark:veil(s-face*4.5,face,0x0b0c0d),bright:veil(s-face*.25,-face,0xf4ead2),halo}
 })
 const bulbs=[0,1].map(()=>{const l=new T.PointLight(0xffa04a,0,21,1.35);scene.add(l);return l})
 const spots=lamps35.filter(q=>q.on).map(q=>({...q,glow:flare(scene,q.x,q.y-.12,q.z,1.9,0xffac5a)}))
 const rooms=insideLight35(scene),jets=jets43(scene),schoolStory=scenes44(scene,prime44)
 let last=null,prepared44=false
 const water=scene.userData.sea35={x:-150,y:sea35,z:-551,on:true}
 const stand=v=>campus35(v.x,v.z)>0?gate:where35(v.x,v.z).s,round=(t,s)=>t.b>s-70&&t.a<s+95
 // 처음 설 자리 둘레를 조금씩 미리 만든다. 남은 것이 있으면 참을 준다.
 const near=v=>{
  const s=stand(v),tile=tiles.find(t=>!t.p&&round(t,s))
  if(!tile)return false
  if(job?.tile!==tile)begin(tile)
  work(40)
  return true
 }
 return {segments:[],layout32(){},stats,tiles,near,visit33(d,v,sky,stressed,ultra=false,busy=false){
  // 운동장에서는 길 거리가 크게 튀므로 정문 앞 거리로 고정한다.
  const s=stand(v),depth=tunnel35(v.x,v.z)
  water.on=s<turn+190
  jets(s,d.clock,sky.reduced,stressed||ultra)
  // 입구의 밝은 막이 다 덮은 뒤에만 그 너머를 끈다.
  const seen=(a,b)=>!depth||!(b<=P0-6&&s-P0>66||a>=P1+6&&P1-s>66)
  const reach=ultra?115:stressed?150:196
  // 빠르게 달릴 때 도로가 보이기 전에 다음 구간의 버퍼를 나눠 만든다.
  const jump=last===null||Math.abs(s-last)>40
  const velocity=Math.abs(v.v||0),preload=reach+Math.min(152,velocity*2.5)
  const keep=preload>reach?Math.max(250,preload+32):226
  const approaching=velocity>19?Math.sign((s-last)||v.v):0
  if(jump)for(const t of tiles)if(round(t,s))complete(t)
  last=s
  // 저장에서 바로 교정으로 돌아와도 창문 점등·실내 재질을 처음 볼 때 멈추지 않게 한다.
  if(!prepared44&&prime44&&d.road33?.arrived&&d.road33.fourth44){
   const seen=new Set()
   for(const t of tiles)if((t.school!==undefined||t.inside!==undefined)&&t.p)for(const o of t.p.children){
    if(!o.material||seen.has(o.material))continue
    seen.add(o.material);prime44(o)
   }
   prepared44=seen.size>0
  }
  rooms.look(d,v);schoolStory(d,v,sky.reduced)
  // 발전기를 켠 뒤에는 밖에서도 본관 창에 불이 보인다.
  for(const t of tiles)if(t.school!==undefined&&t.p)for(const o of t.p.children)if(o.userData.lit35)o.visible=rooms.now.power
  let next=null,best=Infinity,released=false
  // 학교는 구역이 커서 조금 더 일찍부터 만든다.
  for(const t of tiles){
   const far=s<t.a?t.a-s:s>t.b?s-t.b:0,extra=typeof t.k==='number'?0:80
   const want=t.a<s+reach+extra&&t.b>s-reach||s<P0&&s>P0-430&&ridge(t)
   const ahead=extra?preload:Math.max(reach+(stressed?32:24),preload)
   const prepare=want||t.a<s+(approaching<0?48+reach:ahead)+extra&&t.b>s-(approaching>0?48+reach:ahead)
   // 보행 중에는 여러 구간의 GPU 버퍼를 한 프레임에 전부 반환하지 않는다.
   if(!prepare&&t.p&&far>keep+extra&&(jump||!released)){gone(t);released=true}
   else if(prepare&&!t.p){
    const priority=far+(approaching&&Math.sign(t.a-s)===-approaching&&far>60?40:0)
    if(priority<best){best=priority;next=t}
   }
   if(t.p){
    t.p.visible=want&&seen(t.a,t.b)&&(t.inside===undefined||rooms.shown(t.floor,t.inside))
    const distant=typeof t.k==='number'&&distant35(far,t.far,stressed)
    if(t.far!==distant){
     t.far=distant
     for(const o of t.p.children){
      if(o.userData.caster35)o.castShadow=!distant
      const g=o.geometry,limit=g.userData.far35
      if(limit!==undefined)g.setDrawRange(0,distant?limit:g.index.count)
     }
    }
   }
  }
  rooms.veil(tiles.some(t=>t.inside===0&&t.p?.visible))
  if(next&&!job)begin(next)
  if(job)work(best<60?4:busy?(best>=reach?.28:.58):best>=reach?(stressed?.42:.68):stressed?.9:1.65)
  // 도보·전투 도중에는 완성된 구역의 해제도 나눈다. 근거리 구역 생성은 미루지 않는다.
  const release=jump?Math.min(8,retired.length):retired.length>32?5:busy?1:retired.length>14?4:job?1:2
  for(let i=0;i<release&&retired.length;i++)retired.pop().dispose()
  for(let i=0;i<boxes.length;i++)boxes[i].visible=!d.road33.found.includes(i)&&Math.abs(supplies35[i].s-s)<120
  road.roughness=.79-.53*sky.rain
  for(const o of doors){
   const far=(s-o.s)*-o.face // 양수면 입구 안쪽
   const dark=depth?0:ease(-far,3,26),light=depth?ease(far,5,64):0
   o.dark.material.opacity=dark*.96;o.dark.visible=dark>.01&&-far<230
   o.bright.material.opacity=light*.97;o.bright.visible=light>.01
   o.halo.visible=light>.2;o.halo.material.opacity=.42*light
  }
  rooms.leave(bulbs)
  let first=null,second=null
  for(const q of spots){
   const n=Math.abs(q.s-s);q.glow.visible=n<95&&(depth>0||n<60);q.glow.material.opacity=.5*sky.power
   if(n<30){if(!first||n<first.n){second=first;first={q,n}}else if(!second||n<second.n)second={q,n}}
  }
  // 입구를 지나며 등불이 서서히 켜진다.
  const lit=n=>{const q=ease(24-n,0,20)*.4;return q+(1-q)*ease(depth,0,8)}
  for(const [i,o] of [first,second].entries()){
   bulbs[i].intensity=o?lit(o.n)*58*(1-ease(o.n,17,30))*sky.power:0
   if(o)bulbs[i].position.set(o.q.x,o.q.y-.5,o.q.z)
  }
  rooms.light(bulbs)
  return {depth,shade:ease(depth,0,24),room:rooms.now}
 }}
}
