import detail from './details.json'
import {T,mesh,group} from './art.js'

// Local coordinates in tenths of a millimetre. Hair uses separate alpha-cut cards
// so that the loose end of the plait can deform independently of the head.
function geometry(name){
 let {p,uv,i}=detail[name],g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p.map(k=>k/1e4),3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv.map(k=>k/1e4),2))
 g.setIndex(i);g.computeVertexNormals();return g
}
export function hairstyle(root,name,infected,textures){
 let g=geometry(name),m=new T.MeshStandardMaterial({color:{short:0x54463f,bob:0x724f43,bun:0xc3aca4,braid:0xbbbfbf}[name],map:textures[name],roughness:infected?.85:.79,side:T.DoubleSide,alphaTest:.265,alphaToCoverage:true})
 let hair=mesh(root,g,m),p=g.attributes.position
 // 머리카락 끝의 흔들림은 그래픽 장치가 점마다 계산한다. 점을 매번 새로 올려 보내지 않는다.
 const loose=name==='braid',sway={sway:{value:new T.Vector4()},drift:{value:new T.Vector4()}}
 const bend=shader=>{
  Object.assign(shader.uniforms,sway)
  shader.vertexShader='attribute float strand;uniform vec4 sway,drift;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   if(strand>0.){
    float ang=sway.x-1.6*strand,flap=sin(ang)*sway.z;
    transformed+=strand*vec3(.057*flap-drift.z+sway.w*.042+drift.x*strand+.008*sin(drift.y-strand),.084+.035*flap*flap,drift.w+.033*sin(ang*2.)*sway.y);
   }`)
 }
 // Fine, view-dependent highlights along the individual hair cards.
 m.onBeforeCompile=shader=>{
  bend(shader)
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
    float silk=pow(1.-abs(dot(normalize(vViewPosition),normal)),2.);
    float part=vMapUv.x+sin(vMapUv.y*13.)*.004;
    float line=sin(part*510.+1.7*sin(vMapUv.y*20.));
    float strand=.55+.25*line+.2*sin(part*983.+sin(part*237.));
    vec3 eyeDir=normalize(vViewPosition);
    vec3 along=normalize(cross(normal,vec3(1.,.01,.23))+vec3(.00001));
    float glint=pow(max(.0,1.-abs(dot(along,normalize(eyeDir+vec3(-.35,.48,.2))))),12.);
    outgoingLight=outgoingLight*(.78+.29*strand)+vec3(.054,.034,.018)*glint*strand;
    outgoingLight=outgoingLight*vec3(.92,.947,.97)*(.967+.035*line)+vec3(.025,.018,.012)*silk*(.4+.6*strand);
    #include <opaque_fragment>`)
 }
 m.userData.strands=true;hair.userData.keep=true;hair.castShadow=hair.receiveShadow=true
 hair.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking})
 hair.customDepthMaterial.onBeforeCompile=shader=>bend(shader)
 let s=name==='bun'?1.09:name==='bob'?1.045:1
 hair.scale.set(s,s,s)
 let moving=false,drag=0,vel=0,prev=-1
 const weights=new Float32Array(p.count),share=name==='bob'?.16:name==='bun'?.06:1
 if(name!=='short')for(let j=0;j<p.count;j++){
  let y=p.getY(j),z=p.getZ(j),w=T.MathUtils.smoothstep(.143-y,0,.29)
  if(w>0&&z>.026){weights[j]=w*share;moving=true}
 }
 g.setAttribute('strand',new T.BufferAttribute(weights,1))
 return (t,step,strength,turn,inertia=0)=>{
 m.roughness=(infected?.85:.79)-.16*(textures.hairWet||0)
 if(!moving)return
 const dt=prev<0?0:T.MathUtils.clamp(t-prev,0,.047)
 prev=t
 const wet=textures.hairWet||0
 vel+=dt*((turn*.09+strength*Math.sin(step)*.032-drag)*148-vel*(15+wet*6))
 drag=T.MathUtils.clamp(drag+vel*dt,-.056,.056)
 // Lay the plait over the folded hood and backpack, with a delay towards its tip.
 const round=2*Math.PI
 sway.sway.value.set(step%round,strength,strength*(1-.26*wet),turn)
 sway.drift.value.set(drag,t*2.2%round,loose?.075:.005,loose?.221+.028*inertia:.015)
 }
}
export function hand(parent,d,dead,color){
 let wrist=group(parent,0,-.262,0),g=geometry('hand'),p=g.attributes.position
 for(let i=0;i<p.count;i++){
 let x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=T.MathUtils.smoothstep(-y,.083,.19)
 p.setXYZ(i,(z*(dead?1:1.15)-k*(dead?.025:.049))*d,y+k*(dead?.004:.022),x*1.04)
 }
 g.computeVertexNormals()
 mesh(wrist,g,dead?'leather:b0a597':color)
 let fingers=group(wrist,0,-.092,0)
 const digits=Array.from({length:4},(_,i)=>group(fingers,0,-.031,(i-1.5)*.019))
 wrist.userData.bend={target:fingers,soft:.039,digits}
 return wrist
}
// The hinged upper lid follows the globe. Its arc closes over the iris, with
// the outer corners moving less than the midpoint.
export function eyelid(parent,infected,x,y,z){
 const hinge=group(parent,x,y,z),vertices=[],indices=[],edge=[],uv=[]
 for(let i=0;i<=12;i++){
  const a=(i/12-.5)*2.26
  for(let k=0;k<=4;k++){
   const v=(infected?.288:.26)+k*.242,r=.01432*Math.cos(a)
   const pt=[.01432*Math.sin(a),r*Math.sin(v),-r*Math.cos(v)]
   vertices.push(...pt);uv.push(i/12,k/4)
   if(!k)edge.push(new T.Vector3(...pt))
   let j=i*5+k
   if(i&&k)indices.push(j-6,j-1,j-5,j-5,j-1,j)
  }
 }
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(indices);g.computeVertexNormals()
 mesh(hinge,g,infected?0x493932:0x935f4e)
 mesh(hinge,new T.TubeGeometry(new T.CatmullRomCurve3(edge),12,.00056,4),0x34251f)
 return hinge
}
// Paint mottling, shadowed sockets and broken capillaries in the face UV space.
// The colour follows the vertices across the articulated jaw and facial seams.
export function complexion(geo,eye,infected,style,identity=0){
 let p=geo.attributes.position,[ex,ey,ez]=eye,c=[],width=[1,.94,1.11,.97,.97,1,1.23,.82][style]
 for(let j=0;j<p.count;j++){
 let x=p.getX(j),y=p.getY(j),z=p.getZ(j),u=Math.abs(x)
 let spot=(a,b,w,h)=>Math.exp(-(((u-a)/w)**2+((y-b)/h)**2))
 let eyeMask=spot(Math.abs(ex),ey-.005,.022,.018)
 let jaw=spot(.039,.055,.046,.042),cheek=spot(.047,ey-.04,.028,.022)
 let lip=spot(.001,.051,.023,.011),front=1-T.MathUtils.smoothstep(z,-.052,-.022)
 let tint=infected?[.58,.69,.68]:[.94,.88,.84]
 if(infected){
 let vein=Math.sin(148*x+Math.sin(y*89+style)*2.6+Math.sin(y*318+x*140)*.64)
 let noise=.67+.33*Math.sin(x*531+Math.cos(y*379))*Math.sin(y*628+x*53)
 let stain=(.48*cheek+.84*eyeMask+.65*lip+.33*jaw*noise+.46*Math.pow(Math.abs(vein),12)*noise)*front
 for(let n=0;n<3;n++)tint[n]*=Math.max(.04,1-stain*(n===0?.97:1.24))
 p.setXYZ(j,x*(1+(width-1)*jaw-.13*cheek*front),y-.005*jaw,z+front*(.008*cheek+.004*eyeMask-.002*jaw))
 }else{
 const male=ey<.127,mouth=male?.054:.071
 const nose=spot(.009,mouth+.018,.016,.017),crease=spot(.012,mouth+.01,.008,.008)
 const vermilion=spot(.006,mouth,.014,.006)
 const fold=spot(.022,mouth+.005,.006,.011)
 const brow=spot(.031,ey+.011,.026,.011),socket=spot(.029,ey-.009,.024,.013)
 const clay=spot(.006,mouth-.009,.017,.004)
 const temple=spot(.065,ey+.015,.023,.046)
 const freckles=front*cheek*Math.pow(.5+.5*Math.sin(656*x+Math.sin(y*271)*6)*Math.cos(735*y),8)
 const stain=.19*fold+.13*socket+.16*brow+.26*temple+.26*clay+.38*freckles
 tint=tint.map((q,i)=>q*(1-stain*front)*(1-vermilion*front*[.039,.33,.24][i]))
 const wind=front*(.85*cheek+.62*nose+lip)
 const shade=(1-.19*eyeMask-.15*crease-.08*cheek-.12*lip)*(.78+.017*Math.cos(123*y+1.6*Math.sin(96*x)))
 tint=tint.map((q,i)=>q*shade*(1-wind*[.025,.195,.15][i]))
 }
 // Per-vertex albedo survives atlas batching and remains attached during speech.
 const id=infected?style+4:identity,side=x>0?1:-1
 const wash=[1.05,1.13,.86,.97,.76,.91,1.1,.93,1.06,.84,.97,.83][id]
 const foldY=ey-.011-.003*Math.cos(x*94+id*.26)
 const crease=Math.exp(-(((y-foldY)/.0027)**2))*spot(.034,ey-.012,.017,.011)
 const marks=cheek*Math.max(0,Math.sin(411*x+id*31+Math.cos(y*408))*Math.cos(367*y+id*9))**6
 const patch=front*Math.max(0,Math.cos(114*x+Math.sin(74*y+id)*2+id*21)*Math.sin(95*y+side*id))**2
 const pallor=infected?[.24,.31,.28,.4,.32,.18,.32,.47][style]:.07
 const fleck=front*Math.max(0,Math.sin(89*y+id+Math.sin(262*x))*Math.cos(151*x+Math.cos(185*y)))**4
 const bruise=infected?front*spot(.036,.086,.052,.065)*(.5+.5*Math.sin(x*81+id)):0
 tint=tint.map((v,i)=>v*(1-fleck*(infected?.48:.066)-bruise*[.35,.24,.14][i]))
 const tintMask=1-front*(crease*(id===2?.42:.22)+marks*(id===1?.47:.24))-patch*pallor
 const blush=.06*cheek*front*(identity===1?1.7:1)
 tint=tint.map((v,k)=>v*wash*tintMask*(k===0?1+blush-(infected?.22*patch:0):k===2?1-.04*identity+.07*patch:1))
 c.push(...tint)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(c,3))
 geo.computeVertexNormals()
}
