import {lightCycle} from './evening.js'
import {T,box,group,batch,mesh,shadow,flare,cyl,pi} from './art.js'
import {surface,dist} from './rules.js'
import {signal,delay} from './listening.js'

// Two recent sole positions feed the pavement material. No render target or
// draw per drop, and gameplay / save data never depend on the effect.
export const soleL={value:new T.Vector4(0,0,-90,0)},soleR={value:soleL.value.clone()}
export function contactEffects(scene){
 const tape=group(scene),shell=group(tape)
 box(shell,0x24282c,0,.041,0,.147,.08,.233,.015)
 box(shell,0x8b8071,0,.082,0,.139,.012,.202,.005)
 for(let i=0;i<9;i++)box(shell,0x1e2729,0,.091,-.072+i*.012,.104,.005,.006)
 for(let j=-1;j<=1;j++)box(shell,j===0?0xaf4526:0x495154,j*.035,.089,.065,.029,.009,.028,.003)
 cyl(shell,0x545959,.05,.067,-.134,.012,.012,.047,8).rotation.x=pi/2
 batch(shell);shadow(tape,0,.003,0,.43,.52)
 let lamp=new T.MeshBasicMaterial({color:0xffb249})
 box(tape,lamp,-.052,.094,.024,.018,.007,.012)
 let led=flare(tape,-.052,.104,.024,.48)
 const ring=mesh(tape,new T.RingGeometry(.971,1,48),new T.MeshBasicMaterial({
  color:0x8ad4cf,transparent:true,depthWrite:false,side:T.DoubleSide
 }),0,.012,0)
 ring.rotation.x=-pi/2
 let prev=null,left=true
 return {step(s,reduced){
  if(reduced||s.room||s.hop||(s.weather!=='rain'&&s.weather!=='storm'))return
  left=!left
  let r=left?-.105:.105
  let x=s.x+r*Math.cos(s.facing)+.13*Math.sin(s.facing)
  let z=s.z+r*Math.sin(s.facing)-.13*Math.cos(s.facing)
  const h=surface(x,z)
  if(h)(left?soleL:soleR).value.set(x,z,lightCycle.sim.value,s.facing)
 },update(s,title,reduced){
  if(prev!==s||title||s.room||reduced){
   soleL.value.z=soleR.value.z=-90;prev=s
  }
  const r=s.recorder
  tape.visible=!!r&&!title&&!s.room&&dist(r,s)<27&&s.tick-r.at<300
  if(!tape.visible)return
  let u=s.tick-r.at
  tape.position.set(r.x,r.y+.014,r.z);tape.rotation.y=.39
  const active=signal(s).state==='playing'
  lamp.color.set(active?0x91efea:0xffae48);led.material.color.copy(lamp.color)
  led.material.opacity=reduced?.58:active?.24+.69*Math.exp(-((u-delay)%30)*.19):.27+.2*Math.sin(u*.19)
  led.scale.setScalar(active?.35:.17)
  let fraction=(u%30)/30
  ring.visible=active&&!reduced
  ring.scale.setScalar(.18+fraction*.92)
  ring.material.opacity=.26*(1-fraction)
 }}
}
