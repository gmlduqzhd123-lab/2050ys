// OpenStreetMap에서 받은 도로와 건물 윤곽을 게임 좌표로 옮긴다.
// 사용법: node tools/osm35.cjs <osm.json> [출력 파일]
// 입력은 OSM API의 map 응답을 {N:{id:[위도,경도]},W:{id:{nodes,tags}}}로 정리한 파일이다.
// 출력 자료는 OpenStreetMap 기여자의 저작물이며 ODbL 1.0으로 배포한다.
const fs=require('fs')
const [,,input,output='src/hanjae35.json']=process.argv
if(!input)throw Error('OSM 파일 경로가 필요합니다.')
const {N,W}=JSON.parse(fs.readFileSync(input,'utf8'))
const origin={lat:34.7393,lon:127.73594},shift=-1000
const metresLon=111320*Math.cos(34.747*Math.PI/180),metresLat=110950
const round=n=>Math.round(n*10)/10
const point=id=>{
 const [lat,lon]=N[id]
 return [round((lon-origin.lon)*metresLon),round(shift-(lat-origin.lat)*metresLat)]
}
const far=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const thin=list=>list.filter((p,i)=>!i||far(p,list[i-1])>.5)
const line=ways=>thin(ways.flatMap(id=>W[id].nodes.map(point)))
// 이순신광장에서 한려초 정문 앞까지 차례로 지나는 길. 앞뒤 길이 만나는
// 마디에서 갈아타고, 로터리는 가까운 쪽 호를 따라간다.
const course=('1363788006 65252207 1363788008 1363788003 64707439 1365340257 1363572246 771367610 71554663 71554653 771056335 771056337 '+
 '1364015343 1364015345 64707353 61958349 64707709 1576453521 61960133 1034163110 1356363272 62881900 1356607104 62881927 1356619646 1356615839').split(' ')
const route=[]
let here=null
for(const [i,id] of course.entries()){
 const nodes=W[id].nodes.map(String),next=course[i+1]&&new Set(W[course[i+1]].nodes.map(String))
 if(here===null)here=nodes[0]
 const from=nodes.indexOf(here);if(from<0)throw Error('이어지지 않는 길 '+id)
 const loop=nodes[0]===nodes.at(-1),ring=loop?nodes.slice(0,-1):nodes,walk=way=>{
  const out=[here]
  for(let k=from+way,n=0;n<ring.length;k+=way,n++){
   if(!loop&&(k<0||k>=ring.length))return null
   out.push(ring[(k+ring.length)%ring.length])
   if(next?next.has(out.at(-1)):!loop&&(k===0||k===ring.length-1))return out
  }
  return null
 }
 const [a,b]=[walk(1),walk(-1)],best=!a?b:!b?a:a.length<=b.length?a:b
 if(!best)throw Error('다음 길을 찾지 못함 '+id)
 route.push(...best.slice(route.length?1:0));here=best.at(-1)
}
// 광장 동쪽 끝의 바리케이드 너머까지만 쓴다.
// 두 번째 로터리는 진입로 끝에서 남쪽 고리로 바로 이어 급하게 꺾이지 않게 한다.
const ringIn=W['1576453521'].nodes.map(String).at(-1),skip=new Set([ringIn,route[route.indexOf(ringIn)+1]])
const main=thin(route.filter(n=>!skip.has(n)).map(point)).filter(p=>p[0]<100)
const gate=main.reduce((m,p)=>far(p,[-3041.4,-2754.9])<far(m,[-3041.4,-2754.9])?p:m)
const down=thin(line(['1364015339','1364015341','64707498']).sort((a,b)=>b[0]-a[0]))
const west=thin([...W['64707633'].nodes].map(point))
// 큰길에서 갈라지는 길. 가장 곧게 이어지는 쪽으로 약 70m를 따라간다.
const kinds={primary:7.6,secondary:9,tertiary:6.4,residential:3.6,unclassified:3.6,living_street:2.9,service:2.4,pedestrian:4.2}
const near=new Map()
const used=new Set([...course,'1364015339','1364015341','64707498','64707633','64707669','1364015344','771056336'])
for(const [id,{nodes,tags={}}] of Object.entries(W))if(kinds[tags.highway]&&tags.tunnel!=='yes')for(const [i,n] of nodes.entries())for(const d of [-1,1]){
 const m=nodes[i+d];if(m===undefined||!N[m]||!N[n])continue
 if(!near.has(String(n)))near.set(String(n),[])
 near.get(String(n)).push({to:String(m),id,tags})
}
const spans=(()=>{let s=0;return main.slice(1).map((b,i)=>{const a=main[i],n=far(a,b),q={a,b,n,s};s+=n;return q})})()
const project=([x,z])=>{
 let best={far:Infinity}
 for(const {a,b,n,s} of spans){
  const tx=(b[0]-a[0])/n,tz=(b[1]-a[1])/n,t=Math.max(0,Math.min(n,(x-a[0])*tx+(z-a[1])*tz)),ex=x-a[0]-t*tx,ez=z-a[1]-t*tz,d=Math.hypot(ex,ez)
  if(d<best.far)best={far:d,s:s+t,side:ez*tx-ex*tz<0?-1:1}
 }
 return best
}
const rings=[]
for(const {nodes,tags={}} of Object.values(W)){
 if(!tags.building||!nodes.every(n=>N[n]))continue
 const ring=nodes.slice(0,-1).map(point)
 if(ring.length<3)continue
 const list=ring.map(project),s=list.reduce((n,p)=>n+p.s,0)/list.length
 if(Math.min(...list.map(p=>p.far))<62)rings.push({ring,s,tags})
}
const walls=rings.flatMap(({ring})=>ring.map((a,i)=>[a,ring[(i+1)%ring.length]]))
const bank=W['568320093'].nodes.map(point)
for(let i=1;i<bank.length;i++)walls.push([bank[i-1],bank[i]])
const room=p=>{
 let best=99
 for(const [a,b] of walls){
  if(Math.abs(a[0]-p[0])>70||Math.abs(a[1]-p[1])>70)continue
  const n=far(a,b)||1,t=Math.max(0,Math.min(1,((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/n/n))
  best=Math.min(best,Math.hypot(p[0]-a[0]-t*(b[0]-a[0]),p[1]-a[1]-t*(b[1]-a[1])))
 }
 return best
}
const joints=new Set([...route,...['1364015339','1364015341','64707498','64707633','771367610','61960133'].flatMap(id=>W[id].nodes.map(String))])
const streets=[]
for(const n of joints)for(const {to,id,tags} of near.get(n)||[]){
 if(used.has(id)||joints.has(to))continue
 const nodes=[n,to];let length=far(point(n),point(to))
 while(length<74){
  const [a,b]=nodes.slice(-2).map(point),yaw=Math.atan2(b[1]-a[1],b[0]-a[0])
  const list=(near.get(nodes.at(-1))||[]).filter(q=>!nodes.includes(q.to)&&!joints.has(q.to)).map(q=>{const c=point(q.to);return {...q,turn:Math.abs(Math.atan2(Math.sin(Math.atan2(c[1]-b[1],c[0]-b[0])-yaw),Math.cos(Math.atan2(c[1]-b[1],c[0]-b[0])-yaw)))}}).filter(q=>q.turn<.9).sort((p,q)=>p.turn-q.turn)
  if(!list.length)break
  nodes.push(list[0].to);length+=far(b,point(list[0].to))
 }
 const points=thin(nodes.map(point)),start=project(points[0])
 if(points.length<2)continue
 // 1m마다 옆 건물과의 거리를 재서 실제로 들어갈 수 있는 폭과 깊이를 정한다.
 let half=kinds[tags.highway],deep=0,side=0,tight=99
 for(let i=1,t=0;i<points.length;i++){
  const [a,b]=[points[i-1],points[i]],n=far(a,b)
  for(let k=1;k<=n;k++,t++){
   const p=[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n],q=project(p)
   if(q.far<9)continue
   if(q.far<deep-2||Math.abs(q.s-start.s)>q.far*.8+32)break
   const r=room(p)
   if(q.far>13&&q.far<27)tight=Math.min(tight,r)
   if(r<1.4&&q.far<27){deep=Math.min(deep,q.far);break}
   deep=Math.max(deep,q.far);side=q.side
  }
 }
 if(deep<27)continue
 half=round(Math.min(half,Math.max(1.6,tight-.25)))
 streets.push({name:tags.name||'',kind:tags.highway,half,s:Math.round(start.s),side,points})
}
streets.sort((a,b)=>a.s-b.s||a.side-b.side)
// 시험 구간의 골목 세 곳은 예전 기록이 그대로 이어지도록 손대지 않는다.
const alleys=[['광무남3길','1364197027',true],['봉강서2길','571666687',true],['봉강서1길','1363517265',false]].map(([name,id,reverse])=>{
 const points=line([id])
 return {name,points:reverse?points.reverse():points}
})
const trial=p=>p[0]<-1474&&p[0]>-2300
const cross=[]
for(const q of streets){
 if(trial(q.points[0])||q.half<1.75||q.points[0][0]>-60||q.s>project(gate).s-2)continue
 // 같은 자리에서 나란히 갈라지는 길은 넓은 쪽 하나만 남긴다.
 const twin=cross.find(o=>o.side===q.side&&Math.abs(o.s-q.s)<o.half+q.half+1&&o.points.some(p=>q.points.some(r=>far(p,r)<4)))
 if(twin){if(q.half>twin.half)Object.assign(twin,q);continue}
 cross.push(q)
}
const kindOf=({tags})=>tags.building==='school'?4:tags.building==='apartments'?tags['building:levels']>9?1:2:tags.amenity==='place_of_worship'?3:tags.amenity==='police'?5:0
rings.sort((a,b)=>a.s-b.s||a.ring[0][0]-b.ring[0][0])
// 운동장에서 담 너머로 보이는 이웃 건물. 큰길 자료의 번호가 바뀌지 않게 맨 뒤에 붙인다.
const yard=line(['62881873']),reach=p=>Math.min(...yard.slice(1).map((b,i)=>{const a=yard[i],n=far(a,b)||1,t=Math.max(0,Math.min(1,((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/n/n));return Math.hypot(p[0]-a[0]-t*(b[0]-a[0]),p[1]-a[1]-t*(b[1]-a[1]))}))
const beyond=[]
for(const {nodes,tags={}} of Object.values(W)){
 if(!tags.building||!nodes.every(n=>N[n]))continue
 const ring=nodes.slice(0,-1).map(point);if(ring.length<3||far(ring[0],yard[0])>400)continue
 const off=Math.min(...ring.map(reach))
 if(off<(tags.building==='apartments'?90:46)&&Math.min(...ring.map(p=>project(p).far))>=62)beyond.push({ring,tags,off})
}
beyond.sort((a,b)=>a.off-b.off)
const buildings=[...rings,...beyond].map(q=>[kindOf(q),...q.ring.flat()])
const clip=(id,ok)=>W[id].nodes.map(point).filter(ok)
const middle=id=>{const p=W[id].nodes.slice(0,-1).map(point),c=[0,1].map(k=>(Math.min(...p.map(q=>q[k]))+Math.max(...p.map(q=>q[k])))/2);return [...c.map(round),round(p.reduce((n,q)=>n+far(q,c),0)/p.length)]}
const data={source:'© OpenStreetMap contributors',license:'ODbL 1.0',link:'https://www.openstreetmap.org/copyright',origin,shift,
 main,down,west,tunnel:[point(W['61958349'].nodes[0]),point(W['61958349'].nodes.at(-1))],rotary:[middle('771367610'),middle('61960133')],
 alleys,cross:cross.map(({name,kind,half,points})=>({name,kind,half,points})),
 stream:{east:clip('568320093',([x,z])=>z<-1190&&z>-1520&&x>-610),west:clip('568320093',([x,z])=>z<-1200&&z>-1520&&x<-590&&(x<-608||z<-1500))},
 coast:clip('568320091',([x,z])=>x>-279&&x<156&&z>-964&&z<-880+(x>-100?20:0)),
 school:{yard,pitch:line(['1347907875']),path:line(['1210560421']).reverse(),gate,
  drives:['1210560422','1210560423','1350870267','1350870269'].map(id=>line([id])),track:line(['1350870268']),back:line(['1350870269']).find((_,i)=>i===1),
  streets:[['1356612159',4],['62881681',3.4],['62881830',3.2]].map(([id,half])=>({half,points:line([id]).filter(p=>reach(p)<95)}))},buildings}
fs.writeFileSync(output,'{\n'+Object.entries(data).map(([k,v])=>' '+JSON.stringify(k)+':'+(['buildings','cross'].includes(k)?'[\n'+v.map(b=>'  '+JSON.stringify(b)).join(',\n')+'\n ]':JSON.stringify(v))).join(',\n')+'\n}\n')
console.log(main.length,'도로 점 ·',Math.round(spans.at(-1).s+spans.at(-1).n)+'m ·',cross.length,'갈림길 ·',buildings.length,'건물')
