import {T,canvas,box,mesh,beam,cyl,ball} from './art.js'

// One cutout atlas for the six raised letters. The arcade remains visible between strokes.
export function portal28(g){
 const arch=(i,y)=>{const x=(i-14)*.25;return [x,5.09+y-.077*x*x,-11.34]}
 for(const y of [-.55,.53]){
  for(let j=0;j<28;j++)beam(g,0xeee9d8,arch(j,y),arch(j+1,y),.073,8)
 }
 for(let j=0;j<=28;j+=2){
  beam(g,0x879290,arch(j,-.55),arch(j,.53),.026,6)
  if(j%4===2)beam(g,0x839194,arch(j,0),[arch(j,0)[0],5.06,-12.32],.035)
 }
 const map=canvas(1536,512,c=>{
  c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
  c.font='1000 191px "Malgun Gothic",sans-serif'
  for(const [i,v] of [...'여수수산시장'].entries()){
   const x=(i-2.5)*1.095
   c.save();c.translate(768+x*210,162+16.2*x*x);c.rotate(Math.atan(.154*x))
   for(let j=11;j>=0;j--){
    c.lineWidth=16;c.strokeStyle=j?'#172a42':'#faf5d7';c.strokeText(v,j*.62,j)
    c.fillStyle=j?'#253760':'#1253b8';c.fillText(v,j*.62,j)
   }
   c.restore()
  }
 })
 const material=new T.MeshStandardMaterial({map,alphaTest:.45,emissiveMap:map,emissive:0xcad8ff,roughness:.41})
 mesh(g,new T.PlaneGeometry(7.32,2.44),material,0,4.68,-11.18)
 for(let j=-3;j<4;j++){
  box(g,0x46685c,j*.808,.013,-12.14,.8,.016,2.16)
  for(let k=0;k<3;k++)box(g,0x5b7160,j*.808-.27+k*.27,.025,-11.69,.014,.006,1.18)
 }
 box(g,0x222828,0,.013,-10.93,6.16,.016,.242)
 for(let i=0;i<72;i++)box(g,0x747974,(i-35.5)*.085,.025,-10.93,.027,.013,.22)
 for(const d of [-1,1]){
  const x=d*3.91
  for(let j=0;j<4;j++){
   const u=x+(j-1.5)*.451
   box(g,0x907c63,u,1.53,-11.732,.043,1.99,.057)
   for(let k=0;k<7;k++){
    const height=.153+.076*Math.sin(j*2+k*1.3)
    box(g,k%3===2?0xceb780:k%2?0x96835d:0x704934,u+.122*(k%3-1),1.07+Math.floor(k/3)*.304,-11.68,.116,height,.082)
   }
  }
  for(let j=0;j<3;j++){
   box(g,0x785236,x,1.19+j*.304,-11.663,1.76,.042,.19)
   const a=x+(j-1)*.592
   for(let i=0;i<3;i++){
    const h=.595+i*.114
    box(g,0xd3cdbc,a,h,-11.627,.569,.11,.51)
    box(g,0x987953,a,h,-11.36,.067,.095,.043)
   }
   for(let k=0;k<6;k++){
    const u=a-.226+.09*k
    ball(g,k%2?0xb9c7bf:0x819295,u,.928,-11.605,.042,.044,.187,7)
    ball(g,0x14212a,u,.946,-11.461,.013,.012,.019,5)
   }
  }
  box(g,'lit:fff0c9',x,2.205,-11.51,1.71,.048,.061)
  for(let n=0;n<5;n++){
   const u=x+d*(.27+n*.116)
   box(g,n%2?0x735c40:0x473c2e,u,4.73,-11.91,.037,1.75-n*.18,.035)
  }
 }
}

export function mural28(g,x,d){
 const u=x+1.558*d
 // A seahorse with a curled tail on the climbing plaster wall.
 const stroke=(path,r,c)=>path.slice(1).forEach(([y,z],j)=>beam(g,c,[u,...path[j]],[u,y,z],r,7))
 const gold=0xe2993b
 stroke([[2.53,-15.67],[2.62,-15.51],[2.59,-15.38],[2.46,-15.28],[2.28,-15.42],[2.14,-15.46],[2,-15.39],[1.86,-15.24],[1.79,-15.26],[1.77,-15.39],[1.85,-15.47],[1.91,-15.37]],.052,gold)
 ball(g,gold,u,2.21,-15.38,.022,.209,.129,10)
 ball(g,0x273d47,u-.016*d,2.57,-15.47,.014,.031,.033,8)
 for(let j=0;j<8;j++){
  const z=-12.67-j*1.36,b=.07+Math.min(1.08,.5*j,.55*(7-j))
  for(let k=-1;k<=1;k++)stroke([[b,z],[b+.34,z+.126*k],[b+.52,z+.197*k-.12],[b+.82+.14*k,z+.25*k]],.031,k?0x366f64:0x8bad61)
  ball(g,0x93cece,u,b+.964+.22*Math.sin(j*4),z+.3,.024,.056,.056,8)
 }
}
