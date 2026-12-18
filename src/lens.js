import {lightCycle} from './evening.js'
import * as T from 'three'

// One full-screen triangle. The scene is kept linear until the final display pass.
// Sample opposing depth pairs to avoid darkening flat ground at grazing angles.
export function makeLens(renderer,high,scene,cam){
 const available=high&&renderer.extensions.has('EXT_color_buffer_float')
 const size=new T.Vector2(),pass=new T.Scene(),flatCam=new T.Camera()
 let target,uniforms,off=false
 function create(){
 target=new T.WebGLRenderTarget(size.x,size.y,{
 type:T.HalfFloatType,depthTexture:new T.DepthTexture(size.x,size.y,T.UnsignedIntType),
 minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:true
 })
 uniforms={scope:{value:0},moment:{value:0},haze:lightCycle.wet,solar:{value:new T.Vector3()},rgb:{value:target.texture},depths:{value:target.depthTexture},pixel:{value:new T.Vector2()},rangeZ:{value:new T.Vector2(cam.near,cam.far)},tint:{value:0},focusAt:{value:0}}
 let geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))
 let material=new T.ShaderMaterial({
 uniforms,depthTest:false,depthWrite:false,
 vertexShader:`varying vec2 sourceUV;
 void main(){sourceUV=.5*position.xy+.5;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`
 varying vec2 sourceUV;uniform float scope,moment;uniform float haze;uniform vec3 solar;uniform sampler2D rgb,depths;uniform vec2 pixel,rangeZ;uniform float tint,focusAt;
 float depth(vec2 tc){
 float z=texture2D(depths,tc).r;
 return (rangeZ.x*rangeZ.y)/(rangeZ.y-z*(rangeZ.y-rangeZ.x));
 }
 float bowl(vec2 tc,vec2 shift,float z,float scale){
 float a=(z-depth(tc+shift))/scale,b=(z-depth(tc-shift))/scale;
 float wall=max(a,b),floorZ=min(a,b);
 return smoothstep(.016,.38,wall+min(0.,floorZ))*(1.-smoothstep(.56,1.7,wall));
 }
 float luma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
 vec3 tap(vec2 p){return texture2D(rgb,p).rgb;}
 void main(){
 vec2 lens=sourceUV-.5;
 float radius=dot(lens,lens);
 vec2 st=.5+lens*(1.+scope*(radius*.30-.095));
 vec3 c=tap(st);
 float z=depth(st);
 vec3 a=tap(st+pixel*vec2(1.,0.)),b=tap(st-pixel*vec2(1.,0.));
 vec3 d=tap(st+pixel*vec2(0.,1.)),e=tap(st-pixel*vec2(0.,1.));
 vec3 mean=(a+b+d+e)*.25;
 float contrast=abs(luma(a-b))+abs(luma(d-e));
 c=mix(c,mean,.32*smoothstep(.08,.4,contrast));
 float occ=0.;
 if(z<28.){
 float r=clamp(46./max(.4,z),3.,26.);
 vec2 stepP=pixel*r;
 float scale=.145+.014*z;
 occ=bowl(st,stepP*vec2(.32,0.),z,scale*.45)
 +bowl(st,stepP*vec2(0.,.32),z,scale*.45)
 +bowl(st,stepP*vec2(.45,.45),z,scale*.74)
 +bowl(st,stepP*vec2(.45,-.45),z,scale*.74)
 +bowl(st,stepP*vec2(1.,.27),z,scale)
 +bowl(st,stepP*vec2(-.27,1.),z,scale);
 c*=1.-min(.41,occ*.099)*(1.-smoothstep(17.,28.,z));
 }
 vec3 glow=vec3(0.),soft=vec3(0.);float w=0.;
 for(int i=0;i<10;i++){
 float j=float(i),r=2.1+j*1.38;
 vec2 dir=vec2(cos(j*2.39996),sin(j*2.39996));
 vec3 q=tap(st+dir*pixel*r);
 glow+=min(vec3(3.7),max(q-vec3(.59),vec3(0.)))*(.015-.00084*j);
 if(focusAt>.01&&z>focusAt+.7){
 vec2 coord=st+dir*pixel*(.17*r+.48);
 float k=smoothstep(focusAt+.33,focusAt+1.,depth(coord));
 soft+=tap(coord)*k;w+=k;
 }
 }
 if(w>0.)c=mix(c,soft/w,.78*smoothstep(focusAt+1.,focusAt+6.,z));
 // March toward the projected sun through the depth buffer. Opaque
 // silhouettes break up the shafts; no full-screen bloom across foregrounds.
 if(solar.z>0.001&&z>2.2){
  vec2 ray=(solar.xy-st)*.055;
  vec2 uv=st;
  float lit=0.;
  for(int i=0;i<9;i++){
   uv+=ray;
   lit+=(1.-float(i)*.074)*smoothstep(15.,102.,depth(uv));
  }
  float mist=solar.z*lit*.009*exp(-length(ray)*48.)*smoothstep(2.,17.,z);
  c+=vec3(1.,.69,.393)*mist*(.64+haze*.77);
 }
 c+=glow*vec3(1.,.926,.82);
 // Restrict the camera veil to dark corners. Hold a readable exit in the midtones.
 if(scope>.0){
  float torch=1.-smoothstep(.12,.46,length(lens*vec2(1.32,1.)));
  c*=1.+scope*tint*(torch*.39-.27);
  float spill22=smoothstep(.55,1.6,luma(c))*(1.-smoothstep(1.8,4.2,z));
  c*=1.-.22*spill22*scope;
  c+=vec3(.006,.009,.011)*scope*torch*haze*smoothstep(.9,8.,z);
 }
 c=mix(vec3(luma(c)),c,1.07);
 c*=mix(vec3(.933,1.009,1.072),vec3(1.068,1.,.936),smoothstep(.018,.385,luma(c)));
 c+=vec3(.001,.002,.0034)*(1.+tint);
 if(scope>0.){
  vec2 fringe=pixel*lens*radius*5.;
  c.r=mix(c.r,tap(st+fringe).r,.29*scope);
  c.b=mix(c.b,tap(st-fringe).b,.27*scope);
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy+floor(moment*24.),vec2(.06711,.005837))))-.5;
  c*=1.-scope*(.20*smoothstep(.05,.28,radius)+.66*smoothstep(.32,.48,radius));
  c+=grain*scope*(.002+.026*min(.4,luma(c)));
 }
 gl_FragColor=vec4(max(c,vec3(0.)),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})
 let plane=new T.Mesh(geometry,material);plane.frustumCulled=false;pass.add(plane)
 }
 return (level,focus=0,enabled=true,scope=0,moment=0)=>{
 cam.userData.warp=available&&!off&&enabled?scope:0
 if(!available||off||!enabled){renderer.render(scene,cam);return}
 renderer.getDrawingBufferSize(size)
 if(!target)create()
 target.setSize(size.x,size.y)
 uniforms.pixel.value.set(1/size.x,1/size.y)
 let sun=uniforms.solar.value.set(.94,.139-.201*level,.34).normalize()
 const visible=cam.getWorldDirection(new T.Vector3()).dot(sun)
 sun.multiplyScalar(80).add(cam.position).project(cam)
 sun.set(.5+sun.x*.5,.5+sun.y*.5,visible>.44?(1-level)*Math.min(1,(visible-.44)*4):0)
 uniforms.scope.value=scope;uniforms.moment.value=moment
 uniforms.tint.value=level;uniforms.focusAt.value=focus
 const check=!target.userDataOK
 renderer.setRenderTarget(target)
 if(check){
 let gl=renderer.getContext()
 if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){
 renderer.setRenderTarget(null);target.dispose();off=true;renderer.render(scene,cam);return
 }
 target.userDataOK=true
 }
 renderer.render(scene,cam)
 const {triangles,calls}=renderer.info.render
 renderer.setRenderTarget(null);renderer.render(pass,flatCam)
 renderer.info.render.triangles+=triangles;renderer.info.render.calls+=calls
 }
}
