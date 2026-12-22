import {T,box,cyl,mesh,beam,canvas,label} from './art.js'
const post='metal:a2a095',tar=0x2c3333,amber='lit:ffeeb5'
const paint=new T.MeshStandardMaterial({color:0xf3bd53,emissive:0x8f4b10,roughness:.66})
const trim=new T.MeshStandardMaterial({color:0xd7442a,emissive:0x892317,roughness:.57})

// Water-side roof line derived from the municipal market archive. Each roof
// has a flared skirt, vertical seams, ventilated lantern and rain cap.
export function roof32(g){
 const white=new T.MeshStandardMaterial({color:0xdedbd0,roughness:.86,emissive:0x454347})
 box(g,white,0,6.55,-17.6,22.5,1.56,12)
 for(let i=-1;i<=1;i++){
  const x=i*7.45
  const shell=new T.LatheGeometry([[3.79,0],[2.94,.33],[2,.95],[1.44,1.88],[.92,3.41],[.81,3.56]].map(q=>new T.Vector2(...q)),32)
  mesh(g,shell,paint,x,7.32,-16.1)
  cyl(g,trim,x,10.98,-16.1,.84,.95,.27,24)
  cyl(g,tar,x,11.29,-16.1,.63,.64,.46,18)
  for(let k=0;k<12;k++){
   const a=k*Math.PI/6,c=Math.cos(a),s=Math.sin(a)
   const at=(r,y)=>[x+r*c,7.32+y,-16.1+r*s]
   beam(g,0xd7a046,at(2,.98),at(.93,3.42),.024,4)
   beam(g,trim,at(.62,3.73),at(.62,4.18),.032,4)
  }
  cyl(g,trim,x,11.57,-16.1,.46,.99,.28,18)
  cyl(g,post,x,11.86,-16.1,.042,.063,.46,6)
  for(let j=0;j<7;j++)box(g,j%3?0x4d6167:0x85938f,x-3+j,6.17,-11.55,.91,.53,.12)
 }
 box(g,post,0,7.35,-11.51,22.8,.142,.31)
 for(const side of [-1,1]){
  const x=side*7.7
  for(let k=0;k<12;k++)box(g,0x52646a,x-2.81+k*.51,6.97,-11.55,.33,.041,.09)
  for(const n of [-1,1])cyl(g,post,x+n*2.5,5.7,-11.52,.066,.066,1.9,7)
 }
 label(g,'여 수 수 산 시 장',0,6.89,-11.47,7.24,.84,'#eae7df','#1d3856')
}
let tiles
function tileFront(){
 if(tiles)return tiles
 const texture=canvas(768,256,c=>{
  c.fillStyle='#504c47';c.fillRect(0,0,768,256)
  for(let i=0;i<36;i++)for(let j=0;j<12;j++){
   const f=Math.round(144+Math.sin(i*213+j*75)*12)
   c.fillStyle='rgb('+f+','+(f-13)+','+(f-19)+')'
   c.fillRect(i*21.34,j*21.34,20.4,20.4)
  }
  for(let i=0;i<116;i++){
   const x=383+383*Math.sin(i*17.8)
   const grad=c.createLinearGradient(0,0,0,90+80*Math.sin(i))
   grad.addColorStop(0,'#20161299');grad.addColorStop(1,'#462f2600')
   c.fillStyle=grad;c.fillRect(x,0,1+i%9,222)
  }
 })
 return tiles=new T.MeshStandardMaterial({map:texture,roughness:.58,bumpMap:texture,bumpScale:.006})
}
export function shopRows32(g,x,id){
 // Keep all low props behind the existing collision line. Eaves are above reach.
 const style=Math.abs(id)%3,d=style===0?-1:1
 if(id!==-66){
  mesh(g,new T.PlaneGeometry(9.87,2.71),tileFront(),x,5.51,-11.97)
  for(const j of [-1,0,1]){
   const u=x+3.08*j
   for(const i of [-1,1]){
    box(g,post,u+i*1.25,5.49,-11.68,.045,1.86,.049)
    box(g,post,u,5.49+i*.91,-11.68,2.53,.054,.049)
   }
   box(g,post,u+.18*d,5.48,-11.68,.055,1.82,.05)
   if(j===d)for(let i=0;i<6;i++)box(g,0x566064,u-.55,6.22-i*.087,-11.61,1.34,.042,.083)
  }
 }
 const u=x+4.35*d
 cyl(g,post,u,3.55,-11.65,.051,.069,7.14,9)
 for(let i=0;i<5;i++)cyl(g,tar,u,.34+i*1.28,-11.65,.082,.08,.061,7)
 for(let i=0;i<3;i++){
  const at=k=>[x-5+k,6.96+.07*i-(.71+i*.16)*Math.sin(k*Math.PI/10),-10.92-.08*i]
  for(let k=0;k<10;k++)beam(g,tar,at(k),at(k+1),.012,4)
 }
 if(id===-66)return
 const awning=new T.PlaneGeometry(8.91,1.61,64,6),pos=awning.attributes.position
 for(let i=0;i<pos.count;i++){
  const a=pos.getX(i),l=.5-pos.getY(i)/1.61
  pos.setXYZ(i,a,2.95-.535*l-.13*l*l+Math.sin(9.2*a)*.029*l,-11.92+l*(1.43+.19*style))
 }
 awning.computeVertexNormals()
 mesh(g,awning,style===1?'cloth:3c686f':'cloth:abafa9',x,0,0)
 for(let j=-2;j<=2;j++){
  const a=x+j*2.18
  beam(g,post,[a,2.09,-11.86],[a,2.31,-10.53+.19*style],.022,5)
 }
 box(g,style===1?0x1c505c:0x596573,x,2.18,-10.51+.19*style,8.92,.23,.038)
 const y=4.13+style*.59
 box(g,tar,u-d*.43,y,-11.56,.98,.89,.083)
 box(g,'metal:9d927f',u-d*.43,y,-11.46,.85,.73,.182)
 for(let i=0;i<4;i++)box(g,0x583d25,u-d*.43,y+.17-i*.076,-11.35,.62,.022,.039)
}
export function stairs32(g,x){
 for(const d of [-1,1]){
  const at=i=>[x+d*1.523,.85+Math.min(1,i/3,(9.45-i)/3)*1.08,-12.2-i*1.25]
  for(let i=0;i<9;i++){
   const p=at(i)
   beam(g,post,p,at(i+1),.029,7)
   if(!(i%2))beam(g,tar,p,[p[0]+d*.093,p[1]-.181,p[2]],.019)
  }
 }
}
export function rail32(g){
 for(let j=-14;j<14;j++){
  if(Math.abs(j+.5)<2.1)continue
  const at=k=>[j*1.86+k*.465,.627+.13*Math.sin((j*4+k)*Math.PI/4),8.9]
  for(let k=0;k<4;k++){
   beam(g,post,at(k),at(k+1),.021,5)
   const [x,y,z]=at(k)
   beam(g,0x9ba9a7,[x,.27,z],[x,y,z],.016,4)
  }
  if(j%2===0)box(g,amber,j*1.86,1.047,8.94,.097,.074,.095)
 }
}
// Discarded rope, rubber fenders and bollards are kept out of the landing strip.
export function moor32(g){
 for(const d of [-1,1])for(let k=0;k<3;k++){
  const z=11.1+k*3.05
  mesh(g,new T.TorusGeometry(.34,.098,6,14),'leather:312f2c',d*1.87,-.72,z).rotation.y=Math.PI/2
  for(const j of [-1,1])beam(g,0x936443,[d*1.86,-.54,z+j*.273],[d*1.6,.051,z+j*.45],.023,5)
  cyl(g,tar,d*1.58,.127,z,.096,.132,.29,10)
  cyl(g,0xc28d47,d*1.58,.279,z,.142,.142,.051,10)
 }
}
