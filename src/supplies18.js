import {phase32} from './hit32.js'
import {salvage} from './gear19.js'
// The first four indices are stable across 13–17 saves.
export const tools18=[
 ['쇠파이프','#d8bc93',2.55,17,2,1,1.02,6,1.4,'짧은 휘두르기 · 가까운 적의 공격을 끊습니다.','M5 20 18 3l3 2L8 22Z'],
 ['구조용 도끼','#ec8b72',2.38,35,4,1,.87,12,2.1,'강한 일격 · 수색 구역의 잠긴 문을 즉시 엽니다.','M5 21 16 4M8 3l11 6 3-5L10 1Z'],
 ['야구방망이','#f7cb81',2.85,25,2,3,1.32,9,1.2,'넓은 스윙으로 최대 세 명을 밀어냅니다.','M3 20l5-5 9-13q6-1 5 5L9 17l-4 5z'],
 ['전기 충격봉','#85e6f4',2.33,30,1,2,.94,7,1.1,'전방 두 명의 움직임을 2.6초 동안 멈춥니다.','M4 20l11-14 4 3L8 22zM17 5l2-3m2 5 2-3'],
 ['권총','#adc6e8',22,11,2,1,.42,24,1,'정밀한 단일 공격 · 8발 탄창 · 큰 소음','M2 7h20v5H10l-2 8H3l2-8H2Z',8,35],
 ['산탄총','#e9ab83',10,31,3,4,.67,30,3.3,'근거리에서 강력한 산탄 · 6m 밖은 피해 감소 · 4발','M2 15 20 4l2 4-14 8-4 5zM9 12l3 5',4,49],
 ['석궁','#b0d392',19,18,4,1,.49,3,2.2,'발각을 줄이는 정밀 사격 · 한 발마다 재장전','M12 2v19M4 7q8 5 16 0L12 17Z',1,39]
].map(([name,tint,range,delay,power,max,arc,sound,kg,detail,shape,cap=0,load=0])=>({name,tint,range,delay,power,max,arc,sound,kg,detail,shape,cap,load}))
tools18.push(...salvage)
export const spec=id=>tools18[id-4]
const natural=(n,d,limit=999)=>Number.isInteger(n)&&n>=0&&n<=limit?n:d
export function provision(s,id){
 const w=spec(id)
 if(!w)return
 const o=s.stock[id]||{}
 const supply=s.mode==='story'?5:['hard','last'].includes(s.mode)?1:3
 s.stock[id]={wear:natural(o.wear,100,100),ammo:natural(o.ammo,w.cap,w.cap),spare:natural(o.spare,w.cap*supply)}
}
export function stockUp(s){
 s.parts18=natural(s.parts18,2)
 const old=s.stock||{}
 s.stock={}
 for(const id of s.loadout.owned)if(spec(id)){s.stock[id]=old[id];provision(s,id)}
 if(s.loading18&&(!spec(s.loading18.id)?.cap||!s.stock[s.loading18.id]||s.loading18.id!==s.loadout.selected||!natural(s.loading18.left,0,66)))delete s.loading18
 if(s.loading18)s.loading18.span=spec(s.loading18.id).load
}
export function weight(s){
 return s.loadout?.owned.reduce((w,id)=>w+(spec(id)?.kg||0),0)||0
}
export function service(s,id,job){
 const w=spec(id),o=s.stock?.[id]
 if(!o||!w||!s.loadout.owned.includes(id))return ''
 if(job==='reload'){
  if(!w.cap||s.loading18||o.ammo===w.cap||!o.spare||s.loadout.selected!==id)return ''
  s.loading18={id,left:w.load,span:w.load}
  return w.name+' 재장전'
 }
 if(!s.parts18)return ''
 if(job==='repair'&&o.wear<100){s.parts18--;o.wear=Math.min(100,o.wear+(s.expedition18?.base20?.bench?85:55));return '내구도 '+o.wear+'%'}
 if(job==='supply'&&w.cap){s.parts18--;o.spare+=id===10?4:w.cap;return '예비 탄약 '+o.spare+'발'}
 return ''
}
// Campaign saves keep the original magazine and reserve as a transaction.
// The load phase determines how many shells can be fired or kept on interruption.
export function staged32(s){
 const j=s.loading18,o=s.stock?.[9],cap=spec(9).cap
 if(j?.id!==9||!o||s.loadout.selected!==9)return 0
 return Math.min(o.spare,cap-o.ammo,Math.floor(phase32(j.left,j.span,cap)))
}
export function interrupt32(s){
 if(s.loading18?.id!==9)return
 const n=staged32(s),o=s.stock?.[9]
 if(n>0){o.ammo+=n;o.spare-=n}
 delete s.loading18
}
export function tickMagazine(s){
 const job=s.loading18
 if(!job||--job.left>0)return
 delete s.loading18
 const o=s.stock[job.id]
 if(!o||s.loadout.selected!==job.id)return
 const add=Math.min(o.spare,spec(job.id).cap-o.ammo)
 o.ammo+=add;o.spare-=add
}
export function spend(s,id){
 const w=spec(id),o=s.stock?.[id]
 if(!w)return true
 if(id===9&&o?.wear&&(o.ammo||staged32(s)))interrupt32(s)
 if(!o||s.loading18||!o.wear)return false
 if(w.cap&&!o.ammo){service(s,id,'reload');return false}
 if(w.cap)o.ammo--
 o.wear=Math.max(0,o.wear-Math.ceil((id===5||id===9||id===13?5:w.cap?2:3)*(s.expedition18?.mods20?.[id]==='edge'?.5:1)))
 return true
}
export function loadText(s,id){
 const w=spec(id),o=s.stock?.[id]
 if(!w||!o)return ''
 if(id===9&&s.loading18?.id===9)return '장전 '+(o.ammo+staged32(s))+' / '+(o.spare-staged32(s))
 return !o.wear?'수리 필요':s.loading18?.id===id?'장전 '+(s.loading18.left/30).toFixed(1):w.cap?o.ammo+' / '+o.spare:'내구 '+o.wear+'%'
}
export function bench(s,i){
 const o=s.stock?.[i],w=spec(i)
 if(!o||!w)return ''
 const b=(job,name)=>'<button data-action="'+job+':'+i+'">'+name+'</button>'
 return '<section class="bench18"><strong>'+w.kg+' kg · 내구 '+o.wear+'%'+(w.cap?' · 탄약 '+o.ammo+' / '+o.spare:'')+'</strong><small>수리 부품 '+s.parts18+'개 · 두 명 처치 시 1개 획득</small><div>'+
 (w.cap&&i===s.loadout.selected&&o.ammo<w.cap&&o.spare?b('reload','재장전'):'')+(o.wear<100?b('repair','수리 · 부품 1개'):'')+(w.cap?b('supply','탄약 제작 · 부품 1개'):'')+'</div></section>'
}
export function kitOrder(s){
 const ids=[...new Set([0,...(s.loadout?.owned||[])])]
 const slots=Array.isArray(s.slots)?[...new Set(s.slots.filter(x=>ids.includes(x)))]:[]
 return [...slots,...ids.filter(x=>!slots.includes(x))]
}
export const streetGear={A:[[4,-4.2,6.1],[8,5.4,4.1]],B:[[5,-3,5]],C:[[10,-2.5,5.2]],D:[[6,-4.6,7.4],[8,4.9,5.6]],E:[[7,-4,5.3]],F:[[9,-3,7.9]]}
