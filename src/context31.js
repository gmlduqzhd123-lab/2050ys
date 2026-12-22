// Selections are temporary. Validate against the current reachable set again
// on keydown, even if the last rendered prompt is still on screen.
export function choices31(){
 let owner=null,pinned='',available=[]
 const id=a=>a[0]+'-'+(a[2]??'')
 function choose(who,list){
  if(who!==owner){owner=who;pinned=''}
  available=list
  // Keep the natural order deterministic while cycling, regardless of gaze.
  if(pinned){
   const match=list.find(a=>id(a)===pinned)
   if(match)return match
   pinned=''
  }
  if(list.length>1){
   const score=([,,,point])=>{
    const x=point.x-who.x,z=point.z-who.z,r=Math.hypot(x,z)
    return r-.95*(x*Math.sin(who.yaw)-z*Math.cos(who.yaw))/Math.max(.05,r)
   }
   list.sort((a,b)=>score(a)-score(b))
  }
  return list[0]
 }
 function cycle(){
  if(available.length<2)return false
  const current=pinned?available.findIndex(a=>id(a)===pinned):0
  pinned=id(available[(current+1)%available.length])
  return true
 }
 return {choose,cycle,reset(){pinned='';available=[]},get point(){return (pinned?available.find(a=>id(a)===pinned):available[0])?.[3]},get multiple(){return available.length>1}}
}
