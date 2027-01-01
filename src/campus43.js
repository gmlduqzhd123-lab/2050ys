import {tasks35,empty35} from './rooms35.js'

// 한려초의 마지막 무전. 교내 활동의 시간·위치·번호는 전부 이야기 속 설정이다.
// 기존 도착과 방송 기록을 그대로 이어 쓴다. 스스로 작전을 선택하기 전에는 기존 3단계가 동작한다.
export const campaign43='한려초, 마지막 무전'
export const badges43=['바람개비','파도','등대']
export const relays43=['안테나','교실','방송실']
export const gear43=['붕대','담요','따뜻한 수프']
export const teams43=[
 {call:'부두팀',clue:'발을 접질렸어요. 구급함에서 발목을 감쌀 걸 찾고 있어요.',item:0,at:'여객선터미널',sign:'닻'},
 {call:'공원팀',clue:'비에 젖었어요. 어깨에 덮을 마른 것이 필요해요.',item:1,at:'여문공원',sign:'나뭇잎'},
 {call:'고개팀',clue:'오전부터 빈속이에요. 따뜻한 한 끼면 힘이 날 것 같아요.',item:2,at:'한재고개',sign:'산'}
]
export const archives43=[
 [3,'교실 사물함','정전 직전에 들어온 신호에는 발신지 대신 파도 소리만 남아 있었다.'],
 [5,'과학실 보관장','전파 기록에서 신호가 항구 쪽으로 되돌아간 흔적을 찾았다.'],
 [2,'구호 교실 물품 책상','이 신호는 먼바다에 남은 마지막 배가 보낸 답장이었다.']
]
export const archiveCount43=a=>Array.isArray(a.inside?.taken)?archives43.filter(([id])=>a.inside.taken.includes(id)).length:0
const station=(id,room,a,b,short,goal,verb)=>({id,room,a,b,short,goal,verb})
const supply=[station('clinic','clinic',-29.64,-3.34,'보건실','보건실에서 구급 가방 꾸리기','구급 가방 꾸리기'),station('cafe','cafe',-43.09,-3.29,'급식실','급식실에서 식사 챙기기','식사 나누기')]
export const missions43=[
 station('gate','lobby',-15.65,-2.09,'현관','현관 안내대에서 무전 받기','무전 수신'),
 {...tasks35[0],verb:'회로 연결',goal:'전기실에서 회로 연결하기'},
 supply[0],
 station('tv','class',-3.55,-3.8,'교실','교실 화면에서 발신지 찾기','녹화 화면 확인'),
 {...tasks35[1],verb:'기록 카드 맞추기',goal:'2층 도서실에서 암호 찾기'},
 station('signal','science',27.91,-3.69,'과학실','과학실에서 주파수 맞추기','수신기 조정'),
 {...tasks35[2],verb:'구조 방송 시작'},
 station('aid','shelter',-8.84,-5.55,'구호 교실','구호 교실에서 보급품 나누기','보급품 나누기'),
 station('sky','class',-3.55,-3.8,'교실','교실 화면에서 착륙 신호 보내기','헬기 유도'),
 station('final','lobby',-15.65,-2.09,'현관','현관 무전기로 마지막 답장 보내기','답장 선택')
]
export const titles43=['잡음 속의 목소리','세 개의 불빛','구호 가방','끊어진 영상','사라진 책갈피','파도 사이의 신호','여기는 한려초','늦은 저녁','밤하늘의 등대','마지막 답장']
export const epilogues43=[
 ['생존','오늘은 여기까지','교문 옆 불빛이 어둑한 길에 번졌다. 모두가 무사한 첫날 밤이었다. 무전기 옆에는 내일의 당번표가 놓였다.'],
 ['구호소의 영웅','구호소에 남기','아침이 밝자 운동장에 따뜻한 수프 냄새가 퍼졌다. 한려초의 불빛을 찾아온 사람들은 이번에는 서로의 안부를 물었다.'],
 ['마지막 비행','섬으로 보급품 보내기','헬기가 교정 위를 크게 돌았다. 수평선 너머에서 오래 기다린 목소리가 도착했다. “상자가 보여요. 고마워요.”'],
 ['여수의 희망','세 팀을 구조망으로 잇기','부두, 공원, 고개에서 차례로 불빛이 켜졌다. 혼자 듣던 주파수는 이제 여수 어느 골목에서도 들을 수 있는 아침 방송이 됐다.'],
 ['숨겨진 진실','바다로 답신 보내기','세 기록을 한데 포개자 배의 호출 부호가 드러났다. 마침내 먼바다에서 목소리가 돌아왔다. “여수, 여기는 귀항선. 불빛을 따라 돌아갑니다.”']
]
export function current43(a){
 const c=a?.campus43
 if(!c||c.step>=10)return null
 return c.step===2?supply[c.part]:missions43[c.step]
}
export function newCampus43(d,again=false){
 const a=d?.road33,last=a?.campus43
 if(!a?.arrived||a.map!=='yeosu'||d.seat>=0||d.flight43?.active)return false
 // 교내 작전만 새로 시작한다. 수집품, 도착 기록과 첫 방송 시각은 같은 여정에 남긴다.
 if(again?last?.step!==10:!!last)return false
 const n=again?(last.seed+19937)%65536:(((a.seed35??d.clock)*43+19)>>>0)%65536
 a.campus43={v:1,seed:n,start:d.clock,weather:d.weather==='rain'?1:d.night?2:0,step:0,part:0,miss:0,helps:0,
  dial:n%9,grid:12,priority:-1,mode:-1,choice:-1,archive:0,until:0}
 return true
}
const orders=[[1,2,0],[0,2,1],[2,0,1],[2,1,0],[0,1,2],[1,0,2]]
export const order43=c=>orders[(c.seed+c.weather)%6]
export const pattern43=c=>orders[(c.seed*5+3+c.weather)%6]
export const radioCode43=c=>order43(c).map(k=>[1+c.seed%3,4+(c.seed>>3)%3,7+(c.seed>>6)%3][k])
export const stationNum43=c=>(c.seed+4+c.weather)%9
export const dialText43=x=>(91.2+.2*x).toFixed(1)
export const person43=c=>teams43[order43(c)[c.part%3]]
export const team43=c=>teams43[c.priority]||teams43[order43(c)[0]]
export const weather43=c=>['해가 지기 전','비바람','야간 정전'][c.weather]
export const batch43=c=>[2+c.seed%3,1+(c.seed>>3)%2]
export const amount43=c=>batch43(c).reduce((a,b)=>a+b,0)
export const points43=c=>[c.seed%2?4:0,c.seed%2?20:24,(c.seed%2?0:4)+10]
export const validEnds43=a=>{
 const c=a.campus43
 return [true,true,true,c.mode===0,archiveCount43(a)===3]
}
const moves={up:-5,down:5,left:-1,right:1}
export const direction43=(grid,goal)=>grid%5<goal%5?'right':grid%5>goal%5?'left':grid<goal?'down':'up'
export const arrows43={up:'↑',down:'↓',left:'←',right:'→'}
const parts=[1,3,2,1,3,1,4,3,3,1,1]
const safe=(x,lo,hi)=>Number.isInteger(x)&&x>=lo&&x<=hi
export function validCampus43(d){
 const a=d?.road33,c=a?.campus43
 if(c===undefined)return true
 return a.map==='yeosu'&&a.arrived===true&&c?.v===1&&safe(c.seed,0,65535)&&safe(c.start,0,d.clock)&&safe(c.step,0,10)&&safe(c.part,0,parts[c.step]-1)&&
  safe(c.weather,0,2)&&safe(c.miss,0,999)&&safe(c.helps,0,999)&&safe(c.dial,0,8)&&safe(c.grid,0,24)&&
  (c.step?safe(c.priority,0,2):c.priority===-1)&&(c.step>6?safe(c.mode,0,1):c.mode===-1)&&
  (c.step===10?safe(c.choice,0,4)&&safe(c.until,c.start,d.clock):c.choice===-1&&c.until===0)&&
  (c.help===undefined||typeof c.help==='boolean')&&(c.tries===undefined||safe(c.tries,0,999))&&
  safe(c.archive,0,3)&&(c.step<=1||!!a.inside?.power)&&(c.step<=4||!!a.inside?.sheet)&&(c.step<=6||!!a.inside?.cast)&&
  (c.step!==10?c.archive===0:Array.isArray(a.inside?.taken)&&c.archive<=archiveCount43(a)&&(c.choice!==3||c.mode===0)&&(c.choice!==4||c.archive===3))
}
// 단계와 차례를 버튼에 함께 기록한다. 빠르게 두 번 누르거나 예전 패널의 명령이 늦게 도착해도 한 번만 처리한다.
export const stepKey43=c=>[c.step,c.part,c.step===5?c.dial:c.step===8?c.grid:0].join('-')
export const code43=(c,choice)=>'campus43:'+stepKey43(c)+':'+choice
export const helped43=c=>!!(c.help||c.tries>=2)
const ok=(c,k)=>Number(k)===c&&String(c)===k
export function tryCampus43(d,cmd){
 const a=d.road33,c=a?.campus43
 if(!current43(a)||!validCampus43(d))return null
 const [type,when,k,extra]=cmd.split(':')
 if(type!=='campus43'||extra!==undefined||when!==stepKey43(c))return null
 if(k==='hint'){
  if(!c.help)c.helps=Math.min(999,c.helps+1)
  c.help=true;return {note:'단서를 더 자세히 표시했어요.'}
 }
 const step=c.step,part=c.part
 function wrong(note){c.miss=Math.min(999,c.miss+1);c.tries=Math.min(999,(c.tries||0)+1);return {bad:true,note}}
 let note='',event=''
 switch(step){
  case 0:
   if(!['0','1','2'].includes(k))return null
   c.priority=Number(k);note=team43(c).call+'의 신호를 먼저 추적합니다.';break
  case 1:
   if(!ok(order43(c)[part],k))return wrong('불빛의 순서를 다시 보세요. 앞서 켠 불은 그대로예요.')
   if(part===2)event='power'
   note=event?'전기가 돌아왔습니다.':'불빛이 켜졌어요.';break
  case 2:
   if(!part){
    if(k!=='kit')return wrong('물과 식사는 급식실에 있어요. 구급 가방부터 챙기세요.')
    note='구급 가방을 챙겼습니다. 급식실에서 식사를 나눌 차례예요.'
   }else{
    if(!ok(amount43(c),k))return wrong('두 곳의 인원수를 더하세요. 한 사람에게 한 그릇씩 나눠 줍니다.')
    note='구호품과 따뜻한 식사를 준비했어요.'
   }
   break
  case 3:
   if(!ok(c.priority,k))return wrong('처음 선택한 팀의 무전과 화면 속 상징을 맞춰 보세요.')
   note=team43(c).at+'의 신호를 찾았어요. 도서실 기록을 대조하세요.';break
  case 4:
   if(!ok(pattern43(c)[part],k))return wrong('시간이 가장 이른 카드부터 눌러 보세요.')
   if(part===2)event='sheet'
   note=event?'주파수표를 찾았어요. 암호는 '+radioCode43(c).join(' ')+'입니다.':'기록 한 장을 복원했어요.';break
  case 5:
   if(k==='plus'||k==='minus'){
    c.dial=(9+c.dial+(k==='plus'?1:-1))%9;return {tune:true,note:c.dial===stationNum43(c)?'신호가 선명해졌어요. 수신을 누르세요.':'다이얼을 돌려 가장 큰 파형을 찾으세요.'}
   }
   if(k!=='tune')return null
   if(c.dial!==stationNum43(c))return wrong('잡음이 남아 있어요. 표시된 주파수와 다이얼을 맞추세요.')
   note='구호소와 교신했어요. 이제 방송실로 가세요.';break
  case 6:
   if(part<3){
    if(!ok(radioCode43(c)[part],k))return wrong('도서실에서 찾은 암호를 왼쪽부터 입력하세요.')
    note=part===2?'연결됐어요. 방송을 고르세요.':'신호 확인'
   }else{
    if(k!=='network'&&k!=='direct')return null
    c.mode=k==='network'?0:1;event='cast'
    note=c.mode?'먼저 응답한 팀이 다른 두 팀을 부릅니다.':'세 팀에 같은 신호를 보내 구조망을 연결했어요.'
   }
   break
  case 7:
   if(!ok(person43(c).item,k))return wrong('요청을 한 번 더 읽어 보세요. 물품은 줄어들지 않습니다.')
   note=person43(c).call+'에 '+gear43[Number(k)]+' 전달 완료';break
  case 8:{
   if(!Object.hasOwn(moves,k))return null
   const next=c.grid+moves[k]
   if(next<0||next>24||Math.abs(next%5-c.grid%5)>1)return {bad:true,note:'신호판의 가장자리입니다. 방향을 바꿔 보세요.'}
   c.grid=next
   if(c.grid!==points43(c)[part])return {move:true,note:'현재 켜진 번호까지 불빛을 옮기세요.'}
   note=part===2?'헬기가 안전하게 내렸습니다.':'유도등 '+(part+1)+'번 확인';break
  }
  case 9:
   if(!/^[0-4]$/.test(k)||!validEnds43(a)[Number(k)])return null
   c.choice=Number(k);c.archive=archiveCount43(a);c.until=d.clock
   note=epilogues43[c.choice][0];break
 }
 c.help=false;c.tries=0;c.part++
 if(c.part===parts[step]){c.part=0;c.step++}
 const fresh=event&&!a.inside?.[event]
 if(fresh)(a.inside??=empty35())[event]=true
 return {note,event:fresh?event:'',advance:c.step!==step||step===2,complete:c.step===10}
}
