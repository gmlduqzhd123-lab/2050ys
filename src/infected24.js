import {ball,box,cyl} from './art.js'
export const workers=['시장 상인','질주자','항만 반장','표류자','부상자','관광객','구조대원','배회자']
export function exposure24(k,body,head,parts,curve){
 const d=k%2?1:-1
 if(k===3||k===6){
  for(const a of [-1,1]){
   for(let j=0;j<3;j++)box(body,k===6?0xe5b631:0xd5521e,.099*a,.124+j*.094,-.127,.142,.094,.089,.022)
   box(body,0xe7dfca,.1*a,.345,-.175,.056,.074,.009)
   curve(body,0x392f25,[[a*.12,.33,-.148],[a*.136,.441,-.082],[a*.125,.446,.088],[a*.111,.32,.146]],.034)
  }
  for(const y of [.15,.264])box(body,0x292524,0,y,-.177,.335,.029,.012)
 }else if(k===5){
  box(body,'cloth:425862',.04,.231,.176,.32,.394,.17,.049)
  curve(body,0x1d2122,[[-.158,.436,.04],[-.144,.372,-.123],[.038,.19,-.168],[.184,.047,-.047]],.019)
 }else if(k===2||k===0){
  for(const {arm} of parts)for(let i=0;i<2;i++)cyl(arm,0xd1b381,0,-.164+i*.033,.003,.107,.104,.016,16)
 }
 for(let j=0;j<6;j++){
  const x=d*(.036+j*.004),y=.083+.009*Math.sin(k+j*.34)
  curve(head,j%2?0x56332c:0x845649,[[x*.86,y+.006,-.091],[x,y,-.086],[x*.94,y-.011,-.081],[x*.71,y-.024,-.083]],.0013)
  ball(head,j%2?0x68413b:0x4c332e,x,y,-.087,.003,.004,.002,6)
  curve(head,0x282627,[[x,.186,.011],[x*1.2,.158,-.056],[x*1.29,.123,-.076],[x*1.34,.077+.006*j,-.071]],.0016)
 }
}
export function recoil24(p,s,t,phase){
 const {style:k,head,body,waist,jaw,parts}=p
 const side=k%2?1:-1
 const lead=s.corner||0,wave=.5+.5*Math.sin(phase+side)
 head.rotation.y+=.39*lead
 body.rotation.y+=.155*lead
 jaw.rotation.z=side*(.045+.032*Math.sin(3*t+k))
 jaw.position.y-=.0038*wave
 const lame=s.limp18||k===4
 if(lame){
  const bad=parts[k%2]
  waist.position.y-=wave*.062
  waist.rotation.z+=side*.136*wave
  bad.knee.rotation.x-=.29*wave
  bad.hip.rotation.x+=.17*wave
 }
 if(s.search)head.rotation.y+=.52*Math.sin(t*2.7+k)
 if(s.tell19)for(const q of parts){
  const grasp=s.tell19*(s.weakArm18?.33:1)
  q.arm.rotation.x+=grasp*(.36+.12*q.d)
  q.wrist.rotation.z-=q.d*.44*grasp
 }
}
