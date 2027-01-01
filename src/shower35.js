import {T} from './art.js'
import {at35,clearance35,height35,huts35,indoors35,inGym43,place35,portal35,tunnel35,wing35} from './street35.js'
import {entry35} from './rooms35.js'
// 실제 거리 길에만 쓰는 비. 빗줄기는 그래픽 장치가 옮기므로 화면마다 셈해서 올리는 자료가 없다.
// 바닥에 튀는 물방울만 몇 개씩 자리를 바꾼다. 저장이나 규칙에는 아무것도 남기지 않는다.
const [W,H,L]=[22,13,22],wind=[.9,-11.5,-2.9],LIFE=.34,NEAR=80,EAVE=2.2
// 터널 두 입구. 안쪽을 보는 방향을 함께 둔다.
const mouths=portal35.map((s,i)=>{const p=at35(s,0),f=i?-1:1;return new T.Vector4(p.x,p.z,Math.sin(p.yaw)*f,-Math.cos(p.yaw)*f)})
// 열린 현관. 마당에서 들여다볼 때 문 안쪽에는 내리지 않는다. 건물 뒤에서는 쓰지 않는다.
const porch=(p=>new T.Vector4(p.x,p.z,Math.sin(wing35.yaw),-Math.cos(wing35.yaw)))(place35(wing35,entry35.a,0))
export const edge35=(x,z)=>{
 const r=mouths.map(q=>Math.hypot(x-q.x,z-q.y)),i=r[0]<r[1]?0:1
 if(tunnel35(x,z)>0||r[i]<NEAR)return mouths[i]
 return Math.hypot(x-porch.x,z-porch.y)<NEAR&&(x-porch.x)*porch.z+(z-porch.y)*porch.w<=.4?porch:null
}
const wrap=(v,n)=>v-Math.floor(v/n)*n
let seed=0
const chance=()=>{seed=(seed*16807+11)%2147483647;return seed/2147483647}
// 구름은 비보다 먼저 온다. 손으로 고른 비에는 정해 둔 값이 없으므로 비의 세기로 정한다.
export const veilOf35=(veil,rain)=>veil??Math.min(1,rain*1.5)

function streaks(high){
 const n=high?900:420,g=new T.InstancedBufferGeometry(),a=new Float32Array(n*4)
 g.setAttribute('position',new T.Float32BufferAttribute([-1,0,0, 1,0,0, 1,1,0, -1,1,0],3));g.setIndex([0,1,2,0,2,3])
 for(let i=0;i<a.length;i++)a[i]=chance()
 g.setAttribute('seed',new T.InstancedBufferAttribute(a,4));g.instanceCount=1
 return {g,n}
}
export function shower35(scene,high){
 const now={value:0},wash={value:0},grow={value:1},tone={value:new T.Color()},mouth={value:new T.Vector4()},roof={value:new T.Vector3()}
 const u={uShift:{value:new T.Vector3()},uLead:{value:new T.Vector3()},uStreak:{value:new T.Vector3()},uEye:{value:new T.Vector2()},uMouth:mouth,uRoof:roof,uNear:{value:1.2},uPixel:{value:.002},uTone:tone,uAlpha:{value:0}}
 const {g,n}=streaks(high)
 const line=new T.Mesh(g,new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:`
 attribute vec4 seed;
 uniform vec3 uShift,uLead,uStreak;uniform vec2 uEye;uniform vec4 uMouth;uniform vec3 uRoof;uniform float uNear,uPixel;
 varying vec2 w;varying float glow;
 void main(){
  vec3 room=vec3(${W}.,${H}.,${L}.);
  // 상자 안을 돌고 도는 자리. 카메라에서 잰 값이라 먼 좌표에서도 떨리지 않는다.
  vec3 rel=mod(seed.xyz*room+uShift,room)-.5*room+uLead;
  vec3 a=mat3(viewMatrix)*rel,b=mat3(viewMatrix)*(rel+uStreak*(.75+.5*seed.w));
  vec3 side=normalize(cross(b-a,a)+vec3(1e-5,0.,0.));
  float deep=max(.3,-mix(a.z,b.z,position.y)),wide=max(.006,1.15*uPixel*deep),far=length(rel.xz);
  float seen=smoothstep(uNear,uNear+1.6,far)*(1.-smoothstep(12.5,17.5,far));
  // 터널 입구보다 안쪽에는 내리지 않는다.
  seen*=step(dot(rel.xz+uEye-uMouth.xy,uMouth.zw),.4);
  // 전망 쉼터 지붕 아래도 비운다.
  seen*=step(uRoof.z,distance(rel.xz+uEye,uRoof.xy));
  w=position.xy;glow=seen*mix(.55,1.,min(1.,.006/wide));
  gl_Position=seen>.001?projectionMatrix*vec4(mix(a,b,position.y)+side*position.x*wide,1.):vec4(2.,2.,2.,1.);
 }`,fragmentShader:`
 uniform vec3 uTone;uniform float uAlpha;varying vec2 w;varying float glow;
 void main(){
  float body=max(0.,1.-abs(w.x))*min(1.,w.y*5.)*min(1.,(1.-w.y)*1.6);
  gl_FragColor=vec4(uTone,uAlpha*glow*body);
 }`}))
 const m=high?64:30,spots=new T.InstancedBufferAttribute(new Float32Array(m*4),4),k=new T.InstancedBufferGeometry()
 // 물방울 하나는 바닥의 동그라미와 위로 튀는 작은 왕관, 네모 두 장이다.
 k.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0, 1,-1,0, 1,1,0, -1,1,0, -1,0,1, 1,0,1, 1,1,1, -1,1,1],3));k.setIndex([0,1,2,0,2,3,4,5,6,4,6,7])
 for(let i=0;i<m;i++)spots.array[i*4+3]=-9
 k.setAttribute('spot',spots.setUsage(T.DynamicDrawUsage));k.instanceCount=m
 const drop=new T.Mesh(k,new T.ShaderMaterial({uniforms:{uNow:now,uTone:tone,uAlpha:wash,uGrow:grow},transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:`
 attribute vec4 spot;uniform float uNow,uGrow;varying vec3 w;varying float left;
 void main(){
  float age=(uNow-spot.w)/${LIFE},rise=age*uGrow;w=position;left=1.-age;
  vec3 q=spot.xyz;
  if(position.z<.5)q.xz+=position.xy*mix(.04,.16,sqrt(clamp(rise,0.,1.)));
  else{
   q+=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*position.x*.075;
   q.y+=position.y*.14*sin(3.1416*clamp(rise*1.5,0.,1.));
  }
  gl_Position=age>=0.&&age<=1.?projectionMatrix*viewMatrix*vec4(q,1.):vec4(2.,2.,2.,1.);
 }`,fragmentShader:`
 uniform vec3 uTone;uniform float uAlpha;varying vec3 w;varying float left;
 void main(){
  float r=length(w.xy),ring=smoothstep(.55,.82,r)*(1.-smoothstep(.86,1.,r));
  float crown=(1.-smoothstep(.12,.4,abs(abs(w.x)-w.y*.75)))*(1.-w.y);
  gl_FragColor=vec4(uTone,uAlpha*left*(w.z<.5?ring:crown));
 }`}))
 for(const o of [line,drop]){o.frustumCulled=false;o.matrixAutoUpdate=false;o.renderOrder=95;scene.add(o)}
 const fall=new T.Vector3(),last=new T.Vector3(),pace=new T.Vector3()
 let prev=null,cover=1,first=2
 return {line,drop,mouths,mouth,roof,
 // cam 카메라, v 서 있는 자리, dx·dz 보는 방향, rain 비의 세기, near 이보다 가까운 줄기는 지운다, rows 화면 세로 화소.
 draw(cam,v,dx,dz,t,rain,dusk,near,still,rows,pressure=0){
  const dt=prev===null?0:Math.min(.1,Math.max(0,t-prev)),p=cam.position;prev=t
  // 가까운 터널 입구나 학교 현관 하나만 셰이더에 알려 준다. 멀면 0으로 두어 가리지 않는다.
  const deep=tunnel35(v.x,v.z),edge=edge35(v.x,v.z)
  if(edge)mouth.value.copy(edge);else mouth.value.set(0,0,0,0)
  roof.value.set(0,0,0)
  for(let i=0;i<huts35.length;i++)if(Math.abs(huts35[i].x-p.x)+Math.abs(huts35[i].z-p.z)<34)roof.value.set(huts35[i].x,huts35[i].z,EAVE)
  // 본관 안에서는 비가 보이지 않는다. 터널은 입구를 경계로 줄기마다 가린다.
  const leap=p.distanceTo(last)>3,open35=indoors35(v.x,v.z)||inGym43(v.x,v.z)?0:1
  cover=leap?open35:cover+(open35-cover)*Math.min(1,dt*7)
  const power=Math.min(1,rain*8)*Math.min(1,.35+rain*.75)*cover*(deep>20?0:1),on=power>.02
  // 셰이더가 처음 비가 올 때 만들어지며 멈추지 않게 처음 두 장은 보이지 않는 채로 그려 둔다.
  line.visible=drop.visible=on||first>0
  if(first)first--
  if(!on){u.uAlpha.value=wash.value=0;last.copy(p);return false}
  // 카메라가 움직이는 쪽으로 줄기가 눕는다. 자리를 옮긴 직후와 흔들림 줄이기에서는 하지 않는다.
  if(dt>0){const j=still||leap?0:1/dt,s=Math.min(1,dt*6);pace.x+=((p.x-last.x)*j-pace.x)*s;pace.z+=((p.z-last.z)*j-pace.z)*s}
  last.copy(p)
  const step=dt*(still?.55:1)
  fall.set(wrap(fall.x+wind[0]*step,W),wrap(fall.y+wind[1]*step,H),wrap(fall.z+wind[2]*step,L))
  const ax=dx*8,ay=3.5,az=dz*8
  u.uLead.value.set(ax,ay,az);u.uEye.value.set(p.x,p.z)
  u.uShift.value.set(wrap(fall.x-p.x-ax,W),wrap(fall.y-p.y-ay,H),wrap(fall.z-p.z-az,L))
  u.uStreak.value.set(wind[0]-pace.x*.6,wind[1],wind[2]-pace.z*.6).multiplyScalar(-.085).clampLength(0,1.35)
  u.uNear.value=near;u.uPixel.value=2*Math.tan(cam.fov*Math.PI/360)/rows
  const density=pressure>=2?.48:pressure?.72:1
  g.instanceCount=Math.max(1,Math.round(n*(.2+.8*rain)*(still?.5:1)*density))
  u.uAlpha.value=.5*power*(1-.5*dusk);tone.value.setRGB(.835-.3*dusk,.886-.3*dusk,.91-.27*dusk)
  // 물방울. 카메라 앞 부채꼴 안에서 자리를 고르고 다 튀면 다른 자리로 옮긴다.
  now.value=wrap(now.value+dt,1e3)
  const half=Math.min(1.05,Math.atan(Math.tan(cam.fov*Math.PI/360)*cam.aspect)+.06),b=spots.array,yaw=Math.atan2(dx,-dz)
  k.instanceCount=Math.max(1,Math.round(m*(.3+.7*rain)*(still?.5:1)*density))
  let moved=false
  for(let i=0;i<k.instanceCount;i++){
   const j=i*4,age=now.value-b[j+3];if(age>=0&&age<LIFE||age<0&&age>-LIFE)continue
   const r=2.6+9.4*chance()**1.4,a=yaw+(chance()*2-1)*half,x=p.x+Math.sin(a)*r,z=p.z-Math.cos(a)*r
   const open=clearance35(x,z)>.05&&(x-mouth.value.x)*mouth.value.z+(z-mouth.value.y)*mouth.value.w<=0&&!indoors35(x,z)&&!inGym43(x,z)&&!(roof.value.z&&Math.hypot(x-roof.value.x,z-roof.value.y)<EAVE)
   b[j]=x;b[j+1]=open?height35(x,z)+.018:-999;b[j+2]=z;b[j+3]=now.value+chance()*LIFE*.9;moved=true
  }
  if(moved)spots.needsUpdate=true
  wash.value=.62*power*(1-.45*dusk);grow.value=still?.35:1
  return true
 }}
}
