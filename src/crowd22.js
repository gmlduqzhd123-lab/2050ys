import {cameraSweep} from './clearance.js'
import {inside18,line18} from './district18.js'

// The moving shutter and temporary cover do not live in the static scenery index.
export function across22(a,p,q,r=.07){
 if(!a)return true
 if(a.c==='G'&&a.cold19&&(!a.cleared||a.task19)){
  const u=(-9.14-p.z)/(q.z-p.z)
  if(u>=0&&u<=1&&Math.abs(p.x+u*(q.x-p.x)-6.89)<2.94+r)return false
 }
 const rail=a.cover22
 if(rail){
  const dx=q.x-p.x,dz=q.z-p.z
  const u=Math.max(0,Math.min(1,((rail.x-p.x)*dx+(rail.z-p.z)*dz)/(dx*dx+dz*dz||1)))
  if(Math.hypot(p.x+u*dx-rail.x,p.z+u*dz-rail.z)<.66+r)return false
 }
 return true
}

// Reserve space behind the leader or step into a clear parallel aisle.
export function queue22(a,actors,e,i,target){
 const dx=target.x-e.x,dz=target.z-e.z,d=Math.hypot(dx,dz)
 if(d<.1)return target
 const ux=dx/d,uz=dz/d
 let jam=false
 for(const f of actors){
  if(f===e||f.life===0)continue
  const x=f.x-e.x,z=f.z-e.z,lead=x*ux+z*uz
  if(lead>.035&&lead<1.32&&Math.abs(x*uz-z*ux)<.68){jam=true;break}
 }
 if(!jam)return target
 for(const side of i%2?[1,-1]:[-1,1]){
  const q={x:e.x+.28*ux+side*uz*1.04,z:e.z+.28*uz-side*ux*1.04}
  if(!inside18(a.c,q.x,q.z,.42)||!line18(a.c,e,q,.41)||!across22(a,e,q,.38))continue
  if(!actors.some(f=>f!==e&&Math.hypot(q.x-f.x,q.z-f.z)<.86))return q
 }
 return e
}
export function brace22(c,e){
 const dx=Math.cos(e.face)*.66,dz=Math.sin(e.face)*.66
 return !inside18(c,e.x+dx,e.z+dz,.15)?1:!inside18(c,e.x-dx,e.z-dz,.15)?-1:0
}

// Match cameraLimit's world-space input and keep the near plane clear of moving props.
export function movingLimit(a,from,to){
 const door=a?.c==='G'&&a.cold19&&(!a.cleared||a.task19),rail=a?.cover22
 if(!door&&!rail)return 1
 const dx=to.x-from.x,dy=to.y-from.y,dz=to.z-from.z
 const n=Math.ceil(Math.hypot(dx,dy,dz)/.12)
 return cameraSweep(n,u=>{
  const x=from.x-517+dx*u,y=from.y+dy*u,z=from.z+95+dz*u
  if(door&&y<2.87&&Math.abs(x-6.88)<2.94&&Math.abs(z+9.14)<.25)return false
  if(rail&&y<1.18&&Math.abs(x-rail.x)<.74&&Math.abs(z-rail.z)<.5)return false
  return true
 })
}
