import {group,ball,box,cyl} from './art.js'
export const workers=['시장 상인','질주자','항만 반장','표류자','부상자','관광객','구조대원','배회자']
export function exposure24(k,body,head,parts,curve){
 const d=k%2?1:-1
 if(k===0){
  // Waterproof apron, ties and a rolled edge.
  box(body,'leather:24545a',0,.206,-.151,.317,.357,.033,.014)
  const skirt=body.userData.skirt27=group(body,0,.053,-.169)
  for(let i=-4;i<=4;i++){
   const tip=.015*Math.cos(i*2.08),h=.246+.022*Math.sin(i+1)
   const panel=box(skirt,i%3?'leather:275557':'leather:325e5b',i*.035,-h*.47,tip,.047,h,.024,.007)
   panel.rotation.x=-.12+tip*5
   box(skirt,0x8da39a,i*.035,-h+.013,tip-.028,.037,.008,.009)
  }
  for(const {d,wrist} of parts){
   cyl(wrist,'leather:584231',0,.013,0,.056,.052,.058,10)
   cyl(wrist,0xa88354,0,.041,0,.057,.058,.01)
  }
  for(const a of [-1,1]){
   curve(body,0xb3ac8a,[[a*.112,.326,-.176],[a*.101,.44,-.074],[a*.083,.47,.021],[a*.115,.416,.113]],.012)
   curve(body,0x162f30,[[a*.118,.273,-.17],[a*.092,.086,-.18],[a*.129,-.178,-.174]],.006)
  }
  box(body,0xcc9857,-.054,.244,-.176,.112,.052,.009)
 }else if(k===2){
  ball(head,0xc18123,0,.155,.003,.107,.078,.122,12)
  ball(head,0x9b621e,0,.137,-.082,.115,.011,.083,12)
  for(const a of [-1,1]){
   box(body,0xcc6427,a*.107,.22,-.144,.127,.355,.041,.016)
   box(body,0xd9d0b7,a*.109,.284,-.17,.037,.205,.009)
  }
 }else if(k===5){
  const camera=body.userData.camera27=group(body,.038,.283,-.18)
  box(camera,0x262621,0,-.1,-.011,.154,.098,.062,.012)
  cyl(camera,'metal:455055',0,-.1,-.061,.038,.044,.072,12).rotation.x=Math.PI/2
  cyl(camera,0x1c3036,0,-.1,-.099,.034,.034,.007).rotation.x=Math.PI/2
  for(const a of [-1,1])curve(body,'leather:67432b',[[a*.104,.439,.016],[a*.112,.365,-.126],[a*.063+.038,.214,-.181]],.007)
 }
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
 // Frayed cuffs, two-tone rubber soles, and occupation-specific silhouettes.
 for(const {ankle,knee,elbow,d} of parts){
  const boot=k===0||k===2||k===3||k===6
  if(boot){
   const rubber=k===0?0x254343:0x2d2d29
   cyl(knee,rubber,0,-.278,0,.096,.076,.24,12)
   for(const y of [-.168,-.192,-.336])cyl(knee,k===0?0x98723f:0x544338,0,y,0,.098,.097,.012,12)
   ball(ankle,rubber,0,-.015,-.084,.078,.051,.112,10)
  }
  if(k===4&&d===1)for(let j=0;j<5;j++)cyl(knee,j===2?0x854c39:0xb5ab90,0,-.064-j*.028,.102,.098,.032,10).rotation.z=.09*Math.sin(j*3)
  if(k===1||k===7)for(let j=0;j<4;j++)curve(ankle,0xb6ab98,[[-.054,.016,-.091+j*.02],[0,.04,-.077+j*.02],[.054,.016,-.058+j*.02]],.003)
  if(k===3||k===6)for(const y of [-.14,-.16])cyl(elbow,0xd7c493,0,y,0,.081,.079,.012,12)
 }
 if(k===1||k===5){
  const color=k===1?0x86352b:0x6d694d
  ball(head,color,0,.155,.014,.101,.058,.114,14)
  ball(head,color,.018,.132,k===1?.115:-.116,.095,.011,.071,14).rotation.z=.14
 }
 if(k===6){
  box(body,0x30322d,.122,.275,-.211,.075,.13,.052,.009)
  cyl(body,0x292925,.137,.376,-.211,.007,.009,.102,6)
  for(let j=0;j<5;j++)box(body,0x101613,.122,.302-j*.011,-.238,.057,.006,.006)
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
 const stride=(s.walk27||0)*(1-(s.fall26||0))
 const shift=Math.sin(phase-.35*k)*stride
 const free=1-(s.lunge26?.strike||0)
 waist.rotation.z+=[.042,.06,.072,.14,.085,.043,.073,.116][k]*shift
 // The injured side takes weight late. Neck and shoulders counterbalance it.
 const drag29=Math.max(0,side*shift)*free*[.38,.13,.46,.64,.87,.31,.35,.8][k]
 waist.position.y-=.047*drag29
 body.rotation.z-=side*.146*drag29
 head.rotation.z+=side*.108*drag29
 head.rotation.x+=.056*stride*Math.sin(phase*2-.93)
 parts[k%2].elbow.rotation.x+=.23*drag29
 const left=parts[0],right=parts[1]
 if(k===0){body.rotation.y-=.105*shift;right.elbow.rotation.x+=.32*free}
 if(k===1){body.rotation.x-=.093*stride;left.elbow.rotation.x+=.37*stride}
 if(k===2){body.rotation.z-=.103*free;waist.position.y-=.042*Math.abs(shift)}
 if(k===3){left.arm.rotation.z-=.36*free;head.rotation.z-=.18*shift}
 if(k===4||k===5){
  const arm=k===4?right:left
  arm.arm.rotation.x+=.47*free;arm.elbow.rotation.x+=.71*free
  arm.elbow.rotation.z-=arm.d*.86*free
 }
 if(k===6){right.arm.rotation.z+=.32*free;left.arm.rotation.x+=.31*shift}
 if(k===7){body.rotation.y+=.26*shift;head.rotation.z+=.22*stride}
 if(s.fold28&&s.fall26){
  const curl=s.fold28*s.fall26
  waist.position.y-=.54*curl
  body.rotation.x-=.85*curl
  for(const {hip,knee} of parts){hip.rotation.x+=1.1*curl;knee.rotation.x-=1.9*curl}
 }
 const hit=s.hitAge>=0&&s.hitAge<11?Math.sin(Math.PI*s.hitAge/11):0
 const listen=s.listen27&&!s.lunge26
 const sweep=listen?Math.sin(2.1*t+k):0
 if(listen){
  head.rotation.z+=side*.14
  head.rotation.y+=.32*sweep
  body.rotation.y+=.105*sweep
 }
 const {skirt27, camera27}=body.userData
 if(skirt27){
  skirt27.rotation.x=.19+.18*Math.sin(phase-.83)*(s.walk27||0)+.38*hit
  skirt27.rotation.z=.094*Math.cos(phase-1.2)*(s.walk27||0)
 }
 if(camera27){
  camera27.rotation.x=.26+.21*Math.cos(phase*2-.67)*(s.walk27||0)+.47*hit
  camera27.rotation.z=.33*Math.sin(phase-.9)*(s.walk27||0)
 }
 if(k===2&&s.lunge26){
  const shove=s.lunge26.strike
  body.rotation.z-=side*shove*.35;body.rotation.x-=shove*.26
  head.rotation.x+=.25*shove
 }
 if(k===1)head.rotation.x+=.15*(s.walk27||0)
 if(hit){
  if(s.zone==='head'){head.rotation.x+=.42*hit;head.rotation.z+=side*.26*hit}
  if(s.zone==='arm')parts[k%2].arm.rotation.z+=side*.48*hit
  if(s.zone==='chest')body.rotation.x+=.25*hit
  if(s.zone==='leg')waist.position.y-=.132*hit
 }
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
 if(s.lunge26){
  const {wind,strike,settle}=s.lunge26
  const striking=parts[s.weakArm18?1-k%2:k%2]
  waist.position.y-=.054*wind+.085*strike
  body.rotation.y+=side*(.42*wind-.46*strike)
  body.rotation.x+=.18*wind-.27*strike-.14*settle
  striking.arm.rotation.x+=.71*wind+.59*strike
  striking.elbow.rotation.x+=.73*wind-.21*strike
  striking.wrist.rotation.y+=side*.45*strike
  head.rotation.x-=.12*wind
 }
 if(s.fall26){
  const bend=Math.sin(s.fall26*Math.PI)
  waist.position.y-=bend*.32
  body.rotation.z+=side*bend*.38
  for(const {knee,hip,d} of parts){
   knee.rotation.x-=bend*(1.13+.2*d)
   hip.rotation.x+=bend*.46
  }
 }
 if(s.search&&!s.lunge26)head.rotation.y+=.52*Math.sin(t*2.7+k)
 if(s.tell19)for(const q of parts){
  const grasp=s.tell19*(s.weakArm18?.33:1)
  q.arm.rotation.x+=grasp*(.36+.12*q.d)
  q.wrist.rotation.z-=q.d*.44*grasp
 }
}
