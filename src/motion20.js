import {T,box,ball} from './art.js'
// Vary pigment along the face normals without disturbing eyelid attachment.
export function skin20(mesh,eye,dead,i){
 const {position:p,color:c}=mesh.attributes
 if(!c)return
 for(let j=0;j<p.count;j++){
  const x=p.getX(j),y=p.getY(j),z=p.getZ(j)
  const front=1-T.MathUtils.smoothstep(z,-.048,0)
  const orbital=front*Math.exp(-(((Math.abs(x)-eye[0])/.021)**2+((y-eye[1]+.01)/.013)**2))
  const cheek=front*Math.exp(-(((Math.abs(x)-.044)/.022)**2+((y-.086)/.016)**2))
  const shift=Math.sin(x*458+i)*Math.sin(y*374-z*147)*.021
  const tone=1+shift-orbital*(dead?.24:.083)
  c.setXYZ(j,c.getX(j)*tone*(1+cheek*(dead?-.065:.073)),c.getY(j)*tone*(1-.05*cheek),c.getZ(j)*tone*(1-.047*cheek))
 }
}
export function stitching20(parts,body,head,kind,i,curve){
 if(kind==='hero'){
  for(let d of [-1,1]){
   for(let j=0;j<4;j++){
    const a=.069+j*.003
    curve(head,j%2?0x49302a:0x2b211d,[[d*a,.175,-.066],[d*(a+.011),.129,-.035],[d*(a+.009),.073,-.011],[d*(a-.004),.049,.001+j*.006]],.0009)
   }
   for(let n=0;n<9;n++)box(body,0xa58c76,d*.161,.282+n*.014,-.132+.004*(n-3),.003,.006,.003)
  }
 }
 if(kind!=='hero'&&kind!=='dead')return
 const accent=kind==='hero'?0xc5a26a:[0x538581,0xad6d52,0xc7984b,0x9db0a2,0xa28463,0xa0804d,0x58514c,0x73898a][i]
 for(let {arm,wrist,d} of parts){
  const height=kind==='hero'?.21:.171+.015*(i%4)
  curve(arm,accent,[[d*.063,-height,-.058],[d*.086,-height+.016,-.008],[d*.076,-height+.008,.041],[d*.051,-height,.075]],.003)
  if(kind==='hero'){
   box(wrist,'leather:463d32',d*.031,-.023,0,.016,.029,.069,.004)
   for(let k=0;k<4;k++)ball(wrist,0x967252,d*.04,-.024,k*.016-.022,.002,.003,.002,5)
  }else if(d===(i%2?1:-1)){
   box(arm,accent,d*.089,-.107,0,.016,.077,.101,.008)
   for(let n=0;n<=i%3;n++)box(arm,0xc7b89b,d*.099,-.083-.019*n,.006,.004,.006,.072)
  }
 }
}
export function motion20(p,state,t,m,phase,dt){
 const {dead,hero,body,head,parts,waist,blend,style:k}=p
 const smooth=(key,v,rate)=>blend[key]=T.MathUtils.damp(blend[key]||0,v,rate,dt)
 if(dead){
  const d=k%2?1:-1,drop=state.drop||0
  const limp=[.039,.019,.054,.066,.05,.032,.083,.047][k]
  const loaded=Math.max(0,Math.sin(phase*d+.24))*m*(1-drop)
  const contact=Math.sin(Math.PI*drop)
  body.rotation.z+=d*(limp*loaded+contact*(.12+.031*(k%4)))
  waist.rotation.y-=d*contact*.153
  head.rotation.x+=limp*Math.cos(t*2.2+k)*.59+.17*contact
  for(const part of parts){
   const leading=part.d===d
   part.arm.rotation.x+=contact*(leading?.56:-.14)
   part.elbow.rotation.x+=contact*(leading?.39:.22)
   part.knee.rotation.x+=contact*(leading?.19:.48)
   if(state.weakArm18&&leading)part.elbow.rotation.x-=.23
   part.wrist.rotation.z+=part.d*(limp+.072*loaded)
  }
 }else if(hero&&state.talk==null){
  const close=smooth('pull20',state.wall18?1:0,21)
  const second=smooth('hand20',state.ranged18&&![8,14].includes(state.tool19)&&!state.wall18?1:0,14)
  const breath=Math.sin(t*2.75+phase*.13)*.014*(1-m)
  body.rotation.x+=breath+close*.046;head.rotation.x-=breath*.8
  for(const part of parts){
   part.arm.rotation.x-=.29*close
   part.elbow.rotation.x+=.31*close
   if(part.d<0){part.arm.rotation.y+=.14*second;part.wrist.rotation.x-=.091*second;part.elbow.rotation.z+=.11*second}
  }
 }
}
