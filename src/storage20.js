import {hydrate} from './journey.js'
import {inside18,ids18,relocate19} from './district18.js'
export const prefix='ys2050.v3.'
export const keys20=['slot','backup','outpost18','outpostBackup','start18','level','best','intro16','prefs','daily20','tutorial20','restored20']
const point=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.z)
const object=p=>p&&typeof p==='object'&&!Array.isArray(p)
export function safeTree(v,depth=0){
 if(depth>24)return false
 if(typeof v==='string')return v.length<=2048&&!/[<>"&]/.test(v)
 if(typeof v==='number')return Number.isFinite(v)
 return !v||typeof v!=='object'||Object.keys(v).every(k=>!['__proto__','prototype','constructor'].includes(k)&&!/[^\w.\- ]/.test(k)&&safeTree(v[k],depth+1))
}
export function read20(v,front=false){
 try{
  if(!v||!!v.expedition18!==front||!!v.room?.front!==front||v.daily20||v.school20||!safeTree(v))return null
  if(v.loadout&&(!Array.isArray(v.loadout.owned)||v.loadout.owned.some(i=>!Number.isInteger(i)||i<0||i>=18)))return null
  for(const key of ['faint','events','echoes','stamps','steps14','gathered'])if(v[key]!=null&&(!Array.isArray(v[key])||v[key].some(p=>p==null)))return null
  if(v.stock&&!object(v.stock)||v.cast&&['B','D','E'].some(k=>!['B','D','E'].includes(v.cast[k])))return null
  if(front){
   const a=v.expedition18,c=a.c
   if(!ids18.includes(c)||v.room.field!==c||!point(v.room)||!Array.isArray(v.fields?.[c]))return null
   if(![a.record,a.crew].every(l=>Array.isArray(l)&&l.length<=6&&new Set(l).size===l.length&&l.every(x=>ids18.includes(x))))return null
   if(!Array.isArray(a.drops)||!a.drops.every(p=>point(p)&&Number.isInteger(p.id)&&p.id>=0&&p.id<18)||!Array.isArray(a.crates)||a.crates.length!==2||!a.crates.every(point))return null
   if(![0,1,2].includes(a.shift)||a.record.length===6||!Number.isFinite(a.infection)||a.items&&!object(a.items)||a.case19&&!object(a.case19))return null
   if(a.task19&&!point(a.task19)||a.bolt&&!point(a.bolt)||a.base20&&!object(a.base20)||a.mods20&&!object(a.mods20))return null
   relocate19(v)
   if(!inside18(c,v.room.x,v.room.z,.32))return null
  }
  return hydrate(v)
 }catch{return null}
}
export function readMain(slot){
 const current=read20(slot?.current)
 if(!current)return null
 const list=Array.isArray(slot.points)?slot.points:[slot.safe]
 return {current,points:list.slice(0,3).map(v=>read20(v)).filter(Boolean)}
}
export function valid20(k,v){
 if(v===null)return true
 if(k==='slot'||k==='backup')return !!readMain(v)
 if(['outpost18','outpostBackup','start18'].includes(k))return !!read20(v,true)
 if(!safeTree(v))return false
 if(k==='level')return ['story','normal','hard','free','last','saga'].includes(v)
 if(k==='intro16')return typeof v==='boolean'
 if(k==='restored20')return Array.isArray(v)&&v.every(c=>/^[A-E]$/.test(c))
 if(!object(v))return false
 if(k==='best')return ['awards','album','outcomes','ends'].every(f=>v[f]==null||Array.isArray(v[f]))
 if(k==='prefs')return (!v.keys||object(v.keys)&&Object.values(v.keys).every(c=>/^Key[A-Z]$/.test(c)))&&['sub','type20','sens','inset','buttons','opacity'].every(f=>v[f]==null||Number.isFinite(v[f]))
 return ['daily20','tutorial20'].includes(k)
}
export function readArchive(raw){
 if(typeof raw!=='string'||raw.length>4000000)throw Error('size')
 const doc=JSON.parse(raw)
 if(doc?.format!=='ys2050-1'||!object(doc.data)||!Object.keys(doc.data).length||!Object.entries(doc.data).every(([k,v])=>keys20.includes(k)&&valid20(k,v)))throw Error('schema')
 return doc.data
}
export function makeStore(getStorage,privateTab=false){
 const cache=new Map(),bad=new Set()
 let failed=false
 function raw(k){
  if(cache.has(k))return cache.get(k)
  if(privateTab)return null
  try{return getStorage().getItem(prefix+k)}catch{failed=true;return null}
 }
 function get(k,d=null){
  try{
   const val=JSON.parse(raw(k))
   if(val===null)return d
   if(!['slot','backup','outpost18','outpostBackup','start18'].includes(k)&&!valid20(k,val))throw Error()
   return val
  }catch{bad.add(k);return d}
 }
 function write(k,v){
  if(!keys20.includes(k))return false
  const data=JSON.stringify(v)
  if(!privateTab)try{
   getStorage().setItem(prefix+k,data)
   cache.delete(k);bad.delete(k);return true
  }catch{failed=true}
  cache.set(k,data);bad.delete(k);return privateTab
 }
 function exportFile(){
  const data={}
  for(const k of keys20){
   const value=get(k)
   if(value!==null&&valid20(k,value))data[k]=value
  }
  return JSON.stringify({format:'ys2050-1',data})
 }
 function replace(data){
  if(privateTab)return false
  const disk=getStorage(),before=keys20.map(k=>[prefix+k,disk.getItem(prefix+k)])
  try{
   for(const [key] of before)disk.removeItem(key)
   for(const k of keys20)if(Object.hasOwn(data,k))disk.setItem(prefix+k,JSON.stringify(data[k]))
   cache.clear();bad.clear();return true
  }catch{
   for(const [key] of before)disk.removeItem(key)
   for(const [key,value] of before)if(value!==null)disk.setItem(key,value)
   return false
  }
 }
 return {get,write,bad,exportFile,replace,get failed(){return failed}}
}
export function download20(name,text,type='application/json'){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([text],{type}))
 a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
