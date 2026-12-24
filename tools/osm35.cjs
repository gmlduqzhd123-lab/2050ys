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
const line=ways=>{
 const out=[]
 for(const id of ways)for(const n of W[id].nodes){
  const p=point(n),q=out.at(-1)
  if(!q||Math.hypot(p[0]-q[0],p[1]-q[1])>.5)out.push(p)
 }
 return out
}
const up=line(['64707353','61958349','64707709'])
const down=line(['64707498'])
const alleys=[['광무남3길','1364197027',true],['봉강서2길','571666687',true],['봉강서1길','1363517265',false]].map(([name,id,reverse])=>{
 const points=line([id])
 return {name,points:reverse?points.reverse():points}
})
let along=0
const spans=up.slice(1).map((b,i)=>{
 const a=up[i],length=Math.hypot(b[0]-a[0],b[1]-a[1]),span={a,b,length,at:along}
 along+=length
 return span
})
const project=([x,z])=>{
 let best={far:Infinity}
 for(const {a,b,length,at} of spans){
  const tx=(b[0]-a[0])/length,tz=(b[1]-a[1])/length
  const t=Math.max(0,Math.min(length,(x-a[0])*tx+(z-a[1])*tz))
  const far=Math.hypot(x-a[0]-t*tx,z-a[1]-t*tz)
  if(far<best.far)best={far,s:at+t}
 }
 return best
}
const buildings=[]
for(const {nodes,tags={}} of Object.values(W)){
 if(!tags.building||!nodes.every(n=>N[n]))continue
 const ring=nodes.slice(0,-1).map(point)
 if(ring.length<3)continue
 const near=ring.map(project),s=near.reduce((n,p)=>n+p.s,0)/near.length
 if(s>345&&s<1130&&Math.min(...near.map(p=>p.far))<62)buildings.push([Math.round(s),...ring.flat()])
}
buildings.sort((a,b)=>a[0]-b[0]||a[1]-b[1])
const data={source:'© OpenStreetMap contributors',license:'ODbL 1.0',link:'https://www.openstreetmap.org/copyright',
 origin,shift,up,down,alleys,buildings}
fs.writeFileSync(output,'{\n'+Object.entries(data).map(([k,v])=>' '+JSON.stringify(k)+':'+(k==='buildings'?'[\n'+v.map(b=>'  '+JSON.stringify(b)).join(',\n')+'\n ]':JSON.stringify(v))).join(',\n')+'\n}\n')
console.log(up.length,'도로 점 ·',buildings.length,'건물')
