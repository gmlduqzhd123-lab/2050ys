import {delta,clamp} from './rules.js'
const smooth=(x,a,b)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u)}
const MathUtils={damp:(x,y,k,dt)=>y+(x-y)*Math.exp(-k*dt)}
const beat=(t,a,b,c)=>smooth(t,a,b)*(1-smooth(t,b,c))

// Movement is evaluated at 30 Hz. No inertia is applied while buttons are released.
export function travelPose(s,a,velocity,oldSpeed){
 const backing=!!s.exposure||s.pulse?.age<10
 const yaw=backing?s.yaw:a
 // A held direction isn't a second reversal while the body is still turning.
 const turn=delta(yaw,s.facing),change=Math.abs(delta(a,s.moveYaw??s.facing))
 s.moveYaw=a
 if(!backing&&oldSpeed>2.7&&change>2.13&&!s.pivot)s.pivot=8
 const phase=s.pivot||0
 s.facing+=clamp(turn,-(phase?.415:.29),phase?.415:.29)
 s.backstep=!!backing&&Math.cos(delta(a,s.yaw))<-.28
 s.plant=phase?beat(9-phase,0,3,9):0
 if(phase)s.pivot--
 return phase?velocity*(.075+.925*smooth(9-phase,2,9)):velocity
}

export function express(p,state,t,phase,m,dt){
 const {body,head,waist,parts,dead,style,bag,blend:b}=p
 const breathe=Math.sin(t*1.83+phase*.034)
 if(!dead){
  const grip=state.grip,draw=grip?beat(grip.age,0,6,17):0
  const reach=grip?.loot?draw:0,load=state.plant||0
  const r=parts[1],l=parts[0]
  waist.position.y-=.102*load+.132*reach
  body.rotation.x-=.22*load+.54*reach
  head.rotation.x-=.16*reach
  for(const {d,hip,knee,ankle} of parts){
   const flex=.42*load+.46*reach
   hip.rotation.x+=flex;knee.rotation.x-=2*flex;ankle.rotation.x+=flex
   hip.rotation.z+=d*.085*load
  }
  r.arm.rotation.x+=draw*(grip?.loot?.23:.67);r.elbow.rotation.x+=.77*draw
  r.arm.rotation.z-=.32*draw;l.arm.rotation.x+=.71*draw;l.elbow.rotation.x+=.67*draw;l.arm.rotation.z+=.44*draw
  const a=state.flash
  if(a){
   const push=beat(a.age,-2,3,13),palm=beat(a.age,0,2,9)
   if(a.id===1){r.arm.rotation.x+=.66*push;r.elbow.rotation.x-=.44*push;body.rotation.y+=.25*push}
   if(a.id===2){l.arm.rotation.z-=.6*push;r.arm.rotation.z+=.62*push;l.arm.rotation.x+=push;waist.position.y-=.059*push}
   r.wrist.rotation.x-=.18*palm
  }
  if(bag){
   const j=.018*Math.cos(phase*2)*m+.029*(state.twist||0)
   b.sway=MathUtils.damp(b.sway||0,j,6,dt)
   bag.rotation.z+=clamp(j-b.sway,-.023,.023)
  }
  head.rotation.y+=clamp((state.twist||0)*.13,-.16,.16)
  return
 }
 const seed=state.seed||0,rest=1-m,sign=style%2?-1:1
 const twitch=Math.sin(t*4.7+seed),gasp=beat((t*.47+seed)%1,.42,.57,.99)
 const swing=Math.sin(phase+seed)*m
 const search=state.search?1:.24
 // Eyes lead the head. Torso and hips catch up with different time constants.
 b.head=MathUtils.damp(b.head||0,clamp((state.corner||0)*.49*search+rest*twitch*.13,-.6,.6),10,dt)
 b.chest=MathUtils.damp(b.chest||0,b.head,3.6,dt)
 head.rotation.y+=b.head;body.rotation.y+=b.chest*.41
 const action=state.drop||0,alive=1-action
 switch(style){
 case 0:head.rotation.z+=.155*breathe;waist.position.x+=.027*swing;break
 case 1:body.rotation.x-=m*.19;parts[0].arm.rotation.x+=.45*swing;parts[1].arm.rotation.x-=.42*swing;break
 case 2:head.rotation.y+=search*.51*twitch;head.rotation.x+=.215*gasp;parts[0].elbow.rotation.x+=.46*search;break
 case 3:body.rotation.z+=.17*swing;parts[0].arm.rotation.x+=.42*breathe;break
 case 4:head.rotation.x-=.34*rest;body.rotation.x-=.22*rest;break
 case 5:body.rotation.z+=.18*b.chest;head.rotation.z+=.097*twitch;break
 case 6:waist.position.y-=.035*Math.abs(swing);body.rotation.y+=.168*swing;body.scale.x=state.elite?1.13:1;break
 case 7:head.rotation.z+=.32*gasp;body.rotation.x-=.29*Math.max(0,twitch)*m;break
 }
 const age=state.hitAge??99,side=state.side||sign
 const flinch=beat(age,-1,3,14)*alive,step=beat(age,2,10,25)*alive
 const recoil=beat(age,-1,2,9)*alive
 const fold=beat(action,0,.45,.97)
 const buckle=step*.56+fold*.87
 waist.position.y-=.14*buckle
 body.rotation.z+=side*(.26*flinch+.21*fold)
 body.rotation.x+=.37*flinch-.29*step
 head.rotation.x+=.38*recoil-.31*step
 head.rotation.z-=side*.29*recoil
 for(const {d,arm,knee,hip,ankle,elbow} of parts){
  const leg=d===side?1:.53
  arm.rotation.z+=d*(.67*flinch+.3*fold)
  elbow.rotation.x+=.4*step+.4*action
  hip.rotation.x+=buckle*leg;knee.rotation.x-=buckle*leg*1.72;ankle.rotation.x+=buckle*leg*.72
 }
}
