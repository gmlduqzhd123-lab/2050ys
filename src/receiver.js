import {canLight,panelBox} from './tide.js'
import {group,box,beam,cyl,batch,T,shadow,label,mesh,pi} from './art.js'
import {channel} from './rescue.js'
export function receiver(scene){
 const panel=group(scene,panelBox.x,.01,panelBox.z)
 box(panel,0x3b4443,0,.76,0,.61,1.47,.49,.037)
 box(panel,'lit:f7bc57',0,1.1,.251,.452,.42,.017)
 for(let d of [-1,1]){
  label(panel,'간판 전원',d*.312,1.27,0,.47,.152,'#653616','#ffedbf',d*pi/2)
  box(panel,'lit:ffc665',d*.311,.819,0,.021,.31,.136)
 }
 batch(panel)
 const rig=group(scene)
 const iron='metal:435655'
 box(rig,iron,0,.467,0,.41,.93,.32,.03)
 box(rig,0x203739,0,1.22,0,.52,.61,.391,.026)
 cyl(rig,0x405052,.13,1.74,0,.008,.021,.62)
 for(let d of [-1,1]){
  box(rig,'lit:8bffe2',d*.258,1.329,0,.019,.157,.264)
  for(let j=0;j<5;j++)box(rig,0x101d1e,d*.26,1.064+j*.038,0,.028,.021,.251)
  label(rig,'구조 무전',d*.266,.78,0,.316,.14,'#10342f','#adffde',d*pi/2)
 }
 const halo=mesh(rig,new T.TorusGeometry(.63,.021,6,24),new T.MeshBasicMaterial({color:0x75e8c6,transparent:true,opacity:.83}),0,.066,0)
 halo.rotation.x=-pi/2
 shadow(rig,0,.047,0,1.17,1.16)
 const pool=group(scene,167,0,2.38)
 box(pool,0x365b69,0,.05,0,28,.034,4.14)
 for(let i=0;i<126;i++){
  box(pool,i%3?0x5a7c83:0x809898,13.43*Math.cos(i*37),.074,1.96*Math.sin(i*2.29),.237+.133*Math.sin(i),.004,.025)
 }
 for(let i=0;i<46;i++)box(pool,'wood:93745d',i*.61-13.79,.08,-2.83,.58,.066,1.02).rotation.y=.045*Math.sin(i)
 batch(pool)
 return (s,title,reduced)=>{
  panel.visible=!title&&canLight(s)
  const c=channel(s)
  pool.visible=!!(!title&&!s.room&&(s.op17?(s.tick-s.begin)%540<360:s.rescueRun&&s.station===1))
  if(pool.visible){pool.position.x=s.op17?158:167;pool.scale.x=s.op17?40/28:1;pool.position.z=s.op17?1.97:2.38}
  rig.visible=!!(c&&!title&&!s.room&&Math.abs(s.x-c.x)<54)
  if(!rig.visible)return
  rig.position.set(c.x,.051,c.z)
  const f=reduced?0:(s.tick%54)/54
  halo.scale.setScalar(1+f)
  halo.material.opacity=.93-.69*f
 }
}
