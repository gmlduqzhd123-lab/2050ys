// 여정 결과 그림. 지나온 길과 기록만 담고 이름은 넣지 않는다.
// 길 모양은 OpenStreetMap 자료에서 왔으므로 출처를 그림 안에 적는다.
import {main35} from './street35.js'
import {lines35,style35} from './ending35.js'
import {epilogues43} from './campus43.js'
import {stroll35} from './relief35.js'

export const cardSize35=[1080,1350]
export function cardData35(d){
 const a=d.road33,pts=[]
 for(let s=0;s<main35.length;s+=30){const p=main35.at(s,0);pts.push([p.x,p.z])}
 const end=main35.at(main35.length,0);pts.push([end.x,end.z])
 const xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs)
 return {
  title:'2050 뒤틀린 여수',
  head:a.campus43?.step===10?epilogues43[a.campus43.choice][0]:stroll35(d)?'감염자 없이 걸은 길':a.inside?.cast?'구조 방송 완료':'여수한려초등학교 도착',
  from:'이순신광장',to:'여수한려초등학교',
  style:style35(d),
  lines:lines35(d).filter(([k])=>!stroll35(d)||!['kills','falls','level','events','people'].includes(k)).map(([,name,value])=>[name,value]),
  route:pts.map(([x,z])=>[(x-x0)/(x1-x0||1),(z-z0)/(z1-z0||1)]),ratio:(z1-z0)/(x1-x0||1),
  credit:'지도 자료 © OpenStreetMap 기여자 (ODbL)'
 }
}
export function drawCard35(canvas,q){
 const [W,H]=cardSize35;canvas.width=W;canvas.height=H
 const g=canvas.getContext('2d'),font=(n,w=700)=>{g.font=w+' '+n+'px "Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR",sans-serif'}
 const sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#13262c');sky.addColorStop(1,'#0b1417');g.fillStyle=sky;g.fillRect(0,0,W,H)
 g.fillStyle='#7fe0c4';font(34);g.textBaseline='alphabetic';g.fillText(q.title,70,104)
 g.fillStyle='#f4efe2';font(72,900);g.fillText(q.head,70,196)
 // 지나온 길
 const box={x:90,y:260,w:W-180,h:470},h=Math.min(box.h,box.w*q.ratio),w=h/q.ratio,ox=box.x+(box.w-w)/2,oy=box.y+(box.h-h)/2,at=([u,v])=>[ox+u*w,oy+v*h]
 g.fillStyle='rgba(255,255,255,.05)';g.fillRect(60,236,W-120,520)
 g.lineJoin=g.lineCap='round';g.strokeStyle='#22383d';g.lineWidth=26;g.beginPath();q.route.forEach((p,i)=>{const [x,y]=at(p);i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke()
 g.strokeStyle='#f0b35a';g.lineWidth=9;g.stroke()
 const dot=(p,c,label,side)=>{const [x,y]=at(p);g.fillStyle=c;g.beginPath();g.arc(x,y,17,0,7);g.fill();g.fillStyle='#f4efe2';font(30);g.textAlign=side;g.fillText(label,x+(side==='left'?26:-26),y<box.y+60?y+52:y-22);g.textAlign='left'}
 const a=q.route[0],b=q.route.at(-1);dot(a,'#7fe0c4',q.from,a[0]>.5?'right':'left');dot(b,'#f0b35a',q.to,b[0]>.5?'right':'left')
 // 기록
 g.fillStyle='#f6d28a';font(36);wrap(g,q.style,70,826,W-140,48)
 let y=930
 for(const [name,value] of q.lines.slice(0,8)){
  g.fillStyle='rgba(255,255,255,.12)';g.fillRect(70,y+14,W-140,2)
  g.fillStyle='#a9bdb9';font(32,500);g.fillText(name,70,y);g.fillStyle='#f4efe2';font(34);g.textAlign='right';g.fillText(value,W-70,y);g.textAlign='left';y+=50
 }
 g.fillStyle='#7d908d';font(24,500);g.fillText(q.credit,70,H-44)
 return canvas
}
function wrap(g,text,x,y,width,step){
 let line=''
 for(const word of text.split(' ')){const next=line?line+' '+word:word;if(g.measureText(next).width>width&&line){g.fillText(line,x,y);y+=step;line=word}else line=next}
 if(line)g.fillText(line,x,y)
}
