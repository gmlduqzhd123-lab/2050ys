import {T,mesh} from './art.js'
import {Pen35} from './pen35.js'
import {at35,asphalt35,ground35,sea35,portal35,main35,pitch35,halls35} from './street35.js'
import {ferries43,pads43,rooflines43} from './airspace43.js'
import {quayEdge43,terminal43,berth43} from './waterfront43.js'

// 항공 지도는 먼 곳에서 윤곽만 보여 준다. 차선과 횡단보도는 가까운 구간에만
// 실제 폭의 선으로 얹어 저해상도 지도에서 흐려지던 글자 가장자리를 줄인다.
const salt=0xd6d3c4,amber=0xdba337,dark=0x393b40
const flush=(scene,p,mat)=>{
 const g=p.geometry()
 g.computeBoundingSphere()
 const m=mesh(scene,g,mat)
 m.matrixAutoUpdate=false
 p.clear()
 return m
}
function shore(p){
 const q=rooflines43()[144]
 quayEdge43(p)
 terminal43({solid:p,glass:new Pen35(),sign:p},{...q,door:q.floor},(pen,key,x,y,z,w,h)=>{
  pen.panel(0xcac7b6,x,y,z,w,h)
  for(let i=-4;i<=4;i++)pen.panel(0x42464a,i*1.22+x,y+.25,z+.02,.86,.94)
  pen.panel(0x896f3a,x,y-.63,z+.02,w*.72,.17)
 },{})
 for(const boat of ferries43)berth43(p,boat,sea35)
 for(let s=136;s<362;s+=4){
  const q=at35(s,-35.12),h=ground35(q.x,q.z)
  p.at(q.x,h,q.z,q.yaw)
  p.box(0x575652,0,-1.56,0,.78,3.32,4.09)
  p.box(0xaba695,0,.17,0,.81,.21,4.1)
  p.tube(dark,0,.44,0,.2,.24,.46,6)
 }
 for(let s=197;s<358;s+=2.77){
  const q=at35(s,-18)
  p.at(q.x,3.223,q.z,q.yaw)
  if(!pads43.some(a=>Math.hypot(a.x-q.x,a.z-q.z)<11.1)){
   for(const x of [-9.58,4.56])p.box(salt,x,.035,0,5.52,.06,.139)
   if(s%11<3.2)car(p,4.56,s)
  }
 }
 for(let s=139;s<360;s+=14){
  const q=at35(s,-8.94)
  p.at(q.x,3.22,q.z,q.yaw)
  p.tube(dark,0,2.9,0,.085,.066,5.81,5)
  p.box(0xb1aba4,.8,5.8,0,1.91,.135,.24)
  p.box(0xeedca4,1.57,5.66,0,.72,.18,.3)
 }
}
function car(p,x,i){
 const c=[0xe4e0d4,0x566372,0x935746,0x597c83][Math.floor(i)%4]
 p.box(0x29272a,x,.33,0,4.65,.58,2.21)
 p.box(c,x,.74,0,4.57,.67,2.11)
 p.box(0x2b3c47,x+.22,1.22,0,2.88,.59,1.94)
 p.box(c,x+.22,1.49,0,2.41,.16,1.91)
}
function lane(p,a,b,u,v,h,c){
 const at=(s,l)=>{const q=at35(s,l);return [q.x,ground35(q.x,q.z)+h,q.z]}
 p.face([at(a,u),at(a,v),at(b,v),at(b,u)],c)
}
function markings(p,s,end){
 const width=Math.min(asphalt35(s,-1),asphalt35(s,1),8.4)
 const shade=s<400?0x484849:dark
 lane(p,s,end,-width,width,-.018,shade)
 for(const d of [-1,1]){
  const x=d*(width-.25)
  lane(p,s,end,x-.093,x+.093,.029,salt)
  if(width>5.4)lane(p,s,s+(end-s)*.52,x*.5-.106,x*.5+.106,.03,salt)
 }
 if(s%120===0&&width>5.4){
  for(let i=0;i<12;i++){
   const x=(i/6-1)*(width-.47)
   lane(p,s,s+3.82,x,x+width*.095,.046,salt)
  }
 }else lane(p,s,end,-.128,.128,.037,amber)
}
// 운동장과 본관은 지상과 같은 방향과 폭으로 표시한다.
function school(p){
 const {x,z,yaw,w,h}=pitch35
 p.at(x,ground35(x,z)+.07,z,yaw)
 p.box(0xaa8059,0,-.24,0,w*2,.51,h*2)
 for(const d of [-1,1]){
  p.box(salt,0,.033,d*h*.74,1.62*w,.04,.21)
  p.box(salt,w*.81*d,.033,0,.21,.04,h*1.48)
  p.box(salt,w*.74*d,.033,0,.21,.04,h*.72)
  for(const t of [-1,1])p.box(salt,w*.775*d,.033,t*h*.36,.07*w,.04,.22)
 }
 p.box(salt,0,.033,0,.22,.04,h*1.48)
 for(const h of Object.values(halls35)){
  const r=rooflines43()[h.id],b=r.box
  p.at(b.x,r.top,b.z,b.yaw)
  for(let i=-2;i<=2;i++){
   p.box(0x524e48,b.w*i*.33,.33,0,b.w*.264,.52,b.h*.67)
   p.box(0x385875,b.w*i*.33,.59,0,b.w*.256,.11,b.h*.6)
  }
 }
}
export function* coastalDetail43(scene){
 const p=new Pen35(16384),mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),parts=[]
 shore(p)
 parts.push(flush(scene,p,mat))
 yield '여객선과 부두를 준비하고 있습니다.'
 const [a,b]=portal35
 for(let s=16;s<main35.length-14;s+=8){
  if(s<a-9||s>b+8)markings(p,s,s+8)
  if(s%400===0&&p.count){
   parts.push(flush(scene,p,mat))
   yield '항공 지도의 길을 연결하고 있습니다.'
  }
 }
 school(p)
 parts.push(flush(scene,p,mat))
 return parts
}
