// 한려초의 두 번째 이야기. 이전 무전·발견물·방송 시각을 변경하지 않는 별도 진행 기록.
import {validFinish44,finale44} from './aftermath44.js'
import {createStorm44,validStorm44,stormCmd44,stormTick44,noClock44} from './storm44.js'
import {newBase44,validBase44,help44} from './shelter44.js'
import {capacity44,cellTick44,mission44} from './weather44.js'

export const story44='한려초, 네 번째 신호'
export const chapters44=['이상한 정적','사라진 불빛','마지막 녹화','책장에 남은 흔적','두 개의 목소리','한려관을 열어라','선택의 순간','다가오는 폭풍','마지막 90초','네 번째 신호']
export const chapter44=c=>c.step===8&&noClock44(c)?'안개 속 유도등':chapters44[c.step]
export const filmIndex44=c=>c.paused?c.film:Math.floor(c.phase/49.5)%4
export const circuits44={hall:'복도등',radio:'무전 중계기',gym:'한려관'}
export const shapes44=['삼각형','동그라미','네모']
export const voices44=['해오름','갯바람','물안개','노을빛']
export const track44=c=>(c.seed%4+1)%4
export const crest44=c=>[0,1,2,0].map((v,i)=>i===track44(c)?0:(i+(c.seed>>4))%2+1)
export const channel44=c=>(c.seed>>2)%2
export const answer44=c=>(c.seed>>3)%2
export const sign44=c=>voices44[(c.seed>>5)%4]+' '+(2+c.seed%7)
export const reply44=c=>voices44[((c.seed>>5)+1)%4]+' '+(3+c.seed%7)
export const trace44=c=>['짧게','길게','길게','짧게'].slice(channel44(c),channel44(c)+3)
export const tag44=(c,id)=>'signal44:'+c.seed+'-'+c.seq+':'+id
export const helped44=c=>c.assist||c.tries>=2
export function begin44(d,mode){
 const a=d?.road33,prev=a?.fourth44
 if(a?.map!=='yeosu'||!a.arrived||d.seat>=0||d.flight43?.active)return false
 if(mode==='back'){
  if(!prev?.parked||prev.step===10)return false
  prev.parked=false;d.lights=prev.lamp
  return true
 }
 if(!['free','start'].includes(mode)||prev&&prev.step!==10)return false
 const seed=prev?(prev.seed+23363)%65536:(((a.seed35??d.clock)*29+71)>>>0)%65536
 a.fourth44={v:1,seed,start:d.clock,step:0,part:0,seq:0,miss:0,tries:0,age:0,phase:0,assist:false,free:mode==='free',
  parked:false,cell:capacity44,grid:'',lamp:!!d.lights,prior:!!d.lights,film:0,paused:false,...newBase44(),...createStorm44(),
  endings:prev?.endings||0,ending:-1,confirmed:false,trace:false,decide:false,until:0}
 return true
}
export function park44(d){
 const c=mission44(d.road33)
 if(!c)return false
 c.lamp=!!d.lights;d.lights=c.prior;c.parked=true;c.seq++
 return true
}
const valid=(n,hi)=>Number.isSafeInteger(n)&&n>=0&&n<=hi
const parts=[1,1,1,4,2,6,7,4,5,2,1]
export function validFourth44(d){
 const a=d?.road33,c=a?.fourth44
 if(c===undefined)return true
 return a?.map==='yeosu'&&a.arrived===true&&c?.v===1&&valid(c.seed,65535)&&valid(c.start,d.clock)&&valid(c.step,10)&&valid(c.part,parts[c.step]-1)&&
  valid(c.seq,1e9)&&valid(c.miss,9999)&&valid(c.tries,9999)&&valid(c.age,d.clock)&&valid(c.phase,c.age)&&
  ['parked','free','assist','lamp','prior','paused'].every(k=>typeof c[k]==='boolean')&&
  valid(c.cell,capacity44)&&valid(c.film,3)&&validBase44(c)&&validStorm44(c)&&(c.step<2?c.grid==='':Object.hasOwn(circuits44,c.grid))&&
  valid(c.endings,31)&&validFinish44(a)&&c.until<=d.clock&&(c.step<10?c.ending===-1:valid(c.ending,4)&&!!(c.endings&1<<c.ending)&&!c.parked)
}
export function pulse44(d){
 const c=mission44(d.road33)
 if(!c)return ''
 if(c.step){c.age++;c.phase++}
 const storm=stormTick44(d,c)
 return cellTick44(d,c)||storm
}
export function miss44(c,note){
 c.tries=Math.min(9999,c.tries+1);c.miss=Math.min(9999,c.miss+1)
 return {note,wrong:true}
}
export function advance44(c,note,step=c.step+1,part=0){
 if(c.step!==step)c.phase=0
 c.step=step;c.part=part;c.tries=0
 return {note,advance:true}
}
// 실제 접근 여부는 호출부에서 현재 장소와 행동을 다시 대조한다.
// 버튼마다 차례가 달라 한 패널에서 두 번 누른 요청은 다음 패널에 전달되지 않는다.
export function respond44(d,cmd){
 const c=mission44(d?.road33)
 if(!c||typeof cmd!=='string')return null
 const key=cmd.split(':').at(-1)
 if(cmd!==tag44(c,key))return null
 let result
 if(key==='aid'&&!c.assist){
  c.assist=true;c.cell=capacity44;result={note:'안내등을 밝히고 단서를 표시합니다. 시간과 전지 제한도 풀렸어요.'}
 }else result=inspect44(d,c,key)
 if(!result)return null
 c.seq++
 return result
}
function inspect44(d,c,k){
 switch(c.step){
 case 7:case 8:case 9:
  if(c.step===9&&c.part===1)return finale44(d,c,k,advance44,miss44,reply44(c))
  return stormCmd44(c,k,advance44,miss44)
 case 5:case 6:return help44(d,c,k,advance44,miss44)
 case 0:
  if(k==='receive'){
   d.lights=true
   return advance44(c,'정전입니다. 손전등으로 복도 건너편 전기실을 찾으세요.')
  }
  break
 case 1:
  if(Object.hasOwn(circuits44,k)){
   c.grid=k
   return advance44(c,circuits44[k]+' 연결 · 교실 전자칠판에 녹화가 남아 있어요.')
  }
  break
 case 2:
  if(/^pause[0-3]$/.test(k)&&!c.paused){
   c.film=Number(k.at(-1));c.paused=true
   return {note:'일시 정지 · 앞뒤로 한 장면씩 살펴보세요.'}
  }
  if(!c.paused)break
  if(k==='play'){c.paused=false;return {}}
  if(k==='before'||k==='after'){c.film=(c.film+(k==='after'?1:3))%4;return {}}
  if(k==='capture'){
   if(c.film!==track44(c))return miss44(c,'이 장면은 삼각 무늬가 없어요. 바로 옆 장면을 볼까요?')
   return advance44(c,'삼각 무늬를 찾았습니다. 복도 벽화 옆 긴 벤치를 살펴보세요.')
  }
  break
 case 3:
  if(c.part===0&&k==='drawer'){
   c.cell=capacity44
   return advance44(c,'새 전지와 전파 수첩을 찾았어요. 계단을 올라 도서실 창가로 가세요.',3,1)
  }
  if(c.part===1&&k==='raise')return advance44(c,'겹친 빛이 갈라졌어요. 창가에서 짧고 긴 신호를 읽으세요.',3,2)
  if(c.part===2&&k==='trace')return advance44(c,'기록한 빛의 순서와 같은 신호를 독서 쉼터에서 찾으세요.',3,3)
  if(c.part===3&&['slot0','slot1'].includes(k)){
   if(k!=='slot'+channel44(c))return miss44(c,'이쪽은 빈 주파수예요. 창가에서 본 빛과 길이가 같은 칸을 찾아보세요.')
   return advance44(c,'귀항선의 호출 부호는 ‘'+sign44(c)+'’. 방송실로 가세요.')
  }
  break
 case 4:
  if(c.part===0&&k==='send')return advance44(c,'발신 완료 · 두 개의 답신이 도착했어요.',4,1)
  if(c.part===1&&['band0','band1'].includes(k)){
   if(k!=='band'+answer44(c))return miss44(c,'우리 목소리가 그대로 돌아왔어요. 다른 이름과 하나 큰 숫자로 대답하는 쪽이 배예요.')
   return advance44(c,'“여수, 여기는 귀항선. 한려관에 불을 밝혀 주세요.”')
  }
  break
 }
 return null
}
