import * as T from 'three'
// One draw for articulated silhouettes beyond the foreground cast.
export function procession(scene){
 const body=new T.InstancedMesh(new T.SphereGeometry(1,7,5),new T.MeshStandardMaterial({roughness:.81}),30*14)
 const root=new T.Object3D(),piece=new T.Object3D(),m=new T.Matrix4(),ink=new T.Color()
 body.frustumCulled=false;body.visible=false;scene.add(body)
 let index=0
 function limb(color,x,y,z,a,b,c,tilt=0,lean=0){
  piece.position.set(x,y,z);piece.scale.set(a,b,c);piece.rotation.set(tilt,0,lean)
  piece.updateMatrix();m.multiplyMatrices(root.matrix,piece.matrix)
  body.setMatrixAt(index,m);body.setColorAt(index++,ink.set(color))
 }
 return (crowd,t)=>{
  index=0
  for(let e of crowd.slice(0,30)){
   let k=e.kind||0,phase=(e.local||0)*1.22+(e.pack||0),h=e.ai==='chase'?1:.39
   let coat=[0x563f34,0x5d3834,0x283945,0x536262,0x887552,0x344540,0x51402c,0x38403a][k],skin=0x9f8370,dark=0x221e1d
   let scale=[1,.95,1.07,.98,1.03,.94,1.18,1.07][k],sleep=!e.awake&&(k===3||k===4)
   root.position.set(e.x,e.y,e.z);root.rotation.y=-e.face;root.scale.set(scale,scale*(sleep?.57:1),scale);root.updateMatrix()
   let bob=.034*Math.sin(phase*2),sway=.03*Math.sin(t+phase)
   limb(coat,0,1.12+bob,-.08,.24,.44,.19,-.28,sway)
   limb(skin,sway,1.58+bob,-.24,.116,.154,.134,-.33)
   limb(dark,sway,1.67+bob,-.20,.13,.105,.14)
   for(let d of [-1,1]){
    let stride=(e.pace>.03?Math.sin(phase)*d*h:0),lift=Math.max(0,Math.cos(phase)*d*h)*.14
    limb(0x282c32,d*.109,.63+lift*.4,-stride*.19,.113,.286,.12,stride*.74)
    limb(0x302d2a,d*.109,.274+lift,-stride*.31,.09,.26,.1,stride*.45)
    limb(dark,d*.109,.079+lift,-stride*.41-.046,.087,.074,.158)
    limb(coat,d*.237,1.204+bob,-.165+stride*.075,.092,.223,.09,.39-stride*.47,d*.113)
    limb(skin,d*.257,1.01+bob,-.392+stride*.162,.067,.244,.073,1.16+.27*d)
   }
  }
  body.count=index;body.visible=index>0
  if(index){body.instanceMatrix.needsUpdate=true;body.instanceColor.needsUpdate=true}
  return index
 }
}
