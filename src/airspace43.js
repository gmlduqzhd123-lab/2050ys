import {at35,places35,rotary35,houses35,height35,terrain35,boxes35,sea35} from './street35.js'
const {turn,bend,cross,bridge}=places35,[R1,R2]=rotary35
const noise=(a,b=0)=>{const n=Math.sin(a*127.1+b*311.7)*43758.5453;return n-Math.floor(n)}
const clamp=(n,l,h)=>Math.max(l,Math.min(h,n))
export function floors43({id,kind,area,s,u}){
 const r=noise(id,3)
 if(kind)return [0,15,5,2,4,1][kind]
 if(s>cross[1]+30&&s<R2.s-20)return area<95?1+(r>.62):area<190?2+(r>.55):area<420?3+(r>.5):4+(r>.4)
 const [low,high]=s<turn?[2,4]:s<R1.s+20?[3,5]:s<cross[1]+30?u<0&&s>bridge[1]?[2,3]:[2,4]:s<bend?[2,5]:[3,6]
 return clamp(low+Math.floor(r*(high-low+.99)),1,area<55?2:area<120?Math.max(2,high-2):high)
}

// 이착륙장과 지상 호출대는 가상 시설이다. 학교 안에는 착륙하지 않는다.
export const pads43=[
 ['이순신광장',159,-18,-18,0],['여객선터미널',304,-20,-20,1],['서시장',1042,8.2,43,2],
 ['한재 고개',1919,-9.7,-26,0],['여서동',3138,10,27,1],['여문문화의 거리',3881,-9.5,-24,2]
].map(([name,s,u,flight,kind],id)=>{
 const {x,z,yaw}=at35(s,flight),high=flight!==u,gate=at35(s,high?u:u+3.7)
 return {id,name,s,x,z,y:high?terrain35(x,z)+28:height35(x,z)+.069,gate,high,kind,yaw}
})
const [west,east,north,south]=boxes35
export const area43=[west-240,east+260,north-260,south+310]
export const ceiling43=232
export const range43=(a,b)=>Math.hypot(b.x-a.x,b.z-a.z)
export function closestPad43(a){
 let nearest=pads43[0],best=Infinity
 for(const p of pads43){
  const distance=range43(a,p)
  if(distance<best){best=distance;nearest=p}
 }
 return nearest
}
export const wrap43=a=>Math.atan2(Math.sin(a),Math.cos(a))
const bins=new Map(),bin=(x,z)=>Math.floor(x/48)*65536+Math.floor(z/48)
let roofs
// 주행용 건물과 같은 평면·층수로 옥상을 만든다. 반복 충돌 검사는 해당 셀만 조회한다.
export function rooflines43(){
 if(roofs)return roofs
 roofs=houses35.map(h=>{
  const {x,z,w,h:depth}=h.box,r=Math.hypot(w,depth)+6
  const floor=terrain35(x,z),floors=floors43(h)
  const q={...h,floor,floors,top:floor+(h.id===144?12.65:floors*3.05+.6)}
  for(let i=Math.floor((x-r)/48);i<=Math.floor((x+r)/48);i++)for(let j=Math.floor((z-r)/48);j<=Math.floor((z+r)/48);j++){
   const key=i*65536+j
   if(!bins.has(key))bins.set(key,[])
   bins.get(key).push(q)
  }
  return q
 })
 return roofs
}
const empty=[]
export function rooftop43(x,z){
 if(!roofs)rooflines43()
 let high=-Infinity
 for(const {box,top} of bins.get(bin(x,z))||empty){
  if(top<=high)continue
  const c=Math.cos(box.yaw),s=Math.sin(box.yaw),dx=x-box.x,dz=z-box.z
  if(Math.abs(dx*c+dz*s)<box.w+4.1&&Math.abs(dz*c-dx*s)<box.h+4.1)high=top
 }
 return high
}
// 매우 먼 산비탈의 원본 정밀도는 도로 중심부와 다르다. 실제 비행과 그리기에는 같은 값을 쓴다.
export function ground43(x,z){
 if(z>-900||x>90&&z>-1040)return sea35
 const y=clamp(terrain35(x,z),sea35,176)
 // 도로에서 먼 산비탈이 바다 경계에서 수직 절벽으로 잘리지 않게 한다.
 const taper=clamp((-z-900)/390,0,1),coast=clamp((-x-735)/350,0,1)
 return y-(y-sea35)*coast*(1-taper*taper*(3-2*taper))
}
// 지상에서 보이는 여객선의 안테나와 접안 시설에도 고도 여유를 둔다.
export const ferries43=[199,253,320].map(s=>({s,p:at35(s,-54.25),v:at35(s-8.1,-61.8)}))
function harborFloor43(x,z){
 if(z< -965||z> -885||x> -46||x< -284)return sea35
 for(const {v,p} of ferries43){
  if(Math.abs(x-v.x)<10&&Math.abs(z-v.z)<25)return sea35+16.5
  if(Math.abs(x-p.x)<8&&Math.abs(z-p.z)<21)return sea35+5
 }
 return sea35
}
export function safeFloor43(x,z){
 const q=closestPad43({x,z})
 if(range43(q,{x,z})<9.6)return q.y
 const y=Math.max(ground43(x,z)+4,rooftop43(x,z)+2,harborFloor43(x,z))
 return range43(q,{x,z})<14?Math.max(y,q.y+3):y
}

// 고도 격자는 빌드 시 한 번 계산하고 오프라인판에도 함께 담는다.
export const grid43={x:-3760,z:-3560,step:16,w:288,h:216}
export function meshHeights43(){
 const {x,z,step,w,h}=grid43,data=new Uint8Array((w+1)*(h+1))
 for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){
  const mx=x+step*i,mz=z+step*j,t=ground43(mx,mz)
  data[i+j*(w+1)]=Math.round(t*1.4)
 }
 return data
}

// 지상에 계류된 기체의 동체와 꼬리. 회전날개 아래는 통과할 수 있다.
export function hullAir43(p,x,z,r){
 const dx=x-p.x,dz=z-p.z
 if(Math.abs(dx)>9||Math.abs(dz)>9)return false
 const u=Math.abs(dx*Math.cos(p.yaw)+dz*Math.sin(p.yaw)),s=dz*Math.cos(p.yaw)-dx*Math.sin(p.yaw)
 return Math.hypot(u,Math.max(0,-1.74-s,s-1.1))<1.16+r||s>1&&s<7.31+r&&u<r+Math.max(.23,.83-.092*s)
}
export function parkedHeli43(d,x,z,r){
 if(!d.road33?.lots43||x> -62||x< -227||z< -994||z> -955)return null
 for(let i=0;i<2;i++){
  const p=pads43[i]
  if(!d.road33.hangars43?.includes(i)&&hullAir43(p,x,z,r))return p
 }
 return null
}
