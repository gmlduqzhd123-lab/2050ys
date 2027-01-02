import {stations43} from './listen43.js'
import {profileKeys42} from './profile42.js'
import {validPads41} from './padLayout41.js'
import {kinds35} from './pace35.js'
import {validBest35} from './ending35.js'
import {canSail34} from './services34.js'
import {validCoast,walkable,clear23} from './drive23.js'
import {renew35} from './route35.js'
import {campus35} from './street35.js'
import {slim35} from './rides35.js'
import {hydrate} from './journey.js'
import {inside18,ids18,relocate19} from './district18.js'
export const prefix='ys2050.v3.'
export const keys20=['slot','backup','outpost18','outpostBackup','start18','level','best','intro16','prefs','daily20','tutorial20','restored20','harbor23','handover24','rain26','signal32','road33','road35']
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
  if(v.loadout&&(!unique(v.loadout.owned)||v.loadout.owned.some(i=>!Number.isInteger(i)||i<0||i>=18)))return null
  for(const key of ['faint','events','echoes','stamps','steps14','gathered'])if(v[key]!=null&&(!Array.isArray(v[key])||v[key].some(p=>p==null)))return null
  if(v.stock&&!object(v.stock)||v.cast&&['B','D','E'].some(k=>!['B','D','E'].includes(v.cast[k])))return null
  if(front){
   const a=v.expedition18,c=a.c
   if(!ids18.includes(c)||v.room.field!==c||!point(v.room)||!Array.isArray(v.fields?.[c]))return null
   if(![a.record,a.crew].every(l=>Array.isArray(l)&&l.length<=6&&new Set(l).size===l.length&&l.every(x=>ids18.includes(x))))return null
   if(!Array.isArray(a.drops)||!a.drops.every(p=>point(p)&&Number.isInteger(p.id)&&p.id>=0&&p.id<18)||!Array.isArray(a.crates)||a.crates.length!==2||!a.crates.every(point))return null
   if(![0,1,2].includes(a.shift)||a.record.length===6||!Number.isFinite(a.infection)||a.items&&!object(a.items)||a.case19&&!object(a.case19))return null
   if(a.task19&&!point(a.task19)||a.bolt&&!point(a.bolt)||a.base20&&!object(a.base20)||a.mods20&&!object(a.mods20))return null
   if(a.route22!=null&&!['center','pier','rear'].includes(a.route22))return null
   if(a.escort22&&(!a.aided||c!=='G'||!['phase','pace','face'].every(k=>Number.isFinite(a.escort22[k]))))return null
   if(a.items&&!Object.values(a.items).every(n=>Number.isSafeInteger(n)&&n>=0&&n<=999))return null
   if(a.used22&&(!object(a.used22)||!Object.values(a.used22).every(n=>Number.isSafeInteger(n)&&n>=0&&n<=999)))return null
   for(const p of [a.beacon22,a.cover22,a.escort22,a.rescue22,a.noise22]){
    if(p!=null&&(!point(p)||Math.abs(p.x)>14||Math.abs(p.z)>24))return null
   }
   if(a.cover22&&!Number.isFinite(a.cover22.until)||a.noise22&&!Number.isFinite(a.noise22.until))return null
   if(a.bolt&&(![10,17].includes(a.bolt.id)||!Number.isFinite(a.bolt.y??0)||!Number.isFinite(a.bolt.yaw??0)))return null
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
const limits={music43:[0,100],effects43:[0,100],radio43:[0,100],lock42:[0,100],touchSens39:[.35,2.1],touchAim39:[.2,1],strength36:[0,100],assist32:[0,100],hud31:[85,135],vertical31:[.25,2],aim31:[.2,1],turnSpeed:[60,140],lookDelay:[.5,4],stick25:[80,135],alpha25:[50,100],rise25:[0,65],distance23:[.8,6],sub:[85,150],type20:[100,140],sens:[.35,2.1],inset:[0,40],buttons:[85,120],opacity:[25,100]}
const choices={station43:stations43.map(x=>x[0]),profile42:['auto','phone','tablet'],phoneMode39:['fixed','soft','travel','classic'],level35:['easy','normal','hard'],guide34:['friendly','normal','survival'],layout31:['standard','keyboard','legacy'],controls30:['fixed','soft','classic','travel'],weather:['auto','sun','mist','rain','storm'],time:['auto','sunset','night'],quality:kinds35,before35:kinds35.filter(k=>k!=='eco')}
const flags='teacher43 hints43 float42 still42 feedback42 autoRun41 fineAim41 switch36 autoAim36 backstep36 map34 haptic35 picked33 autoFollow combatHold turnBack followVehicle steadyView slow25 input29 mouseLook radioStop coach mute tap continuous voice invert toggle reduced lens stats read guidance hearing cinema assist left swap tight'.split(' ')
export function validPrefs(v){
 if(!object(v)||('pads41' in v&&!validPads41(v.pads41)))return false
 if('profiles42' in v){
  const p=v.profiles42
  if(!object(p)||Object.keys(p).length!==2||!['phone','tablet'].every(k=>
    object(p[k])&&Object.keys(p[k]).every(f=>profileKeys42.includes(f))&&validPrefs(p[k])))return false
 }
 for(const name of ['keys','standardKeys31','legacyKeys31','keyboardKeys31'])if(name in v&&(!object(v[name])||!Object.entries(v[name]).every(([k,c])=>/^Key[A-Z]$/.test(k)&&/^Key[A-Z]$/.test(c))))return false
 return Object.entries(limits).every(([key,[min,max]])=>!(key in v)||Number.isFinite(v[key])&&v[key]>=min&&v[key]<=max)
  &&Object.entries(choices).every(([key,options])=>!(key in v)||options.includes(v[key]))
  &&flags.every(key=>!(key in v)||typeof v[key]==='boolean')
}
const unique=v=>Array.isArray(v)&&new Set(v).size===v.length
const count=n=>Number.isSafeInteger(n)&&n>=0
function validRecord(v){
 return ['endings43','endings44'].every(k=>!(k in v)||unique(v[k])&&v[k].every(i=>count(i)&&i<5))&&(!('road35' in v)||validBest35(v.road35))&&['wins','kills','max'].every(f=>!(f in v)||count(v[f]))&&(!('max' in v)||v.max<=3)
  &&['awards','album','outcomes','ends','missions','calls'].every(f=>!(f in v)||unique(v[f])&&v[f].every(x=>typeof x==='string'||count(x)))
  &&(!v.album||v.album.every(c=>/^(?:[A-F]|memory[0-8])$/.test(c)))
  &&(!('times' in v)||object(v.times)&&Object.values(v.times).every(t=>Number.isFinite(t)&&t>=0))
}
// JSON.parse는 마지막 키만 남기므로 원문에서 같은 객체의 중복 키도 거른다.
function checkFields(raw){
 const stack=[]
 for(const [token] of raw.matchAll(/"(?:[^"\\]|\\.)*"\s*:?|[{}]/g)){
  if(token==='{')stack.push(new Set())
  else if(token==='}')stack.pop()
  else if(token.endsWith(':')){
   const key=JSON.parse(token.slice(0,-1)),set=stack.at(-1)
   if(set.has(key))throw Error('duplicate')
   set.add(key)
  }
  if(stack.length>28)throw Error('depth')
 }
}
export const archiveLimit=4000000
function validData(data){
 return object(data)&&Object.entries(data).every(([k,v])=>keys20.includes(k)&&valid20(k,v))&&Object.values(data).some(v=>v!==null)
}
export function valid20(k,v){
 if(v===null)return true
 if(k==='slot'||k==='backup')return safeTree(v)&&!!readMain(v)
 if(['outpost18','outpostBackup','start18'].includes(k))return !!read20(v,true)
 // 구조 무전 기록만 모드/경로/송신 형식의 복합 키를 사용한다.
 if(k==='best'&&object(v)){
  const {runs,...rest}=v
  if(!safeTree(rest)||!validRecord(v))return false
  return runs===undefined||object(runs)&&Object.entries(runs).every(([id,run])=>
   /^(?:[a-zA-Z0-9]+)\/(?:direct|film|sound|dark|kitchen)\/(?:sent|skip)$/.test(id)&&
   object(run)&&safeTree(run)&&['best','count','quiet','bonus'].every(f=>count(run[f])))
 }
 if(!safeTree(v))return false
 if(v?.return34!==undefined||v?.lift34!==undefined){
  const city=v.return34
  return k==='road33'&&canSail34(city)&&typeof v.lift34==='boolean'&&city.return34===undefined&&city.lift34===undefined&&
   !v.road33&&!v.rain26&&!v.signal32&&!!v.run24&&validCoast(city)&&validCoast(v)
 }
 if(['harbor23','handover24','rain26','signal32','road33','road35'].includes(k))return validCoast(v)&&!!v.road33===(k==='road33'||k==='road35')&&!!v.road33?.map===(k==='road35')&&!!v.run24===(k!=='harbor23')&&!!v.rain26===(k==='rain26'||k==='signal32')&&!!v.signal32===(k==='signal32')
 if(k==='level')return ['story','normal','hard','free','last','saga'].includes(v)
 if(k==='intro16')return typeof v==='boolean'
 if(k==='restored20')return unique(v)&&v.every(c=>/^[A-E]$/.test(c))
 if(!object(v))return false
 if(k==='prefs')return validPrefs(v)
 if(k==='daily20')return Object.entries(v).every(([d,n])=>/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().startsWith(d)&&count(n)&&n>0)
 return k==='tutorial20'&&Object.values(v).every(x=>typeof x==='boolean')
}
// 옮긴 자리나 새로 생긴 담장, 말뚝에 닿은 자리는 가까운 빈 곳으로 비켜 세운다.
function settle35(d,old){
 if(d?.road33?.map!=='yeosu'||!Array.isArray(d.cars)||!d.cars.every(object))return d
 // 교문 말뚝 안쪽에 차가 갇히지 않도록 차는 길 쪽으로 뺀다. 오토바이는 드나들 수 있다.
 const caught=(v,i,x,z)=>i<3&&!slim35(v)&&campus35(x,z)>0
 // valid20은 이전 버전에서 없던 장애물을 무시한다. 도보 기록은 읽을 때도 현재 충돌로 확인한다.
 if(valid20('road35',d)&&!d.cars.some((v,i)=>caught(v,i,v.x,v.z))&&
  (d.seat>=0||d.flight43?.active||d.jump25||d.high29||walkable(d,d.x,d.z)))return d
 const copy={...d,cars:d.cars.map(v=>({...v}))},near=(p,ok,most=3)=>{
  if(!Number.isFinite(p.x)||!Number.isFinite(p.z)||ok(p.x,p.z))return
  for(let r=.15;r<most;r+=.15)for(let a=0;a<6.28;a+=.4){const x=p.x+Math.sin(a)*r,z=p.z+Math.cos(a)*r;if(ok(x,z)){p.x=x;p.z=z;return}}
 }
 // 점프하거나 보닛에 올라선 채 저장된 기록은 그 동작을 끝낸 자리에서 잇는다.
 if(copy.jump25)Object.assign(copy,{x:copy.jump25.x,z:copy.jump25.z})
 else if(copy.high29)Object.assign(copy,{x:copy.high29.x,z:copy.high29.z})
 delete copy.jump25;delete copy.high29;delete copy.air29
 copy.cars.forEach((v,i)=>near(v,(x,z)=>clear23(copy,i,x,z,v.yaw)&&!caught(v,i,x,z),9))
 if(copy.seat<0)near(copy,(x,z)=>walkable(copy,x,z))
 else if(copy.cars[copy.seat])Object.assign(copy,{x:copy.cars[copy.seat].x,z:copy.cars[copy.seat].z})
 return valid20('road35',copy)?copy:old
}
// Recover only a provable legacy overflow. The original bytes remain untouched on read.
function coastRecord(k,v){
 if(k==='road35')return settle35(renew35(v),v)
 if(!['rain26','handover24'].includes(k)||!v?.run24)return v
 const {med,spareMed}=v.run24
 if(spareMed!==undefined||!Number.isInteger(med)||med<6||med>8||!Array.isArray(v.found))return v
 const shops=v.field25?.taken
 if(!Array.isArray(shops))return v
 const crates=Number(v.found.includes(0))+2*Number(v.found.includes(4))
 const available=1+2*Number(shops.includes(3))+2*Number(shops.includes(8))+Number(!!v.rain26?.cache)
 if(med>Math.min(5,available)+crates)return v
 const copy={...v,run24:{...v.run24,med:5,spareMed:med-5}}
 return valid20(k,copy)?copy:v
}
export function readArchive(raw){
 if(typeof raw!=='string'||raw.length>archiveLimit||new TextEncoder().encode(raw).length>archiveLimit)throw Error('size')
 const doc=JSON.parse(raw)
 checkFields(raw)
 if(object(doc?.data))for(const key of ['rain26','handover24','road35'])if(Object.hasOwn(doc.data,key))doc.data[key]=coastRecord(key,doc.data[key])
 if(doc?.format!=='ys2050-1'||!validData(doc.data))throw Error('schema')
 return doc.data
}
export function makeStore(getStorage,privateTab=false){
 const cache=new Map(),bad=new Set(),seen=new Map()
 let failed=false,rollbackFailed=false
 function raw(k){
  if(cache.has(k))return cache.get(k)
  if(privateTab)return null
  try{return getStorage().getItem(prefix+k)}catch{failed=true;return null}
 }
 function get(k,d=null){
  try{
   const val=coastRecord(k,JSON.parse(raw(k)))
   if(val===null)return d
   if(!['slot','backup','outpost18','outpostBackup','start18'].includes(k)&&!valid20(k,val))throw Error()
   return val
  }catch{bad.add(k);return d}
 }
 // 여정을 시작하거나 이어 할 때 그 기록을 이 탭의 것으로 잡아 둔다. 그 뒤에 다른 탭이 바꾼 기록은 덮어쓰지 않는다.
 const disk=k=>{try{return getStorage().getItem(prefix+k)}catch{return null}}
 const hold=k=>{if(!privateTab)seen.set(k,disk(k))}
 function stale(k){
  if(privateTab||!seen.has(k))return false
  const now=disk(k),changed=now!==null&&now!==seen.get(k)
  // 저장 공간이 모자라 이 창에만 남았던 사본이 다른 창의 새 기록을 가리지 않게 한다.
  if(changed)cache.delete(k)
  return changed
 }
 function write(k,v){
  if(!keys20.includes(k))return false
  if(['rain26','handover24','harbor23','signal32','road33','road35'].includes(k)){
   v=coastRecord(k,v)
   if(!valid20(k,v))return false
  }
  if(stale(k))return 'stale'
  const data=JSON.stringify(v)
  if(!privateTab)try{
   getStorage().setItem(prefix+k,data)
   if(seen.has(k))seen.set(k,data)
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
  if(privateTab||!object(data)||(Object.keys(data).length&&!validData(data)))return false
  const undo=[]
  try{
   const disk=getStorage()
   const edits=keys20.map(k=>[prefix+k,disk.getItem(prefix+k),data[k]==null?null:JSON.stringify(data[k])])
    .filter(([,old,next])=>old!==next)
   // 먼저 용량을 줄이는 갱신을 적용하고, 누락된 항목은 쓰기가 끝나면 정리한다.
   const delta=([,old,next])=>next===null?Infinity:next.length-(old?.length||0)
   for(const [key,old,next] of edits.sort((a,b)=>delta(a)-delta(b))){
    if(next===null)disk.removeItem(key)
    else disk.setItem(key,next)
    undo.push(()=>old===null?disk.removeItem(key):disk.setItem(key,old))
   }
   cache.clear();bad.clear();seen.clear();return true
  }catch{
   failed=true
   for(const restore of undo.reverse())try{restore()}catch{rollbackFailed=true}
   return false
  }
 }
 return {get,write,hold,stale,bad,get rollbackFailed(){return rollbackFailed},exportFile,replace,get failed(){return failed}}
}
export function download20(name,text,type='application/json'){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([text],{type}))
 a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
