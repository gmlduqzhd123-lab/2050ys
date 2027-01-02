import {target44} from './guide44.js'
import {mission44,lighting44} from './weather44.js'
import {alcove44,bench44,classroom44,showcase44,woodland44} from './carpentry44.js'
import {bean,blind43,boards43,corner43,plants43,pupil43,readerDesks43,reading43,tv43} from './study43.js'
import {current43} from './campus43.js'
import {T,canvas} from './art.js'
import {tint35} from './pen35.js'
import {rooms35,doors35,stuff35,bays35,steps35,entry35,FLOOR35,SILL35,CEIL35,nextTask35,roomAt35,floor35,ceiling35} from './rooms35.js'
import {wing35,halls35,inGym43,place35,inFrame35,level35,RISE,indoors35} from './street35.js'
// 본관 안 그림. 방의 나눔과 가구 자리는 rooms35.js의 지어낸 배치를 그대로 쓴다.
// 계단과 계단참의 색과 전시 공간은 학교에서 찍은 영상을 참고했고, 복도와 현관은 같은 색으로 맞췄다. 전시한 글과 그림은 모두 새로 지었다.
// 자리는 긴 벽 기준이다. x는 동쪽, z는 운동장 쪽, y는 본관 마당에서 잰 높이다.
const M=wing35,B=level35+RISE,F=FLOOR35,LINE=1.05,FOOT=.12,S=steps35
const noise=(a,b=0)=>{const n=Math.sin(a*127.1+b*311.7)*43758.5453;return n-Math.floor(n)}
// 크림색 벽 아래에 하늘색 띠를 두르고 짙은 밤색 걸레받이를 댄다. 바닥은 베이지색 장판이다.
const band=0xadc0e1,skirt=0x6b4a3b,vinyl=[1.3,0xa9947a,0xb09b81]
const white=0xebe3cf,frame=0xe9ebe6,wood=0xb98d5c,dark=0x3a3f41,steel=0xaab2b2
const base=q=>q.floor*F+SILL35

// 나무 결은 어두운 그림이라 색을 밝혀 곱한다.
const warm=(c,name)=>name==='wood'&&typeof c==='number'?tint35(c).map(v=>v*3):c
const brush=pen=>({
 at:(...a)=>pen.at(...a),point:(...a)=>pen.point(...a),tube:(...a)=>pen.tube(...a),panel:(...a)=>pen.panel(...a),
 face:(p,c,name,...a)=>pen.face(p,warm(c,name),name,...a),box:(c,x,y,z,w,h,d,name,...a)=>pen.box(warm(c,name),x,y,z,w,h,d,name,...a)
})
// 방 이름표, 칠판, 안내문, 책등을 한 장에 모은 그림판.
const W=1024,H=1536,plates={}
export const insidePlates35=plates
const slot=(key,x,y,w,h)=>{plates[key]=[(x+1.5)/W,1-(y+h-1.5)/H,(x+w-1.5)/W,1-(y+1.5)/H]}
const names=['급식실','보건실','구호 교실','교실','음악실','비품 창고','전기실','방송실','과학실','도서실','화장실','중앙 현관']
names.forEach((t,i)=>slot(t,i%4*256,Math.floor(i/4)*48,256,48))
const ways=['↑ 2층 방송실 · 도서실','← 보건실 · 급식실','전기실 · 교실 →','방송 중']
ways.forEach((t,i)=>slot(t,i*256,144,256,48))
slot('fiction',0,192,512,128);slot('relief',512,192,512,128)
slot('class',0,320,512,160);slot('music',512,320,512,160);slot('science',0,480,512,160)
slot('plan',512,480,320,200);slot('menu',832,480,192,200)
slot('books0',0,640,512,96);slot('books1',0,736,512,96);slot('books2',0,832,512,96)
for(let i=0;i<4;i++)slot('art'+i,512+i*128,680,128,152)
slot('clock',512,832,96,96);slot('gauge',608,832,192,96);slot('mixer',800,832,224,96);slot('cross',0,928,96,96);slot('sheet',96,928,96,96);slot('keys',192,928,256,48)
slot('woodland',452,931,568,90)
// 계단참 전시 공간에 붙이는 것.
slot('peg',0,1024,240,240);for(let i=0;i<6;i++)slot('page'+i,244+i*100,1024,96,136)
slot('scene0',846,1024,176,128);slot('scene1',846,1154,176,128);slot('memo0',244,1164,200,130);slot('memo1',448,1164,200,130);slot('title0',652,1164,190,130)
slot('booklet',0,1298,110,150);for(let i=0;i<4;i++)slot('card'+i,114+i*92,1298,88,120);for(let i=0;i<3;i++)slot('draw'+i,486+i*100,1298,96,96)
slot('tactile',790,1298,96,96);slot('cover0',890,1298,64,88);slot('cover1',957,1298,64,88);slot('title1',114,1424,200,64);slot('title2',318,1424,200,64);slot('title3',522,1398,200,134)
const font='"Malgun Gothic",sans-serif'
export const insideSigns35=()=>canvas(W,H,g=>{
 g.textAlign='center';g.textBaseline='middle'
 const put=(t,x,y,size,color,wide=1e3,weight=800)=>{g.font=weight+' '+size+'px '+font;g.fillStyle=color;g.fillText(t,x,y,wide)}
 const rect=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 names.forEach((t,i)=>{const x=i%4*256,y=Math.floor(i/4)*48;rect(t==='화장실'?'#2f5f86':'#2c5c4c',x,y,256,48);put(t,x+128,y+25,30,'#f6f2df',236)})
 ways.forEach((t,i)=>{const x=i*256;rect(i===3?'#a5281e':'#2c5c4c',x,144,256,48);put(t,x+128,169,i===3?32:24,i===3?'#fff0dc':'#f6f2df',240)})
 rect('#f3efdf',0,192,512,128);rect('#b0402f',0,192,512,34);put('안내',256,210,22,'#fff3df');put('방의 구조와 전시 글은',256,252,27,'#26332f',480);put('게임용으로 새로 만들었습니다',256,290,27,'#26332f',480)
 rect('#1f6a78',512,192,512,128);put('임시 구호소',768,236,46,'#f0fbf6');put('뛰지 말고 걸어 주세요',768,290,26,'#d3ece9')
 const chalk=(x,y,t,sub)=>{rect('#28473a',x,y,512,160);for(let i=0;i<60;i++){g.fillStyle='rgba(220,235,225,'+noise(i,x)*.05+')';g.fillRect(x+noise(i,1)*470,y+noise(i,2)*140,40,12)}put(t,x+256,y+62,40,'#eef4ea',470,600);put(sub,x+256,y+116,25,'#f0dfa0',470,600)}
 rect('#192b36',0,320,512,160)
 rect('#24404b',0,320,512,31);rect('#f6835f',21,330,12,12)
 put('한려 방송실     ·     비상 안내',247,336,24,'#caf2ed',422,600)
 put('모두 무사히 다시 만나요',256,391,41,'#fbf9f0',479,700)
 put('비상 소집 장소는 운동장입니다',256,447,30,'#f3cb80',450,600)
 chalk(512,320,'','오늘 배울 노래 · 여수의 봄 바다');g.strokeStyle='rgba(235,242,232,.8)';g.lineWidth=1.6;for(let k=0;k<5;k++){g.beginPath();g.moveTo(552,345+k*11);g.lineTo(984,345+k*11);g.stroke()}for(let k=0;k<11;k++){g.fillStyle='#eef4ea';g.beginPath();g.ellipse(590+k*36,389-[0,2,4,3,1,2,5,4,2,1,0][k]*5.5,7,5,-.3,0,7);g.fill();g.fillRect(595+k*36,358-[0,2,4,3,1,2,5,4,2,1,0][k]*5.5,2,31)}
 chalk(0,480,'물을 깨끗하게 거르는 방법','① 가라앉히기　② 거르기　③ 끓이기')
 // 지어낸 층별 안내도.
 rect('#f3efdf',512,480,320,200);put('층별 안내',672,496,17,'#26332f')
 for(const f of [0,1])for(const q of rooms35)if(q.floor===f&&q.id!=='stairs'){const X=a=>520+(a+45)*3.37,Z=b=>(f?570:650)+(b+.3)*5.6,x=X(q.a0),y=Z(q.b0),w=(q.a1-q.a0)*3.37,h=(q.b1-q.b0)*5.6;rect(q.id.startsWith('hall')?'#d5dccb':'#b8d3cd',x,y,w-1,h-1);if(!q.id.startsWith('hall'))put(q.name.replace('중앙 ',''),x+w/2,y+h/2,9,'#26332f',w-2)}
 put('2층',530,556,12,'#a5281e');put('1층',530,674,12,'#a5281e')
 rect('#f7f0da',832,480,192,200);rect('#d49b33',832,480,192,40);put('오늘의 배식',928,501,24,'#2c2f2c');['주먹밥','된장국','데친 나물','끓인 물'].forEach((t,i)=>put(t,928,546+i*34,25,'#3a3f41'))
 // 책등.
 const tones=['#7d3a34','#2f5a6b','#8a7a3a','#4a5f3e','#6b4a6a','#c2b28d','#3a4650','#a5653a','#d8cfb8']
 for(let r=0;r<3;r++){rect('#2a211a',0,640+r*96,512,96);for(let x=2,i=0;x<506;i++){const w=8+noise(i,r)*11,h=62+noise(i,r+4)*28;g.fillStyle=noise(i,r+9)>.95?'#2a211a':tones[Math.floor(noise(i*3,r)*9)];g.fillRect(x,640+r*96+94-h,w-1.4,h);g.fillStyle='rgba(255,245,215,.55)';g.fillRect(x+2,640+r*96+94-h+12,w-5.4,5);x+=w}}
 // 벽 그림: 바다, 해, 산, 손 씻기 안내.
 woodland44(g,452,931)
 const art=(i,sky,f)=>{const x=512+i*128;rect('#f5f1e4',x,680,128,152);rect(sky,x+8,688,112,136);f(x+8,688)}
 art(0,'#a9d5e4',(x,y)=>{rect('#2f7fa3',x,y+80,112,56);g.fillStyle='#c0482f';g.beginPath();g.moveTo(x+30,y+84);g.lineTo(x+84,y+84);g.lineTo(x+72,y+100);g.lineTo(x+40,y+100);g.fill();rect('#fff6e0',x+54,y+40,4,44);g.fillStyle='#fff6e0';g.beginPath();g.moveTo(x+60,y+42);g.lineTo(x+86,y+78);g.lineTo(x+60,y+78);g.fill()})
 art(1,'#f6cf7e',(x,y)=>{g.fillStyle='#e2622f';g.beginPath();g.arc(x+56,y+58,26,0,7);g.fill();rect('#4f8a4f',x,y+98,112,38)})
 art(2,'#cfe3d2',(x,y)=>{g.fillStyle='#4a7a55';g.beginPath();g.moveTo(x,y+136);g.lineTo(x+38,y+38);g.lineTo(x+70,y+100);g.lineTo(x+88,y+66);g.lineTo(x+112,y+136);g.fill()})
 art(3,'#e6f1f4',(x,y)=>{put('손을',x+56,y+34,24,'#1f4c86');put('씻어요',x+56,y+64,24,'#1f4c86');g.fillStyle='#4d9cc4';for(const k of [30,56,82]){g.beginPath();g.arc(x+k,y+108,9,0,7);g.fill()}})
 rect('#f2f0e8',512,832,96,96);g.fillStyle='#fdfdf8';g.strokeStyle='#26332f';g.lineWidth=5;g.beginPath();g.arc(560,880,42,0,7);g.fill();g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(560,880);g.lineTo(560,852);g.moveTo(560,880);g.lineTo(582,890);g.stroke()
 rect('#59666a',608,832,192,96);for(const k of [0,1,2]){g.fillStyle='#f1efe2';g.beginPath();g.arc(640+k*60,868,22,0,7);g.fill();g.strokeStyle='#b0402f';g.lineWidth=3;g.beginPath();g.moveTo(640+k*60,868);g.lineTo(640+k*60+Math.cos(k*2+3.6)*17,868+Math.sin(k*2+3.6)*17);g.stroke();rect(k?'#4fae6a':'#d8463a',630+k*60,900,20,14)}
 rect('#22282b',800,832,224,96);for(let k=0;k<13;k++){rect('#11161a',810+k*16,842,4,64);rect(k%4===1?'#d8463a':'#e8e4d6',806+k*16,846+noise(k,3)*46,12,9);rect(['#4fae6a','#d9b13b'][k%2],807+k*16,914,9,6)}
 rect('#f7f7f2',0,928,96,96);rect('#c23a2c',37,942,22,68);rect('#c23a2c',14,965,68,22)
 rect('#fbf7e6',96,928,96,96);rect('#b0402f',96,928,96,20);for(let k=0;k<6;k++)rect('#5c6a66',106,956+k*11,40+noise(k,8)*34,4)
 rect('#faf8ef',192,928,256,48);for(let k=0;k<36;k++)rect('#c9c5b6',192+k*7.1,928,1,48);for(let k=0;k<36;k++)if([1,1,0,1,1,1,0][k%7])rect('#1b1d1f',192+k*7.1+4.6,928,5,28)
 display(g,rect,put)
})

// 계단참 전시물. 학생의 작품이나 이름은 옮기지 않고 빈칸과 줄, 지어낸 그림으로 채운다.
function display(g,rect,put){
 const disc=(c,x,y,r,k=1)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,r*k,0,0,7);g.fill()},shape=(c,...p)=>{g.fillStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()}
 const lines=(x,y,w,n,gap,seed,c='#77786f')=>{for(let k=0;k<n;k++)rect(c,x,y+k*gap,w*(.62+noise(k,seed)*.38),1.6)}
 rect('#d2dadd',0,1024,240,240);for(let i=0;i<20;i++)for(let j=0;j<20;j++)disc('#525d62',6+i*12,1030+j*12,2)
 const bay=(x,y,w,h,k)=>{rect(['#a9d3e2','#f3c98a','#c4dcc2'][k%3],x,y,w,h);rect(['#3b82a4','#7a5a78','#5f8a5c'][k%3],x,y+h*.62,w,h*.38);shape(['#5d8a6a','#8d5a52','#3f6d53'][k%3],[x,y+h*.64],[x+w*.3,y+h*.3],[x+w*.55,y+h*.56],[x+w*.78,y+h*.36],[x+w,y+h*.64])}
 for(let i=0;i<6;i++){const x=244+i*100,y=1024;rect(i<3?'#f2dc4f':'#b9c4ec',x,y,96,136);rect('#fbfaf6',x+7,y+7,82,122);lines(x+14,y+16,46,1,1,i,'#3c4350');if(i%3===2){lines(x+14,y+26,68,15,6,i);disc(['','','#e08aa0','','','#5fae7a'][i],x+74,y+116,6)}else{lines(x+14,y+26,68,8,6,i);bay(x+14,y+80,68,40,i)}}
 // 밤바다의 다리와 동백 언덕.
 rect('#f6f3ea',846,1024,176,128);rect('#2f3f78',852,1030,164,116);rect('#d9743f',852,1078,164,22);rect('#f0a94c',852,1094,164,10);rect('#24476a',852,1104,164,42);for(const x of [900,966]){rect('#f4efe0',x,1050,4,56);for(let k=1;k<6;k++){g.strokeStyle='#f4efe0';g.lineWidth=1;g.beginPath();g.moveTo(x+2,1052);g.lineTo(x+2-k*8,1100);g.moveTo(x+2,1052);g.lineTo(x+2+k*8,1100);g.stroke()}}rect('#f4efe0',852,1100,164,4)
 rect('#f6f3ea',846,1154,176,128);rect('#cfe6ef',852,1160,164,116);shape('#6fae6a',[852,1276],[852,1236],[910,1212],[970,1230],[1016,1206],[1016,1276]);for(let k=0;k<14;k++){const x=864+noise(k,21)*142,y=1240+noise(k,22)*30;disc('#c8283c',x,y,5);disc('#f1c94a',x,y,2)}disc('#f4b64a',986,1180,12)
 const memo=(x,y,edge,sheet,seed)=>{rect(edge,x,y,200,130);rect(sheet,x+34,y+9,157,112);rect('#fbfaf6',x+8,y+20,20,90);[...'남기는 말'].filter(c=>c!==' ').forEach((c,i)=>put(c,x+18,y+36+i*19,15,'#26332f'));for(let k=0;k<11;k++){g.save();g.translate(x+54+k%4*38,y+30+Math.floor(k/4)*36);g.rotate((noise(k,seed)-.5)*.4);rect('#eee879',-13,-12,27,25);lines(-9,-7,18,4,5,k+seed,'#8b8a4a');g.restore()}for(const [a,b] of [[6,8],[193,8],[6,122],[193,122]]){disc('#d8455e',x+a,y+b,6);disc('#5a9a52',x+a+(a<99?9:-9),y+b,4,.6)}}
 memo(244,1164,'#2f6a44','#e6c6ae',31);memo(448,1164,'#a5382c','#d8c8d8',37)
 rect('#c08a2c',652,1164,190,130);rect('#fdf9ee',660,1172,174,114);put('우리 마을',747,1204,30,'#b0522c',160);put('이야기 마당',747,1238,26,'#b0522c',160);for(let k=0;k<7;k++)disc(k%2?'#e08a4a':'#d8b04a',674+k*24,1272,6,.7)
 // 노란 공책.
 rect('#ece23c',0,1298,110,150);put('여수',38,1318,20,'#2b4d9a',60);put('기억 공책',52,1340,17,'#2b4d9a',84);disc('#f0a030',56,1386,32,.62);for(const [x,c] of [[34,'#c0482f'],[52,'#3b82a4'],[72,'#5f8a5c']]){disc('#f3d3b0',x,1368,6);rect(c,x-6,1374,12,13)}rect('#fbfaf6',34,1412,46,11);for(let k=0;k<18;k++)rect('#8f8a2a',2,1303+k*8,4,3)
 // 난간에 거는 그림: 등대, 갈매기, 동백, 고래.
 for(let i=0;i<4;i++){const x=114+i*92,y=1298;rect(['#f4f1e6','#8566b8','#f4f1e6','#d9ccb0'][i],x,y,88,120);rect(['#bfe0ea','#efe9f4','#f7ecd6','#cfe2ea'][i],x+8,y+8,72,104);if(i===0){rect('#3b82a4',x+8,y+86,72,26);shape('#f7f7f2',[x+34,y+90],[x+38,y+42],[x+50,y+42],[x+54,y+90]);rect('#c0392b',x+36,y+56,16,10);rect('#c0392b',x+36,y+32,16,10)}else if(i===1){for(const [a,b] of [[26,40],[54,62],[34,86]])shape('#5a5f78',[x+a-14,y+b-8],[x+a,y+b],[x+a+14,y+b-8],[x+a,y+b+6])}else if(i===2){for(const [a,b] of [[30,44],[56,66],[34,88]]){disc('#4f8a4f',x+a+10,y+b+8,9,.6);disc('#cf2f45',x+a,y+b,12);disc('#f1c94a',x+a,y+b,4)}}else{disc('#4a86b8',x+42,y+66,26,.62);shape('#4a86b8',[x+62,y+62],[x+78,y+48],[x+78,y+80]);disc('#f7f7f2',x+30,y+62,2.4);disc('#8fc4dc',x+36,y+36,3);disc('#8fc4dc',x+30,y+28,3)}}
 for(let i=0;i<3;i++){const x=486+i*100,y=1298;rect('#fbfbf8',x,y,96,96);g.strokeStyle='#3a4046';g.lineWidth=1.6;g.beginPath();if(i===0){g.moveTo(x+24,y+72);g.lineTo(x+24,y+44);g.lineTo(x+48,y+26);g.lineTo(x+72,y+44);g.lineTo(x+72,y+72);g.closePath();g.moveTo(x+42,y+72);g.lineTo(x+42,y+54);g.lineTo(x+54,y+54);g.lineTo(x+54,y+72)}else if(i===1){g.moveTo(x+18,y+62);g.lineTo(x+78,y+62);g.lineTo(x+66,y+76);g.lineTo(x+30,y+76);g.closePath();g.moveTo(x+48,y+60);g.lineTo(x+48,y+24);g.lineTo(x+70,y+54);g.lineTo(x+48,y+54)}else for(let k=0;k<4;k++){g.moveTo(x+14,y+34+k*13);g.quadraticCurveTo(x+34,y+22+k*13,x+50,y+34+k*13);g.quadraticCurveTo(x+66,y+46+k*13,x+82,y+34+k*13)}g.stroke();if(i===1)rect('rgba(216,69,94,.75)',x+49,y+30,10,18)}
 rect('#dfa31c',790,1298,96,96);for(let i=0;i<6;i++)for(let j=0;j<6;j++){disc('#9c6c0c',799.5+i*15.5,1308+j*15.5,5);disc('#f3bf45',798.5+i*15.5,1306.5+j*15.5,4.2)}
 for(const [x,c,d] of [[890,'#e9c3c0','#5b4a86'],[957,'#cfe3a8','#3c6a4a']]){rect(c,x,1298,64,88);rect(d,x+8,1310,48,5);rect(d,x+8,1320,34,4);disc(d,x+32,1358,13,.8)}
 for(const [x,t,c,d] of [[114,'여수의 어제','#e9d9b0','#7a4a22'],[318,'여수의 오늘','#a9cbe8','#23508a']]){rect(d,x,1424,200,64);rect(c,x+5,1429,190,54);put(t,x+100,1457,30,d,176)}
 rect('#3f8a4c',522,1398,200,134);rect('#e6e08a',531,1407,182,116);for(let k=0;k<3;k++){g.save();g.translate(566+k*56,1444);g.rotate([-.1,.06,-.04][k]);rect('#fbfaf6',-25,-20,50,40);rect('#8a8f90',-22,-17,44,30);shape('#5d6466',[-22,13],[-8,-6],[4,6],[14,-4],[22,13]);g.restore()}rect('#fdf9ee',548,1478,148,34);put('마을의 발자취',622,1496,21,'#2f6a44',140);for(const [x,y] of [[527,1403],[717,1403],[527,1527],[717,1527]])disc('#e58aa4',x,y,8)
}

// 판 하나를 바라보는 쪽에 맞춰 뒤집어 그린다. 점은 긴 벽 기준 자리다.
function flat(pen,v,want,color,name='',scale=2,shade=null){
 const [a,b,c,d]=v,u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[d[0]-a[0],d[1]-a[1],d[2]-a[2]]
 const n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],turn=n[0]*want[0]+n[1]*want[1]+n[2]*want[2]<0
 const p=turn?[b,a,d,c]:v,s=shade&&turn?[shade[1],shade[0],shade[3],shade[2]]:shade
 pen.face(p.map(q=>pen.point(...q)),color,name,scale,s)
}
const UP=[0,1,0],DOWN=[0,-1,0],facing={s:[0,0,1],n:[0,0,-1],e:[1,0,0],w:[-1,0,0]}
// 벽의 한 점. u는 벽을 따라간 자리, d는 벽 속으로 들어간 깊이다.
const spot=(dir,k,u,y,d=0)=>dir==='s'?[u,y,k-d]:dir==='n'?[u,y,k+d]:dir==='e'?[k-d,y,u]:[k+d,y,u]
// 구멍을 비우고 벽을 칠한다. 아래는 색 띠, 위는 흰 벽이고 바닥과 천장 가까이는 조금 어둡다.
const cornice=(pen,dir,k,a,b,y1)=>{const o=-.045,p=y1-.075;flat(pen,[spot(dir,k,a,p,o),spot(dir,k,b,p,o),spot(dir,k,b,y1+.02,o),spot(dir,k,a,y1+.02,o)],facing[dir],0xe9e6dc);flat(pen,[spot(dir,k,a,p,o),spot(dir,k,b,p,o),spot(dir,k,b,p,.01),spot(dir,k,a,p,.01)],DOWN,0xcfccc0)}
function side(pen,dir,k,u0,u1,y0,y1,holes=[],low=band,high=white){
 const cuts=[...new Set([u0,u1,...holes.flatMap(h=>[h[0],h[1]])])].filter(u=>u>=u0-1e-6&&u<=u1+1e-6).sort((a,b)=>a-b),tone=y=>.51+.49*Math.min(1,(y-y0)/.94)-.28*Math.max(0,1-(y1-y)/.82)
 for(let i=1;i<cuts.length;i++){
  const a=cuts[i-1],b=cuts[i],m=(a+b)/2;if(b-a<1e-4)continue
  const inside=holes.filter(h=>m>h[0]&&m<h[1])
  // 천장과 만나는 줄에 몰딩을 대어 틈으로 햇빛이 새지 않게 한다.
  if(!inside.some(h=>h[3]>=y1))cornice(pen,dir,k,a,b,y1)
  const trim=low===band?0:.05,marks=[...new Set([y0,y1,y0+FOOT,y0+LINE,y0+LINE+trim,y1-.7])].concat([...inside.flatMap(h=>[h[2],h[3]])]).filter(y=>y>=y0&&y<=y1).sort((p,q)=>p-q)
  for(let j=1;j<marks.length;j++){
   const p=marks[j-1],q=marks[j],c=(p+q)/2;if(q-p<1e-4||inside.some(h=>c>h[2]&&c<h[3]))continue
   const shade=u=>.67+.33*Math.min(1,Math.min(u-u0,u1-u)/.62)
   const t=[tone(p)*shade(a),tone(p)*shade(b),tone(q)*shade(b),tone(q)*shade(a)]
   flat(pen,[spot(dir,k,a,p),spot(dir,k,b,p),spot(dir,k,b,q),spot(dir,k,a,q)],facing[dir],c<y0+FOOT?skirt:c<y0+LINE?low:c<y0+LINE+trim?0x8a7350:high,'',2,t)
  }
 }
}
// 구멍의 두께.
function reveal(pen,dir,k,depth,[u0,u1,y0,y1],color=0xdedbd0,floor=true){
 const P=(u,y,d)=>spot(dir,k,u,y,d),along=dir==='s'||dir==='n'?[1,0,0]:[0,0,1],back=along.map(v=>-v)
 flat(pen,[P(u0,y0,0),P(u0,y0,depth),P(u0,y1,depth),P(u0,y1,0)],along,color,'',2,[.8,.9,.9,.8]);flat(pen,[P(u1,y0,0),P(u1,y0,depth),P(u1,y1,depth),P(u1,y1,0)],back,color,'',2,[.8,.9,.9,.8])
 flat(pen,[P(u0,y1,0),P(u1,y1,0),P(u1,y1,depth),P(u0,y1,depth)],DOWN,color,'',2,[.7,.7,.7,.7]);if(floor)flat(pen,[P(u0,y0,0),P(u1,y0,0),P(u1,y0,depth),P(u0,y0,depth)],UP,color)
}
// 창틀. 벽 두께 가운데에 흰 살을 세운다.
function glazing(pen,dir,k,[u0,u1,y0,y1],depth,cols=4,color=frame){
 const flatways=dir==='s'||dir==='n',c=dir==='s'||dir==='e'?k-depth:k+depth,bar=(u,y,w,h)=>flatways?pen.box(color,u,y,c,w,h,.05,'',2,true):pen.box(color,c,y,u,.05,h,w,'',2,true),m=(u0+u1)/2
 bar(m,y0+.03,u1-u0,.06);bar(m,y1-.03,u1-u0,.06);bar(m,y1-(y1-y0)*.27,u1-u0,.05)
 for(let i=0;i<=cols;i++)bar(u0+.025+(u1-u0-.05)*i/cols,(y0+y1)/2,.05,y1-y0)
}
function floor(pen,a0,a1,b0,b1,y,style,id){
 if(style==='wood')return boards43(pen,a0,a1,b0,b1,y,stuff35.filter(q=>q.room===id&&!q.ghost))
 const [size,p,q]=style,n=Math.max(1,Math.round((a1-a0)/size)),m=Math.max(1,Math.round((b1-b0)/size))
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const x=a0+(a1-a0)*i/n,z=b0+(b1-b0)*j/m,X=a0+(a1-a0)*(i+1)/n,Z=b0+(b1-b0)*(j+1)/m;flat(pen,[[x,y,Z],[X,y,Z],[X,y,z],[x,y,z]],UP,(i+j)%2?p:q)}
}
const ceiling=(pen,a0,a1,b0,b1,y)=>flat(pen,[[a0,y,b0],[a1,y,b0],[a1,y,b1],[a0,y,b1]],DOWN,[.94,.92,.86],'',2,[.78,.8,.95,.89])
// 천장 전등 자리. 그림과 빛이 같은 자리를 쓴다.
export const lamps35In=rooms35.flatMap(q=>{
 if(q.id==='stairs')return [[S.a0+2.1,F+SILL35+CEIL35,-5.2,1],[S.a0+2.1,F+SILL35+CEIL35,-1.9,1]]
 const n=Math.max(1,Math.round((q.a1-q.a0)/(q.id.startsWith('hall')?5.2:4.2))),m=Math.max(1,Math.round((q.b1-q.b0)/3.4)),out=[]
 for(let i=0;i<n;i++)for(let j=0;j<m;j++)out.push([q.a0+(q.a1-q.a0)*(i+.5)/n,base(q)+CEIL35,q.b0+(q.b1-q.b0)*(j+.5)/m,q.floor])
 return out
})
const looks={lobby:[band,vinyl],cafe:[0xe2cfa0,[1.1,0xc3bda9,0xb2ad9c]],clinic:[0xc3dbe0,[1.1,0xc9cec8,0xb9c1bd]],shelter:[0xd8c493,'wood'],class:[0xc4d6a8,'wood'],music:[0xdcb9a0,'wood'],store:[0xb7bab0,[1.4,0x9c9c92,0x94958b]],power:[0x9fa7a2,[1.6,0x85877f,0x7d8079]],studio:[0x7f7a70,[1.3,0x5d6266,0x585d61]],science:[0xb6cbd6,[1.1,0xb4b7ae,0xa7aba3]],library:[0xcdb288,'wood']}
const door=q=>q.turned?[q.b-q.wide/2,q.b+q.wide/2,0,2.15]:[q.a-q.wide/2,q.a+q.wide/2,0,q.open?2.62:2.15]
const lift=(h,y)=>[h[0],h[1],h[2]+y,h[3]+y]
// 바깥 창은 외벽에 그린 창과 같은 자리다.
const outer=(q,skip=()=>false)=>bays35.filter(c=>c>q.a0&&c<q.a1&&!skip(c)).map(c=>[c-1.72,c+1.72,.9+q.floor*F,2.74+q.floor*F])
const lit=['cafe','clinic','shelter','class','music','science']
// 복도 쪽 창. 문과 문 사이에 낸다.
const inner=q=>{
 if(!lit.includes(q.id))return []
 const list=doors35.filter(d=>d.room===q.id&&!d.turned).sort((a,b)=>a.a-b.a),out=[];let from=q.a0+.45
 for(const d of [...list,null]){const to=d?d.a-d.wide/2-.35:q.a1-.45,n=Math.floor((to-from+.3)/2.2);for(let i=0;i<n;i++){const w=(to-from+.3)/n;out.push([from+w*i,from+w*(i+1)-.3,1.12,2.3])}if(d)from=d.a+d.wide/2+.35}
 return out
}
const bumps=[[-28.7,-24.3],[-14.4,-9.2],[-.1,8.5],[17.1,23.2]]
const north=q=>bays35.filter(c=>c-1.72>q.a0&&c+1.72<q.a1&&!bumps.some(([a,b])=>c+1.72>a&&c-1.72<b)).map(c=>[c-1.72,c+1.72,1.15+q.floor*F,2.6+q.floor*F])
const plate=(pens,key,dir,a,y,b,w,h,tint=0xffffff)=>{const p=place35(M,a,b);pens.sign.at(p.x,B+y,p.z,M.yaw+{s:0,n:Math.PI,e:-Math.PI/2,w:Math.PI/2}[dir]);const [x0,y0,x1,y1]=plates[key];pens.sign.panel(tint,0,0,0,w,h,'',1,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]]);pens.sign.at(M.x,B,M.z,M.yaw)}
// 문 위 이름표와 복도로 튀어나온 이름표, 열어 둔 미닫이문.
function doorway(pens,q,room){
 const pen=pens.solid,y=base(room),h=2.15,name=room.name
 if(q.turned){plate(pens,name,'w',q.a-.115,y+2.45,q.b,1.3,.25);return}
 const out=q.b<-9?'s':'n',k=out==='s'?-9.95:-7.35,d=out==='s'?1:-1
 plate(pens,name,out,q.a,y+2.42,k+d*.03,1.3,.25);pen.box(0x2c5c4c,q.a,y+2.42,k+d*.012,1.36,.31,.02)
 pen.box(0x2c5c4c,q.a-q.wide/2-.32,y+2.5,k+d*.36,.05,.3,.72,'',2,true);for(const e of [-1,1])plate(pens,name,e>0?'e':'w',q.a-q.wide/2-.32+e*.03,y+2.5,k+d*.36,.68,.2)
 if(q.open)return
 // 문틀과 옆으로 밀어 둔 문.
 for(const e of [-1,1])pen.box(0x8e6a42,q.a+e*(q.wide/2-.03),y+h/2,q.b,.06,h,.24);pen.box(0x8e6a42,q.a,y+h-.03,q.b,q.wide,.06,.24,'',2,true)
 const x=q.a+q.wide/2+.42,z=k+d*.035;pen.box(wood,x,y+h/2,z,.86,h,.05,'wood',1.6,false);pen.box(0xc9dde0,x,y+1.52,z,.5,.72,.06);pen.box(dark,x-.34,y+1.02,z,.05,.2,.08)
}
function shell(pens,q){
 const pen=pens.solid,y=base(q),top=y+CEIL35,[low,style]=looks[q.id],own=doors35.filter(d=>d.room===q.id)
 floor(pen,q.a0,q.a1,q.b0,q.b1,y,style,q.id);ceiling(pen,q.a0,q.a1,q.b0,q.b1,top)
 const doors=own.filter(d=>!d.turned).map(d=>lift(door(d),y))
 if(q.id==='power'){
  side(pen,'s',q.b0,q.a0,q.a1,y,top,[],low,0xc9cbc3);side(pen,'n',q.b1,q.a0,q.a1,y,top,doors,low,0xc9cbc3);side(pen,'e',q.a0,q.b0,q.b1,y,top,[],low,0xc9cbc3);side(pen,'w',q.a1,q.b0,q.b1,y,top,[],low,0xc9cbc3);return
 }
 const high=q.id==='studio'?0xa9a497:white,glass=inner(q).map(h=>lift(h,y)),entry=q.id==='lobby'?[[entry35.a-1.85,entry35.a+1.85,0,2.7]]:[],windows=outer(q,c=>q.id==='lobby'&&Math.abs(c-entry35.a)<1)
 // 도서실은 복도까지 넓게 쓰므로 북쪽 벽이 바깥벽이고 문은 서쪽에 있다.
 if(q.id==='library'){
  const back=north(q);side(pen,'s',q.b0,q.a0,q.a1,y,top,back,low,high);for(const h of back){reveal(pen,'s',q.b0,.25,h);glazing(pen,'s',q.b0,h,.14)}
  side(pen,'e',q.a0,q.b0,q.b1,y,top,own.map(d=>lift(door(d),y)),low,high)
  const ends=[-7.43,-2.81].map(c=>[c-1.6,c+1.6,.9+F,2.74+F]);side(pen,'w',q.a1,q.b0,q.b1,y,top,ends,low,high);for(const h of ends){reveal(pen,'w',q.a1,.3,h);glazing(pen,'w',q.a1,h,.16)}
 }else{
  side(pen,'s',q.b0,q.a0,q.a1,y,top,[...doors,...glass],low,high);side(pen,'e',q.a0,q.b0,q.b1,y,top,[],low,high);side(pen,'w',q.a1,q.b0,q.b1,y,top,[],low,high)
  for(const h of doors)reveal(pen,'s',q.b0,.2,h,0xd5d1c4,true);for(const h of glass){reveal(pen,'s',q.b0,.2,h);glazing(pen,'s',q.b0,h,.1,2)}
 }
 side(pen,'n',q.b1,q.a0,q.a1,y,top,[...windows,...entry],low,high)
 for(const h of windows){
  reveal(pen,'n',q.b1,.31,h);glazing(pen,'n',q.b1,h,.2)
  if(q.id==='library'||q.id==='class')blind43(pen,q.id,h,q.b1,y)
  else if(['clinic','shelter','music'].includes(q.id))for(const d of [-1,1]){const x=d<0?h[0]-.02:h[1]+.02;for(let k=0;k<3;k++)pen.box([0xe3d6b4,0xd9cba6,0xe8dcbd][k],x-d*k*.13,(h[2]+h[3])/2-.06,q.b1-.07-.02*(k%2),.14,h[3]-h[2]+.4,.05)}
 }
 for(const h of entry){reveal(pen,'n',q.b1,.35,[h[0],h[1],0,h[3]],0xdedbd0,false);flat(pen,[[h[0],y,q.b1],[h[1],y,q.b1],[h[1],.03,.02],[h[0],.03,.02]],UP,0x8b8f8a)}
}
// 복도 한 토막.
function corridor(pens,q,a0,a1){
 const pen=pens.solid,y=base(q),top=y+CEIL35,style=vinyl,cut=h=>h[1]>a0+.01&&h[0]<a1-.01
 floor(pen,a0,a1,q.b0,q.b1,y,style);ceiling(pen,a0,a1,q.b0,q.b1,top)
 const near=rooms35.filter(r=>r.floor===q.floor&&!r.id.startsWith('hall')&&r.id!=='stairs'&&r.id!=='power'&&r.id!=='library'),holes=near.flatMap(r=>[...doors35.filter(d=>d.room===r.id).map(d=>lift(door(d),y)),...inner(r).map(h=>lift(h,y))])
 holes.push(q.floor?[S.mid1,S.a1,y-1,top+1]:[S.a0,S.mid0,y-1,top+1]);side(pen,'n',q.b1,a0,a1,y,top,holes.filter(cut))
 const windows=north(q).filter(cut),back=q.floor?[]:doors35.filter(d=>d.room==='power').map(d=>lift(door(d),y)).filter(cut)
 side(pen,'s',q.b0,a0,a1,y,top,[...windows,...back]);for(const h of windows){reveal(pen,'s',q.b0,.25,h);glazing(pen,'s',q.b0,h,.14)}for(const h of back)reveal(pen,'s',q.b0,.25,h,0xc4c2b6)
}
// 벽에 붙은 작은 것들: 화장실 문, 소화기, 그림, 안내 화살표.
function trims(pens,list){
 const pen=pens.solid
 for(const [look,a,extra] of list){
  if(look==='toilet'){pen.box(0x8fa6b0,a,SILL35+1.05,-9.93,1,2.1,.05);pen.box(0xd5dfe2,a,SILL35+1.5,-9.9,.4,.5,.03);pen.box(dark,a+.36,SILL35+1,-9.88,.05,.18,.06);plate(pens,'화장실','s',a,SILL35+2.4,-9.925,.95,.18)}
  if(look==='fire'){const y=(extra||0)*F+SILL35;pen.box(0xb9362b,a,y+.7,-9.87,.5,.86,.16);pen.box(0xf2efe2,a,y+.82,-9.78,.36,.2,.02);pen.tube(0xc23a2c,a+.5,y+.3,-9.8,.09,.09,.5,8);pen.tube(dark,a+.5,y+.6,-9.8,.03,.03,.1,6)}
  if(look==='art')plate(pens,'art'+extra[0],'s',a,extra[1]*F+SILL35+1.75,-9.935,.62,.74)
  if(look==='way')plate(pens,extra[0],extra[1],a,extra[2],extra[3],1.36,.255)
 }
}
// 바닥 선이 비탈을 따라 오르내리는 벽. 걸레받이와 하늘색 띠도 같이 꺾인다. points는 [b, 바닥 높이]다.
function slope(pen,dir,k,points,top){
 for(let i=1;i<points.length;i++){
  const [b0,h0]=points[i-1],[b1,h1]=points[i],strip=(p,q,c,t)=>flat(pen,[spot(dir,k,b0,p(h0)),spot(dir,k,b1,p(h1)),spot(dir,k,b1,q(h1)),spot(dir,k,b0,q(h0))],facing[dir],c,'',2,t),up=v=>h=>h+v,to=v=>()=>v
  strip(up(-.3),up(FOOT+.05),skirt,[.8,.8,.86,.86]);strip(up(FOOT+.05),up(LINE),band,[.82,.82,1,1]);strip(up(LINE),to(top-.7),white);strip(to(top-.7),to(top),white,[1,1,.88,.88]);cornice(pen,dir,k,b0,b1,top)
 }
}
// 계단 앞 점자블록 한 줄.
function tactile(pens,a0,a1,y,b){
 const [x0,y0,x1,y1]=plates.tactile,n=Math.round((a1-a0)/.3),w=(a1-a0)/n
 for(let i=0;i<n;i++)pens.sign.face([pens.sign.point(a0+i*w,y,b+.3),pens.sign.point(a0+i*w+w,y,b+.3),pens.sign.point(a0+i*w+w,y,b),pens.sign.point(a0+i*w,y,b)],0xffffff,'',1,null,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]])
}
// 손전등을 가까이 비춰도 글과 그림이 하얗게 날아가지 않도록 종이를 조금 어둡게 둔다.
const paper=0xcfccc4
// 타공판 하나. 창 쪽 끝에서 안쪽으로 u, 판 아래에서 v를 재어 붙인다. 창 쪽 끝에는 작은 책 선반이 있다.
function pegboard(pens,dir,k,y,cols,items,notes){
 const pen=pens.solid,B0=-.66,T0=.71,w=cols*T0,h=T0*2,e=dir==='e'?1:-1,at=(key,u,v,pw,ph,d=.034)=>plate(pens,key,dir,k+e*d,y+v,B0-u,pw,ph,paper)
 pen.box(0xc9cfd1,k+e*.014,y+h/2,B0-w/2,.028,h+.03,w+.03)
 for(let i=0;i<cols;i++)for(let j=0;j<2;j++)at('peg',(i+.5)*T0,(j+.5)*T0,T0,T0,.03)
 for(const [key,u,v,pw,ph] of items)at(key,u,v,pw,ph,.036)
 // 글 아래에 붙은 색색의 쪽지.
 for(const [u,v,c] of notes)pen.box([0xd9e24a,0x7fc4dc,0xe7b3c6,0xc9b6e2,0x8fd6b4][c],k+e*.037,y+v,B0-u,.006,.075,.075)
 for(const [u,v,key] of [[.2,.98,'cover0'],[.47,.98,'cover1'],[.2,.52,'cover1'],[.47,.52,'cover0']]){pen.box(0xe9ebe8,k+e*.065,y+v,B0-u,.07,.012,.23);pen.box(0xe9ebe8,k+e*.098,y+v+.02,B0-u,.006,.045,.23);at(key,u,v+.13,.16,.22,.07)}
}
// 계단참 전시 공간: 양쪽 타공판, 창가의 긴 책상과 공책, 이젤, 난간의 종이꽃과 그림.
function* gallery(pens,y,hole){
 const pen=pens.solid,sign=pens.sign,mid=(S.a0+S.a1)/2,low=y+1.18
 pegboard(pens,'e',S.a0,low,5,[['scene1',.98,1.18,.36,.27],['memo0',1.04,.36,.62,.4],['title0',1.44,1.16,.46,.32],['page0',1.56,.42,.25,.36],['scene0',2.02,1.2,.44,.32],['page3',2.02,.77,.25,.36],['page1',2.02,.32,.25,.36],['page4',2.46,1.16,.25,.36],['page2',2.46,.7,.25,.36],['page5',2.9,1.16,.25,.36],['page3',2.9,.7,.25,.36],['page1',2.46,.26,.25,.36],['page4',3.3,1.16,.25,.36],['page0',3.3,.7,.25,.36]],[[1.5,.2,2],[1.6,.19,4],[1.98,.1,1],[2.08,.09,3],[2.42,.05,0],[2.52,.06,1],[2.86,.48,2],[2.96,.47,0],[3.28,.48,4],[3.38,.49,1]])
 pegboard(pens,'w',S.a1,low,4,[['page0',.86,1.12,.27,.39],['page1',1.2,1.12,.27,.39],['title1',1.03,.76,.34,.11],['page2',.86,.42,.27,.39],['page0',1.2,.42,.27,.39],['title3',1.66,1.1,.48,.33],['memo1',1.7,.42,.62,.41],['page3',2.2,1.12,.27,.39],['page4',2.54,1.12,.27,.39],['title2',2.37,.76,.34,.11],['page5',2.2,.42,.27,.39],['page3',2.54,.42,.27,.39]],[[.8,.2,2],[.89,.19,1],[.98,.2,4],[1.2,.19,3],[2.16,.19,0],[2.25,.18,2],[2.5,.19,1],[2.59,.2,0]])
 yield
 // 흰 창틀. 난간 바로 위에 굵은 가로틀이 지나고 그 위는 미닫이, 맨 위는 붙박이다.
 const bar=(a,h,w,t,d=.07)=>pen.box(0xeceeec,a,h,-.24,w,t,d,'',2,true),[u0,u1,v0,v1]=hole,n=3
 for(const h of [v0+.04,v1-.04])bar(mid,h,u1-u0,.08);bar(mid,y+1.4,u1-u0,.13,.1);bar(mid,y+2.02,u1-u0,.1,.09)
 for(let i=0;i<=n;i++)bar(u0+.04+(u1-u0-.08)*i/n,(v0+v1)/2,.09,v1-v0,.09);for(let i=0;i<n;i++)bar(u0+(u1-u0)*(i+.5)/n,y+1.71,.07,.6)
 // 스테인리스 난간과 종이꽃, 매단 그림.
 const R=y+1.24,tint=[0xe75f8e,0x9a66cf,0xf0707c,0xc51f49,0x7ecb58,0xef8a2c,0xe4da38,0x3c32a0,0x45a9dd]
 pen.box(0xc3c9ca,mid,R,-.45,S.a1-S.a0,.05,.05,'',2,true);pen.box(0xaab2b2,mid,R-.09,-.42,S.a1-S.a0,.025,.025);for(const a of [S.a0+.015,S.a1-.015])pen.box(0xaab2b2,a,R,-.45,.03,.12,.12);for(const i of [1,2])pen.box(0xaab2b2,S.a0+(S.a1-S.a0)*i/3,(R+v0)/2,-.43,.04,R-v0,.04)
 for(let i=0;i<12;i++){const a=S.a0+.3+i*.332,h=R+.012,c=tint[(i*4+2)%9];for(let k=0;k<8;k++){const t=k*Math.PI/4+i*.3,p=(r,o)=>[a+Math.cos(t+o)*r,h+Math.sin(t+o)*r,-.486-(r>.03?.012:0)];flat(pen,[p(.012,0),p(.062,-.3),p(.088,0),p(.062,.3)],facing.n,c)}pen.box(0xf0d24a,a,h,-.492,.024,.024,.01)}
 for(let i=0;i<10;i++){const a=S.a0+.46+i*.37;plate(pens,'card'+(i*3+1)%4,'n',a,R-.24,-.462,.2,.273,paper);pen.box(0xd9d4c4,a,R-.24,-.455,.205,.278,.006)}
 yield
 // 접이식 책상 둘. 앞에 회색 타공 가림판, 아래에 바퀴 달린 다리가 있다.
 const q=stuff35.find(o=>o.look==='exhibit'),z=q.b,t=y+q.tall,cover=plates.booklet
 for(const s of [-1,1]){const a=q.a+s*q.w/2,w=q.w-.02;pen.box(0xf2c88e,a,t-.015,z,w,.03,q.h*2,'wood',1.6,true);pen.box(0x8d939a,a,t-.2,z-q.h+.07,w-.16,.32,.02);for(const e of [-1,1]){pen.box(dark,a+e*(w/2-.1),y+q.tall/2,z,.05,q.tall-.08,.05);pen.box(dark,a+e*(w/2-.1),y+.08,z,.05,.04,q.h*2-.06);for(const g of [-1,1])pen.box(0x23282a,a+e*(w/2-.1),y+.03,z+g*(q.h-.06),.035,.06,.06)}}
 for(let i=0;i<11;i++){const a=q.a+q.w-.17-i*.2,b=z-q.h+.025,h=t+.006+(i%2)*.005,p=sign.point(a+.105,h,b),r=sign.point(a-.105,h,b),u=sign.point(a-.105,h,b+.285),v=sign.point(a+.105,h,b+.285);if(i===6||i===7)continue;sign.face([p,r,u,v],paper,'',1,null,[[cover[0],cover[1]],[cover[2],cover[1]],[cover[2],cover[3]],[cover[0],cover[3]]])}
 for(let i=0;i<9;i++){const a=q.a+q.w-.2-i*.355,b=z+q.h-.1;plate(pens,'draw'+(i*2+1)%3,'n',a,t+.135,b-.011,.2,.2,paper);pen.box(0xf4f4f0,a,t+.135,b,.205,.205,.018);pen.box(0xc99a62,a,t+.022,b-.02,.2,.016,.05);for(const e of [-1,1])pen.box(0xc99a62,a+e*.06,t+.1,b+.03,.014,.2,.014)}
 showcase44(pen,t)
 // 하늘색 띠에 꽂힌 야간등.
 pen.box(0xe9ecef,S.a1-.02,y+.8,-1.12,.04,.15,.11);pen.box(0xf3f7ff,S.a1-.045,y+.8,-1.12,.02,.085,.075,'lit')
}
function* stairs(pens){
 const pen=pens.solid,low=band,top=F+SILL35+CEIL35,y=SILL35,N=10,tread=(S.b1-S.b0)/N,rise=S.rise/N,step=[0xb89d7b,0xb09573],riser=0x9c8676,rail=y+S.rise
 slope(pen,'e',S.a0,[[-7.35,y],[S.b0,y],[S.b1,rail],[-.35,rail]],top);slope(pen,'w',S.a1,[[-7.35,F+y],[S.b0,F+y],[S.b1,rail],[-.35,rail]],top)
 const hole=[S.a0+.2,S.a1-.2,2.05,5.9];side(pen,'n',-.35,S.a0,S.a1,rail,top,[hole],low);reveal(pen,'n',-.35,.3,hole)
 yield;yield* gallery(pens,rail,hole)
 // 1층 복도에서 올려다보이는 윗벽.
 flat(pen,[[S.a0,y+CEIL35,-7.35],[S.mid1,y+CEIL35,-7.35],[S.mid1,top,-7.35],[S.a0,top,-7.35]],[0,0,1],white)
 ceiling(pen,S.a0,S.a1,-7.35,-.35,top)
 floor(pen,S.a0,S.a1,S.b1,-.35,S.rise+y,[1.1,...vinyl.slice(1)])
 floor(pen,S.a0,S.mid0,-7.35,S.b0,y,vinyl);floor(pen,S.mid1,S.a1,-7.35,S.b0,F+y,vinyl)
 // 디딤판은 걷는 비탈의 한가운데에 놓는다.
 for(const [a0,a1,up] of [[S.a0,S.mid0,true],[S.mid1,S.a1,false]])for(let i=0;i<N;i++){
  const z=S.b0+i*tread,k=(i+.5)*rise,h=y+(up?k:F-k),front=up?z:z+tread,prev=i||up?h-(up&&i===0?rise/2:rise):h-rise,face=up?[0,0,-1]:[0,0,1]
  flat(pen,[[a0,h,z+tread],[a1,h,z+tread],[a1,h,z],[a0,h,z]],UP,step[i%2]);const below=up?prev:i===N-1?h-rise/2:h-rise
  flat(pen,[[a0,below,front],[a1,below,front],[a1,h,front],[a0,h,front]],face,riser)
  // 초록 미끄럼막이와 그 앞의 회색 모서리.
  const lip=up?1:-1;flat(pen,[[a0,h+.004,front+lip*.015],[a1,h+.004,front+lip*.015],[a1,h+.004,front+lip*.065],[a0,h+.004,front+lip*.065]],UP,0x2b5a45);flat(pen,[[a0,h-.035,front-lip*.006],[a1,h-.035,front-lip*.006],[a1,h+.004,front-lip*.006],[a0,h+.004,front-lip*.006]],face,0x9aa09c)
 }
 for(const [a0,a1,h0,h1,z,face] of [[S.a0,S.mid0,y+S.rise-rise/2,y+S.rise,S.b1,[0,0,-1]],[S.mid1,S.a1,y+F-rise/2,y+F,S.b0,[0,0,1]]])flat(pen,[[a0,h0,z],[a1,h0,z],[a1,h1,z],[a0,h1,z]],face,riser)
 for(const [a0,a1,h,z] of [[S.a0,S.mid0,y,S.b0-.42],[S.a0,S.mid0,rail,S.b1+.1],[S.mid1,S.a1,rail,S.b1+.1],[S.mid1,S.a1,F+y,S.b0-.42]])tactile(pens,a0+.06,a1-.06,h+.006,z)
 // 가운데 난간벽.
 const f=z=>y+F-S.rise*Math.max(0,Math.min(1,(z-S.b0)/(S.b1-S.b0)))+.95,zs=[-7.37,S.b0,S.b1]
 for(let i=1;i<3;i++){
  const p=zs[i-1],q=zs[i];// 올라가는 쪽은 바닥에서 띠, 그 위는 크림색이고 내려다보는 쪽은 난간 높이까지 띠다.
  const up=z=>y+S.rise*Math.max(0,Math.min(1,(z-S.b0)/(S.b1-S.b0))),down=z=>f(z)-.95,strip=(k,g0,g1,c,t)=>flat(pen,[[k,g0(p),p],[k,g0(q),q],[k,g1(q),q],[k,g1(p),p]],[k===S.mid0?-1:1,0,0],c,'',2,t),more=(g,v)=>z=>g(z)+v
  strip(S.mid0,more(up,-.3),more(up,FOOT+.05),skirt,[.8,.8,.86,.86]);strip(S.mid0,more(up,FOOT+.05),more(up,.93),band,[.82,.82,1,1]);strip(S.mid0,more(up,.93),f,white);strip(S.mid1,more(down,-.3),more(down,FOOT+.05),skirt,[.8,.8,.86,.86]);strip(S.mid1,more(down,FOOT+.05),f,band,[.82,.82,1,1])
  flat(pen,[[S.mid0-.03,f(p),p],[S.mid0-.03,f(q),q],[S.mid1+.03,f(q),q],[S.mid1+.03,f(p),p]],UP,wood,'wood',1.4)
 }
 flat(pen,[[S.mid0,y+S.rise,S.b1],[S.mid1,y+S.rise,S.b1],[S.mid1,f(S.b1),S.b1],[S.mid0,f(S.b1),S.b1]],[0,0,1],band)
 flat(pen,[[S.mid0,f(-7.35),-7.35],[S.mid1,f(-7.35),-7.35],[S.mid1,top,-7.35],[S.mid0,top,-7.35]],[0,0,1],white)
}

const cloth=[0x6d8fa3,0xb7775e,0x7f9a78,0xc2a765],box3=[0xb08a58,0x9a7a4c,0xa9864f]
// 가구 하나. 자리의 가운데를 기준으로 그린다. 폭은 x, 길이는 z다.
function furnish(pens,q){
 const room=rooms35.find(r=>r.id===q.room),p=place35(M,q.a,q.b),y0=B+base(room),pen=pens.solid,{sign}=pens,{look,seed=0,tall}=q,w=q.w*2,d=q.h*2
 for(const o of [pen,sign])o.at(p.x,y0,p.z,M.yaw+q.yaw)
 const legs=(x,z,h,t=.05,c=steel)=>{for(const i of [-1,1])for(const j of [-1,1])pen.box(c,i*x,h/2,j*z,t,h,t)},pic=(key,x,y,z,w,h)=>{const [a,b,c,e]=plates[key];sign.panel(0xffffff,x,y,z,w,h,'',1,[[a,b],[c,b],[c,e],[a,e]])}
 // 옆이나 뒤를 보는 그림은 판을 돌려 붙인다.
 const turned=(t,f)=>{for(const o of [pen,sign])o.at(p.x,y0,p.z,M.yaw+q.yaw+t);f();for(const o of [pen,sign])o.at(p.x,y0,p.z,M.yaw+q.yaw)}
 if(look==='alcove44')return alcove44(pen,bean)
 if(look==='bench44')return bench44(pen,w)
 if(look==='lockers44')return // 교실 게시판과 함께 그린다.
 if(look==='corner43')return corner43(pen,q)
 if(look==='reading43')return reading43(pen)
 if(look==='pupil')return pupil43(pen,seed,tall)
 if(look==='lockers')plants43(pen)
 if(look==='desk'){
  pen.box(wood,0,tall-.03,0,w,.06,d,'wood',1.6,true);pen.box(0x8e6a42,0,tall/2-.03,q.side?0:d/2-.06,q.side?.05:w-.1,tall-.06,q.side?d-.1:.05,'wood',1.6);for(const e of [-1,1])q.side?pen.box(0x9a7347,0,tall/2-.03,e*(d/2-.04),w-.1,tall-.06,.05,'wood',1.6):pen.box(0x9a7347,e*(w/2-.04),tall/2-.03,0,.05,tall-.06,d-.1,'wood',1.6)
  if(seed===2){pen.box(0xfbf7e6,.02,tall+.03,-.2,.32,.05,.24);turned(0,()=>{const [a,b,c,e]=plates.sheet;sign.face([sign.point(-.13,tall+.06,-.09),sign.point(.17,tall+.06,-.09),sign.point(.17,tall+.06,-.31),sign.point(-.13,tall+.06,-.31)],0xffffff,'',1,null,[[a,b],[c,b],[c,e],[a,e]])});pen.tube(0x2c5c4c,-.05,tall+.16,.55,.07,.02,.3,8);pen.tube(0xe8dcae,-.05,tall+.36,.55,.17,.09,.16,10)}
  else{pen.box(0xe9e6da,.3,tall+.02,0,.3,.03,.22);pen.box(dark,-.35,tall+.16,.02,.42,.28,.04);pen.box(dark,-.35,tall+.01,.02,.18,.03,.16)}
 }else if(look==='shoes'||look==='lockers'){
  const c=look==='shoes'?wood:0xad8556,n=Math.round(d/.42),m=look==='shoes'?4:2;pen.box(c,0,tall/2,0,w,tall,d,look==='shoes'?'wood':'',1.6)
  turned(Math.PI/2,()=>{for(let i=0;i<n;i++)for(let j=0;j<m;j++){const x=(i+.5-n/2)*d/n,h=(tall-.12)/m,y=.06+(j+.5)*h;pen.panel(look==='shoes'?0x4a3826:[0xe3c08d,0xd2a874][(i+j)%2],x,y,w/2+.006,d/n-.05,h-.05);if(look==='shoes'&&noise(i*3+seed,j)>.45)pen.box([0xe9e6da,0x4d7391,0xb0402f][Math.floor(noise(i,j+5)*3)],x,y-h/2+.08,w/2+.01,.2,.08,.06);if(look==='lockers')pen.panel(dark,x+.1,y,w/2+.012,.03,.09)}})
  pen.box(0xd9d4c4,0,tall+.02,0,w+.04,.04,d+.04)
 }else if(look==='bench'){pen.box(wood,0,tall-.03,0,w,.06,d,'wood',1.4,true);const long=w>d;for(const e of [-1,1])pen.box(0x4c5654,long?e*(w/2-.2):0,tall/2-.03,long?0:e*(d/2-.2),long?.07:w-.06,tall-.06,long?d-.06:.07)
 }else if(look==='plant'){pen.tube(0xa5653a,0,.2,0,.17,.22,.4,10);for(let i=0;i<9;i++){const a=i*.7,r=.1+.13*noise(i,3),h=.62+.42*noise(i,7);pen.tube([0x4f7d46,0x3f6b3a,0x5d8a4d][i%3],Math.cos(a)*r,h,Math.sin(a)*r,.03,.12,.34,5)}
 }else if(look==='boxes'){
  for(const [x,y,z,s] of [[-.16,.24,-.14,.48],[.2,.2,.18,.4],[-.1,.66,-.06,.38]])if(y+s/2<=tall+.05)pen.box(box3[Math.floor(noise(x*9+seed,2)*3)],x,y,z,s,s,s,'wood',1);pen.box(0xe9e6da,.2,.41,.18,.12,.01,.4)
 }else if(look==='counter'){
  pen.box(0xc9cfcd,0,tall/2,0,w,tall,d);pen.box(0xe3e7e5,0,tall+.02,0,w+.14,.05,d+.06);for(let i=0;i<4;i++){pen.box(0x7e898b,0,tall+.05,(i-1.5)*.86,.46,.06,.6);pen.box([0xe8ddb0,0x9c6b3c,0x5f8a4a,0xdad7cc][i],0,tall+.085,(i-1.5)*.86,.4,.02,.52)}
  for(const e of [-1,0,1])pen.tube(steel,.25,tall+.3,e*1.8,.02,.02,.55,6);pen.box(0xcfe0e2,.25,tall+.58,0,.5,.03,d)
 }else if(look==='kitchen'){
  for(let i=0;i<4;i++){const z=(i-1.5)*1.28;pen.box(i%2?0xb9c1c0:0xaab3b3,0,.44,z,w,.88,1.24);pen.box(0x4a5254,0,.9,z,w-.04,.05,1.2);if(i===1||i===2){pen.tube(0xc5cbca,0,1.1,z,.24,.24,.36,12);pen.tube(0x8b9596,0,1.29,z,.25,.25,.03,12)}else for(let k=0;k<3;k++)pen.box([0xb08a58,0xe9e6da,0xa9864f][k],-.05,1.05+(k%2)*.02,z-.36+k*.36,.34,.28,.28,'wood',1)}
  pen.box(0xc2c9c8,-.08,2.15,0,.5,.5,3.4);pen.box(0x9aa3a3,-.02,1.86,0,.62,.08,3.5,'',2,true)
 }else if(look==='table'){
  if(q.read)return readerDesks43(pen,tall,w)
  pen.box(0xd8dcd4,0,tall-.03,0,w,.06,.76,'',1.6,true)
  for(const e of [-1,1]){pen.box(0x5a6465,e*(w/2-.3),tall/2,0,.08,tall-.06,.5);for(let k=0;k<3;k++){const x=(k-1)*w/3.2;pen.box([0x4d86a3,0xd49b33][(k+seed)&1],x,.43,e*.56,.36,.05,.3,'',2,true);pen.box(0x5a6465,x,.2,e*.56,.06,.42,.06)}}
  for(let k=0;k<2;k++)if(noise(seed,k)>.35){pen.box(0xe4e8e4,-.4+k*.8,tall+.015,(k?-.18:.16),.4,.03,.28);pen.box(0xe0d3a4,-.48+k*.8,tall+.04,(k?-.18:.16),.12,.03,.14)}
 }else if(look==='bed'){
  pen.box(0xd7dcda,0,.36,0,w,.1,d,'',2,true);legs(w/2-.06,d/2-.06,.34);pen.box(0xf5f4ee,0,.5,0,w-.06,.18,d-.04);pen.box([0xa9cdd6,0xbfd8c9,0xd6c6d8][seed%3],-.28,.6,0,w-.66,.05,d+.02);pen.box(0xfbfaf4,w/2-.28,.64,0,.4,.12,d-.24);pen.box(steel,w/2-.02,.62,0,.04,.62,d)
 }else if(look==='medicine'){
  pen.box(0xe9ecea,0,tall/2,0,w,tall,d);turned(-Math.PI/2,()=>{pen.panel(0xa9c4c8,0,1.28,w/2+.006,d-.12,.98);for(let j=0;j<3;j++){pen.box(0xf3f4ef,0,.86+j*.32,w/2+.012,d-.12,.03,.02);for(let i=0;i<9;i++)if(noise(i,j+3)>.2)pen.box([0xf6f6f0,0xb0402f,0x4d86a3,0x5f8a4a,0xd9b13b][Math.floor(noise(i,j)*5)],(i-4)*.19,.96+j*.32,w/2+.016,.1,.16,.02)}for(const e of [-1,1])pen.panel(0xcdd4d2,e*d/4,.42,w/2+.007,d/2-.08,.68);pen.panel(dark,.05,.5,w/2+.012,.03,.16);pic('cross',0,1.62,w/2+.03,.24,.24)})
 }else if(look==='sink'){pen.box(0xdfe3df,0,.42,0,w,.84,d);pen.box(0xf5f7f5,0,.87,0,w+.06,.06,d+.04);for(const e of [-1,1]){pen.box(0xc2cbca,e*.3,.905,.02,.42,.01,.34);pen.tube(steel,e*.3,1.02,-.17,.02,.02,.24,6);pen.box(steel,e*.3,1.13,-.09,.03,.03,.16)}
 }else if(look==='cot'){pen.box(0x5a6465,0,.3,0,w,.05,d,'',2,true);legs(w/2-.05,d/2-.1,.3,.04);pen.box(cloth[seed%4],0,.36,.16,w-.04,.09,d-.5);pen.box(0xf1ede0,0,.38,-d/2+.24,w-.14,.12,.34);pen.box(cloth[(seed+1)%4],0,.42,.55,w-.02,.07,.5)
 }else if(look==='relief'){pen.box(wood,0,.72,0,w,.05,d,'wood',1.6,true);legs(w/2-.08,d/2-.06,.7);for(let k=0;k<6;k++){const x=-.98+k*.39;k%3===2?pen.box(cloth[k%4],x,.86,0,.34,.22,.42):pen.box(box3[k%3],x,.88,.02*(k%2),.32,.28,.34,'wood',1)}for(let k=0;k<5;k++)pen.tube(0x9cc8dc,-.8+k*.12,.1+.0,.1,.045,.045,.24,7);turned(Math.PI,()=>{pen.box(0x1f6a78,0,.4,d/2+.01,1.5,.42,.02);pic('relief',0,.4,d/2+.025,1.4,.36)})
 }else if(look==='stack'){for(let i=0;i<2;i++)for(let j=0;j<3;j++){const y=j*.5,z=(i-.5)*.86;pen.box([0xc9a670,0xbd9860][(i+j)%2],0,y+.44,z,.82,.04,.6,'wood',1.4,true);for(const e of [-1,1])for(const g of [-1,1])pen.box(steel,e*.34,y+.22,z+g*.24,.035,.44,.035)}
 }else if(look==='teacher'){pen.box(wood,0,tall-.03,0,w,.06,d,'wood',1.6,true);pen.box(0x9a7347,0,tall/2-.03,0,w-.08,tall-.06,d-.08,'wood',1.6);pen.box(0xf3efdf,.05,tall+.01,.2,.24,.02,.32);pen.tube(0xd9b13b,-.1,tall+.07,-.3,.05,.05,.14,8)
 }else if(look==='piano'){pen.box(0x2a2320,0,.62,.12,w,1.2,.4);pen.box(0x342b27,0,.72,-.16,w,.1,.34,'',2,true);for(const e of [-1,1])pen.box(0x2a2320,e*(w/2-.05),.36,-.24,.09,.72,.09);turned(Math.PI,()=>{const [a,b,c,e]=plates.keys;sign.face([sign.point(-.66,.775,.32),sign.point(.66,.775,.32),sign.point(.66,.775,.17),sign.point(-.66,.775,.17)],0xffffff,'',1,null,[[a,b],[c,b],[c,e],[a,e]]);pen.box(0xf5f1e4,.1,1.02,.1,.42,.3,.02)})
 }else if(look==='stool'){pen.box(0x3a302b,0,.45,0,.7,.08,.34,'',2,true);pen.box(0x3a302b,0,.21,0,.5,.42,.2)
 }else if(look==='chair'||look==='seat'){pen.box(look==='seat'?0x3f5f78:[0x4d86a3,0x7f9a78][seed%2],0,.44,0,.4,.05,.4,'',2,true);pen.box(look==='seat'?0x3f5f78:[0x4d86a3,0x7f9a78][seed%2],0,.68,-.2,.4,.32,.04);legs(.17,.17,.42,.03)
 }else if(look==='cabinet'){pen.box(0xc2b08c,0,tall/2,0,w,tall,d,'wood',1.8);turned(q.a>30||q.a>10&&q.a<14?Math.PI/2:-Math.PI/2,()=>{const n=Math.round(d/.8);for(let i=0;i<n;i++){const x=(i+.5-n/2)*d/n;pen.panel(0x5b7076,x,1.32,w/2+.006,d/n-.1,.82);for(let j=0;j<2;j++)for(let k=0;k<4;k++)pen.box(q.room==='science'?[0x9cc8dc,0xd9b13b,0x7fae62,0xe9e6da][(i+j+k)%4]:[0x9a4334,0xb98d5c,0x343a3c,0xd9b13b][(i+j+k)%4],x+(k-1.5)*.15,1.06+j*.4,w/2+.014,.09,.2,.02);pen.panel(0xa9946c,x,.46,w/2+.006,d/n-.1,.76);pen.panel(dark,x+.2,.6,w/2+.012,.03,.12)}})
 }else if(look==='drums'){for(const [x,z] of [[-.2,-.32],[.18,.3]]){pen.tube(0xb0402f,x,.3,z,.2,.12,.28,12);pen.tube(0xb0402f,x,.52,z,.12,.2,.16,12);pen.tube(0xe9dfc4,x,.61,z,.205,.205,.02,12)}pen.tube(0xc6a04c,.26,.06,-.36,.16,.16,.1,12)
 }else if(look==='shelf'){for(const z of [-d/2+.04,0,d/2-.04])for(const x of [-w/2+.03,w/2-.03])pen.box(0x5a6465,x,tall/2,z,.05,tall,.05);for(let j=0;j<4;j++){pen.box(0x8b9596,0,.2+j*.54,0,w,.04,d,'',2,true);for(let k=0;k<8;k++)if(noise(k+seed,j)>.25){const h=.18+.2*noise(k,j+seed);pen.box([0xb08a58,0xa9864f,0x4d7391,0xe9e6da,0xb0402f,0x7f9a78][Math.floor(noise(k*3+seed,j)*6)],0,.22+j*.54+h/2,(k-3.5)*.54,.36,h,.42,noise(k,j)>.5?'wood':'',1)}}
 }else if(look==='generator'){
  pen.box(0x3b4144,0,.1,0,w,.2,d);pen.box(0xd9a72e,-.1,.72,0,w-.5,1.04,d-.12);for(let k=0;k<7;k++)pen.panel(0x4a4636,-.7+k*.13,.78,d/2-.054,.06,.6);pen.panel(0x4a4636,.45,.74,d/2-.055,.62,.62);pic('gauge',.45,.82,d/2-.045,.54,.27);pen.tube(0x4a5254,w/2-.2,.66,0,.2,.2,.9,10);pen.tube(0x6b7274,w/2-.2,1.6,.1,.05,.05,1,7);pen.tube(0x6b7274,-w/2+.2,.4,0,.18,.18,.4,10);pen.box(0xc23a2c,.72,.5,d/2-.03,.09,.09,.05)
 }else if(look==='panel'){pen.box(0x9aa5a6,0,tall/2,0,w,tall,d);turned(-Math.PI/2,()=>{for(let i=0;i<3;i++){pen.panel(0xb7c0bf,(i-1)*.68,1.02,w/2+.006,.62,1.8);pic('gauge',(i-1)*.68,1.52,w/2+.012,.4,.2);for(let k=0;k<4;k++)pen.box(k===i?0xd8463a:0x4c5654,(i-1)*.68-.18+k*.12,1.12,w/2+.02,.06,.12,.04)}pen.panel(0xe0b64a,0,.3,w/2+.01,2,.1)})
 }else if(look==='drum'){pen.tube(0x3f6b8a,0,tall/2,0,q.w,q.w,tall,12);for(const h of [.05,.33,.62,.92])pen.tube(0x345a75,0,h,0,q.w+.012,q.w+.012,.04,12,'',false)
 }else if(look==='console'){
  pen.box(0x4a4038,0,.36,0,w,.72,d-.1);pen.box(0x5a4d42,0,.74,0,w,.06,d,'wood',1.8,true);turned(Math.PI,()=>{const [a,b,c,e]=plates.mixer,P=(x,y,z)=>sign.point(x,y,z);pen.box(0x2b3134,-.3,.83,.02,1.2,.12,.5);sign.face([P(-.86,.9,.25),P(.26,.9,.25),P(.26,.92,-.2),P(-.86,.92,-.2)],0xffffff,'',1,null,[[a,b],[c,b],[c,e],[a,e]]);for(const x of [.62,1.1]){pen.box(0x23292c,x,1.1,-.12,.42,.32,.05);pen.panel(0x5f8d92,x,1.1,-.09,.36,.26)}pen.tube(dark,-1.1,.92,.05,.07,.07,.03,8);pen.tube(dark,-1.1,1.06,.05,.012,.012,.28,6);pen.tube(0x596265,-1.1,1.23,.05,.035,.035,.1,8)})
 }else if(look==='rack'){pen.box(0x2f3538,0,tall/2,0,w,tall,d);turned(Math.PI/2,()=>{for(let j=0;j<7;j++){pen.panel([0x4a5357,0x3d464a][j%2],0,.24+j*.22,w/2+.006,d-.12,.18);for(let k=0;k<4;k++)pen.box([0x4fae6a,0xd9b13b,0x4fae6a,0xd8463a][k],-.4+k*.09,.24+j*.22,w/2+.012,.035,.035,.02)}})
 }else if(look==='camera'){for(let k=0;k<3;k++){const a=k*2.1;pen.box(dark,Math.cos(a)*.13,.5,Math.sin(a)*.13,.035,1,.035)}pen.box(0x2b3134,0,1.18,0,.2,.24,.44);pen.tube(0x14181a,.0,1.2,-.3,.08,.08,.02,10)
 }else if(look==='lab'){pen.box(0x3f4a4e,0,tall-.03,0,w,.06,d,'',2,true);pen.box(0xcdd3cd,0,tall/2-.03,0,w-.16,tall-.06,d-.2);pen.tube(0x9cc8dc,-.3,tall+.09,.1,.06,.02,.16,8);pen.tube(0xb9d6c4,-.12,tall+.07,-.12,.04,.04,.14,8);pen.box(0xc2cbca,.45,tall+.004,0,.42,.012,.34);pen.tube(steel,.45,tall+.13,-.2,.018,.018,.26,6);if(seed%2)pen.box(0xd9b13b,.1,tall+.03,.22,.16,.05,.12)
 }else if(look==='books'){
  pen.box(0x8e6a42,0,tall/2,0,w,tall,d,'wood',1.8);pen.box(0xa9834f,0,tall+.02,0,w+.04,.04,d+.04);const rows=tall>1.8?5:4,h=(tall-.14)/rows,cols=Math.max(1,Math.round(d/1.5))
  for(const t of q.wall?[Math.PI/2]:[Math.PI/2,-Math.PI/2])turned(t,()=>{for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)pic('books'+(i+j+seed)%3,(i+.5-cols/2)*d/cols,.1+(j+.5)*h,w/2+.006,d/cols-.06,h-.05)})
 }else if(look==='water'){pen.box(0xe3e7e5,0,.5,0,w,1,d);pen.tube(0x9cc8dc,0,1.2,0,.14,.14,.36,10);pen.panel(0x4c5654,0,.78,d/2+.006,.24,.2);pen.box(0x4d86a3,-.06,.8,d/2+.03,.04,.06,.05);pen.box(0xb0402f,.06,.8,d/2+.03,.04,.06,.05)
 }else if(look==='leaf'){for(const e of [-1,1]){pen.box(0xb8bdb9,0,tall/2,e*(d/2-.03),w,tall,.06);pen.box(0xb8bdb9,0,e<0?.06:tall-.05,0,w,.1,d)}pen.box(0xb8bdb9,0,1.05,0,w,.05,d);for(const e of [-1,1])pen.box(dark,e*.05,1.1,d/2-.16,.03,.5,.04)
 }
}
// 방마다 벽에 거는 것.
function walls(pens,id){
 const pen=pens.solid,y=SILL35,framed=(key,dir,k,u,h,w,t)=>{const a=dir==='e'||dir==='w'?k:u,b=dir==='e'||dir==='w'?u:k,d=dir==='e'||dir==='s'?1:-1;dir==='e'||dir==='w'?pen.box(0x8e6a42,a+d*.012,h,b,.04,t+.12,w+.12):pen.box(0x8e6a42,a,h,b+d*.012,w+.12,t+.12,.04);dir==='e'||dir==='w'?plate(pens,key,dir,a+d*.04,h,b,w,t):plate(pens,key,dir,a,h,b+d*.04,w,t)}
 if(id==='lobby'){framed('fiction','e',-22.15,-2.2,1.72+y,1.72,.43);framed('plan','w',-13.45,-1.55,1.72+y,1.28,.8);framed('relief','n',-7.15-.2,-14.6,1.8+y,1.7,.42);plate(pens,'clock','w',-13.47,2.4+y,-3,.42,.42)}
 if(id==='class'){classroom44(pen,y);tv43(pen,y);plate(pens,'class','e',-4.224,1.672+y,-3.58,2.052,1.149);plate(pens,'clock','e',-4.308,2.22+y,-6.57,.346,.346)}
 if(id==='shelter'){framed('relief','w',-4.55,-3.6,1.95+y,1.9,.47);for(let i=0;i<3;i++)plate(pens,'art'+i,'e',-13.22,1.7+y,-2-i*.9,.62,.74)}
 if(id==='music')framed('music','w',13.25,-3.4,2.16+y,2.1,.62)
 if(id==='cafe'){framed('menu','w',-31.25,-3.4,1.75+y,.86,.9);plate(pens,'art3','e',-44.36,2.3+y,-6.6,.62,.74);plate(pens,'clock','w',-31.28,2.35+y,-5.2,.42,.42)}
 if(id==='clinic')plate(pens,'art3','w',-22.38,1.8+y,-6.3,.62,.74)
 if(id==='science')framed('science','e',26.8,-2.6,1.75+F+y,2.9,.9)
 if(id==='studio'){plate(pens,'방송 중','s',24.3,2.55+F+y,-7.12,.9,.2);for(let i=0;i<5;i++)for(let j=0;j<3;j++)for(const [k,d] of [[22.35,1],[26.6,-1]])pen.box((i+j)%2?0x5b5750:0x67635a,k+d*.02,1.3+F+y+j*.5,-1.3-i*1.2,.04,.44,1.1)}
 if(id==='library'){plate(pens,'art0','e',35.73,1.9+F+y,-2.3,.62,.74);plate(pens,'art2','e',35.73,1.9+F+y,-1.4,.62,.74)}
 if(id==='class'){
  // 허리 높이의 작은 전시물은 새로 그린 바다 그림을 쓴다.
  plate(pens,'woodland','w',4.287,1.714+y,-3.184,4.82,.674)
  for(let i=0;i<12;i++)plate(pens,'page'+(i*5)%6,'w',4.145,y+1.098,-1.53-i*.304,.221,.291)
 }
}
const segment={west:[-44.4,-31.15],mid:[-31.15,-13.35],east:[-13.35,4.45],far:[4.45,19.95]},hall1=rooms35[0],hall2=rooms35.find(q=>q.id==='hall2')
function* piece(raw,ids,run,more){
 const pens={...raw,solid:brush(raw.solid)}
 for(const o of Object.values(pens))o.at(M.x,B,M.z,M.yaw)
 const here=()=>{for(const o of [pens.solid,pens.sign])o.at(M.x,B,M.z,M.yaw)}
 for(const id of ids){
  const q=rooms35.find(r=>r.id===id);here();shell(pens,q);yield;here();for(const d of doors35)if(d.room===id)doorway(pens,d,q);walls(pens,id);yield
  let n=0;for(const s of stuff35)if(s.room===id){furnish(pens,s);if(++n%4===0)yield}
 }
 if(run){here();corridor(pens,run[0],run[1],run[2]);yield;for(const s of stuff35)if(s.room===run[0].id&&s.a>run[1]&&s.a<run[2])furnish(pens,s);yield}
 here();const rest=more?.();if(rest?.next)yield* rest;yield
}
const end=(pens,dir,k,q)=>side(pens.solid,dir,k,q.b0,q.b1,base(q),base(q)+CEIL35)
// 1층 네 토막과 2층 두 토막. 문밖에서 들여다보이는 1층과 계단 위를 따로 켜고 끈다.
const parts=[
 {floor:0,draw:p=>piece(p,['lobby','clinic'],[hall1,...segment.mid],()=>trims(p,[['fire',-22.6],['art',-30.2,[0,0]],['art',-17.8,[1,0]],['way',-21.2,['← 보건실 · 급식실','s',SILL35+2.7,-9.93]],['way',-16,['전기실 · 교실 →','s',SILL35+2.7,-9.93]]]))},
 {floor:0,draw:p=>piece(p,['cafe'],[hall1,...segment.west],()=>end(p,'e',-44.4,hall1))},
 {floor:0,draw:p=>piece(p,['shelter','class','power'],[hall1,...segment.east],()=>trims(p,[['toilet',2.6],['art',-4.45,[2,0]],['fire',.2]]))},
 {floor:0,draw:p=>piece(p,['music','store'],[hall1,...segment.far],function*(){end(p,'w',S.mid0,hall1);yield* stairs({...p,solid:brush(p.solid)});trims(p,[['toilet',5.8],['art',8.4,[3,0]],['fire',13.2],['way',15.6,['↑ 2층 방송실 · 도서실','s',SILL35+2.7,-9.93]]])})},
 {floor:1,draw:p=>piece(p,['studio','science'],[hall2,hall2.a0,hall2.a1],()=>{side(p.solid,'w',hall2.a1,hall2.b0,hall2.b1,base(hall2),base(hall2)+CEIL35,[lift(door(doors35.find(d=>d.turned)),base(hall2))]);side(p.solid,'e',S.mid1,hall2.b0,hall2.b1,base(hall2),base(hall2)+CEIL35);trims(p,[['fire',25.6,1],['art',24.4,[0,1]],['art',31.15,[2,1]]])})},
 {floor:1,draw:p=>piece(p,['library'],null,()=>reveal(p.solid,'e',35.7,.2,lift(door(doors35.find(d=>d.turned)),base(hall2)),0xd5d1c4))}
]
export const inside35Parts=parts.map(q=>q.floor)
export const drawInside35=(pens,i)=>parts[i].draw(pens)

// 안에서 켜지는 빛. 비상 발전기를 켜기 전에는 몇 개만 약하게 들어와 있다.
const DOOR=place35(M,entry35.a,0),local=(x,z)=>inFrame35(M,x,z)
export function insideLight35(scene){
 const tubes=new T.InstancedMesh(new T.BoxGeometry(1.24,.05,.3),new T.MeshBasicMaterial({toneMapped:false}),lamps35In.length),q=new T.Object3D(),on=new T.Color(0xfff8e8),off=new T.Color(0x77796f),weak=new T.Color(0xd9b56a)
 q.rotation.y=-M.yaw
 lamps35In.forEach(([a,y,b],i)=>{const p=place35(M,a,b);q.position.set(p.x,B+y-.02,p.z);q.updateMatrix();tubes.setMatrixAt(i,q.matrix);tubes.setColorAt(i,off)})
 tubes.frustumCulled=false;tubes.visible=false;scene.add(tubes)
 // 안쪽을 그리지 않을 때 열린 문을 어둡게 막아 보이는 판.
 const veil=new T.Mesh(new T.PlaneGeometry(3.7,2.7),new T.MeshBasicMaterial({color:0x15181a}));veil.position.set(DOOR.x,B+1.35,DOOR.z);veil.rotation.y=-M.yaw;veil.position.x+=Math.sin(M.yaw)*.12;veil.position.z-=Math.cos(M.yaw)*.12;scene.add(veil)
 // 실내 목표는 발밑의 유도선과 같은 금색을 쓴다. 벽이나 다른 층 너머로는 보이지 않는다.
 const marker=new T.Mesh(new T.RingGeometry(.064,.103,4),new T.MeshBasicMaterial({color:0xffbf55,toneMapped:false,side:T.DoubleSide,depthWrite:false}))
 marker.visible=false;scene.add(marker)
 let power=null,near=99,p=null,a=0,b=9,gym=null,target=null
 const now={k:0,power:false,grid:null},spots=[new T.Vector3(),new T.Vector3()];let placed=false,lightKey=-1
 const cut=new T.Color(0x303c42),reserve=new T.Color(0xd99554)
 const lines=lamps35In.map(([x,,z],i)=>{const id=roomAt35(x,z)?.id;return id==='library'||id==='science'||id==='studio'?'radio':id==='lobby'||id==='stairs'||id?.startsWith('hall')?'hall':i%5===0?'safe':'other'})
 return {now,
  look(d,v){
   [a,b]=local(v.x,v.z);p=indoors35(v.x,v.z);near=Math.hypot(v.x-DOOR.x,v.z-DOOR.z)
   gym=p?null:inGym43(v.x,v.z)
   const c=mission44(d.road33),id=p&&roomAt35(a,b)?.id,zone=gym?'gym':id==='lobby'||id==='stairs'||id?.startsWith('hall')?'hall':['studio','science','library'].includes(id)?'radio':'other'
   now.grid=lighting44(c,zone)
   now.power=now.grid===null?!!d.road33.inside?.power:c.step>=9||c.grid==='hall'&&c.step>=2
   marker.visible=false
   if(p&&d.road33.arrived){
    const point=c?target44(d.road33):current43(d.road33)||nextTask35(d.road33.inside),room=point&&roomAt35(a,b)
    if(room?.id===point?.room&&point&&Math.hypot(point.a-a,point.b-b)<7){
     if(target!==point){
      const w=place35(M,point.a,point.b)
      marker.position.set(w.x,B+base(room)+(point.id==='power'?1.65:point.id==='sheet'?1.047:1.31),w.z)
      target=point
     }
     marker.visible=true;marker.rotation.y=-v.yaw-(d.look||0)
    }
   }
   // 문턱을 넘으며 몇 걸음에 걸쳐 어두워진다.
   const t=p?Math.max(0,Math.min(1,(-b-.05)/2.6)):gym?Math.min(1,(11.12-gym[1])/2.4):0;now.k=t*t*(3-2*t)
   const key=now.grid===null?-1:c.step>=9?4:c.step===1?0:c.grid==='hall'?1:c.grid==='radio'?2:3
   if(power!==now.power||key!==lightKey){
    power=now.power;lightKey=key
    for(let i=0;i<lamps35In.length;i++){
     const zone=lines[i],lit=key===4||key===1&&zone==='hall'||key===2&&zone==='radio'
     tubes.setColorAt(i,key<0?power?on:i%4===1?weak:off:lit?on:zone==='safe'||i%6===2?reserve:cut)
    }
    tubes.instanceColor.needsUpdate=true
   }
  },
  // 계단이 든 구역은 2층 복도에서도 보인다.
  shown:(floor,i)=>p?floor?a>14:i===3||a<24.5:!floor&&near<58&&b>-.3,
  veil(open){veil.visible=!p&&near<260&&!open;tubes.visible=!!p||open},
  light(bulbs,sky){
   if(gym){
    // 사용 중인 두 광원을 체육관 천장으로 옮긴다. 광원이나 그림자는 늘리지 않는다.
    const [x,z]=gym
    for(let i=0;i<2;i++){
     const w=place35(halls35.hall.box,i?x*.34:x,i?z*.19:z),v=bulbs[i]
     v.position.set(w.x,level35+(z>7?2.43:i?4.71:3.28),w.z)
     v.color.setHex(now.grid!=null&&now.grid<.55?0x98b8cf:0xfff3df);v.intensity=(i?29:18)*(now.grid===null?(power?1:.53):.11+.89*now.grid)
    }
    placed=false;return
   }
   if(!p&&near>16){placed=false;return}
   const room=p&&roomAt35(a,b,.3)||rooms35[1],hall=room.id.startsWith('hall'),y=B+(p?floor35(a,b):SILL35)+(room.id==='stairs'?ceiling35(a,b):CEIL35)-1.05
   const x0=p?a:entry35.a+2.4,z0=p?b:-3.6,x1=hall?Math.max(room.a0+2,Math.min(room.a1-2,a+(a>(room.a0+room.a1)/2?-7:7))):(room.a0+room.a1)/2,z1=(room.b0+room.b1)/2
   for(const [i,[m,n]] of [[x0,z0],[x1,z1]].entries()){const w=place35(M,m,n);placed?spots[i].lerp(tip.set(w.x,y,w.z),.12):spots[i].set(w.x,y,w.z);bulbs[i].position.copy(spots[i]);bulbs[i].color.setHex(power?0xfff0d8:0xffc98a);bulbs[i].intensity=(now.grid===null?(power?i?6:6.8:i?3:4):.36+now.grid*(i?5.8:6.2))*(p?1:.48)}
   placed=true
  },
  leave(bulbs){for(const q of bulbs)q.color.setHex(0xffa04a)}
 }
}
const tip=new T.Vector3()
