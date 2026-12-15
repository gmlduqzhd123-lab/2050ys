import {homeOf,remaining} from './journey.js'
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
 const hero=actor('hero',high),friends={},foes=[]
 scene.add(hero.rig)
 for(let k of 'BDE'){let a=actor(k,high);friends[k]=a;scene.add(a.rig)}
 let source=actor('dead',high)
 for(let i=0;i<6;i++){
 let a=i===0?source:actor('dead',high)
 foes.push(a);scene.add(a.rig)
 }
 let spot=new T.SpotLight(0xffeacd,38,17,.46,.7,1.35)
 scene.add(spot,spot.target)
 let soft=new T.PointLight(0xffd2aa,5.5,7,1.75),rim=new T.PointLight(0x8dbbcc,4.4,4,1.85);scene.add(soft,rim)
 let lantern=new T.PointLight(0xffac49,0,6,1.65);scene.add(lantern)
 spot.penumbra=.65
 let detail=high?1:.81
 function resize(){
 let w=innerWidth,h=innerHeight;cam.aspect=w/h;cam.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.65,(high?1920:1280)/Math.max(w,h))*detail)
 renderer.setSize(w,h,false)
 }
 resize();window.addEventListener('resize',resize)
 let tick=0,step=0,low=0,fov=52,run=0,follow=1.66,lastArea='',lastFrame=0,slow=0,fast=0
 let titleTime=0,focus=0
 function draw(s,ui,dt,speed){
 let title=ui.mode==='home',ending=ui.mode==='end',talk=ui.mode==='talk'
 let freeze=['pause','help','credits','settings','mapPause','ask'].includes(ui.mode)
 let t=title?titleTime:tick
 if(!freeze){tick+=dt;titleTime+=dt}
 if(!freeze&&!title&&dt>0){
 slow=dt>(high?.034:.05)?slow+dt:Math.max(0,slow-dt)
 fast=dt<.023?fast+dt:0
 if(slow>3&&detail>(high?.74:.68)){detail-=.12;slow=0;resize()}
 if(fast>10&&detail<(high?.98:.8)){detail+=.1;fast=0;resize()}
 }
 let dam=(a,b,c=8)=>T.MathUtils.damp(a,b,c,dt)
 low=dam(low,s.crouch?1:0,13);run=dam(run,clamp((speed-2.3)/2,0,1));step+=freeze?0:dt*speed*(speed>3?2.48:3.53)
 let hands=ui.photo||ui.mode==='act'||talk?1:0
 let posX=s.room?517+s.room.x:s.x,posZ=s.room?-95+s.room.z:s.z,jump=(s.hop||0)/19,arc=1.22*Math.sin(pi*jump)
 posX+=(s.vaultX||0)*jump;posZ+=(s.vaultZ||0)*jump
 hero.rig.position.set(posX,s.y*(s.room?0:1)+.014+arc,posZ);hero.rig.rotation.y=-s.facing
 hero.pose(t,step,speed,low,delta(s.facing,s.yaw),hands)
 hero.rig.visible=!s.hide
 let h=(s.room?0:s.y)+1.58-.34*low+arc*.63
 const yaw=s.yaw,pitch=s.pitch
 let a=Math.sin(yaw),c=Math.cos(yaw)
 let dest=1.88+run*.38-low*.23-(ui.photo?.42:0),side=Math.min(.57,cam.aspect*.3*dest)
 let first=new V(posX,h,posZ),right=new V(c,0,a),forward=new V(a*Math.cos(pitch),Math.sin(pitch),-c*Math.cos(pitch))
 let pivot=first.clone().addScaledVector(right,side),pos=pivot.clone().addScaledVector(forward,-dest)
 for(let k=0;k<10;k++){
 let groundOffset=pos.y-s.y
 if(s.room?(s.room.trip>=0||Math.abs(pos.x-517)<4.59&&Math.abs(pos.z+95)<4.56):sight(s,pos,h-s.y,0,.16)&&groundOffset>.24)break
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
 focus=dam(focus,ui.focus==='album'?1:ui.focus==='settings'?-.65:ui.focus==='chapters'?.48:0,2.5)
 hero.rig.position.set(22.88,.023,cam.aspect>1?1.25:.77);hero.rig.rotation.y=-1.67
 hero.pose(t,0,0,0,.14*Math.sin(t*.66))
 cam.position.set(21,1.67,.43+extra+(ui.reduced?0:focus*.16))
 cam.lookAt(61,3.35,.14+extra*4)
 fov=48
 }
 if(ending&&s.finish==='escape'){
 cam.position.set(251.5+Math.sin(t*.17),4.26,9.81);cam.lookAt(246.7,1.62,23.91);hero.rig.visible=false
 }
 let anchor=s.team.at(-1)
 for(let k of 'BDE'){
 let a=friends[homeOf(s,k)],o=targets[k],index=s.team.slice().reverse().indexOf(k)
 a.lod(index<0?dist(s,o):talk||high||index===0?0:12,high);a.rig.visible=!title&&!s.room&&(!ending||s.finish!=='escape')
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
 cam.position.set(x+.07+Math.sin(t*.53)*.064,s.y+1.58,z+1.84)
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
 if(talk&&k!==anchor)a.rig.visible=false
 a.pose(t,step+index,distNow>.18&&!talk?Math.max(speed,1):0,low,talk?Math.sin(t*2.4)*.15:0,talk?.46+.22*Math.sin(t*4):0)
 }}
 let nearby=s.enemies.filter(e=>dist(e,s)<(high?52:41)).sort((a,b)=>dist(a,s)-dist(b,s))
 foes.forEach((o,i)=>{
 let e=nearby[i];o.rig.visible=!!e&&!talk&&!s.room&&!title&&!(ending&&s.finish==='escape')
 if(title&&i<2){o.rig.visible=true;o.lod(high?10:12,high);o.rig.position.set(33+i*4.4+Math.sin(t*.24+i)*1.7,0,-.81+i*2.03);o.rig.rotation.y=pi/2;o.pose(t,t*1.7+i,.2,0,0);return}
 if(!o.rig.visible)return
 o.lod(dist(s,e),high);o.rig.scale.setScalar([1,.94,1.07,.97,1.02,.92][e.kind||0]);o.rig.position.set(e.x,e.y+.02-(!e.awake&&e.kind===3?.97:0),e.z);o.rig.rotation.y=-e.face
 o.pose(t+e.id.charCodeAt(1),e.local,e.ai==='chase'?3.5:e.kind===4&&!e.awake?0:e.suspicion?.2:.89,e.kind===4&&!e.awake?1:0,0,e.reach>0?1:.15)
 })
 cam.fov=fov+(cam.aspect<1?12:0);cam.updateProjectionMatrix();cam.updateMatrixWorld()
 spot.visible=!title&&s.lamp;spot.position.copy(first);spot.target.position.copy(first).addScaledVector(forward,8)
 soft.position.set(cam.position.x-1,cam.position.y+.4,cam.position.z+.4)
 rim.position.copy(hero.rig.position).addScaledVector(right,1.55).addScaledVector(forward,.56);rim.position.y+=2.15
 const search=targets[s.area]
 lantern.intensity=0
 if(!s.room&&!title&&search&&'ADF'.includes(s.area)){
 lantern.position.set(search.x,search.y+1.86,search.z-.89)
 lantern.intensity=7+.58*Math.sin(t*4.1)
 }
 let brightness=s.room?.96:title?1.21:s.weather==='storm'?1.02:1.29
 renderer.toneMappingExposure=dam(renderer.toneMappingExposure,brightness,2)
 sky(cam,t,s,title,s.room?.trip<0);chunks(s,cam,high,t,title,talk)
 document.body.classList.toggle('raining',!s.room&&(s.weather==='rain'||s.weather==='storm'))
 renderer.render(scene,cam)
 }
 function project(x,y,z){
 let p=new V(x,y,z).project(cam)
 return {left:(p.x+1)*50,top:(1-p.y)*50,inside:p.z<1&&p.z>0&&Math.abs(p.x)<.95&&Math.abs(p.y)<.9}
 }
 return {draw,project,renderer,cam,scene}
}

