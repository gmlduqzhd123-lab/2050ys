// 햇빛과 손전등의 그림자 지도를 한꺼번에 다시 그리지 않는다.
// 두 조명의 개수와 그림자 재질은 고정해, 도중에 셰이더가 바뀌어 멈추지 않게 한다.
export function lightBudget35(sun,beam){
 const a=sun.shadow,b=beam.shadow
 a.autoUpdate=b.autoUpdate=false
 let lastSun=-10,lastBeam=-10,prev,lit=false,on=false,grade=-1
 return (renderer,d,t,detail,moving,turning,soft,mobile=false)=>{
  if(!renderer.shadowMap.enabled||!sun.castShadow)return
  const changed=prev!==d||t<lastSun||t<lastBeam
  const enabled=detail<3,torch=enabled&&beam.intensity>0
  const both=changed||grade!==detail||!a.map||!b.map||on!==enabled
  const shade=mobile?(detail>=2?10:detail?15:20):detail===2?15:detail===1?20:30
  const interval=moving?1/shade:1/Math.min(shade,10)
  const spot=turning?1/shade:1/(moving?Math.min(shade,mobile?12:20):6)
  const solar=enabled&&t-lastSun>=interval-.001
  const cone=torch&&(!lit||t-lastBeam>=spot-.001)
  // 30 Hz 이하에서도 같은 쪽만 줄곧 갱신하지 않게 한다.
  b.needsUpdate=both||cone&&(!solar||!lit||lastBeam<lastSun)
  a.needsUpdate=both||solar&&!b.needsUpdate
  if(a.needsUpdate)lastSun=t
  if(b.needsUpdate)lastBeam=t
  a.intensity=enabled?(soft?a.intensity:1):0
  b.intensity=torch?1:0
  renderer.shadowMap.needsUpdate=a.needsUpdate||b.needsUpdate
  prev=d;grade=detail;lit=torch;on=enabled
 }
}

// 먼 구간에서는 작은 돌출물만 생략한다. 경계에서는 약간 더 이동한 뒤 단계를 바꾼다.
export function distant35(far,was,stressed){
 const cutoff=stressed?64:100
 return far>(was?cutoff-8:cutoff+4)
}
