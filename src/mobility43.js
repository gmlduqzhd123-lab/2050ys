import {pads43,hullAir43} from './airspace43.js'
import {at35,asphalt35,left35} from './street35.js'

// 실제 제조사와 관련 없는 게임용 차종. 속도 표기는 km/h, 물리는 m/s.
function bike(name,note,color,kmh,power,wet,turn,fuel,hum,other={}){
 return {name,note,color,kmh,top:kmh/3.6,power,wet,dry:15.3,turn,answer:[.235,.22],base:1.13,slow:.47,fuel,hum,half:1.22,radius:.49,open:true,shell:1.22,load:1,noise:[6,1],...other}
}
function gt(name,note,color,kmh,power,wet,turn,hum,other={}){
 return {name,note,color,kmh,top:kmh/3.6,power,wet,dry:17.5,turn,answer:[.214,.19],slow:.08,hum,half:2.25,radius:1,roof:1.29,load:2,shell:.91,noise:[7,1.35],bump:[3,.74],fuel:.0038,...other}
}
export const specials43={
 sport:bike('스포츠 바이크','빠르게 가속하고 코너를 돕니다',0xe53423,165,7.9,9.4,.056,.0019,[108,6,.22]),
 hyper:bike('슈퍼 바이크','고속 주행에 유리합니다. 커브 앞에서 미리 감속하세요',0x3550c8,190,8.6,8.1,.05,.0022,[123,7,.21],{dry:16.3,noise:[7,1.22]}),
 trail:bike('오프로드 바이크','빗길에서도 제동력이 좋습니다',0xec9326,120,7.5,13.3,.061,.00175,[78,5,.24],{radius:.46,base:1.2}),
 volt:bike('전기 오토바이','조용하고 출발이 빠릅니다',0x31c1ab,115,9,10.4,.059,.0022,[254,12,.054],{noise:[2,.29],power35:true}),
 glide:bike('대형 스쿠터','저속에서 회전이 쉽고 짐을 두 개 싣습니다',0xe5d6b9,100,6.3,10,.061,.00135,[84,5,.16],{load:2,noise:[4,.78]}),
 trike:bike('삼륜 오토바이','안정적으로 달리며 연료통을 세 개 싣습니다',0x8ca453,95,5.5,12.3,.052,.00194,[72,4.5,.21],{load:3,radius:.78,half:1.29,shell:.95}),
 ares:gt('아레스 GT','제동력이 좋아 시내에서 다루기 쉽습니다',0xb5231a,180,7.9,12.4,.052,[63,5.4,.24],{dry:19.3}),
 veloce:gt('벨로체 R','빠른 가속과 날렵한 코너링이 특징입니다',0xf0ac1c,200,8.6,10.7,.055,[86,6.2,.21]),
 nebula:gt('네뷸라 EV','조용한 전기차로 감염자를 피해 이동합니다',0x3c9ea9,190,9.2,11.2,.049,[188,10,.082],{power35:true,noise:[3,.39],fuel:.0028}),
 basilisk:gt('바실리스크 X','최고 속도 220 km/h · 긴 직선 구간에 적합합니다',0x6048a3,220,9.4,9.8,.046,[58,5.6,.25],{load:1,noise:[9,1.52],fuel:.0041})
}
const order=['sport','volt','glide','trail','trike','hyper']
// 자리 번호는 저장 기록과 공유한다. 위치와 출발 각도를 미리 검증해 앱을 열 때 경로 탐색을 피한다.
// 도로의 거리(m)와 방향 보정(rad), 필요한 도구. 기존 주차 쪽의 반대편에 배치한다.
const layout=[
 [168,.124,'ares'],[397,.08,'veloce','key'],[1066,.124,'nebula','battery'],[2237,.194,'basilisk','key'],
 [3204,.08,'ares'],[3742,.08,'veloce','fuel']
]
;[[93,.08],[317,-.039],[531,.194],[728,.08],[934,.194],[1178,.194],[1380,.159],[1580,.08],
 [1778,.194],[2009,.08],[2205,.08],[2509,.08],[2704,.08],[2920,.08],[3102,.042],[3313,.08],
 [3487,.194],[3693,.124],[3899,.159]].forEach(([s,a],i)=>layout.push([s,a,order[i%order.length]]))
export const lots43=layout.map(([s,angle,model34,need],id)=>{
 const spec=specials43[model34],{radius}=spec
 const u=Math.max(asphalt35(s,-1)-radius-.51,Math.min(3.65,left35(s)-radius-.45))
 const p=at35(s,-u),exit=at35(s,-u+radius+1.2)
 return {id,x:p.x,z:p.z,yaw:p.yaw+angle,s,model34,need,spec,exit}
})
const grid=new Map(),key=(x,z)=>Math.floor(x/18)*65536+Math.floor(z/18)
for(const lot of lots43){
 for(let x=lot.x-8;x<=lot.x+10;x+=18)for(let z=lot.z-8;z<=lot.z+10;z+=18){
  const k=key(x,z)
  if(!grid.has(k))grid.set(k,[])
  grid.get(k).push(lot)
 }
}
const none=[]
export const onLot43=(d,q)=>!!d.road33?.lots43&&!d.road33.lots43.includes(q.id)
export const nearbyLots43=(d,x,z)=>d.road33?.lots43?grid.get(key(x,z))||none:none
const gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
export function openLots43(d){
 if(d.road33?.map!=='yeosu'||d.road33.lots43)return
 // 이전 버전에서 이어 할 때는 저장된 차량·플레이어·감염자와 겹치는 자리만 비운다.
 const busy=pads43.slice(0,2).filter(q=>[d,...d.foes,...d.cars.slice(0,3)].some(v=>hullAir43(q,v.x,v.z,v.hp===undefined?.37:3.4)))
 if(busy.length)d.road33.hangars43=busy.map(q=>q.id)
 d.road33.lots43=lots43.filter(p=>d.cars.slice(0,3).some(v=>gap(p,v)<6)||gap(p,d)<3||d.foes.some(v=>gap(p,v)<p.spec.half+.6)).map(p=>p.id)
}
export function validLots43(d){
 const a=d.road33?.lots43,b=d.road33?.hangars43
 if(b!==undefined&&(!a||!Array.isArray(b)||b.length>2||new Set(b).size!==b.length||!b.every(i=>i===0||i===1)))return false
 return a===undefined||d.road33.map==='yeosu'&&Array.isArray(a)&&a.length<=lots43.length&&new Set(a).size===a.length&&a.every(n=>Number.isInteger(n)&&n>=0&&n<lots43.length)
}
export const needTitle43={key:'자동차 열쇠',battery:'예비 배터리',fuel:'연료통'}
export const lotTitle43=p=>p.spec.name+' 탑승'+(p.need?' · '+needTitle43[p.need]+' 1개 사용':'')
export function claim43(d,id,board){
 const p=lots43[id]
 if(!p||d.seat!==-1||!onLot43(d,p)||gap(d,p)>=3.5)return ''
 if(p.need&&!d.items[p.need])return needTitle43[p.need]+' 1개가 필요합니다. 근처 보급함을 확인하세요.'
 // 기존 활성 슬롯만 순환한다. 견인 중이거나 짐을 실은 차, 방금 내린 차와 사이렌은 보존한다.
 const same=d.cars.findIndex(v=>v.model34===p.model34)
 let i=-1,best=-Infinity
 for(let j=0;j<3;j++){
  const v=d.cars[j],far=gap(v,d)
  if(same>=0&&same!==j||v.cargo||v.siren35>d.clock||d.run24?.winch===j||far<10)continue
  const score=far-(v.used35?115:0)-(v.locked?32:0)
  if(score>best){best=score;i=j}
 }
 if(i<0)return '다른 차에 실은 짐을 내리거나 가까운 차량을 옮겨 주세요.'
 const old=d.cars[i]
 d.cars[i]={x:p.x,z:p.z,yaw:p.yaw,model34:p.model34,v:0,steer:0,tilt:0,spin:0,brake:false,locked:false,flat:false,hp:100,cargo:0,fuel:p.need==='fuel'?65:100}
 d.road33.lots43.push(p.id)
 const msg=board(d,i,true)
 if(d.seat!==i){d.road33.lots43.pop();d.cars[i]=old;return msg}
 if(p.need)d.items[p.need]--
 return msg
}
