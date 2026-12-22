import {T,mesh} from './art.js'

// The basins share one material. Project a blurred reflection onto each pane
// from the eye and the nearest unobstructed moving figure, without a mirror pass.
export function tanks32(g){
 const u={seconds:{value:0},figure:{value:new T.Vector3()},motor:{value:0}}
 const glass=new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:u,
  vertexShader:`varying vec3 world;
   void main(){vec4 a=modelMatrix*vec4(position,1.);world=a.xyz;gl_Position=projectionMatrix*viewMatrix*a;}`,
  fragmentShader:`uniform float seconds,motor;
   uniform vec3 figure;
   varying vec3 world;
   void main(){
    vec3 ray=world-cameraPosition;
    vec3 reflected=world+ray*(abs(figure.x-world.x)/max(.12,abs(ray.x)));
    float ripple=sin(world.z*12.+seconds*1.6)*sin(world.y*52.+seconds*3.);
    vec2 p=vec2(reflected.z-figure.z+ripple*.034,reflected.y);
    float head=1.-smoothstep(.09,.21,length(p-vec2(.06,1.58)));
    float jacket=1.-smoothstep(.29,.42,length(vec2(p.x,(p.y-1.)*.77)));
    float arm=1.-smoothstep(.068,.134,length(vec2(p.x-.32-.18*sin(seconds*4.),(p.y-1.19)*.48)));
    float silhouette=figure.y*max(head,max(jacket,arm));
    float streak=pow(.5+.5*sin(world.z*7.+ripple*.32),14.);
    float bubbles=step(.94,sin(37.*world.z+sin(seconds)))*smoothstep(.81,1.,sin(47.*world.y-seconds*8.));
    vec3 value=mix(vec3(.015,.13,.135),vec3(.22,.73,.72),smoothstep(.5,1.1,world.y));
    value+=vec3(streak*.18+ripple*.032+bubbles*(.21+.61*motor));
    gl_FragColor=vec4(mix(value,vec3(.014,.04,.044),silhouette),.36+.21*streak+.36*silhouette);
    #include <colorspace_fragment>
   }`
 })
 for(const sign of [-1,1]){
  const len=(sign<0?4:5)*2.96
  const pane=mesh(g,new T.PlaneGeometry(len-.12,.59),glass,sign*2.748,.778,-11.77-len/2)
  pane.rotation.y=-sign*Math.PI/2
 }
 return (d,t,low,reduced,pumping)=>{
  u.seconds.value=reduced?0:t
  u.motor.value=pumping?1:0
  const f=u.figure.value
  f.y=0
  if(low||d.seat>=0||Math.abs(d.x+56)>4||d.z> -7)return
  let distance=10
  for(const e of d.foes){
   if(e.down||Math.abs(e.x+56)>2.7||e.z> -11||e.z< -26.8)continue
   if(d.rain26?.closed&&(e.z+15)*(d.z+15)<0)continue
   const dz=Math.abs(e.z-d.z)
   if(dz<distance){distance=dz;f.set(e.x,1-T.MathUtils.smoothstep(dz,6,10),e.z+g.position.z)}
  }
 }
}
