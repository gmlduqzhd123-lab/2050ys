import {stores25,shopAt25} from './blocks25.js'
import {packBandages} from './handover24.js'
import {issue24} from './arsenal24.js'
const actionHint=(key,label)=>key?key+' · '+label:label+' 버튼'
const goods={
 police:{ammo:2,lure:1},roof:{scope:1},tackle:{vest:1,flare:2,bag:1},
 drug:{med:2,aid:1,pain:1},fuel:{fuel:3,battery:1},mart:{water:2,food:2,can:1},
 shop:{repair:2,hull:2,tools:1},armor:{armor:2,cell:2},aid:{med:2,aid:1,cell:2}
}
export const names25={ammo:'탄약 묶음',lure:'유인기',scope:'쌍안경',vest:'구명조끼',flare:'조명탄',bag:'방수 가방',med:'붕대',aid:'구급상자',pain:'진통제',fuel:'연료통',battery:'배터리',water:'생수',food:'비상식량',can:'통조림',repair:'차량 수리 키트',hull:'선박 수리 키트',tools:'수리 공구',armor:'방호판',cell:'손전등 전지',fire:'화염병',flash:'휴대용 조명탄',smoke:'연막탄'}
const delta=(d,p)=>Math.hypot(d.x-p.x,d.z-p.z)
export function supplySite25(d){
 if(!d.field25||d.seat>=0)return
 const p=shopAt25(d.x,d.z)
 if(p&&(p.kind==='roof'||!d.field25.taken.includes(p.id))&&delta(d,p)<2.75)return p
}
export function gather25(d,interact='E'){
 const p=supplySite25(d),f=d.field25
 if(!p)return ''
 if(p.kind==='roof'){f.roof=true;f.recon=true}
 if(f.taken.includes(p.id))return '옥상 정찰 중 · '+actionHint(interact,'내려가기')
 f.taken.push(p.id)
 if(f.pin===p.id)delete f.pin
 const found=p.kind==='shop'&&d.rain26?['방수 퓨즈']:[]
 for(const [id,n] of Object.entries(goods[p.kind])){
  const name=names25[id]
  if(id==='ammo'){
   d.kit??=issue24()
   for(const k of [2,3,5])d.kit.reserve[k]=Math.min(200,d.kit.reserve[k]+n*(k===2?6:3))
  }else if(id in d.items)d.items[id]=Math.min(90,d.items[id]+n)
  else if(id==='med'&&d.run24)packBandages(d,n)
  else if(d.run24&&id in d.run24)d.run24[id]=Math.min(5,d.run24[id]+n)
  else{
   const key=({med:'aid',food:'can',lure:'cell'})[id]||id
   f.pack[key]=(f.pack[key]||0)+n
   found.push(names25[key]);continue
  }
  found.push(name)
 }
 if(f.signal===p.id+1){
  f.heard=true
  d.items.flare=Math.min(100,d.items.flare+1)
  return '구조 신호 전달 완료 · 조명탄 1개 추가'
 }
 return p.kind==='roof'?'옥상 정찰 중 · 위험 위치 확인 · '+actionHint(interact,'내려가기'):found.join(' · ')+' 획득'
}
export function consume25(d,key,interact='E'){
 const f=d.field25,a=d.run24,p=f?.pack
 if(!p?.[key]||!Object.hasOwn(names25,key))return '보유한 물자가 없습니다.'
 if(key==='scope'){if(d.seat>=0)return '하차 후 사용할 수 있습니다.';f.optic=!f.optic;return f.optic?'쌍안경 사용 중 · '+actionHint(interact,'쌍안경 닫기'):'쌍안경을 닫았습니다.'}
 if(key==='vest')return '착용 중 · 인양 속도 증가'
 if(key==='armor')return '착용 중 · 다음 피격 피해 감소'
 if(key==='tools'){
  const v=d.cars[d.seat]
  if(!v||v.hp>=100)return '파손된 차량이나 배에 탑승한 뒤 사용하세요.'
  v.hp=Math.min(100,v.hp+36);if(v.hp===100){v.glass=false;delete v.damage25}
 }else if(key==='water'||key==='can'){
  if(d.stamina25>=100&&(!a||a.health===100))return '건강한 상태입니다.'
  d.stamina25=100
  if(a)a.health=Math.min(100,a.health+(key==='can'?32:8))
 }else if(key==='aid'){
  if(!a||a.health===100){if(!a&&d.stamina25<100)d.stamina25=100;else return '치료할 상처가 없습니다.'}
  else a.health=100
 }else if(key==='pain'){if(f.buff>d.clock)return '진통제가 작용하고 있습니다.';f.buff=d.clock+900}
 else if(key==='cell'){if(f.light>d.clock)return '이미 밝게 비추고 있습니다.';f.light=d.clock+1800;d.lights=true}
 else return ''
 if(d.rain26)d.rain26.used++
 p[key]--
 return names25[key]+' 사용'
}
export function inventory25(d,b,interact='E'){
 const p=d.field25?.pack
 if(!p)return ''
 const stock=Object.keys(p).filter(id=>p[id]>0&&Object.hasOwn(names25,id))
 const a=d.run24
 const advice=a?.health<55?'상처 치료를 권합니다.':d.seat>=0&&d.cars[d.seat].hp<60?'정비 후 출발을 권합니다.':d.passengers24&&a&&!a.treated?'붕대로 구조한 생존자를 치료하세요.':''
 return (advice?'<p>'+advice+'</p>':'')+(stock.length?'<div class="routes18">'+stock.map(id=>b('item25:'+id,names25[id]+' × '+p[id],['armor','vest'].includes(id)?'자동 적용':'사용')).join('')+'</div>':'<small>가게 안에서 '+(interact?interact+' 키를':'수색 버튼을')+' 눌러 보급품을 찾으세요.</small>')
}
export function validField25(d){
 const f=d.field25
 const int=(n,max=1e10)=>Number.isSafeInteger(n)&&n>=0&&n<=max
 if(!f)return f===undefined
 if(f.type!==1||!Array.isArray(f.taken)||new Set(f.taken).size!==f.taken.length||f.taken.some(n=>!int(n,stores25.length-1)))return false
 if(!f.pack||typeof f.pack!=='object'||Array.isArray(f.pack)||Object.entries(f.pack).some(([k,v])=>!Object.hasOwn(names25,k)||!int(v,20)))return false
 if(f.pin!=null&&!int(f.pin,stores25.length-1)||!Number.isFinite(d.stamina25)||d.stamina25<0||d.stamina25>100)return false
 if(f.roof&&(!f.recon||d.seat!==-1||supplySite25(d)?.kind!=='roof'))return false
 if(f.optic&&!f.pack.scope||f.signal!=null&&!int(f.signal,stores25.length)||f.heard!=null&&typeof f.heard!=='boolean')return false
 return ['roof','optic','recon','auto','grid'].every(k=>f[k]==null||typeof f[k]==='boolean')&&['light','buff','start','sos','signal'].every(k=>f[k]==null||int(f[k]))
}
