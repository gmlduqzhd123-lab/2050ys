import {T,V,group,box,cyl,mesh,canvas,shadow,batch} from './art.js'
import {height35,ground35,props35} from './street35.js'
import {step35} from './needs35.js'
import {zones35,trunks35,aim35} from './items35.js'
import {marks35,stage35} from './stage35.js'
// 실제 거리 길의 아이템 그리기. 불, 연기, 빛은 모두 두 장의 묶음에 네모를 채워
// 그리므로 여러 개가 함께 있어도 그리는 횟수는 두 번이다. 규칙은 바꾸지 않는다.
const {clamp,lerp,smoothstep}=T.MathUtils
const noise=n=>{const a=Math.sin(n*127.1+31.7)*43758.5453;return a-Math.floor(a)}
const ink=0x25302f
// 종류마다 다른 상자. 멀리서도 색과 모양으로 알아본다.
export function crate35(g,kind,raw){
 const a=group(g)
 if(kind==='med'){
  box(a,0xe4e8e2,0,.36,0,.96,.62,.62,.05);box(a,0xb9c2be,0,.69,0,1,.09,.66,.03)
  for(const s of [-1,1]){box(a,'lit:ff6a62',0,.4,s*.316,.3,.095,.02);box(a,'lit:ff6a62',0,.4,s*.316,.095,.3,.021)}
  box(a,'lit:ff6a62',0,.739,0,.26,.02,.08);box(a,'lit:ff6a62',0,.739,0,.08,.021,.26)
  box(a,ink,0,.79,0,.34,.03,.05);for(const s of [-1,1])box(a,ink,s*.16,.755,0,.03,.06,.05)
 }else if(kind==='food'){
  box(a,'wood:a97a49',0,.3,0,1.02,.5,.68,.03)
  for(const y of [.14,.31,.48])for(const s of [-1,1])box(a,'wood:c79a62',0,y,s*.345,1.06,.11,.03)
  for(const [x,z,c] of [[-.3,.1,0xb24a39],[-.12,-.13,0xd2a43c],[.08,.12,0xb24a39],[.27,-.08,0x5d8a55]]){cyl(a,c,x,.6,z,.075,.075,.17);cyl(a,'metal:c9cfcb',x,.69,z,.076,.076,.012)}
  for(const [x,z] of [[-.38,-.16],[.4,.14]]){cyl(a,0x9ed4e8,x,.63,z,.05,.052,.24);cyl(a,0x3f7fb0,x,.77,z,.022,.022,.04)}
  box(a,'lit:ffd27a',0,.2,.367,.34,.08,.012)
 }else if(kind==='police'){
  box(a,'metal:26364a',0,.33,0,1.16,.5,.6,.03);box(a,'metal:3b5069',0,.62,0,1.18,.11,.62,.03)
  for(const s of [-1,1]){box(a,'metal:9fb0bd',s*.34,.55,.312,.09,.13,.03);box(a,'lit:5fa8ff',s*.45,.34,.303,.12,.2,.012)}
  box(a,'lit:dbe9ff',0,.34,.303,.46,.07,.012);box(a,'metal:9fb0bd',0,.7,0,.3,.03,.06)
 }else if(kind==='tool'){
  box(a,'metal:b5402c',0,.28,0,1,.46,.52,.03);box(a,'metal:d25a3d',0,.55,0,1.02,.12,.54,.03)
  for(const y of [.18,.34])box(a,'metal:7c2a1e',0,y,.262,.9,.012,.012)
  for(const y of [.26,.42])box(a,'metal:c9cfcb',0,y,.274,.26,.03,.03)
  box(a,'metal:c9cfcb',0,.67,0,.5,.035,.035);for(const s of [-1,1])box(a,'metal:c9cfcb',s*.24,.635,0,.035,.08,.035)
  box(a,'lit:ffb347',0,.5,.275,.5,.03,.012)
 }else{
  box(a,0xd8742c,0,.34,0,1.12,.56,.66,.08);box(a,0xf0954a,0,.66,0,1.14,.1,.68,.05)
  for(const s of [-1,1]){box(a,'lit:f4f7ef',s*.38,.36,0,.09,.6,.69,.02);box(a,ink,s*.18,.62,.35,.1,.1,.03)}
  const r=mesh(a,new T.TorusGeometry(.17,.045,8,18),new T.MeshStandardMaterial({color:0xf3efe2,roughness:.7}),0,.75,0);r.rotation.x=Math.PI/2
 }
 // 여럿을 한 묶음으로 그릴 때는 부르는 쪽이 묶는다.
 if(raw)return a
 shadow(a,0,.03,0,2,1.4)
 batch(a);return a
}

// 화면을 보는 네모 여러 장을 한 번에 그린다. 왼쪽 반은 둥근 빛, 오른쪽 반은 불꽃이다.
function sheets(scene,max,add){
 const position=new Float32Array(max*12),color=new Float32Array(max*16),uv=new Float32Array(max*8),index=[]
 for(let i=0;i<max;i++)index.push(i*4,i*4+1,i*4+2,i*4+2,i*4+1,i*4+3)
 const g=new T.BufferGeometry()
 for(const [k,a,n] of [['position',position,3],['color',color,4],['uv',uv,2]])g.setAttribute(k,new T.BufferAttribute(a,n).setUsage(T.DynamicDrawUsage))
 g.setIndex(index)
 const map=canvas(256,128,c=>{
  const soft=c.createRadialGradient(64,64,2,64,64,63)
  for(const [p,a] of add?[[0,1],[.2,.62],[.5,.2],[1,0]]:[[0,.95],[.4,.7],[.72,.26],[1,0]])soft.addColorStop(p,'rgba(255,255,255,'+a+')')
  c.fillStyle=soft;c.fillRect(0,0,128,128)
  // 아래가 넓고 끝이 가늘게 휘는 불꽃.
  for(let k=0;k<26;k++){
   const u=k/25,x=192+Math.sin(u*4.2)*9*u,y=108-u*92,r=(1-u)**.75*32+3
   const f=c.createRadialGradient(x,y,1,x,y,r)
   f.addColorStop(0,'rgba(255,255,255,'+(.3-.16*u)+')');f.addColorStop(1,'rgba(255,255,255,0)')
   c.fillStyle=f;c.fillRect(x-r,Math.max(0,y-r),r*2,Math.min(r*2,128-y+r))
  }
 })
 const o=new T.Mesh(g,new T.MeshBasicMaterial({map,vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,blending:add?T.AdditiveBlending:T.NormalBlending,fog:!add}))
 o.frustumCulled=false;o.renderOrder=add?5:4;scene.add(o)
 let n=0
 return {
  o,clear(){n=0},
  put(p,w,h,tint,alpha,flame,right,up,lean=0){
   if(n>=max||alpha<=.004)return
   for(let j=0;j<4;j++){
    const x=(j&1?.5:-.5)*w,y=(j&2?.5:-.5)*h,k=n*12+j*3,q=x+lean*(j&2?1:0)
    position[k]=p.x+right.x*q+up.x*y;position[k+1]=p.y+right.y*q+up.y*y;position[k+2]=p.z+right.z*q+up.z*y
    color.set([tint.r,tint.g,tint.b,alpha],n*16+j*4)
    uv[n*8+j*2]=(j&1?.5:0)+(flame?.5:0);uv[n*8+j*2+1]=j&2?1:0
   }
   n++
  },
  flush(){
   o.visible=n>0;g.setDrawRange(0,n*6)
   if(n)for(const k of ['position','color','uv']){const a=g.attributes[k];a.clearUpdateRanges();a.addUpdateRange(0,n*4*a.itemSize);a.needsUpdate=true}
  }
 }
}
// 학교에 전한 구호품. 구호소 배급 탁자에 놓인 작은 상자들 위에 얹는다.
// 도착한 뒤 탁자 가까이 갔을 때 한 번만 만들고, 상자가 몇 개든 한 묶음으로 그린다. 무늬가 없는 두 종류만 쓴다.
const table35=props35.find(q=>q.look==='table'),piles=[[-.85,0,'med'],[0,0,'rescue'],[.85,0,'med'],[-.42,1,'rescue'],[.42,1,'med'],[0,2,'rescue']]
export function gifts35(scene,step){
 const g=group(scene,table35.x,ground35(table35.x,table35.z)+1.07,table35.z)
 for(const [x,floor,kind] of piles.slice(0,[0,1,3,5,6][step])){const a=group(g,x,floor*.4,.02);a.rotation.y=x*.13;a.scale.setScalar(.52);crate35(a,kind,true)}
 g.rotation.y=-table35.yaw;batch(g);return g
}
const orange=new T.Color(0xff7a26),yellow=new T.Color(0xffd070),pink=new T.Color(0xff5648),white=new T.Color(0xffefe0),mint=new T.Color(0x86ffe0),amber=new T.Color(0xffa63a)
function handful(g,key){
 const a=group(g)
 if(key==='fire'){
  cyl(a,'metal:5f7d4c:.7',0,0,0,.036,.036,.16,12);cyl(a,'metal:5f7d4c:.7',0,.12,0,.013,.026,.08,10);cyl(a,'cloth:d8cdb1',0,.18,0,.012,.014,.05,8)
 }else if(key==='flash'){
  cyl(a,0xc33f33,0,0,0,.017,.017,.24,10);cyl(a,0xe9e2d0,0,-.1,0,.018,.018,.05,10);cyl(a,'lit:ff8a70',0,.13,0,.016,.016,.03,10)
 }else{
  cyl(a,'metal:5b6660',0,0,0,.033,.033,.13,12);cyl(a,'metal:e3c65a',0,.02,0,.034,.034,.025,12);cyl(a,'metal:aab2ac',0,.08,0,.014,.02,.04,8)
 }
 batch(a);a.visible=false;return a
}
// 뒤질 수 있는 차 위의 표시. 손전등 대신 작은 가방 그림을 쓴다.
function badge(scene){
 const map=canvas(96,96,c=>{
  c.fillStyle='#0b2325d8';c.beginPath();c.arc(48,48,43,0,7);c.fill();c.lineWidth=4;c.strokeStyle='#8dffe0';c.stroke()
  c.strokeStyle='#eafff8';c.lineWidth=5;c.lineJoin='round';c.strokeRect(27,41,42,27);c.strokeRect(39,31,18,10)
  c.beginPath();c.moveTo(27,53);c.lineTo(69,53);c.stroke()
 })
 const s=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false,opacity:0}));s.visible=false;scene.add(s);return s
}
export function loot35(scene){
 const glow=sheets(scene,150,true),haze=sheets(scene,80,false)
 const root=group(scene),held={},flown={},sticks=[0,1,2,3].map(()=>handful(root,'flash'))
 for(const key of ['fire','flash','smoke']){held[key]=handful(root,key);flown[key]=handful(root,key)}
 const ring=mesh(scene,new T.RingGeometry(.9,1,40),new T.MeshBasicMaterial({color:0xffc58a,transparent:true,opacity:.8,side:T.DoubleSide,depthWrite:false,fog:false}));ring.visible=false;ring.renderOrder=3
 const char=[0,1,2,3].map(()=>{const m=shadow(scene,0,0,0,1,1);m.visible=false;return m})
 const packs=Array.from({length:6},()=>{const a=group(root);box(a,'cloth:6d5a3c',0,.11,0,.3,.2,.2,.05);box(a,'cloth:8b7650',0,.2,0,.31,.05,.21,.02);box(a,'lit:9dffe2',0,.13,.105,.1,.05,.012);batch(a);a.visible=false;return a})
 const bolt=mesh(scene,new T.CylinderGeometry(.008,.008,1,6),new T.MeshStandardMaterial({color:0xc59b44,roughness:.5,metalness:.3}));bolt.visible=false
 const bags=[badge(scene),badge(scene),badge(scene)],stage=stage35(scene,crate35)
 const right=new V(),up=new V(),p=new V(),q=new V(),from=new V(),fog=new T.Color(),tint=new T.Color(),flat=new T.Quaternion(),slope=new V(),y1=new V(0,1,0)
 let stuck=null,shotAt=null,gifts=null,given=0
 const puff=[]
 // 땅 위 높이까지 더한 자리.
 const spot=(x,y,z)=>p.set(x,height35(x,z)+y,z)
 function flames(x,z,r,n,power,t,seed,height=1){
  for(let i=0;i<n;i++){
   const speed=1.5+noise(seed+i)*.9,u=(t*speed+noise(seed+i*3.3))%1,turn=Math.floor(t*speed+noise(seed+i*3.3))
   const a=noise(seed+i*7.7+turn)*6.283,d=Math.sqrt(noise(seed+i*5.1+turn*1.7))*r*.86
   const w=(.34+.5*noise(seed+i+turn))*(1-u*.45)*height,h=w*(1.5+.9*u)
   spot(x+Math.cos(a)*d,h*.42+u*.62*height,z+Math.sin(a)*d)
   tint.copy(u<.3?yellow:orange).lerp(orange,Math.min(1,u*1.6))
   glow.put(p,w,h,tint,power*.92*Math.sin(Math.PI*Math.min(1,u*1.15+.08)),true,right,up,.24*w*Math.sin(t*7+i*2))
  }
 }
 return {
  // light는 화면에 이미 있는 등 하나다. 새 등을 더하지 않아 셰이더를 다시 만들지 않는다.
  draw(d,s){
   const {t,moment,cam,light,stressed,reduced,flying}=s,own=d.x!==undefined
   glow.clear();haze.clear();puff.length=0
   up.set(0,1,0);right.set(1,0,0).applyQuaternion(cam.quaternion);right.y=0;right.normalize()
   fog.copy(scene.fog.color)
   let lamp=null,strong=0
   const bid=(x,y,z,power,color,range=1)=>{const near=Math.hypot(x-cam.position.x,z-cam.position.z),v=power/(1+near*.06)*range;if(v>strong){strong=v;lamp={x,y,z,power,color}}}
   for(const m of [...sticks,...char])m.visible=false
   for(const [i,a] of (d.areas35||[]).entries()){
    const far=Math.hypot(a.x-cam.position.x,a.z-cam.position.z)
    if(far>110)continue
    const age=moment-a.at,left=a.until-moment,seed=(a.x*3.1+a.z*1.7)%97
    if(a.key==='fire'){
     const k=Math.min(1,age/5)*smoothstep(left,0,45),r=zones35.fire.radius
     flames(a.x,a.z,r,far>40||stressed?9:16,k,t,seed)
     spot(a.x,.5,a.z);glow.put(p,5.4,3,orange,.34*k,false,right,up)
     const m=char[i];m.visible=true;m.position.copy(spot(a.x,.035,a.z));m.scale.setScalar(r*2.1)
     for(let j=0;j<(stressed?2:4);j++){
      const u=(t*.34+j/4)%1
      puff.push({x:a.x+Math.sin(j*5+t*.4)*.5,z:a.z+Math.cos(j*3.7)*.5,y:1+u*2.7,w:1.2+u*1.6,a:.3*k*Math.sin(Math.PI*u),dark:.34})
     }
     bid(a.x,height35(a.x,a.z)+1.1,a.z,125*k*(reduced?1:.86+.14*Math.sin(t*23+seed)*Math.sin(t*9.1)),0xff8436)
    }else if(a.key==='flash'){
     const k=Math.min(1,age/4)*smoothstep(left,0,60),m=sticks[i],f=reduced?1:.84+.16*Math.sin(t*31+seed)*Math.sin(t*17)
     m.visible=true;m.position.copy(spot(a.x,.03,a.z));m.rotation.set(Math.PI/2,0,seed)
     p.y+=.1;glow.put(p,1.15*f,1.15*f,white,.95*k,false,right,up);glow.put(p,3.6,3.6,pink,.5*k,false,right,up)
     for(let j=0;j<(stressed?4:9);j++){
      const u=(t*2.6+noise(j+seed))%1,g=noise(j*3+seed+Math.floor(t*2.6+noise(j+seed)))*6.283
      spot(a.x+Math.cos(g)*u*.75,.08+u*.95-u*u*.9,a.z+Math.sin(g)*u*.75);glow.put(p,.07,.07,yellow,k*(1-u),false,right,up)
     }
     for(let j=0;j<3;j++){const u=(t*.3+j/3)%1;puff.push({x:a.x+u*.5,z:a.z+Math.sin(j*4)*.2,y:.5+u*2.6,w:.5+u*1.5,a:.24*k*Math.sin(Math.PI*u),dark:.1})}
     bid(a.x,height35(a.x,a.z)+.9,a.z,330*k*f,0xff5a48,1.2)
    }else{
     const grow=smoothstep(age,0,34),k=grow*smoothstep(left,0,75),r=zones35.smoke.radius
     for(let j=0;j<(far>45||stressed?10:18);j++){
      const g=j*2.4+seed,h=noise(j+seed),e=r*.72*Math.sqrt((j%15+.5)/15)*grow
      puff.push({x:a.x+Math.cos(g+t*.07)*e,z:a.z+Math.sin(g+t*.07)*e,y:.75+h*1.45*grow+.1*Math.sin(t*.8+j),w:(1.7+1.5*h)*(.4+.6*grow),a:.86*k,dark:0})
     }
    }
   }
   // 불붙은 감염자.
   for(const [n,e] of d.foes.entries()){
    const since=e.burn35===undefined?99:moment-e.burn35
    if(since>42||Math.hypot(e.x-cam.position.x,e.z-cam.position.z)>45)continue
    const k=1-smoothstep(since,14,42);flames(e.x,e.z,.3,5,k,t,n*11,e.down?.7:1.15)
    spot(e.x,.9,e.z);glow.put(p,1.7,2,orange,.24*k,false,right,up)
   }
   // 손에 든 것과 날아가는 것.
   for(const o of Object.values(held))o.visible=false
   for(const o of Object.values(flown))o.visible=false
   const w=d.toss35
   if(s.cock&&s.hand&&!w){const o=held[s.cock];o.visible=true;o.position.copy(s.hand);o.rotation.set(.3,0,.25)}
   if(w){
    const wait=s.hand?3:0,u=clamp((moment-w.at-wait)/(w.span-wait),0,1)
    const far=Math.hypot(w.tx-w.x,w.tz-w.z),o=flown[w.key];o.visible=true
    if(s.hand&&moment-w.at<wait)o.position.copy(s.hand)
    else{
     const a=height35(w.x,w.z),b=height35(w.tx,w.tz)
     o.position.set(lerp(w.x,w.tx,u),lerp(a+1.55,b+.08,u)+4*u*(1-u)*(.7+far*.09),lerp(w.z,w.tz,u))
     if(s.hand&&u<.3)o.position.lerp(q.copy(s.hand),(1-u/.3)**2)
     o.rotation.set(u*far*1.1,0,u*2.3)
    }
    if(w.key!=='smoke'){glow.put(p.copy(o.position),w.key==='flash'?1.3:.5,w.key==='flash'?1.3:.6,w.key==='flash'?pink:orange,.75,false,right,up);const away=smoothstep(Math.hypot(o.position.x-d.x,o.position.z-d.z),.6,4);bid(o.position.x,o.position.y,o.position.z,(w.key==='flash'?160:26)*away,w.key==='flash'?0xff5a48:0xff8436)}
   }
   // 떨어질 자리와 날아갈 길.
   ring.visible=!!s.aim
   if(s.aim){
    const {key,pitch,blocked}=s.aim,a=aim35(d,pitch,blocked),r=key==='flash'?1.1:zones35[key].radius
    const e=.7,gx=(height35(a.x+e,a.z)-height35(a.x-e,a.z))/(2*e),gz=(height35(a.x,a.z+e)-height35(a.x,a.z-e))/(2*e)
    ring.position.copy(spot(a.x,.09,a.z));ring.quaternion.copy(flat.setFromUnitVectors(y1,slope.set(-gx,1,-gz).normalize())).multiply(flat.setFromAxisAngle(right.clone().set(1,0,0),-Math.PI/2))
    ring.scale.setScalar(r*(reduced?1:1+.03*Math.sin(t*5)))
    ring.material.color.copy(key==='smoke'?white:key==='fire'?orange:pink).lerp(white,.35)
    const g0=height35(d.x,d.z),g1=height35(a.x,a.z)
    for(let j=2;j<16;j++){
     const u=j/16;p.set(lerp(d.x,a.x,u),lerp(g0+1.5,g1+.1,u)+4*u*(1-u)*(.7+a.r*.09),lerp(d.z,a.z,u));glow.put(p,.13,.13,white,.8,false,right,up)
    }
   }
   for(const [i,o] of packs.entries()){
    const e=d.road33.drops35?.[i];o.visible=!!e&&Math.hypot(e.x-cam.position.x,e.z-cam.position.z)<60
    if(!o.visible)continue
    o.position.copy(spot(e.x,.02,e.z));o.rotation.y=i*1.3
    p.y+=.3;glow.put(p,.9,.9,mint,.34+.08*Math.sin(t*3+i),false,right,up)
    p.y+=.55;glow.put(p,.16,1.3,mint,.3,false,right,up)
   }
   // 가까운 곳 셋까지 표시한다.
   let k=0
   if(own&&d.seat<0&&!d.road33.arrived)for(const c of marks35(d)){
    if(k===bags.length)break
    const o=bags[k++];o.visible=true;o.position.copy(spot(c.x,c.y+(reduced?0:.05*Math.sin(t*2.4)),c.z))
    o.material.opacity=1-smoothstep(c.far,20,30);o.scale.setScalar(clamp(.34+c.far*.016,.34,.75))
   }
   for(;k<bags.length;k++)bags[k].visible=false
   const loud=d.alarm35
   if(loud&&Math.floor(t*3.2)%2===0){
    const c=trunks35.find(c=>c.x===loud.x&&c.z===loud.z)
    if(c)for(const a of [-1,1])for(const b of [-1,1]){
     const cs=Math.cos(c.yaw),sn=Math.sin(c.yaw),lx=a*(c.w-.05),lz=b*(c.h-.05)
     spot(c.x+lx*cs-lz*sn,.85,c.z+lx*sn+lz*cs);glow.put(p,1.5,1.5,amber,.9,false,right,up)
    }
   }
   if(own)stage.draw(d,s,glow,spot,right,up)
   const step=own&&d.road33.arrived&&Math.abs(table35.x-cam.position.x)+Math.abs(table35.z-cam.position.z)<110?step35(d):0
   if(step&&step!==given){gifts?.traverse(o=>o.geometry?.dispose());gifts?.removeFromParent();gifts=gifts35(scene,step);given=step}
   if(gifts)gifts.visible=step>0
   // 석궁 화살과 작살은 날아가서 박힌 채 잠시 남는다.
   const shot=s.shot
   if(shot&&s.tip&&shotAt!==shot.at){
    shotAt=shot.at;const e=shot.points?.at(-1)
    stuck=e?{a:s.tip.clone(),b:new V(e.x,e.y,e.z),at:moment,body:e.material==='body'||e.material==='air',l:shot.id===17?.62:.42}:null
   }
   bolt.visible=false
   if(stuck){
    const age=moment-stuck.at,l=stuck.a.distanceTo(stuck.b),u=clamp(age*2.6/Math.max(1,l)*2.2,0,1)
    if(age>150||age<0||u>=1&&stuck.body)stuck=null
    else{
     q.subVectors(stuck.b,stuck.a).normalize();bolt.visible=true;bolt.scale.set(1,stuck.l,1);bolt.quaternion.setFromUnitVectors(y1,q)
     bolt.position.lerpVectors(stuck.a,stuck.b,u).addScaledVector(q,-stuck.l*.36)
    }
   }
   // 연기는 먼 것부터 그린다. 밤에는 주변 어둠을 따라 어두워진다.
   for(const c of puff){c.y+=height35(c.x,c.z);c.far=(c.x-cam.position.x)**2+(c.z-cam.position.z)**2}
   puff.sort((a,b)=>b.far-a.far)
   up.set(0,1,0).applyQuaternion(cam.quaternion)
   const level=clamp((fog.r+fog.g+fog.b)*.42+.08,.1,.56)
   for(const c of puff){
    const v=level*(1-c.dark*2.1);tint.setRGB(v,v*1.01,v*1.03)
    if(lamp){const m=Math.max(0,1-Math.hypot(lamp.x-c.x,lamp.z-c.z)/7)*.45*Math.min(1,lamp.power/120);tint.r+=m;tint.g+=m*.45;tint.b+=m*.25}
    // 카메라 바로 앞의 연기는 옅게 해 화면이 하얗게 막히지 않게 한다.
    haze.put(p.set(c.x,c.y,c.z),c.w,c.w,tint,c.a*smoothstep(Math.sqrt(c.far),.5,2.4),false,right,up)
   }
   if(lamp&&!flying){light.position.set(lamp.x,lamp.y,lamp.z);light.color.setHex(lamp.color);light.intensity=lamp.power}
   else light.color.setHex(0xff6a3d)
   glow.flush();haze.flush()
  }
 }
}
