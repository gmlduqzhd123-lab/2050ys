import {T,V,skySea,loadTextures,group,pi} from './art.js'
import {actor} from './actors.js'
import {world} from './world.js'
import {approach,sites,targets,center,dist,clamp,delta,angle,sight} from './rules.js'
export async function init(canvas,high,onLoad){
 const renderer=new T.WebGLRenderer({canvas,antialias:high,powerPreference:'high-performance',preserveDrawingBuffer:false})
 renderer.shadowMap.enabled=high;renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18
 await loadTextures(high,onLoad)
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(52,1,.045,570),sky=skySea(scene,high),chunks=world(scene)
 const hero=actor('hero'),friends={},foes=[]
 scene.add(hero.rig)
 for(let k of 'BDE'){let a=actor(k);friends[k]=a;scene.add(a.rig)}
 let source=actor('dead')
 for(let i=0;i<6;i++){
 let a=i===0?source:actor('dead')
 foes.push(a);scene.add(a.rig)
 }
 let spot=new T.SpotLight(0xffeacd,38,17,.46,.7,1.35)
 scene.add(spot,spot.target)
 let soft=new T.PointLight(0xffcda1,8,7,1.7);scene.add(soft)
 let detail=high?1:.81
 function resize(){
 let w=innerWidth,h=innerHeight;cam.aspect=w/h;cam.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,(high?1920:1280)/Math.max(w,h))*detail)
 renderer.setSize(w,h,false)
 }
 resize();window.addEventListener('resize',resize)
 let tick=0,step=0,low=0,fov=52,run=0,follow=1.66,lastArea='',lastFrame=0,slow=0,fast=0
 let titleTime=0
 function draw(s,ui,dt,speed){
 let title=ui.mode==='home',ending=ui.mode==='end',talk=ui.mode==='talk'
 let freeze=['pause','help','credits','settings','mapPause','ask'].includes(ui.mode)
 let t=title?titleTime:tick
 if(!freeze){tick+=dt;titleTime+=dt}
 if(!freeze&&!title&&dt>0){
 slow=dt>(high?.034:.05)?slow+dt:Math.max(0,slow-dt)
 fast=dt<.023?fast+dt:0
 if(slow>3&&detail>.61){detail-=.12;slow=0;resize()}
 if(fast>10&&detail<(high?.98:.8)){detail+=.1;fast=0;resize()}
 }
 let dam=(a,b,c=8)=>T.MathUtils.damp(a,b,c,dt)
 low=dam(low,s.crouch?1:0,13);run=dam(run,clamp((speed-2.3)/2,0,1));step+=freeze?0:dt*speed*(speed>3?2.62:3.41)
 let hands=ui.photo||ui.mode==='act'||talk?1:0
 hero.rig.position.set(s.x,s.y+.014,s.z);hero.rig.rotation.y=-s.facing
 hero.pose(t,step,speed,low,delta(s.facing,s.yaw),hands)
 hero.rig.visible=true
 let h=s.y+1.59-.34*low
 const yaw=s.yaw,pitch=s.pitch
 let a=Math.sin(yaw),c=Math.cos(yaw)
 let dest=1.66+run*.29-low*.23-(ui.photo?.33:0),side=Math.min(.52,cam.aspect*.3*dest)
 let first=new V(s.x,h,s.z),right=new V(c,0,a),forward=new V(a*Math.cos(pitch),Math.sin(pitch),-c*Math.cos(pitch))
 let pivot=first.clone().addScaledVector(right,side),pos=pivot.clone().addScaledVector(forward,-dest)
 for(let k=0;k<10;k++){
 let groundOffset=pos.y-s.y
 if(sight(s,pos,h-s.y,0,.16)&&groundOffset>.24)break
 dest*=.78;side*=.83
 pos=first.clone().addScaledVector(right,side).addScaledVector(forward,-dest)
 }
 follow=Math.min(dest,dam(follow,dest,10));if(follow<.57)hero.rig.visible=false
 cam.position.copy(first).addScaledVector(right,side).addScaledVector(forward,-follow)
 if(!ui.reduced)cam.position.y+=Math.sin(step*2)*.012*Math.min(1,speed*.5)
 cam.rotation.set(pitch,-yaw,0,'YXZ')
 fov=dam(fov,52+run*4-(ui.photo?6:0),12)
 if(title){
 const extra=ui.reduced?0:Math.sin(t*.087)*.039
 hero.rig.position.set(22.76,.023,cam.aspect>1?1.22:.77);hero.rig.rotation.y=-1.674
 hero.pose(t,0,0,0,.14*Math.sin(t*.66))
 cam.position.set(21,1.68,.43+extra)
 cam.lookAt(61,3.35,.14+extra*4)
 fov=48
 }
 if(ending&&s.finish==='escape'){
 cam.position.set(228.3,3.77,9.11);cam.lookAt(238,1.56,22.51);hero.rig.visible=false
 }
 let anchor=s.team.at(-1)
 for(let k of 'BDE'){
 let a=friends[k],o=targets[k],index=s.team.slice().reverse().indexOf(k)
 a.rig.visible=!title&&(!ending||s.finish!=='escape')
 if(index<0){
 a.rig.position.set(o.x+1.27,o.y,o.z+.1)
 if(dist(a.rig.position,s)>43)a.rig.visible=false
 a.rig.rotation.y=-angle(s.x-a.rig.position.x,s.z-a.rig.position.z);a.pose(t,k.charCodeAt(0),0,0,.1)
 }else{
 let goal=s.trail[Math.min(s.trail.length-1,(index+1)*11-1)]||{x:s.x+1.3,y:s.y,z:s.z+.8}
 let distNow=dist(goal,a.rig.position)
 if(talk&&k===anchor){
 let x=targets[k].x,z=targets[k].z+.77
 hero.rig.position.set(x-.63,s.y,z);a.rig.position.set(x+.63,s.y,z)
 a.rig.rotation.y=1.79
 hero.rig.rotation.y=-1.83
 cam.position.set(x+.07,s.y+1.58,z+1.85)
 cam.lookAt(x,s.y+1.36,z)
 fov=42
 }else if(!freeze){
 let jump=distNow>8
 if(distNow>.09){
 let ratio=jump?1:Math.min(1,dt*(speed+1.9)/distNow)
 a.rig.rotation.y=-angle(goal.x-a.rig.position.x,goal.z-a.rig.position.z)
 a.rig.position.lerp(new V(goal.x,goal.y+.02,goal.z),ratio)
 }}
 if(!talk&&dist(a.rig.position,cam.position)<.77)a.rig.visible=false
 a.pose(t,step+index,distNow>.18&&!talk?Math.max(speed,1):0,low,0)
 }}
 let nearby=s.enemies.filter(e=>dist(e,s)<(high?52:41)).sort((a,b)=>dist(a,s)-dist(b,s))
 foes.forEach((o,i)=>{
 let e=nearby[i];o.rig.visible=!!e&&!title&&!(ending&&s.finish==='escape')
 if(title&&i<2){o.rig.visible=true;o.rig.position.set(35+i*3.7,0,-.81+i*2.03);o.rig.rotation.y=pi/2;o.pose(t,t*1.7+i,.2,0,0);return}
 if(!o.rig.visible)return
 o.rig.position.set(e.x,e.y+.02,e.z);o.rig.rotation.y=-e.face
 o.pose(t+e.id.charCodeAt(1),e.local,e.ai==='chase'?3.5:e.suspicion?.2:.89,0,0,e.reach>0?1:.15)
 })
 cam.fov=fov+(cam.aspect<1?12:0);cam.updateProjectionMatrix();cam.updateMatrixWorld()
 spot.visible=!title&&s.lamp;spot.position.copy(first);spot.target.position.copy(first).addScaledVector(forward,8)
 soft.position.set(cam.position.x-1,cam.position.y+.4,cam.position.z+.4)
 sky(cam,t);chunks(s,cam,high)
 renderer.render(scene,cam)
 }
 function project(x,y,z){
 let p=new V(x,y,z).project(cam)
 return {left:(p.x+1)*50,top:(1-p.y)*50,inside:p.z<1&&p.z>0&&Math.abs(p.x)<.95&&Math.abs(p.y)<.9}
 }
 return {draw,project,renderer,cam,scene}
}

