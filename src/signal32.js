// New coastal sortie. Only flags are persisted, never the pictures or the renderer.
export const title32='세 지붕 아래의 구조 신호'
export function start32(d){
 d.signal32={version:1,photo:false,pad:'held'}
 Object.assign(d,{x:-6,z:4.8,yaw:-1.14})
 d.rain26.safe=1
 return d
}
export function valid32(d){
 const s=d.signal32
 if(s===undefined)return true
 if(!s||!d.rain26||!d.run24||s.version!==1||typeof s.photo!=='boolean')return false
 if(!['held','gate','cargo','usedGate','usedCargo'].includes(s.pad))return false
 const grip=s.grip
 if(grip!==undefined&&(!grip||!Number.isInteger(grip.i)||grip.i<0||grip.i>=6||
   d.seat!==-1||d.run24.winch!==-1||!Number.isSafeInteger(grip.start)||grip.start<0||
   grip.start>d.clock||d.clock-grip.start>=9||d.reach24?.start!==grip.start))return false
 if(!s.photo&&(d.run24.winch!==-2||s.pad!=='held')||s.pad==='usedCargo'&&d.run24.winch===-2)return false
 if((d.passengers24||d.hoist24?.key==='구조')&&d.run24.winch===-2)return false
 return (!d.passengers24||d.passengers24===2)&&(!d.finish||d.passengers24===2&&d.done.length===3)
}
export const area32=(d,i,names)=>!d.signal32?names[i]:i===0?'여객선터미널':Math.abs((d.cars[d.seat]||d).x+6)<19?'이순신광장':names[i]
export const plaza32=(d,x,z,r)=>!!d.signal32&&Math.abs(x+6)<4.42+r&&z< -5.92+r&&z> -12.2-r
export function spot32(d){
 const s=d.signal32
 if(!s||s.photo||d.field25?.roof||d.field25?.optic)return
 const p=d.cars[d.seat]||d
 if(p.z< -11&&Math.abs(p.x+56)<4){s.photo=true;return}
 const dx=-56-p.x,dz=-13-p.z,r=Math.hypot(dx,dz)
 if(r<63&&p.z> -11&&p.z<50&&Math.abs(dx)<32&&dx*Math.sin(p.yaw)-dz*Math.cos(p.yaw)>.95*r)s.photo=true
}
export const pumping32=d=>!!d.signal32&&d.seat===-1&&Math.abs(d.x+56)<6&&d.z< -9&&d.z> -27&&d.clock%480<240
export function reserve32(d,mode){
 const s=d.signal32
 if(!s?.photo||!['held','gate','cargo'].includes(mode)||s.pad.startsWith('used'))return ''
 s.pad=mode
 return mode==='held'?'소음 방지 고무 보관':mode==='gate'?'다음 셔터 작동음 차단':'다음 차량 적재음 차단'
}
export function quiet32(d,key){
 if(d.signal32?.pad!==key)return false
 d.signal32.pad=key==='gate'?'usedGate':'usedCargo'
 d.rain26.used++
 return true
}
// Ownership stays with the backpack until the reaching hand contacts the mount.
// A save in this window contains only the target and start tick.
export function reach32(d,i){
 const v=d.cars[i]
 d.signal32.grip={i,start:d.clock}
 d.reach24={x:v.x,z:v.z,start:d.clock}
 return '인양 장치 전달 중'
}
export function cancel32(d){
 if(d.signal32?.grip){delete d.signal32.grip;delete d.reach24}
}
export function load32(d,i){
 if(!d.signal32||i>=3||d.run24.winch!==-1||quiet32(d,'cargo'))return
 const v=d.cars[i]
 d.rain26.noise++
 d.sound24={x:v.x,z:v.z,radius:i===2?12:22,until:d.clock+50,lure:true}
}
const record=(id,alt,label)=>'<figure><img src="'+(globalThis.files?.[id]||'assets/'+id+'.webp')+'" alt="'+alt+'"><figcaption>'+label+'</figcaption></figure>'
export function photo32(compare=false){
 return '<div class="record32">'+record('threeRoofs32','바닷가 흰 시장 건물 위 세 개의 노란 지붕','기록 사진 · 여수시 여수관광문화 · 여수수산시장 · 공공누리 제1유형')+
 (compare?record('return32','구조대가 귀환한 등대와 바닷길','2050년 · 하멜등대 귀환 지점 · 게임 장면'):'')+'</div>'
}
const pads={held:'보관 중',gate:'셔터에 사용 예정',cargo:'차량 적재에 사용 예정',usedGate:'셔터 작동음 차단 완료',usedCargo:'차량 적재음 차단 완료'}
export function journal32(d,b,map){
 const s=d.signal32
 if(!s)return ''
 let html='<strong>'+title32+'</strong>'
 if(map){
  if(!s.photo)return html+'<p>물에 젖은 사진이 있습니다. 도보로 사진을 확인하거나 시장의 노란 지붕 세 개를 바라보세요.</p>'
  return html+photo32(!!d.finish)+(d.finish?'<p>두 명 구조 완료 · '+pads[s.pad]+'</p>':
   '<p>광장 서쪽 수산시장 → 인양 장치 → 종포 부두 → 해상 임무 3건 → 하멜등대 하선</p><small>펌프가 돌 때 발소리가 줄어듭니다. 총성은 그대로 들립니다. 쇠파이프로 닫힌 셔터를 쳐서 감염자를 유인할 수 있습니다.</small><p>오동 정비소의 퓨즈 한 개로 시장 작업등을 유지하거나 부두 안내 거리를 늘릴 수 있습니다.</p>')
 }
 if(!s.photo)return html+'<p>먼저 사진을 확인하세요.</p>'
 html+='<p>소음 방지 고무 한 장 · '+pads[s.pad]+'</p>'
 if(d.finish||s.pad.startsWith('used'))return html
 return html+'<div class="routes18">'+(s.pad!=='gate'?b('pad32:gate','셔터 소음 차단','다음 작동 1회'):'')+(s.pad!=='cargo'?b('pad32:cargo','적재 소음 차단','차에 실을 때 1회'):'')+(s.pad!=='held'?b('pad32:held','사용 예약 취소'):'')+'</div>'
}
