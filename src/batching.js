import {lightCycle} from './evening.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {fuse} from './fuse.js'
// One padded, repeatable PBR atlas for rigid scenery and one for people.
// Store UV derivatives before wrapping, so repeated tiling doesn't blur the seams.
let textile,paint,marks,textures,signs,signCount=0,tiles=new Map(),next=0
const slots='rock stone wall brick rust wood cloth leather roof dirt metal trunk sand road face male'.split(' ')
function sheet(size){
 let bitmap=document.createElement('canvas');bitmap.width=bitmap.height=size
 let t=new T.CanvasTexture(bitmap);t.colorSpace=T.SRGBColorSpace;t.anisotropy=2
 return t
}
export function makeSurfaces(t,high){
 textures=t
 const side=high?768:512
 let diffuse=sheet(side*4),normal=sheet(side*4)
 diffuse.anisotropy=high?4:2
 if(high)normal.anisotropy=4
 normal.colorSpace=T.NoColorSpace
 for(let [i,k] of slots.entries()){
 for(let [atlas,src] of [[diffuse,t[k]],[normal,t[k+'N']]]){
 const g=atlas.image.getContext('2d'),x=i%4*side,y=Math.floor(i/4)*side
 if(!src){g.fillStyle='rgb(128,128,255)';g.fillRect(x,y,side,side);continue}
 let a=src.image
 // 위아래를 뒤집어 푼 그림은 다시 바로 세워 옮긴다.
 if(src.flipY)g.drawImage(a,x-1,y-1,side+2,side+2)
 else{g.setTransform(1,0,0,-1,0,2*y+side);g.drawImage(a,x-1,y-1,side+2,side+2);g.setTransform(1,0,0,1,0,0)}
 }}
 signs=sheet(2048)
 signs.anisotropy=high?4:2
 marks=new T.MeshStandardMaterial({map:signs,roughness:.74,emissiveMap:signs,emissive:0x756951})
 marks.onBeforeCompile=s=>{
 s.uniforms.grid=lightCycle.power;s.uniforms.night=lightCycle.dusk
 s.fragmentShader='uniform float grid,night;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance*=grid*(1.+1.33*night);')
 }
 let m=new T.MeshStandardMaterial({map:diffuse,normalMap:normal,vertexColors:true,roughness:.78})
 m.onBeforeCompile=shader=>{
 shader.uniforms.district=lightCycle.district;shader.uniforms.night=lightCycle.dusk;shader.uniforms.grid=lightCycle.power;shader.uniforms.rain=lightCycle.wet
 shader.vertexShader='attribute float atlasIndex;varying float texId;varying vec3 anchor;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntexId=atlasIndex;anchor=(modelMatrix*vec4(position,1.)).xyz;')
 let sample='textureGrad(map,sheetUV,du,dv)'
 shader.fragmentShader='uniform float night,grid,rain,district;varying float texId;varying vec3 anchor;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
 float tile=max(0.,floor(texId+.5));
 vec2 sheetUV=(vec2(mod(tile,4.),3.-floor(tile/4.))+.009+.982*fract(vMapUv))*.25;
 vec2 du=dFdx(vMapUv)*.245; vec2 dv=dFdy(vMapUv)*.245;
 if(texId>-.5){ vec3 dye=`+sample+`.rgb;
 if(tile==2.){
 float mineral=dot(dye,vec3(.21,.66,.13));
 dye=mix(vec3(.66,.647,.608),vec3(mineral),.49);
 }
 if(tile==3.)dye=mix(dye,dye.bgr,.09)*1.35;
 if(tile==8.)dye*=1.52;
 diffuseColor.rgb*=dye*(tile==6.?1.34:1.0); }
 `).replace('#include <roughnessmap_fragment>',`
 #include <roughnessmap_fragment>
 #ifndef USE_SKINNING
 if(texId>-.5){
  if(tile==13.||tile==1.){
   float puddle=smoothstep(.29,.72,textureGrad(map,sheetUV,du,dv).r);
   diffuseColor.rgb*=1.-rain*(.12+.15*puddle);
   roughnessFactor-=rain*(.17+.36*puddle);
  }
  float wetWidth=tile==10.?.46:tile==6.?.12:tile==1.?.27:tile==5.?.19:.07;
  roughnessFactor=clamp(roughnessFactor-wetWidth*rain-(tile==10.?.15:0.),.17,.91);
  if(tile==10.){
   float wear42=(1.-smoothstep(2.,12.,vViewPosition.z))*smoothstep(.11,.48,diffuseColor.g);
   roughnessFactor=max(.21,roughnessFactor-.18*wear42);
   diffuseColor.rgb*=vec3(.97,1.,1.06)+wear42*.13;
  }
 }
 #endif
 `).replace('#include <normal_fragment_maps>',`
 if(texId>-.5){ vec3 n=textureGrad(normalMap,sheetUV,du,dv).rgb*2.-1.;
 n.xy*=tile==6.?.34:.58;
 if(tile==2.)n.xy*=.28;normal=normalize(tbn*normalize(n));}
 `).replace('#include <opaque_fragment>',`
 if(texId < -1.5) outgoingLight=diffuseColor.rgb*(.029+grid*(1.67+.79*night));
 if(tile==2.||tile==3.||tile==5.||tile==10.){
 float salt=textureGrad(map,(vec2(1.,1.)+.017+.96*fract(vMapUv*vec2(2.77,.671)))*.25,du,dv).r;
 outgoingLight*=.83+min(.34,salt*1.73);
 }
 #ifndef USE_SKINNING
 if(district>0.5 && anchor.x>490. && texId> -1.5){
  vec3 lane=anchor-vec3(517.,0.,-95.);
  float x=abs(lane.x);
  float awning=1.-smoothstep(.5,3.5,abs(x-4.3));
  float spill=pow(max(0.,cos(2.04*(lane.z-6.52))),2.);
  float bar=1.-smoothstep(.28,1.45,abs(lane.y));
  float gloss=pow(max(0.,cos(lane.x*5.1+.41*sin(lane.z*21.))),5.);
  if(district<1.5){
   float band=smoothstep(1.4,4.,lane.z)*(1.-smoothstep(10.7,13.,lane.z));
   outgoingLight+=grid*vec3(1.,.53,.21)*band*awning*(.21+spill*.33)*(.45+night)*(.6*diffuseColor.rgb+bar*(.095+.13*gloss));
   outgoingLight+=grid*vec3(.063,.028,.012)*diffuseColor.rgb*band;
  }else if(district<2.5){
   outgoingLight+=vec3(.17,.25,.22)*(.18+.52*bar)*diffuseColor.rgb;
   outgoingLight+=vec3(.021,.034,.041)*gloss*bar*rain;
  }
 }
 if(texId> -1.5 && night>.001){
  float hall=step(abs(anchor.x+31.),13.51)*step(abs(anchor.z+106.83),7.12)*step(8.12,anchor.y);
  float hull=step(abs(anchor.x),8.64)*step(abs(anchor.z+6.),4.17)*step(anchor.y,5.3);
  float stage=step(abs(anchor.x-102.),6.)*step(abs(anchor.z+5.),3.1)*step(.12,anchor.y);
  float gallery=step(abs(anchor.x-183.),11.1)*step(abs(anchor.z+73.),5.38)*step(2.32,anchor.y);
  float wash=hall*(.13+.42*exp(-.23*abs(anchor.y-11.)))+hull*(.38+1.48*exp(-abs(anchor.y-1.26)))+.12*gallery;
  outgoingLight+=grid*night*(diffuseColor.rgb+.056)*(vec3(2.47,1.146,.302)*wash+stage*vec3(.24,.397,.425));
 }
 #endif
 if((tile==6.||tile==7.||tile>=14.)&&texId>=0.){
 float rim=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
 outgoingLight+=rim*(.016+.03*rain)*vec3(.68,.81,1.)*smoothstep(.05,.88,normal.y+.33);
 }
 #include <opaque_fragment>`)
 }
 paint=m;textile=m.clone();textile.customProgramCacheKey=()=> 'survivors129'
 textile.onBeforeCompile=shader=>{
 m.onBeforeCompile(shader)
 // Material coordinates must follow the rest pose, even on a translated actor.
 shader.vertexShader=shader.vertexShader.replace('anchor=(modelMatrix*vec4(position,1.)).xyz;','anchor=position;')
 shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>',`
 #include <roughnessmap_fragment>
 if(tile==6.||tile==7.){
 vec2 bead=fract(vMapUv*vec2(75.,58.))-.5;
 vec2 block=floor(vMapUv*vec2(75.,58.));
 float droplet=(1.-smoothstep(.045,.136,length(bead*vec2(1.26,.77))))*step(.86,fract(sin(dot(block,vec2(12.89,45.33)))*4512.42));
 float shoulder=smoothstep(1.17,1.32,anchor.y)*(1.-smoothstep(1.38,1.47,anchor.y));
 float webbing=1.-smoothstep(.006,.033,abs(abs(anchor.x)-.148));
  float bevel=smoothstep(.05,.13,abs(anchor.z));
  float pressure=webbing*bevel*shoulder;
  diffuseColor.rgb*=1.-pressure*.26;
  float slick=rain*(1.-.74*pressure)*(.07+.295*shoulder+.16*step(6.5,tile));
 roughnessFactor=max(.13,roughnessFactor-slick-rain*droplet*.424);
 diffuseColor.rgb*=1.-rain*shoulder*.19;
 diffuseColor.rgb+=vec3(.21,.245,.26)*droplet*rain;
 // A waterline at the cuffs and knees, with a drier strip under the harness.
 float knee27=1.-smoothstep(.025,.148,abs(anchor.y-.50));
 float hem27=1.-smoothstep(.25,.44,anchor.y+.022*sin(anchor.x*63.+anchor.z*38.));
 float wick27=clamp(rain*(.72*knee27+.86*hem27+.15)*(1.-pressure),0.,1.);
 roughnessFactor=max(.18,roughnessFactor-.28*wick27);
 diffuseColor.rgb*=1.-.32*wick27;
 float fold27=sin(137.*anchor.y+anchor.z*41.+sin(anchor.x*47.));
 diffuseColor.rgb*=1.+.086*fold27*(knee27+shoulder);
 // Dry high ridges and damp valleys in the fabric. Fade microdetail at distance.
 float near32=1.-smoothstep(1.6,6.2,length(vViewPosition));
 float creases32=sin(anchor.y*212.+anchor.z*71.+2.1*sin(anchor.x*42.+anchor.y*12.));
 float tension32=smoothstep(.14,.24,abs(anchor.x))*(1.-smoothstep(.07,.23,abs(anchor.y-.99)));
 float gather32=near32*max(knee27,tension32);
 diffuseColor.rgb*=1.+gather32*(.089*creases32-.12);
 roughnessFactor=clamp(roughnessFactor+gather32*(.062*creases32-.077*rain),.22,.91);
 float salt32=(1.-smoothstep(.015,.055,abs(anchor.y-.15+anchor.x*.19+anchor.z*.23)))*near32;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.24,.174,.105),salt32*.29);
 }
 if(tile==7.){
  float grain26=sin(473.*anchor.y+sin(147.*anchor.z))*sin(286.*anchor.x+anchor.y*61.);
  roughnessFactor=clamp(roughnessFactor-.095+grain26*.061,.19,.84);
  float near32=1.-smoothstep(1.6,6.2,length(vViewPosition));
  float seam42=1.-smoothstep(.035,.22,abs(fract(vMapUv.x*2.)-.5));
  diffuseColor.rgb*=1.+near32*(grain26*.063+seam42*.079);
  roughnessFactor=clamp(roughnessFactor-.058*near32*seam42,.2,.9);
 }
 if(tile>=14.){
  float rim26=smoothstep(.055,.082,abs(anchor.x))*(1.-smoothstep(.008,.054,abs(anchor.y-1.533)));
  diffuseColor.rgb*=vec3(1.+rim26*.12,1.-rim26*.044,1.-rim26*.06);
  float zone=1.-smoothstep(.008,.053,abs(anchor.x));
  float lip=1.-smoothstep(.002,.009,abs(anchor.y-1.422-(tile<14.5?.071:.054)));
  float cheek=1.-smoothstep(.008,.033,abs(anchor.y-1.52));
  float eyel=1.-smoothstep(.002,.01,abs(anchor.y-1.545));
  float socket=smoothstep(.007,.023,abs(anchor.x))*(1.-smoothstep(.041,.061,abs(anchor.x)))*eyel;
  float temple22=smoothstep(.052,.075,abs(anchor.x));
  float orbit29=socket*(1.-smoothstep(-.065,-.018,anchor.z));
  diffuseColor.rgb*=1.-.215*socket;
  diffuseColor.rgb*=1.-vec3(.13,.22,.23)*orbit29;
  diffuseColor.rgb+=vec3(.024,.013,.008)*cheek*zone*(1.-orbit29);
  diffuseColor.rgb+=vec3(.032,.007,.003)*temple22;
  diffuseColor.rgb*=1.-.12*smoothstep(1.505,1.524,anchor.y)*socket;
  diffuseColor.rgb+=vec3(.018,.003,.0015)*lip*zone;
  diffuseColor.rgb*=vec3(1.032,.99,.956)-vec3(.13,.165,.18)*socket*zone;
  roughnessFactor=.74-.108*zone-.107*rain-.18*lip*zone-.08*eyel;
  diffuseColor.rgb*=vec3(1.+.16*cheek,1.+.055*cheek,1.+.033*cheek);
  diffuseColor.rgb+=vec3(.035,.014,.008)*cheek*(1.-zone);
  diffuseColor.rgb*=1.-.12*smoothstep(1.556,1.613,anchor.y);
  vec2 pore=floor(vMapUv*512.);
  float grain=fract(sin(dot(pore,vec2(34.117,76.71)))*43576.1);
  vec2 err=vMapUv*67.;
  float micro=sin(err.x*4.+sin(err.y))*sin(err.y*6.+err.x);
  float closeup=1.-smoothstep(1.1,3.75,length(vViewPosition));
  vec2 poreXY=fract(vMapUv*322.)-.5;
  float poreH=(1.-smoothstep(.05,.36,length(poreXY)))*grain*closeup;
  float temple=smoothstep(.024,.068,abs(anchor.x));
  float damp=rain*(.54+.46*temple)+.13*zone;
  diffuseColor.rgb*=1.-.135*poreH;
  diffuseColor.rgb+=vec3(.025,.006,.003)*cheek*(1.-socket);
  roughnessFactor+=.057*micro+.084*poreH-.115*damp;
  float lowerLid=exp(-abs(anchor.y-1.54)*470.)*socket;
  float crease=exp(-abs(abs(anchor.x)-.029+(anchor.y-1.49)*.24)*370.)*cheek;
  diffuseColor.rgb*=1.-.12*crease*closeup;
  diffuseColor.rgb+=vec3(.127,.071,.044)*lowerLid*closeup;
  roughnessFactor=clamp(roughnessFactor-.22*lowerLid-.063*cheek,.19,.93);
  diffuseColor.rgb*=.977+.046*grain+.012*micro;
  float mouth28=lip*(1.-smoothstep(.001,.008,abs(abs(anchor.x)-.019)));
  float chin28=(1.-smoothstep(.006,.031,abs(anchor.y-1.45)))*(1.-smoothstep(.032,.067,abs(anchor.x)));
  float lid28=socket*smoothstep(1.543,1.551,anchor.y);
  diffuseColor.rgb*=1.-(.26*mouth28+.21*chin28+.13*lid28)*closeup;
  float rim18=1.-abs(dot(normalize(vViewPosition),normalize(vNormal)));
  diffuseColor.rgb+=vec3(.059,.016,.008)*rim18*rim18*(cheek+socket*.33)*closeup;
  float damp18=smoothstep(.33,.84,grain)*rain*closeup;
  float browSheen=smoothstep(1.54,1.59,anchor.y)*(1.-smoothstep(1.60,1.65,anchor.y))*(1.-temple*.55);
  roughnessFactor=max(.19,roughnessFactor-.16*damp18-browSheen*(.10+.14*rain+.08*grain));
  diffuseColor.rgb+=vec3(.021,.009,.005)*pow(1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),2.);

  float aof=1.-smoothstep(.013,.034,abs(anchor.y-1.483));
   float beard=smoothstep(.008,.04,abs(anchor.x))*aof*step(14.5,tile);
   diffuseColor.rgb*=1.-beard*grain*.26;
   diffuseColor.rgb+=vec3(.013,.003,.002)*smoothstep(.93,1.,grain);
 }`)
 // Re-dye the blue fabric and brown leather in linear light, preserving their grain.
 shader.fragmentShader=shader.fragmentShader.replace('diffuseColor.rgb*=dye*(tile==6.?1.34:1.0);',`
 if(tile==6.||tile==7.){
 vec2 st=vMapUv;
 float seam=1.-smoothstep(.008,.035,abs(fract(st.y*3.0)-.5));
 vec3 wear=textureGrad(map,(vec2(1.,1.)+.02+fract(st*1.43)*.96)*.25,du,dv).rgb;
 float grain=dot(dye,vec3(.26,.58,.16));
 float dirt=clamp(dot(wear,vec3(2.55,3.45,1.4)),.23,1.31);
 if(tile==6.)dye=vec3(grain*2.63)*mix(.48,1.2,dirt);
 else dye=mix(vec3(grain),dye,.18)*6.8*mix(.61,1.4,dirt);
 float soak=rain*clamp(.35+.65*wear.r*3.1,0.,1.);
 float salt=1.-smoothstep(.16,.93,anchor.y);
 dye=mix(dye,dye*vec3(.53,.45,.39)+vec3(.12,.085,.046),salt*clamp(dirt*.67+rain*.23,0.,1.));
 float shoulderFold=abs(abs(anchor.x)-.142+.011*sin(anchor.y*27.));
 float strapShadow=(1.-smoothstep(.006,.034,shoulderFold))*smoothstep(1.,1.22,anchor.y);
 float seamLift=sin(anchor.y*100.+abs(anchor.x)*13.-anchor.z*32.);
 float sleeveFold=exp(-36.*abs(anchor.y-1.03))*smoothstep(.16,.27,abs(anchor.x));
 float collar28=smoothstep(1.27,1.38,anchor.y+.014*seamLift)*(1.-smoothstep(.115,.24,abs(anchor.x)));
 float tension28=strapShadow*smoothstep(.01,.024,shoulderFold);
 soak=clamp(soak+rain*(collar28*.28+.14*tension28),0.,1.);
 dye*=.985+.04*seam-.31*strapShadow+.12*tension28-.13*collar28+seamLift*(.17*strapShadow+.121*sleeveFold);
 dye+=.029*vec3(.97,.86,.73)*smoothstep(.62,.99,seamLift)*sleeveFold;
 float cuff=sin(anchor.y*102.+sin(st.x*11.)*2.+anchor.z*17.);
 dye*=1.+.078*cuff*grain*3.;
 float crease17=sin(anchor.y*151.+sin(anchor.x*34.+anchor.z*14.)*2.2+anchor.z*7.);
  float elbowMask=smoothstep(.155,.24,abs(anchor.x))*exp(-abs(anchor.y-1.02)*11.);
  float scuff=smoothstep(.65,.91,dirt)*smoothstep(.45,.92,crease17);
  float seam18=sin(dot(anchor.xy,vec2(841.,-416.)))*sin(dot(anchor.yz,vec2(803.,472.)));
  float threads18=1.-smoothstep(.69,2.49,length(vViewPosition));
  dye*=1.+elbowMask*crease17*.19+threads18*seam18*.092;
  dye+=vec3(.074,.069,.049)*scuff*(.4+elbowMask);
  dye*=vec3(1.)-soak*vec3(.31,.27,.22);
 float thread=abs(fract(st.x*2.+.5)-.5);
 float filter42=1.-smoothstep(.18,.7,fwidth(st.y)*54.);
 float tuck=(1.-smoothstep(.002,.011,thread))*mix(.59,step(.41,fract(st.y*54.)),filter42);
 dye+=tuck*.048;
 // Triplanar-scale shading in bind space keeps the weave attached to limbs.
 float twill29=dot(anchor,vec3(638.,465.,-349.));
 float fade29=1.-smoothstep(.55,2.7,fwidth(twill29));
 float fleck29=sin(twill29+crease17)*sin(twill29*.53-cuff);
 float valley29=smoothstep(.17,.43,abs(anchor.y-.925))*(1.-smoothstep(.42,.64,abs(anchor.y-.925)));
 dye*=1.+.085*fleck29*fade29-.09*valley29*max(0.,-crease17);
 dye+=vec3(.033,.028,.023)*smoothstep(.67,.94,crease17)*valley29*(.54+threads18);

 diffuseColor.rgb+=vec3(.084,.057,.034)*pow(max(0.,dirt-.52),4.);
 }
 diffuseColor.rgb*=dye;`.replace('smoothstep(.035,.008,','1.-smoothstep(.008,.035,'))
 .replace('n.xy*=tile==6.?.34:.58;',`
 n.xy*=tile==6.?.51:.64;
 if(tile>=14.){
  vec2 pore=vMapUv*590.;
  n.xy+=vec2(sin(pore.x*3.2+sin(pore.y)),cos(pore.y*2.21+pore.x))*.026;
 }
 if(tile==6.){
 float u=vMapUv.x*6.283185,v=vMapUv.y;
 float f=38.*v+1.9*sin(3.*u+v*6.)+sin(7.*u-11.*v);
 n.y+=sin(f)*.125+.05*sin(f*2.);
 n.x+=.04*cos(f)*sin(u*4.);
 }`)
 }
 textile.roughness=.71;textile.side=T.DoubleSide
}
function addSign(g,map){
 if(!tiles.has(map)){
 const cell=next++,x=cell%8*256,y=Math.floor(cell/8)*48
 signs.image.getContext('2d').drawImage(map.image,x,y,256,48)
 tiles.set(map,[x,y]);signs.needsUpdate=true
 }
 let [x,y]=tiles.get(map),u=g.attributes.uv
 for(let i=0;i<u.count;i++)u.setXY(i,(x+2+u.getX(i)*252)/2048,1-(y+46-u.getY(i)*44)/2048)
}
// 재질의 색과 무늬 번호. 이미 점마다 색이 있는 조각은 그 색을 그대로 쓴다.
const coat=m=>({color:m.color.toArray(),atlas:m.map?slots.findIndex(k=>textures[k]===m.map):m.isMeshBasicMaterial?-2:-1})
// 구역마다 직접 채우는 지형과 건물도 같은 재질 한 장으로 그린다.
export const surface35=()=>paint||new T.MeshStandardMaterial({vertexColors:true})
// 구역마다 직접 채우는 간판도 다른 간판과 같은 밝기로 켜지고 꺼진다.
export const signs35=map=>{const m=new T.MeshStandardMaterial({map,roughness:.74,emissiveMap:map,emissive:0x756951});if(marks)m.onBeforeCompile=marks.onBeforeCompile;return m}
export const slot35=name=>slots.indexOf(name)
export function packScenery(root){
 let bins=[[],[]],remove=[]
 root.updateWorldMatrix(true,true)
 const inv=root.matrixWorld.clone().invert()
 root.traverse(o=>{
 if(!o.isMesh||o.userData.keep)return
 let m=o.material,sign=m.map?.isCanvasTexture&&m.emissiveMap===m.map
 if(sign&&!tiles.has(m.map)&&next>=336)return
 if(m.transparent||m.alphaTest||m.userData.wet||(!sign&&m.map&&!slots.some(k=>textures[k]===m.map)))return
 const part={geo:o.geometry,matrix:new T.Matrix4().multiplyMatrices(inv,o.matrixWorld)}
 if(sign){const g=fuse([part]);addSign(g,m.map);bins[1].push({geo:g})}
 else bins[0].push({...part,...coat(m)})
 remove.push(o)
 })
 remove.forEach(o=>o.removeFromParent())
 bins.forEach((gs,i)=>{
 if(!gs.length)return
 let o=new T.Mesh(fuse(gs),i?marks:paint)
 o.castShadow=!i;o.receiveShadow=true;root.add(o)
 })
}
// Bake each joint's local meshes into skinned vertices once. Facial and hair joints
// keep their own transforms, independent of the body pose and the pack.
export function bindActor(root,jaw){
 const lips=jaw.userData.lips||[]
 let bones=[jaw,...lips,...(jaw.userData.cheeks||[]),...(jaw.userData.forehead||[])],gs=[],remove=[]
 root.updateMatrixWorld(true)
 root.traverse(o=>{
 if(!o.isMesh||o.material.transparent)return
 let m=o.material
 if(m.map&&!slots.some(k=>textures[k]===m.map))return
 let bone=o.parent
 if(!bones.includes(bone))bones.push(bone)
 let b=bones.indexOf(bone),g=fuse([{geo:o.geometry,matrix:o.matrixWorld,...coat(m)}])
 let n=g.attributes.position.count,indices=new Uint16Array(n*4),weights=new Uint8Array(n*4)
 let p=g.attributes.position,joint=bone.userData.bend
 const pivotY=joint?.y??joint?.target.matrixWorld.elements[13]
 if(joint&&!bones.includes(joint.target))bones.push(joint.target)
 const mid=joint?.mid,shoulder=joint?.shoulder
 if(mid&&!bones.includes(mid))bones.push(mid)
 if(shoulder&&!bones.includes(shoulder))bones.push(shoulder)
 const midIndex=bones.indexOf(mid),shoulderIndex=bones.indexOf(shoulder)
 const digits=joint?.digits,inv=digits&&bone.matrixWorld.clone().invert(),local=new T.Vector3()
 if(digits)bones.push(...digits)
 const bend=joint?bones.indexOf(joint.target):0,digitIndex=digits?.map(d=>bones.indexOf(d))
 for(let i=0;i<n;i++){
 indices[4*i]=b;weights[4*i]=255
 if(joint){
 let w=Math.round(255*(1-T.MathUtils.smoothstep(p.getY(i),pivotY-(joint.soft||.076),pivotY+(joint.soft||.076))))
 indices[4*i+1]=bend;weights[4*i+1]=w;weights[4*i]=255-w
  if(mid){
   const k=4*i
   // Split an equal number of bytes from either end to keep a sum of 255.
   const share=Math.round(.78*Math.min(w,255-w))
   weights[k]-=share;weights[k+1]-=share
   indices[k+2]=midIndex;weights[k+2]=2*share
   const tuck=(1-T.MathUtils.smoothstep(.135,.232,Math.abs(p.getX(i))))*T.MathUtils.smoothstep(1.226,1.352,p.getY(i))
   const clavicle=Math.round(weights[k]*tuck*.89)
   indices[k+3]=shoulderIndex;weights[k+3]=clavicle;weights[k]-=clavicle
  }
  if(digits){
   local.fromBufferAttribute(p,i).applyMatrix4(inv)
   const d=T.MathUtils.clamp(Math.floor(local.z/.019+2),0,3)
   const curl=Math.round(w*T.MathUtils.smoothstep(-local.y,.114,.147))
   indices[4*i+2]=digitIndex[d];weights[4*i+2]=curl;weights[4*i+1]-=curl
  }
 }
 if((m.map===textures.face||m.map===textures.male)&&p.getZ(i)<-.04){
 const chin=m.map===textures.face?.071:.054
 let f=1-T.MathUtils.smoothstep(p.getY(i),1.422+chin-.009,1.422+chin+.003)
 const x=p.getX(i),y=p.getY(i)-1.422-chin
 let corner=lips.length?Math.round(208*Math.exp(-(((Math.abs(x)-.019)/.012)**2+(y/.009)**2))):0
 let w=Math.round(f*(255-corner))
 indices[4*i+1]=0;weights[4*i+1]=w;weights[4*i]=255-w-corner
 if(corner){indices[4*i+2]=x<0?1:2;weights[4*i+2]=corner}
 // Move the skin under the brows too. Normalise after the jaw and lip weights.
 if(jaw.userData.cheeks&&y>.003){
  const upper=y>.055,dx=(Math.abs(x)-(upper?.028:.041))/(upper?.024:.026)
  const dy=(y-(upper?.073:.032))/(upper?.017:.022)
  const lift=Math.round(weights[4*i]*.91*Math.exp(-dx*dx-dy*dy))
  indices[4*i+3]=(upper?5:3)+(x<0?0:1);weights[4*i+3]=lift;weights[4*i]-=lift
 }
 }
 }
 g.setAttribute('skinIndex',new T.BufferAttribute(indices,4))
 g.setAttribute('skinWeight',new T.BufferAttribute(weights,4,true))
 gs.push(g);remove.push(o)
 })
 remove.forEach(o=>o.removeFromParent())
 let skin=new T.SkinnedMesh(mergeGeometries(gs),textile)
 // 그리는 순서를 정할 때 모든 점을 뼈에 맞춰 보지 않도록 몸 크기를 미리 알려 준다.
 // 손을 뻗거나 넘어져도 남는 여유를 둔다. 화면과 그림자 영역 밖의 뼈대는 그리지 않는다.
 skin.boundingSphere=new T.Sphere(new T.Vector3(0,.95,0),2.4)
 root.add(skin);skin.bind(new T.Skeleton(bones));skin.castShadow=true;skin.receiveShadow=true
 return skin
}
export function farModel(chunk){
 let group=new T.Group(),parts=[]
 chunk.updateWorldMatrix(true,true)
 for(let o of chunk.children){
 if(!o.isMesh||o.material.transparent||o.material===marks||o.material.alphaTest)continue
 let g=o.geometry,p=g.attributes.position,col=g.attributes.color,a=[],c=[]
 if(!g.userData.fused)continue
 const index=g.index.array
 for(let n=0;n<index.length;n+=3){
 const i=index[n],i1=index[n+1],i2=index[n+2]
 let x=p.getX(i),y=p.getY(i),z=p.getZ(i)
 let ux=p.getX(i1)-x,uy=p.getY(i1)-y,uz=p.getZ(i1)-z,vx=p.getX(i2)-x,vy=p.getY(i2)-y,vz=p.getZ(i2)-z
 if((uy*vz-uz*vy)**2+(uz*vx-ux*vz)**2+(ux*vy-uy*vx)**2<.015)continue
 let scale=g.attributes.atlasIndex?.getX(i)>=0?.35:.86
 for(const j of [i,i1,i2]){
 a.push(p.getX(j),p.getY(j),p.getZ(j))
 if(col)c.push(col.getX(j)*scale,col.getY(j)*scale,col.getZ(j)*scale)
 else c.push(.12,.12,.11)
 }
 }
 if(!a.length)continue
 let geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(a,3));geo.setAttribute('color',new T.Float32BufferAttribute(c,3));parts.push(geo)
 }
 if(parts.length)group.add(new T.Mesh(mergeGeometries(parts),new T.MeshBasicMaterial({vertexColors:true})))
 group.position.copy(chunk.position)
 return group
}
