import {segmentLimit} from './clearance.js'
// Keep the beam bright at range. Meter in player coordinates, including in annexes.
export function beamGain(room,p,y,dir,enemies){
 const from={x:p.x,y,z:p.z},range=5
 const to={x:p.x+dir.x*range,y:y+dir.y*range,z:p.z+dir.z*range}
 let nearest=range*segmentLimit(room,from,to,.08)
 for(const e of enemies){
  if(!e.life)continue
  const x=e.x-p.x,z=e.z-p.z,d=x*dir.x+z*dir.z
  if(d<=0||d>nearest||Math.abs(x*dir.z-z*dir.x)>.42+d*.29)continue
  const h=y+d*dir.y-e.y
  if(h>-.2&&h<2.22)nearest=d
 }
 const u=Math.max(0,Math.min(1,(nearest-1.35)/3.65))
 return .065+.935*u*u*(3-2*u)
}

export function exposureGain(old,target,dt){
 // Fast protection on approach, slower release when looking beyond a doorway.
 return old+(target-old)*(1-Math.exp(-dt*(target<old?28:5)))
}
