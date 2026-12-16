import {MathUtils as M} from 'three'
import {blocks,clamp} from './rules.js'
export function nearbyWall(e){
 const x=e.x+.46*Math.sin(e.face),z=e.z-.46*Math.cos(e.face)
 return blocks.some(b=>Math.abs(b.x-x)<b.rx+.25&&Math.abs(b.z-z)<b.rz+.25&&Math.abs(e.y-b.y)<.9)
}
// All angles are relative to this frame's authored pose. Only spring velocities persist.
export function weightShift(p,s,t,m,phase,turn,dt){
 const {body,head,parts,waist,bag,blend:b,dead,style:k}=p
 if(!dead){
  const brake=Math.max(0,(b.lastMove??m)-m)
  b.lastMove=m;b.stop=M.damp(b.stop||0,0,8,dt)+brake
  const force=clamp(b.stop,0,.8)
  if(!s.world||s.slide||s.shove||s.camera)return
  const pivot=s.twist||0,up=s.grade||0
  const roll=(b.roll??0)-pivot
  b.roll=M.damp(b.roll||0,pivot,4,dt)
  body.rotation.x-=force*.24
  head.rotation.x+=force*.148
  body.rotation.y+=pivot*.11
  waist.rotation.y-=pivot*.135
  waist.rotation.z+=clamp(up,-.47,.47)*.068*Math.cos(phase)
  waist.position.y-=.058*force+.022*Math.abs(pivot)
  if(bag){
   bag.rotation.x+=.19*force
   bag.rotation.z+=.143*roll
   bag.position.z+=.026*force
  }
  for(const {d,arm,elbow} of parts){
   arm.rotation.z+=d*(force*.21+.128*Math.abs(up))
   elbow.rotation.x+=.18*force+.22*Math.max(0,d*up)
   if(s.sign&&d===1){arm.rotation.x+=.79*s.sign;arm.rotation.z+=.51*s.sign;elbow.rotation.x+=.62*s.sign}
  }
  return
 }
 if(s.drop)return
 const warn=s.reach||0,brace=s.blocked?.7:0,stumble=s.recovery||0
 const side=k%2?1:-1,stamp=Math.sin(phase+.43*k)
 const ready=M.smoothstep(warn,0,.45)*(1-M.smoothstep(warn,.5,.84))
 const pitch=[.05,.30,-.11,.32,.14,.08,.29,.035][k]
 const bias=[.18,-.035,.12,-.31,.27,-.12,.16,-.23][k]
 const aim=s.corner||0
 body.rotation.x+=pitch*ready-.29*stumble
 body.rotation.z+=bias*(.45+.47*ready)+.17*stumble*side
 head.rotation.y+=k===2?.41*Math.sin(t*3.57+(s.seed||0))+.31*aim:aim*.095
 head.rotation.z+=k===4?.15*Math.sin(t*2):-.11*stumble
 waist.position.y-=.076*stumble
 if(k===1)waist.position.z+=.084*ready
 if(k===3){waist.position.y-=.105*ready;head.rotation.x+=.24*ready}
 if(k===5)body.rotation.y+=.24*aim+.12*stamp
 if(k===6){body.rotation.y-=.36*ready;waist.position.x+=.062*ready}
 if(k===7){waist.position.x+=.063*Math.sin(phase*1.05)*m;body.rotation.z+=.18*stamp*m}
 for(const {arm,elbow,d,wrist,hip,knee,ankle} of parts){
  const lead=d===side
  if(k===1&&!lead){hip.rotation.x-=.31*ready;knee.rotation.x-=.19*ready;ankle.rotation.x+=.36*ready}
  if(k===2&&lead){arm.rotation.z+=.46*d*(1-warn);elbow.rotation.x+=.35}
  if(k===3&&lead){arm.rotation.x-=.44*ready;elbow.rotation.x-=.53*ready;wrist.rotation.x-=.41*ready}
  if(k===4){elbow.rotation.x+=.28*(1-warn);arm.rotation.z+=.19*d*ready}
  if(k===6){arm.rotation.x+=lead?.3*ready:-.32*ready;elbow.rotation.x+=.21*ready}
  if(k===0&&lead){hip.rotation.x*=.76;ankle.rotation.x+=.16*m}
  arm.rotation.x+=lead?brace*.93+.49*stumble:-.33*stumble
  arm.rotation.z+=d*.28*stumble
  if(lead)wrist.rotation.x-=.57*brace
  knee.rotation.x-=stumble*(lead?.5:.18)
 }
}
