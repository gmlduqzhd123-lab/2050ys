import {T,V,group} from './art.js'
import {prop18} from './models18.js'
import {rotateTo} from './life24.js'
import {solveLeg} from './gait.js'
import {flex27} from './anatomy27.js'
import {phase32,insert32} from './hit32.js'
import {leap35} from './assault35.js'
import {atDoor35} from './scenes35.js'
import {melee} from './gear19.js'
// 실제 거리 길에서 싸우는 몸짓. 평소 자세를 모두 계산한 뒤 몸통과 팔, 다리에
// 덧입힌다. 화면만 바꾸며 맞고 피하는 판정에는 아무 영향이 없다.
const {damp,lerp,clamp,smoothstep}=T.MathUtils
const Q=T.Quaternion,X=new V(),Y=new V(),Z=new V(),basis=new T.Matrix4()
const UP=new V(0,1,0),SIDE=new V(1,0,0)
const ease=u=>u*u*(3-2*u)
const wave=(t,a,b,c)=>t<=a||t>=c?0:t<b?ease((t-a)/(b-a)):1-ease((t-b)/(c-b))

// 어깨와 손목을 두 점으로 잡고 팔꿈치 방향을 정해 팔을 굽힌다.
const S=new V(),W=new V(),root=new V(),joint=new V(),tip=new V(),axis=new V(),pole=new V(),bend=new V()
function reach(part,target,hint,mix=1){
 const {arm,elbow,wrist}=part
 arm.getWorldPosition(root);elbow.getWorldPosition(joint);wrist.getWorldPosition(tip)
 const a=root.distanceTo(joint),b=joint.distanceTo(tip)
 axis.subVectors(target,root);const l=clamp(axis.length(),Math.abs(a-b)+.01,a+b-.004);axis.normalize()
 const along=(l*l+a*a-b*b)/(2*l)
 pole.copy(hint).addScaledVector(axis,-hint.dot(axis)).normalize()
 bend.copy(root).addScaledVector(axis,along).addScaledVector(pole,Math.sqrt(Math.max(0,a*a-along*along)))
 rotateTo(arm,elbow,bend,mix)
 rotateTo(elbow,wrist,joint.copy(root).addScaledVector(axis,l),mix)
}
const face=new Q(),frame=new Q(),turned=new Q()
function hold(part,q,mix=1){
 part.elbow.getWorldQuaternion(frame).invert()
 part.wrist.quaternion.slerp(turned.copy(frame).multiply(q),mix)
}
// 손가락이 뻗는 쪽(y)과 엄지 쪽(z)으로 손의 방향을 만든다.
function palmTo(out,fingers,thumb){
 Y.copy(fingers).negate().normalize();Z.copy(thumb).negate()
 Z.addScaledVector(Y,-Z.dot(Y)).normalize();X.crossVectors(Y,Z)
 return out.setFromRotationMatrix(basis.makeBasis(X,Y,Z))
}
function curl(part,first,rest){
 for(const [i,f] of (part.wrist.userData.bend?.digits||[]).entries())f.rotation.z=-part.d*(i?rest:first)
}
// 발은 그 자리에 두고 골반만 옮긴다. 앞발은 반 걸음 내디딘다.
function shift(p,x,y,z,steps){
 const from=p.parts.map(({hip,knee})=>{
  const a=hip.rotation.x,b=a+knee.rotation.x,l=.435*Math.sin(a)+.394*Math.sin(b),h=.435*Math.cos(a)+.394*Math.cos(b)
  return {f:l-p.waist.position.z,h:p.waist.position.y-h}
 })
 p.waist.position.x+=x;p.waist.position.y+=y;p.waist.position.z+=z
 for(const [i,part] of p.parts.entries()){
  const {f,h}=from[i],s=steps?.[i]||0,lift=steps?.[i+2]||0
  const up=Math.min(.822,p.waist.position.y-h-lift),fwd=f+s+p.waist.position.z
  const goal=solveLeg(clamp(fwd,-.5,.62),Math.max(.3,Math.min(up,Math.sqrt(Math.max(.1,.822**2-Math.min(.6,Math.abs(fwd))**2)))))
  part.hip.rotation.x=goal.hip;part.knee.rotation.x=goal.knee;part.ankle.rotation.x=-goal.hip-goal.knee-(s<-.05?.35*Math.min(1,-s*4):0)
  part.hip.rotation.z=-x*1.1
 }
}

// 휘두르기. t는 맞는 순간을 1로 본 시간, g는 어깨 한가운데에서 잰 손잡이 자리,
// s는 자루 끝이 향하는 쪽, y는 허리 돌림(왼쪽이 +), l은 숙임, w는 앞발 내딛기.
const swings=[
 [{t:0,g:[.2,-.2,-.24],s:[.12,.92,.2],y:0,l:0,w:0},{t:.55,g:[.32,.03,.07],s:[.52,.6,.6],y:-.72,l:-.05,w:.25},{t:.82,g:[.29,-.03,-.24],s:[.9,.3,-.25],y:-.3,l:.06,w:.8},{t:1,g:[.1,-.13,-.44],s:[.16,.02,-.98],y:.16,l:.14,w:1},{t:1.6,g:[-.23,-.17,-.28],s:[-.92,.02,-.4],y:.72,l:.12,w:.9},{t:2.5,g:[-.12,-.22,-.26],s:[-.7,.6,-.3],y:.42,l:.05,w:.45},{t:3.6,g:[.2,-.2,-.24],s:[.12,.92,.2],y:0,l:0,w:0}],
 [{t:0,g:[-.1,-.2,-.26],s:[-.6,.7,-.1],y:.3,l:0,w:0},{t:.55,g:[-.2,.02,-.16],s:[-.76,.52,.36],y:.74,l:-.03,w:.25},{t:.82,g:[-.14,-.04,-.34],s:[-.9,.22,-.36],y:.34,l:.06,w:.8},{t:1,g:[.05,-.11,-.45],s:[-.1,.02,-.99],y:-.08,l:.13,w:1},{t:1.6,g:[.38,-.09,-.25],s:[.92,.06,-.36],y:-.64,l:.1,w:.9},{t:2.5,g:[.33,-.14,-.2],s:[.62,.72,.05],y:-.36,l:.04,w:.45},{t:3.6,g:[.2,-.2,-.24],s:[.12,.92,.2],y:0,l:0,w:0}],
 [{t:0,g:[.2,-.2,-.24],s:[.12,.92,.2],y:0,l:0,w:0},{t:.55,g:[.12,.3,-.03],s:[.1,.42,.9],y:-.24,l:-.16,w:.2},{t:.82,g:[.08,.23,-.33],s:[.04,.97,-.2],y:-.05,l:.08,w:.8},{t:1,g:[.04,-.12,-.46],s:[0,.1,-.99],y:.1,l:.27,w:1},{t:1.45,g:[-.02,-.42,-.34],s:[-.12,-.72,-.68],y:.2,l:.36,w:.95},{t:2.5,g:[.08,-.34,-.27],s:[.1,.3,-.9],y:.08,l:.14,w:.45},{t:3.6,g:[.2,-.2,-.24],s:[.12,.92,.2],y:0,l:0,w:0}],
 [{t:0,g:[.2,-.2,-.24],s:[.12,.92,.2],y:0,l:0,w:0},{t:.5,g:[.13,.24,-.08],s:[.1,.62,.76],y:-.2,l:-.08,w:.2},{t:.8,g:[.09,.02,-.4],s:[.04,.8,-.6],y:0,l:.3,w:.8},{t:1,g:[.05,-.38,-.38],s:[0,-.55,-.83],y:.08,l:.62,w:1},{t:1.6,g:[.04,-.42,-.34],s:[0,-.62,-.78],y:.08,l:.62,w:1},{t:2.6,g:[.12,-.3,-.26],s:[.1,.4,-.8],y:0,l:.2,w:.4},{t:3.6,g:[.2,-.2,-.24],s:[.12,.92,.2],y:0,l:0,w:0}]
]
// 식칼은 짧게 끊어 베고, 세 번째에는 곧게 찌른다.
const cuts=[
 [{t:0,g:[.23,-.27,-.27],s:[-.1,.3,-.95],y:0,l:0,w:0},{t:.55,g:[.38,-.02,-.12],s:[.62,.5,-.4],y:-.5,l:-.02,w:.2},{t:.82,g:[.26,-.07,-.38],s:[.5,.12,-.86],y:-.16,l:.08,w:.8},{t:1,g:[.06,-.1,-.51],s:[-.05,.02,-1],y:.22,l:.15,w:1},{t:1.6,g:[-.2,-.21,-.36],s:[-.76,-.12,-.6],y:.5,l:.12,w:.8},{t:3.6,g:[.23,-.27,-.27],s:[-.1,.3,-.95],y:0,l:0,w:0}],
 [{t:0,g:[-.12,-.2,-.33],s:[-.6,.3,-.7],y:.26,l:0,w:0},{t:.55,g:[-.24,-.04,-.25],s:[-.84,.42,-.3],y:.56,l:0,w:.2},{t:.82,g:[-.1,-.07,-.42],s:[-.6,.14,-.8],y:.24,l:.09,w:.8},{t:1,g:[.06,-.1,-.51],s:[.05,.02,-1],y:-.12,l:.15,w:1},{t:1.6,g:[.34,-.16,-.32],s:[.8,-.1,-.6],y:-.46,l:.1,w:.8},{t:3.6,g:[.23,-.27,-.27],s:[-.1,.3,-.95],y:0,l:0,w:0}],
 [{t:0,g:[.23,-.27,-.27],s:[-.1,.3,-.95],y:0,l:0,w:0},{t:.55,g:[.3,-.24,.05],s:[-.05,.06,-1],y:-.52,l:.02,w:.15},{t:.82,g:[.16,-.14,-.34],s:[-.05,.05,-1],y:-.1,l:.14,w:.85},{t:1,g:[.05,-.1,-.54],s:[0,.03,-1],y:.34,l:.24,w:1},{t:1.7,g:[.12,-.18,-.36],s:[0,.08,-1],y:.1,l:.12,w:.7},{t:3.6,g:[.23,-.27,-.27],s:[-.1,.3,-.95],y:0,l:0,w:0}],
 [{t:0,g:[.23,-.27,-.27],s:[-.1,.3,-.95],y:0,l:0,w:0},{t:.5,g:[.2,.16,-.18],s:[.05,-.3,-.95],y:-.2,l:.04,w:.2},{t:.8,g:[.12,-.16,-.42],s:[0,-.7,-.7],y:0,l:.38,w:.8},{t:1,g:[.05,-.4,-.4],s:[0,-.9,-.42],y:.08,l:.68,w:1},{t:1.6,g:[.05,-.42,-.36],s:[0,-.9,-.42],y:.08,l:.66,w:1},{t:3.6,g:[.23,-.27,-.27],s:[-.1,.3,-.95],y:0,l:0,w:0}]
]
// 왼손으로 던지는 몸짓. 뒤로 젖혔다가 세 틱째에 손을 놓는다.
const lob=[{t:0,g:[-.25,-.12,-.2],s:[0,1,0],y:0,l:0,w:0},{t:.4,g:[-.36,.14,.12],s:[0,1,0],y:.62,l:-.12,w:.25},{t:1,g:[-.14,.24,-.4],s:[0,1,0],y:-.1,l:.08,w:.9},{t:2,g:[.02,-.12,-.46],s:[0,1,0],y:-.4,l:.2,w:1},{t:4.4,g:[-.2,-.34,-.2],s:[0,1,0],y:0,l:0,w:0}]
const key={g:new V(),s:new V(),y:0,l:0,w:0},K=new V(),thrown={g:new V()}
const pistols=[8,14],hafts=[5,13],edged=[5,11,12,13]
function sample(list,t){
 let i=0
 while(i<list.length-2&&t>list[i+1].t)i++
 const a=list[i],b=list[i+1],u=clamp((t-a.t)/(b.t-a.t),0,1)
 // 뒤로 젖힐 때는 부드럽게, 내려칠 때는 갈수록 빠르게, 지나간 뒤에는 천천히.
 const k=b.t<=.55?ease(u):b.t<=1?u:1-(1-u)**2
 key.g.fromArray(a.g).lerp(K.fromArray(b.g),k);key.s.fromArray(a.s).lerp(K.fromArray(b.s),k).normalize()
 for(const n of 'ylw')key[n]=lerp(a[n],b[n],k)
 return key
}
export function heroFight35(hero){
 const {rig,puppet}=hero,{body,waist,head,parts}=puppet,[left,right]=parts
 const mount=group(rig),props=new Map(),mid=new V(),G=new V(),P=new V(),L=new V(),R=new V(),f=new V(),u=new V(),r=new V(),hint=new V(),grip=new V(),qa=new Q(),qb=new Q(),euler=new T.Euler(0,0,0,'YXZ'),rigQ=new Q(),swerve=new Q()
 let raise=0,cock=0,ready=0,shown=null,last=0,guard=0
 const toWorld=v=>v.applyQuaternion(rigQ)
 // 손바닥 한가운데가 손잡이에 오도록 손목 자리를 구한다. 팔이 닿지 않으면 손잡이를 당긴다.
 const wristAt=(out,point,q,d)=>out.set(-d*.03,-.092,0).applyQuaternion(q).negate().add(point)
 function draw(s,dt){
  const id=s.id,gun=!!s.cap,blade=melee(id),age=s.shot??99,swing=s.swing,pain=s.pain
  if(shown)shown.visible=false
  const p=puppet,still=1-smoothstep(s.pace,.12,.55),kickAge=gun?age:99
  const aim=gun&&!s.load&&!s.held&&!s.blocked&&(s.aim||kickAge<30)?1:0
  raise=damp(raise,aim,kickAge<3?42:aim?15:6,dt)
  guard=damp(guard,blade&&(s.aim||swing)?1:0,swing?30:9,dt)
  // 반동. 한 틱 안에 치솟고 천천히 가라앉는다.
  const hard={8:.62,9:1.5,10:.42,14:.98,15:.3,16:1.25,17:.72}[id]||0,kick=kickAge<26?hard*(kickAge<1?kickAge:Math.exp(-(kickAge-1)*.27)):0
  const calm=s.reduced?.45:1
  // 던지기. 자세만 덧입히고 물건은 놓은 다음부터 날아간다.
  const lift=s.toss!=null&&s.toss<13?s.toss/3:s.cock?.4:null
  cock=damp(cock,lift===null?0:1,lift===null?9:18,dt)
  const cast=cock>.02?cock:0
  if(cast){const m=sample(lob,lift??4.4);thrown.g.copy(m.g);thrown.y=m.y;thrown.l=m.l;thrown.w=m.w}
  const k=swing?sample((id===11?cuts:swings)[swing.v],swing.age<=swing.c?swing.age/swing.c:swing.hit&&swing.age<swing.c+2.4?1+.02*(swing.age-swing.c):1+(swing.age-swing.c-(swing.hit?2.3:0))*.14):null
  const push=s.palm!=null?wave(s.palm,-1.4,1.6,15):0
  // 몸통
  let yaw=-(s.twist||0)*Math.max(gun?raise:guard,k?1:0,push,cast),lean=0,bank=0,dip=0,forward=0,step=0
  const aside=yaw
  if(gun){
   const long=!pistols.includes(id)
   yaw-=long?lerp(.2,.5,raise):.1*raise;lean=(long?.09:.05)*raise-.075*kick
   forward=.035*raise-.02*kick;dip=.03*raise*still
  }
  if(cast){yaw+=thrown.y*cast;lean+=thrown.l*cast;step=Math.max(step,thrown.w*cast);forward+=.08*thrown.w*cast}
  if(k){yaw+=k.y*(hafts.includes(id)?1.12:id===6?1.2:1);lean+=k.l;step=k.w;forward+=.13*k.w;dip+=.06*k.w+(swing.v===3?.16*k.w:0)}
  if(push){yaw+=.42*push;lean+=.13*push;forward+=.1*push;step=Math.max(step,.75*push);dip+=.03*push}
  let hurt=0
  if(pain){
   hurt=pain.age<1.5?pain.age/1.5:Math.exp(-(pain.age-1.5)*.17)
   const back=Math.cos(pain.turn),side=Math.sin(pain.turn)
   lean-=.36*back*hurt;bank+=.32*side*hurt;yaw+=.3*side*hurt;dip+=.075*hurt;forward-=.1*back*hurt
  }
  if(s.held){
   const t=s.time*.55
   lean-=.17-.07*Math.sin(t);yaw+=.2*Math.sin(t*.7);bank+=.09*Math.sin(t*1.3);dip+=.05+.02*Math.sin(t);forward-=.05
  }
  const hop=s.air?0:1
  if(still>.02&&hop&&(forward||dip||step)){
   const lead=swing&&swing.v===1?1:0,back=1-lead,w=still*step
   const list=[0,0,0,0];list[lead]=.26*w+.05*raise*still;list[back]=-.05*w-.1*raise*still*(pistols.includes(id)?.4:1)
   if(k&&swing.age<swing.c)list[lead+2]=.07*Math.sin(Math.PI*clamp(swing.age/swing.c,0,1))
   shift(p,0,-dip*still,-forward*still,list)
  }
  if(gun||guard>.01||k||push||hurt||s.held||cast){
   body.rotation.y+=yaw;body.rotation.x-=lean;body.rotation.z+=bank
   head.rotation.y-=(yaw-aside)*.86;head.rotation.x+=lean*.72+.3*hurt*Math.cos(pain?.turn||0)+(gun?s.pitch*.42*raise:0);head.rotation.z-=bank*.5
   waist.rotation.y+=yaw*.24*still
  }
  if(gun&&raise>.02){
   // 겨눈 동안에는 걸을 때의 윗몸 흔들림을 줄인다.
   body.rotation.z*=1-.6*raise
  }
  if(!id){
   if(push||s.held||cast){
    rig.updateMatrixWorld(true);rig.getWorldQuaternion(rigQ)
    left.arm.getWorldPosition(mid);right.arm.getWorldPosition(P);mid.add(P).multiplyScalar(.5)
    if(push&&!s.held){
     G.set(.07,-.05,-.57).applyQuaternion(swerve.setFromAxisAngle(UP,aside));toWorld(G).add(mid)
     palmTo(qa,u.set(0,1,-.25).applyQuaternion(rigQ),r.set(-1,0,0).applyQuaternion(rigQ))
     reach(right,G,hint.set(.7,-1,.2).applyQuaternion(rigQ),push);hold(right,qa,push);curl(right,.05,.05)
    }
   }
   if(s.held)brace(s)
   else if(cast)fling(cast,aside)
   flex27(parts);return null
  }
  if(!props.has(id))props.set(id,prop18(mount,id,1,true))
  shown=props.get(id);shown.visible=true
  const n=s.load,done=n?1-n.left/n.span:0
  shown.mechanism.update(s.blocked?99:kickAge,n&&(id===9||id===14)?Math.sin(Math.PI*n.left/n.span):0,s.wear??100,s.wet,s.reduced)
  rig.updateMatrixWorld(true);rig.getWorldQuaternion(rigQ)
  left.arm.getWorldPosition(mid);right.arm.getWorldPosition(P);mid.add(P).multiplyScalar(.5)
  rig.worldToLocal(mid)
  swerve.setFromAxisAngle(UP,aside)
  if(gun)holdGun(s,id,n,done,kick*calm,kickAge)
  else holdPole(s,id,k,swing)
  if(s.held)brace(s)
  else if(cast)fling(cast,aside)
  flex27(parts)
  return shown.mechanism.tip
 }
 function place(gripLocal){
  // G와 qa는 몸 좌표. 팔이 닿는 거리 안으로 손잡이를 당긴다.
  shown.quaternion.copy(qa)
  shown.position.copy(G).sub(grip.copy(gripLocal).applyQuaternion(qa))
 }
 const at=(out,x,y,z)=>out.set(x,y,z).applyQuaternion(shown.quaternion).add(shown.position).applyQuaternion(rigQ).add(rig.position)
 const dir=(out,x,y,z)=>out.set(x,y,z).applyQuaternion(shown.quaternion).applyQuaternion(rigQ)
 const own=new V()
 function limit(part){
  part.arm.getWorldPosition(S);const l=W.distanceTo(S)
  if(l<=.553)return
  own.subVectors(S,W).multiplyScalar((l-.553)/l);W.add(own)
  shown.position.add(own.applyQuaternion(face.copy(rigQ).invert()))
 }
 const down=new V(),toBelt=new V()
 function holdGun(s,id,n,done,kick,since){
  const long=!pistols.includes(id),bob=.012*Math.sin(s.time*.09),run=smoothstep(s.pace,.5,1)
  const sway=run*(1-raise)*Math.sin(s.phase)*(s.reduced?.45:1),a=raise,b=1-raise
  const load=n?wave(done,0,.12,1.02)+0:0
  let pitch=s.pitch*a-(long?.5:.78)*b,turn=(long?.62:.2)*b,roll=0
  if(long){
   G.set(lerp(.13,.125,a),lerp(-.31,-.085,a)+bob,lerp(-.12,-.15,a))
   G.y+=Math.sin(s.pitch)*.1*a
  }else{
   G.set(lerp(.05,.035,a),lerp(-.33,-.045,a)+bob,lerp(-.3,-.49,a))
   G.y+=Math.sin(s.pitch)*.47*a;G.z+=(1-Math.cos(s.pitch))*.45*a
  }
  G.x+=.03*sway;G.y+=.02*sway*sway;turn+=.1*sway
  if(!n&&!s.reduced)pitch-=.075*(puppet.blend.pull38||0)*b
  if(n){
   const w=smoothstep(done,0,.1)*(1-smoothstep(done,.93,1))
   if(long){G.lerp(K.set(.13,-.21,-.17),w);pitch=lerp(pitch,.24,w);turn=lerp(turn,.34,w);roll=.55*w}
   else{G.lerp(K.set(.07,-.13,-.33),w);pitch=lerp(pitch,.42,w);turn=lerp(turn,.32,w);roll=.4*w}
  }
  if(s.blocked){pitch=lerp(pitch,1.05,.9);G.z+=.09}
  if(s.held){pitch=-.6;turn=.9;G.set(.17,-.3,-.17)}
  pitch+=(long?.17:.36)*kick;G.z+=(long?.055:.05)*kick;G.y+=(long?.012:.022)*kick;roll-=.05*kick
  G.applyQuaternion(swerve).add(mid);qa.setFromEuler(euler.set(pitch,turn,roll)).premultiply(swerve)
  place(L.set(0,-.032,0))
  // 오른손은 손잡이를 쥔다. 소총은 쏜 뒤 노리쇠를 당겼다 민다.
  dir(f,0,-.2,-1);dir(u,0,1,-.2)
  palmTo(qb,f,u)
  let point=at(P,0,-.04,.004)
  let bolt=0
  if(id===16){bolt=n?wave(done,.02,.12,.24)+wave(done,.8,.88,.97):wave(since,5,11,22)}
  if(bolt){at(R,.05,.075,.015+.09*(n?bolt:wave(since,8,13,18)));point.lerp(R,bolt)}
  let topping=0
  if(id===16&&n){
   // 다섯 발을 한 번에 위에서 밀어 넣는다.
   topping=wave(done,.24,.42,.8)
   const drop=wave(done,.24,.34,.46)
   at(R,.01,.15,-.04+.03*Math.sin(done*60));point.lerp(R,topping);point.lerp(belt(toBelt,.17),drop)
  }
  wristAt(W,point,qb,1)
  if(!bolt&&!topping)limit(right)
  hint.set(.62,-1,.22).applyQuaternion(rigQ)
  reach(right,W,hint);hold(right,qb);curl(right,bolt||topping?.6:.32+.5*Math.min(1,kick),.86)
  // 왼손. 권총은 오른손을 감싸고 긴 총은 앞손잡이를 받친다.
  const pump=id===9&&!n?wave(since,7,11,18):0
  if(long){dir(f,.72,.12,-.68);palmTo(qb,f,dir(r,-.68,0,-.72))}
  else{dir(f,.55,-.12,-.82);palmTo(qb,f,dir(u,0,1,-.1))}
  point=long?at(P,0,-.024,(id===16?-.335:-.325)+.085*pump):at(P,-.018,-.052,-.012)
  let away=0
  if(n){
   if(!long){
    away=wave(done,.06,.3,.62)
    if(done>.08&&done<.7){at(R,0,-.17+.06*smoothstep(done,.46,.6),.012);point.lerp(R,wave(done,.08,.2,.72));point.lerp(belt(toBelt,-.17),wave(done,.16,.32,.5))}
    if(done>.68){at(R,-.02,.1,.03+.05*wave(done,.76,.83,.88));point.lerp(R,wave(done,.68,.78,.94))}
   }else if(id===10||id===17){
    // 시위와 작살은 왼손으로 뒤까지 당겨 건다.
    const pull=wave(done,.3,.62,.8);away=.6*wave(done,.05,.3,.9);at(R,-.01,.12,-.42+.34*smoothstep(done,.3,.62));point.lerp(R,wave(done,.06,.28,.86));if(pull<.02&&done<.3)point.lerp(belt(toBelt,-.15),wave(done,.03,.14,.28))
   }else if(id===15){
    away=wave(done,.06,.3,.62);at(R,0,-.2,-.12);point.lerp(R,wave(done,.08,.2,.72));point.lerp(belt(toBelt,-.17),wave(done,.16,.32,.5))
   }else if(id===9){
    const part=insert32({left:n.left,span:n.span,cap:n.cap}),fr=phase32(n.left,n.span,n.cap)%1
    away=.6;at(R,-.01,.0,-.1);point.lerp(R,1-.0);point.lerp(belt(toBelt,-.15),smoothstep(part,.2,.95)*(fr>.02?1:0))
   }
  }
  // 탄창은 왼손을 따라 나갔다가 새것으로 들어온다.
  if(id===8||id===15){
   const mag=shown.getObjectByName('magazine19'),out=n?smoothstep(done,.1,.18)*(1-smoothstep(done,.52,.62)):0
   if(mag){mag.position.set(0,mag.userData.high,id===15?-.131:.004);if(out)mag.position.lerp(shown.worldToLocal(R.copy(point)),out)}
  }
  wristAt(W,point,qb,-1)
  reach(left,W,hint.set(-.55,-1,long?-.1:.15).applyQuaternion(rigQ))
  hold(left,qb,1-.75*away);curl(left,long?.72:.62,.74)
 }
 function belt(out,x){return out.set(x,waist.position.y+.03,-.15).applyQuaternion(rigQ).add(rig.position)}
 function holdPole(s,id,k,swing){
  const heavy=hafts.includes(id),short=id===11,bat=id===6,run=smoothstep(s.pace,.3,1),sway=run*Math.sin(s.phase)
  // 쉴 때 쇠파이프는 옆으로 늘어뜨리고 도끼는 두 손으로 비스듬히 든다.
  if(heavy){G.set(.14,-.3+.012*sway,-.23);f.set(-.62,.68,-.38)}
  else if(short){G.set(.26,-.44+.01*sway,-.12-.1*sway);f.set(-.1,-.1+.1*sway,-.98)}
  else if(bat){G.set(.22,-.26+.012*sway,-.2);f.set(.16,.8,.5)}
  else{G.set(.27,-.47+.01*sway,-.09-.1*sway);f.set(.08,-.36+.1*sway,-.93)}
  if(guard>.001){G.lerp(short?K.set(.23,-.25,-.28):K.set(.18,-.19,-.25),guard);f.normalize().lerp((short?K.set(-.1,.3,-.95):K.set(.1,.93,.12)).normalize(),guard)}
  if(k){const w=smoothstep(swing.age,0,1.5);G.lerp(k.g,w);f.normalize().lerp(k.s,w)}
  if(s.held){G.set(.22,-.3,-.16);f.set(.2,.9,.3)}
  f.normalize().applyQuaternion(swerve);G.applyQuaternion(swerve).add(mid)
  qa.setFromUnitVectors(u.set(0,1,0),f)
  // 도끼날과 곡선 끝은 내려치는 쪽을 보게 돌린다.
  if(edged.includes(id)){
   const edge=r.set(1,0,0).applyQuaternion(qa),want=(k&&swing.v!==2&&swing.v!==3?K.set(swing.v===1?1:-1,0,-.25):K.set(0,-1,-.6)).applyQuaternion(swerve)
   want.addScaledVector(f,-want.dot(f)).normalize()
   qa.premultiply(qb.setFromUnitVectors(edge,want))
  }
  const high=heavy?.2:short?0:-.02;place(L.set(0,high,0))
  const grab=(part,y,mix)=>{
   part.arm.getWorldPosition(S);at(P,0,y,0);dir(u,0,1,0)
   r.set(part.d*.13,-.23,.04).applyQuaternion(rigQ).add(S);f.subVectors(P,r)
   f.addScaledVector(u,-f.dot(u));if(f.lengthSq()<.003)f.set(0,0,-1).applyQuaternion(rigQ)
   palmTo(qb,f.normalize(),u);wristAt(W,P,qb,part.d)
   if(part.d>0)limit(part)
   const up=clamp((P.y-S.y)*3,0,1)
   reach(part,W,hint.set(part.d*(.5+.5*up),-1+.8*up,.2-.5*up).applyQuaternion(rigQ),mix);hold(part,qb,mix)
   if(mix>.5)curl(part,.92,.92)
  }
  grab(right,high,1)
  const both=heavy||bat?1:short?0:k?smoothstep(swing.age,0,2)*(1-smoothstep(swing.age,swing.c*2.6,swing.c*3.4)):0
  if(both>.01&&!s.held&&cock<.02)grab(left,heavy?-.09:-.125,both)
  else if(guard>.05){left.arm.rotation.x+=.45*guard;left.elbow.rotation.x+=.7*guard;left.arm.rotation.z-=.16*guard;curl(left,.5,.6)}
 }
 // 붙잡혔을 때 왼손으로 상대 가슴을 밀어낸다.
 function brace(s){
  if(!s.foe)return
  const c=s.foe.puppet.body
  s.foe.rig.updateMatrixWorld(true);c.localToWorld(P.set(0,.3,-.12))
  palmTo(qb,u.set(0,1,-.2).applyQuaternion(rigQ),r.set(1,0,0).applyQuaternion(rigQ))
  wristAt(W,P,qb,-1);reach(left,W,hint.set(-.8,-.8,.2).applyQuaternion(rigQ),.9);hold(left,qb,.8);curl(left,.1,.12)
 }
 // 왼손에 든 물건을 뒤로 젖혔다 던진다.
 function fling(mix,aside){
  rig.updateMatrixWorld(true);rig.getWorldQuaternion(rigQ)
  swerve.setFromAxisAngle(UP,aside);G.copy(thrown.g).applyQuaternion(swerve);rig.worldToLocal(left.arm.getWorldPosition(mid));rig.worldToLocal(right.arm.getWorldPosition(P));mid.add(P).multiplyScalar(.5)
  toWorld(G.add(mid)).add(rig.position)
  palmTo(qb,u.set(.1,.9,-.4).applyQuaternion(rigQ),r.set(1,0,.1).applyQuaternion(rigQ))
  wristAt(W,G,qb,-1);reach(left,W,hint.set(-.8,-.5,.5).applyQuaternion(rigQ),mix);hold(left,qb,mix);curl(left,.7,.8)
  left.wrist.updateWorldMatrix(true,false);hand.set(.03,-.1,-.02).applyMatrix4(left.wrist.matrixWorld);draw.hand=hand
 }
 const hand=new V()
 draw.hide=()=>{draw.hand=null;if(shown)shown.visible=false}
 return draw
}

const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
const to=(o,x,y,z,w)=>{const r=o.rotation;r.x=lerp(r.x,x,w);if(y!==null)r.y=lerp(r.y,y,w);if(z!==null)r.z=lerp(r.z,z,w)}
const limb=(q,ax,az,ex,w)=>{to(q.arm,ax,0,q.d*az,w);to(q.elbow,ex,0,0,w)}
const lying=new Q(),turnY=new Q(),turnX=new Q()
// 감염자 한 명의 몸짓. place는 몸 전체의 자리와 기울기, pose는 관절을 맡는다.
export function foeFight35(o,n){
 const {rig,puppet:p}=o,{body,waist,head,jaw,parts}=p,side=n%2?1:-1
 const spot=new V(),fingers=new V(),thumb=new V(),pole=new V(),q=new Q(),w={},last={}
 let who=null,back=false,rolled=0
 const known=e=>{
  if(who===e)return
  who=e;back=false;rolled=0;for(const k in w)w[k]=0
 }
 // 누운 몸의 그림자는 세워지지 않고 몸 아래 바닥에 길게 눕는다.
 const shadeY=o.shade.position.y,shadeQ=o.shade.quaternion.clone()
 let flat=false
 const under=(a,l)=>{
  flat=true;turnX.copy(rig.quaternion).invert()
  o.shade.quaternion.copy(turnX).multiply(turnY.setFromAxisAngle(UP,-a)).multiply(shadeQ)
  o.shade.scale.set(1,1+.5*l,1)
  o.shade.position.set(Math.sin(a)*l,.03-(rig.position.y-ground),-Math.cos(a)*l).applyQuaternion(turnX)
 }
 let ground=0
 // 민 쪽이 바라보는 쪽과 반대면 등으로, 아니면 앞으로 쓰러진다.
 function place(e,s){
  known(e)
  const {fall,heading,now}=s,m=e.move35
  ground=s.ground??rig.position.y
  if(e.crawl35!==undefined&&!(e.down&&fall)){
   const age=now-e.crawl35,turned=back?1-smoothstep(age,2,16):0,rise=smoothstep(age,8,22)
   lying.setFromAxisAngle(UP,-heading).multiply(turnX.setFromAxisAngle(SIDE,-1.5-.05*rise)).multiply(turnY.setFromAxisAngle(UP,Math.PI*turned*side))
   rig.quaternion.copy(lying)
   rig.position.x-=Math.sin(heading)*.98;rig.position.z+=Math.cos(heading)*.98;rig.position.y+=.12
   under(heading,.95);return
  }
  if(e.down&&fall){
   const aim=e.fallYaw28??e.push25??heading
   if(!rolled){rolled=1;back=e.crawl35===undefined&&e.zone!=='leg'&&Math.cos(aim-heading)<-.2}
   if(e.crawl35!==undefined){
    // 기다가 멈춘 감염자는 엎드린 채로 가라앉는다.
    rig.quaternion.setFromAxisAngle(UP,-heading).multiply(turnX.setFromAxisAngle(SIDE,-1.5))
    rig.position.x-=Math.sin(heading)*.98;rig.position.z+=Math.cos(heading)*.98
    under(heading,.95);return
   }
   const face=back?aim+Math.PI:aim,u=back?ease(fall)*(.72+.28*fall):smoothstep(fall,.22,1)**1.3
   rig.rotation.set((back?1:-1)*1.54*u,-heading-wrap(face-heading)*smoothstep(fall,0,.55),0,'YXZ')
   under(aim,.95*u);return
  }
  if(e.cling35&&s.cling){
   // 차 옆에 매달려 발이 끌린다.
   const sway=.05*Math.sin(s.time*9+n)*(s.reduced?.4:1)
   rig.position.y+=s.slim?.03:.2;rig.rotation.set(-.2+sway,-heading,.1*side+sway,'YXZ')
  }
  rolled=0;if(flat){flat=false;o.shade.quaternion.copy(shadeQ);o.shade.position.set(0,shadeY,0);o.shade.scale.setScalar(1)}
  if(m?.type==='pounce'){
   const u=(now-m.at-m.wind)/leap35
   if(u>0&&u<1&&!m.hit)rig.position.y+=.36*Math.sin(Math.PI*u)
  }else if(m?.hold&&s.hero){
   // 붙잡은 손이 어깨에 닿을 만큼 바짝 다가선다.
   const x=s.hero.position.x-rig.position.x,z=s.hero.position.z-rig.position.z,l=Math.hypot(x,z)
   // 일인칭에서는 얼굴이 보이도록 조금 떨어뜨린다.
   const near=s.first?1.06:.62
   if(l>near||s.first&&l>.1){const k=(l-near)/l*clamp((now-m.at-m.wind+3)/5,0,1);rig.position.x+=x*k;rig.position.z+=z*k}
  }
 }
 function pose(e,s){
  known(e)
  if(!waist.visible)return
  const {fall,now,dt,time}=s,m=e.move35,calm=s.reduced?.5:1
  const blend=(k,on,up=16,down=8)=>w[k]=damp(w[k]||0,on?1:0,on?up:down,dt)
  const shiver=Math.sin(time*31+n)*calm
  // 다친 쪽에 무게를 싣는 짧은 순간만 흉곽을 기울인다. 급습·피격 자세는 건드리지 않는다.
  if(!e.down&&!m&&!e.swing26&&e.crawl35===undefined&&now-(e.hit??-99)>10){
   const weight=Math.max(0,side*Math.cos((s.phase||0)+.31))*Math.min(1,s.pace||0)*calm
   body.rotation.z+=side*weight*(e.leg?.12:.047)
   head.rotation.z-=side*weight*.036
   body.rotation.y+=Math.sin(time*1.7+n)*.031*(1-weight)
  }
  const crawling=e.crawl35!==undefined
  if(e.down&&!crawling){
   for(const k in w)w[k]=0
   if(e.fold28>.35)return
   if(back){
    // 팔이 한 박자 늦게 따라오고 다리는 풀린다.
    const fly=Math.sin(Math.PI*clamp(fall*1.15,0,1)),rest=smoothstep(fall,.55,1)
    for(const a of parts){
     const own=a.d===side
     limb(a,lerp(1.5*fly,.12+(own?.25:-.1),rest),lerp(.5,own?1.25:.62,rest),lerp(.5,own?.35:.9,rest),smoothstep(fall,.05,.35))
     to(a.hip,lerp(.5*fly,own?.42:.05,rest),null,a.d*.14,smoothstep(fall,.1,.4));to(a.knee,lerp(-.7*fly,own?-.95:-.12,rest),null,null,smoothstep(fall,.1,.4))
    }
    to(body,.16*fly+.03,.14*side,.1*side,smoothstep(fall,.05,.4));to(head,lerp(-.5*fly,.12,rest),.55*side*rest,.1*side,smoothstep(fall,.05,.4))
    waist.position.y=lerp(waist.position.y,.9,smoothstep(fall,.1,.5))
   }else{
    // 무릎이 먼저 꺾이고 윗몸이 앞으로 무너진다.
    const kneel=wave(fall,.02,.42,1),rest=smoothstep(fall,.6,1)
    for(const a of parts){
     const own=a.d===side
     to(a.hip,.32*kneel+(own?.2:-.02)*rest,null,a.d*.1,smoothstep(fall,0,.3));to(a.knee,-1.75*kneel-(own?.5:.08)*rest,null,null,smoothstep(fall,0,.3));to(a.ankle,.3*kneel-.7*rest,null,null,smoothstep(fall,0,.3))
     limb(a,lerp(.35+.5*kneel,own?2.3:.25,rest),lerp(.22,own?.55:.35,rest),lerp(.5,own?.9:.25,rest),smoothstep(fall,.1,.45))
    }
    waist.position.y=lerp(.9,.5,kneel)
    to(body,-.42*kneel+.05*rest,.12*side*rest,.09*side,smoothstep(fall,0,.35));to(head,-.45*kneel+.2*rest,.75*side*rest,.12*side,smoothstep(fall,0,.35))
   }
   flex27(parts);return
  }
  if(crawling){
   const age=now-e.crawl35,up=smoothstep(age,9,24)*(e.down?1-fall:1),step=(s.phase||0)*1.9,go=clamp((s.pace||0)*3,0,1)
   const wind=m?.type==='crawl'?clamp((now-m.at)/m.wind,0,1):0,grab=m?.type==='crawl'?wave(now-m.at-m.wind,-3,1,12):0
   waist.position.set(0,.9,0);to(waist,0,.1*Math.sin(step)*go,0,1)
   to(body,.1+.34*up+.22*wind*(1-grab),.24*Math.sin(step)*go,.12*Math.sin(step)*go,1)
   to(head,.18+.78*up+.12*shiver*wind,-.2*Math.sin(step)*go,.1*side,1)
   for(const a of parts){
    const k=.5+.5*Math.sin(step+(a.d>0?0:Math.PI))*go,lead=a.d===side
    limb(a,.3,.34,.3,1)
    to(a.hip,-.05+.2*(1-k)*go*(lead?1:.3),0,a.d*(.1+.12*(1-k)),1);to(a.knee,-.12-.5*(1-k)*go*(lead?1:.2),0,0,1);to(a.ankle,-.75,0,0,1)
   }
   rig.updateMatrixWorld(true)
   // 두 손으로 번갈아 바닥을 짚어 몸을 끌고, 덤빌 때는 한 손을 치켜들었다 발목을 잡는다.
   const fx=Math.sin(s.heading),fz=-Math.cos(s.heading)
   for(const a of parts){
    const turn=step+(a.d>0?0:Math.PI),k=.5+.5*Math.sin(turn)*go,lead=a.d===side,lift=Math.max(0,Math.cos(turn))*go
    let ahead=lerp(.14,.44,k),high=ground+.05+.13*lift
    if(wind&&lead){ahead=lerp(ahead,.3,wind);high=lerp(high,ground+.74,ease(wind))}
    a.arm.getWorldPosition(spot);spot.x+=fx*ahead-fz*a.d*.07;spot.z+=fz*ahead+fx*a.d*.07;spot.y=high
    if(grab&&lead&&s.hero){fingers.set(-side*.1,.14,.05);s.hero.localToWorld(fingers);if(fingers.distanceTo(spot)<1.2)spot.lerp(fingers,grab)}
    reach(a,spot,pole.set(-fz*a.d,.75,fx*a.d),up)
    palmTo(q,fingers.set(fx,-.12+.5*wind*(lead?1:0)*(1-grab),fz),thumb.set(fz*a.d,.1,-fx*a.d));hold(a,q,up*.9)
   }
   jaw.position.y-=.012*(wind||.4);flex27(parts);return
  }
  if(blend('cling',!!e.cling35&&!!s.cling,18,14)>.01){
   // 한 손으로 문틀을 붙들고 다른 손으로 유리를 내리친다. 다리는 뒤로 끌린다.
   const u=w.cling,age=s.cling?now-s.cling.at:0,beat=age%38/38,lift=smoothstep(beat,.45,.86)*(1-smoothstep(beat,.93,1)),high=s.slim?1.5:2.15
   waist.position.y-=.02*u
   to(body,-.24+.2*lift,-side*.3*lift,.1*side*Math.sin(time*7),u);to(head,.42-.2*lift,-.2*side,.14*side,u)
   for(const a of parts){
    const own=a.d===side
    if(own)limb(a,lerp(1.5,2.7,lift),.3,lerp(.35,1.2,lift),u);else limb(a,high,.24,.42,u)
    to(a.hip,-.32-.22*Math.sin(time*8+a.d),null,a.d*.08,u);to(a.knee,-.5-.3*Math.sin(time*8+a.d+1),null,null,u);to(a.ankle,-.5,null,null,u)
   }
   jaw.position.y-=.014*u
  }
  // 할퀴기. 오른손, 왼손, 두 손을 번갈아 쓴다.
  const hit=e.swing26,age=hit?now-hit.at:-1
  if(hit&&e.stun<=now&&age>=0&&age<hit.delay+20){
   const c=hit.delay,v=e.arm?(side>0?1:0):(hit.at+n*2)%3
   const wind=ease(clamp(age/(c-3.5),0,1))*(1-clamp((age-c+3.5)/3,0,1)),strike=clamp((age-c+3.5)/3.5,0,1)*(1-ease(clamp((age-c-2)/17,0,1))),live=Math.max(wind,strike)
   const d=v===2?0:v?-1:1
   shift(p,0,-.05*wind-.07*strike,-.09*strike+.05*wind,d<0?[-.1*strike,.24*strike]:[.24*strike,-.1*strike])
   to(body,-.02+.2*wind*(d?.5:1)-.42*strike,d*(-.62*wind+.62*strike),d*(-.12*wind+.14*strike),live)
   to(head,.1*wind+.3*strike,d*(.5*wind-.45*strike),.1*side,live)
   for(const a of parts){
    if(!d||a.d===d)limb(a,d?1.75*wind+1.5*strike:2.75*wind+1.25*strike,d?.95*wind+.12*strike:.24,1.35*wind+.22*strike,live)
    else limb(a,.75*wind-.15*strike,.3,.9,live*.8)
    if(!d||a.d===d)to(a.wrist,.45*wind-.35*strike,0,0,live)
   }
   jaw.position.y-=.014*live
  }
  const pounce=m?.type==='pounce',leapAge=pounce?now-m.at-m.wind:-99
  if(pounce)last.pounce=clamp((now-m.at)/m.wind,0,1)
  if(blend('pounce',pounce&&leapAge<0,14,20)>.01){
   // 웅크려 무게를 뒷발에 싣고 떨면서 노려본다.
   const u=ease(last.pounce||0)*w.pounce
   shift(p,0,-.3*u,.13*u,[.2*u,-.16*u])
   to(body,-.92+.03*shiver,.12*side,0,u);to(head,.78+.04*shiver,-.1*side,.12*side*Math.sin(time*5),u)
   for(const a of parts){limb(a,-.55+(a.d===side?.95:0),.5,.95,u);to(a.wrist,.6,0,0,u)}
   jaw.position.y-=.012*u
  }
  if(blend('leap',pounce&&leapAge>=0&&leapAge<leap35+3,34,9)>.01){
   const u=w.leap,go=clamp(leapAge/leap35,0,1),land=pounce?smoothstep(go,.75,1):1
   to(body,lerp(-.75,-.45,land),0,0,u);to(head,.62,0,0,u)
   for(const a of parts){
    limb(a,lerp(2.35,1.62,go),.34-.16*go,lerp(.7,.16,go),u);to(a.wrist,.5,0,0,u)
    const lead=a.d===side
    to(a.hip,lerp(lead?.35:-.55,lead?.75:.1,land),null,null,u);to(a.knee,lerp(lead?-1.1:-.55,lead?-.75:-.35,land),null,null,u);to(a.ankle,lerp(-.35,.1,land),null,null,u)
   }
   jaw.position.y-=.016*u
  }
  const grab=m?.type==='grab',held=grab&&m.hold
  if(blend('grab',grab&&!held,11,9)>.01){
   const u=w.grab,k=grab?clamp((now-m.at)/m.wind,0,1):1,close=smoothstep(k,.78,1)
   shift(p,0,-.05*u,0)
   to(body,-.3-.12*close,.08*Math.sin(time*6),.06*Math.sin(time*4),u);to(head,.34,0,.22*side,u)
   for(const a of parts){limb(a,lerp(1.18,1.5,close)+.07*shiver*a.d,lerp(1.05,.1,close),lerp(.62,.22,close),u);to(a.wrist,.35,0,0,u)}
   jaw.position.y-=.012*u
  }
  if(blend('hold',held,20,9)>.01){
   const u=w.hold,pull=Math.sin(time*9),bite=Math.max(0,Math.sin(time*5.3))**3
   shift(p,0,-.06*u,-.04*u,[.12*u,-.14*u])
   to(body,(s.first?-.1:-.34)-.12*bite,.16*pull*calm,.08*Math.sin(time*7)*calm,u);to(head,(s.first?.2:.12)-(s.first?.2:.4)*bite,.2*Math.sin(time*4),.3*side,u)
   if(s.hero){
    rig.updateMatrixWorld(true);rig.getWorldQuaternion(q)
    for(const a of parts){
     spot.set(-a.d*.17,1.27,-.1);s.hero.localToWorld(spot)
     reach(a,spot,pole.set(a.d*.9,-.6,.2).applyQuaternion(q),u)
     palmTo(turnY,fingers.set(-a.d*.35,.15,-1).applyQuaternion(q),thumb.set(-a.d*.6,.8,0).applyQuaternion(q));hold(a,turnY,u*.8)
    }
   }
   jaw.position.y-=.02*bite*u
  }
  const call=m?.type==='call'
  if(call)last.call=clamp((now-m.at)/m.wind,0,1)
  if(blend('call',call,12,5)>.01){
   // 숨을 들이켜며 움츠렸다가 고개를 뒤로 젖히고 소리를 지른다.
   const k=last.call||0,gasp=wave(k,0,.2,.42),cry=smoothstep(k,.24,.5),u=w.call
   shift(p,0,(-.12*gasp-.03*cry)*u,(.04*gasp-.05*cry)*u)
   to(body,-.5*gasp+.3*cry+.02*shiver*cry,0,.03*shiver*cry,u);to(head,-.3*gasp+.74*cry,.12*Math.sin(time*3)*cry,.05*shiver*cry,u)
   for(const a of parts){limb(a,1.25*gasp-.5*cry,.25+.5*cry,1.7*gasp+.42*cry,u);to(a.wrist,-.4*cry,0,0,u)}
   jaw.position.y-=.034*cry*u
  }
  if(blend('hide',e.hide35,9,12)>.01){
   const u=w.hide,bang=now-(e.knock35??-99),a1=wave(bang,-3,0,6),a2=wave(bang,6,9,16)
   shift(p,0,-.24*u,.03*u,[.12*u,-.1*u])
   to(body,-.52,.1*Math.sin(time*1.4),.05*Math.sin(time*1.1),u);to(head,.3,.35*Math.sin(time*.9),.16*side,u)
   for(const a of parts){const k=a.d===side?a1:a2;limb(a,1.65+.5*k,.24,1.35-1.05*k,u);to(a.wrist,.7-.5*k,0,0,u)}
  }
  // 사람이 숨은 문을 번갈아 두드린다.
  if(blend('door',atDoor35(e)&&!e.target&&!m&&!(e.stun>now),8,8)>.01){
   const u=w.door,b=(now+n*13)%36,a1=wave(b,-4,0,7),a2=wave(b,12,17,24)
   shift(p,0,-.03*u,-.05*u,[.16*u,-.12*u]);to(body,-.2-.07*(a1+a2),.12*(a1-a2),0,u);to(head,.12,.2*Math.sin(time*.8+n),.1*side,u)
   for(const a of parts){const k=a.d===side?a1:a2;limb(a,1.75-.35*k,.12,1.25-.95*k,u);to(a.wrist,.3-.4*k,0,0,u)}
  }
  // 옆으로 돌아가는 동안에도 고개와 어깨는 상대를 향한다.
  if(blend('look',e.target&&!e.target.listen&&!m&&s.range<13&&!(e.stun>now),6,6)>.01){
   const turn=clamp(wrap(s.toHero),-1.35,1.35)*w.look
   head.rotation.y-=turn*.6;body.rotation.y-=turn*.3
   if(e.flank35!==undefined){const a=parts[turn>0?1:0];a.arm.rotation.x+=.5*w.look;a.arm.rotation.z+=a.d*.4*w.look}
  }
  if(blend('lost',e.open35>now,20,6)>.01){
   const u=w.lost,k=Math.sin(time*7+n)
   shift(p,.03*k*u,-.12*u,-.1*u,[(.18+.1*k)*u,(-.16+.1*k)*u])
   to(body,-.62+.1*k,.28*k,.24*Math.sin(time*5),u);to(head,-.3,.3*k,.3*side,u)
   for(const a of parts)limb(a,.55+.5*a.d*k,.55+.2*k*a.d,.35,u)
  }
  // 맞은 쪽으로 밀리며 몸이 꺾인다.
  const since=now-(e.hit??-99)
  if(since>=0&&since<18&&!held){
   const push=wrap((e.push25??s.heading)-s.heading),f=Math.cos(push),r=Math.sin(push)
   const u=since<1.6?since/1.6:Math.exp(-(since-1.6)*.2),zone=e.zone||'chest'
   const top=zone==='head'?.24:zone==='leg'?.2:.46
   shift(p,.05*r*u,(zone==='leg'?-.24:-.07)*u,-.08*f*u,[(f<0?-.2:.16)*u,(f<0?.06:-.12)*u])
   body.rotation.x-=top*f*u;body.rotation.z-=top*.9*r*u
   head.rotation.x-=(zone==='head'?.95:-.3)*f*u;head.rotation.z-=(zone==='head'?.7:-.25)*r*u
   if(zone==='arm')body.rotation.y+=(r>0?.8:-.8)*u
   else body.rotation.y+=.3*r*u
   for(const a of parts){a.arm.rotation.x+=(.35+.25*a.d*r)*u*(f<0?1:-.6);a.arm.rotation.z+=a.d*.4*u;a.elbow.rotation.x+=.3*u}
   if(zone==='leg'){const a=parts[r>0?1:0];a.knee.rotation.x-=.5*u;a.hip.rotation.x+=.3*u}
  }
  flex27(parts)
 }
 return {place,pose}
}
