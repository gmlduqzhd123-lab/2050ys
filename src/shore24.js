// Save coordinates are road station and signed offset. Bend the rendered coast
// in 30 m spans and taper the offset to zero before open water.
const shore=[-6,-6,-2,4,6,2,-5,-8,-5,1,5,4,-3]
export function curve24(x,z=0){
 const u=Math.min(11.99999,Math.max(0,(x+151)/30)),i=Math.floor(u)
 return (shore[i]+(u-i)*(shore[i+1]-shore[i]))*Math.min(1,Math.max(0,(51-z)/31))
}
export function position24(v){
 const dz=curve24(v.x,v.z),s=Math.sin(v.yaw),c=Math.cos(v.yaw)
 const delta=curve24(v.x+s,v.z-c)-dz
 return {...v,z:v.z+dz,yaw:Math.atan2(s,c-delta)}
}
export const arcade24=(x,z,r)=>Math.abs(x+56)<2.85-r&&z>-27+r&&z<-10

// Pedestrian service alley. The inner corner overlaps both corridors by a radius.
export function alley26(x,z,r=.37){
 return (Math.abs(x+66)<1.65-r&&z< -10&&z> -26.7+r)||
  (x> -67.65+r&&x< -56&&Math.abs(z+25.06)<1.4-r)
}
