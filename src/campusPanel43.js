import {campaign43,missions43,titles43,teams43,order43,relays43,pattern43,radioCode43,stationNum43,dialText43,
 gear43,epilogues43,weather43,team43,person43,amount43,batch43,current43,code43,helped43,
 points43,arrows43,direction43,archives43,archiveCount43,validEnds43} from './campus43.js'

export const intro43=(d,b)=>{
 const a=d.road33,c=a.campus43
 if(c?.step===10)return b('campusEnd43','마지막 무전 · '+epilogues43[c.choice][0],'결말과 발견한 기록 다시 보기','primary')
 if(c)return b('resume','구조 작전 계속하기 · '+(c.step+1)+'/10',current43(a).goal,'primary')
 if(d.seat>=0||d.flight43?.active)return '<p>내린 뒤 임무 결과에서 마지막 무전을 시작할 수 있습니다.</p>'
 return '<div class="brief43">'+b('campusStart43',campaign43,'구조 작전 시작 · 10단계 · 결말 5개','primary')+
  '<p>교실과 도서실에서 끊긴 신호를 찾으세요. 전투는 없어요. 중간에 멈춰도 하던 단계부터 이어 할 수 있어요.</p></div>'
}
const clock43=(n)=>Math.floor(n/1800)+'분 '+(Math.floor(n/30)%60)+'초'
function stars43(step){
 return '<div class="stages43" aria-label="작전 10단계 중 '+Math.min(10,step+1)+'단계">'+titles43.map((title,i)=>
 '<i title="'+title+'" class="'+(i<step?'done':i===step?'next':'')+'"></i>').join('')+'</div>'
}
export function archive43(a){
 const count=archiveCount43(a)
 return '<details class="archive43"><summary>바다에서 온 기록 '+count+'/3</summary>'+
  archives43.map(([id,at,content])=>'<p>'+(a.inside?.taken?.includes(id)?'<strong>✓ '+at+'</strong>　'+content:'○ '+at+'에서 찾아보세요.')+'</p>').join('')+'</details>'
}
export function log43(a){
 const c=a.campus43
 if(!c)return ''
 const mark=current43(a)
 return '<div class="log43"><strong>'+campaign43+'　'+(mark?c.step+1:10)+'/10</strong>'+stars43(c.step)+
  '<p>'+(mark?'<b>'+titles43[c.step]+'</b>　'+mark.goal:'결말　'+epilogues43[c.choice][0])+'</p>'+
  (c.step>=5&&c.step<=6?'<p>기록 카드　'+radioCode43(c).join(' · ')+'　'+dialText43(stationNum43(c))+' MHz</p>':'')+
  archive43(a)+'<details><summary>작전 순서 보기</summary><ol>'+missions43.map((q,i)=>'<li'+(i===c.step?' aria-current="step"':'')+'>'+(i<c.step?'✓ ':'')+(i===2?'보건실과 급식실에서 구호품 챙기기':q.goal)+'</li>').join('')+'</ol></details></div>'
}
export function next43(a,note){
 const q=current43(a)
 return note+' 다음은 '+q.short+'입니다.'
}
const label=(name,val)=>'<div class="label43"><small>'+name+'</small><strong>'+val+'</strong></div>'
const tiles=(s,k='')=>'<div class="tiles43 '+k+'">'+s+'</div>'
const glyphs=[
 '<path d="M18 8h12M24 8v32M13 21h22M6 25q2 15 18 15t18-15M3 31l3-6 6 3m24 0 6-3 3 6"/><circle cx="24" cy="8" r="5"/>',
 '<path d="M10 37C1 13 28 14 39 5Q46 42 14 39M5 46l26-29m-12 13h10m-6-4v-7"/>',
 '<path d="M3 39 18 12 29 32 36 21 46 39ZM13 21l6 3 4-3"/><circle cx="32" cy="10" r="4"/>'
]
const glyph=(i)=>'<svg viewBox="0 0 48 48" aria-hidden="true" stroke="currentColor" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round" fill="none">'+glyphs[i]+'</svg>'
const lamps=(values,n)=>'<div class="lamps43">'+values.map((v,i)=>'<i class="'+(n>i?'done':n===i?'next':'')+'">'+(n>i?'✓ ':'')+v+'</i>').join('')+'</div>'
const waves=(pos,goal)=>{
 const strength=1-Math.abs(pos-goal)/9
 const bar=Array.from({length:33},(_,i)=>{
  const m=Math.abs(Math.cos(i*.55))*Math.exp(-Math.abs(i-16)*.042)*strength**3
  return '<i style="height:'+Math.round(8+87*m)+'%"></i>'
 }).join('')
 return '<div aria-hidden="true" class="waves43'+(pos===goal?' lock':'')+'">'+bar+'</div>'
}
function landing43(c,b){
 const goals=points43(c),at=goals[c.part],dir=direction43(c.grid,at),hint=helped43(c)?arrows43[dir]:''
 const sky=Array.from({length:25},(_,i)=>{
  const j=goals.indexOf(i)
  return '<i class="'+(i===c.grid?'here':j<0?'':j<c.part?'done':j===c.part?'next':'')+'">'+(i===c.grid?'✣':j<0?'':j<c.part?'✓':j+1)+'</i>'
 }).join('')
 const cell=i=>Math.floor(i/5)+1+'행 '+(i%5+1)+'열'
 const pad=Object.entries(arrows43).map(([key,arrow],i)=>'<button type="button" data-action="'+code43(c,key)+'" class="sky'+i+(hint===arrow?' suggest43':'')+'" aria-label="'+['위','아래','왼쪽','오른쪽'][i]+'">'+arrow+'</button>').join('')
 return '<div class="signal43"><div class="sky43" role="img" aria-label="현재 '+cell(c.grid)+', 목표 '+cell(at)+'">'+sky+
 '</div><div class="guide43"><b>유도등 '+(c.part+1)+'/3</b><div>'+pad+'</div><small>방향키 또는 버튼으로 이동</small></div></div>'
}
// 각 판은 현재 저장된 차례로 다시 그린다. 이동 중에 기기를 돌리거나 메뉴를 닫아도 정답이 바뀌지 않는다.
export function play43(d,b,pane,feedback={}){
 const a=d.road33,c=a.campus43,mark=current43(a)
 if(!mark)return ''
 const stage=c.step,i=c.part,team=team43(c),show=helped43(c),order=order43(c)
 const choice=(id,name,sub='',best=false)=>b(code43(c,id),name,sub,show&&best?'suggest43':'')
 let ask='',body='',hint='',buttons=''
 if(stage===0){
  ask='“한려초, 들리나요?” 첫 신호를 골라 주세요.'
  body=waves(4,6)
  buttons=tiles(teams43.map((g,n)=>choice(n,glyph(n)+g.call,g.at)).join(''))
  hint='어느 팀이든 괜찮아요. 선택한 팀의 상징을 교실 화면에서 찾게 됩니다.'
 }else if(stage===1){
  ask='불이 꺼졌어요. 위에 적힌 순서대로 스위치 세 개를 켜세요.'
  body=lamps(order.map((k,n)=>(n+1)+' '+relays43[k]),i)
  buttons=tiles(relays43.map((r,n)=>choice(n,r,'스위치 '+(n+1),n===order[i])).join(''))
  hint='이번에는 '+relays43[order[i]]+' 스위치를 누르세요.'
 }else if(stage===2){
  if(i===0){
   ask='보건실 약장에서 상처를 감쌀 수 있는 가방을 찾으세요.'
   body=label('무전 기록','“넘어져서 팔을 다쳤어요.”')
   buttons=tiles(choice('bag','노랑 가방','휴대용 전지')+choice('kit','흰색 가방','붕대와 거즈',true)+choice('pad','남색 가방','안내 지도'))
   hint='붕대와 거즈가 든 흰색 가방을 고르세요.'
  }else{
   const [n,m]=batch43(c),answer=amount43(c)
   ask='두 곳에 한 사람당 한 그릇씩 보냅니다. 수프가 모두 몇 그릇 필요할까요?'
   body=lamps(['교실 '+n+'명','운동장 '+m+'명'],2)
   buttons=tiles([0,1,2].map(k=>{const val=answer+((c.seed+k)%3)-1;return choice(val,val+'그릇','급식 준비',val===answer)}).join(''))
   hint=n+' + '+m+' = '+answer+'그릇이에요.'
  }
 }else if(stage===3){
  ask='현관에서 먼저 응답한 '+team.call+'의 상징이 찍힌 영상을 복원하세요.'
  body=label(team.at+'에서 온 신호','화면에 '+team.sign+' 표시가 보입니다.')
  buttons=tiles(order.map((n,j)=>choice(n,glyph(n)+'채널 '+(j+1),teams43[n].sign,n===c.priority)).join(''))
  hint='채널 '+(order.indexOf(c.priority)+1)+'에 '+team.sign+' 표시가 있어요.'
 }else if(stage===4){
  const p=pattern43(c),code=radioCode43(c),times=['18시 05분','18시 25분','19시 10분']
  ask='창가에 남은 기록 카드입니다. 이른 시각부터 한 장씩 고르세요.'
  body=lamps(code.map((v,k)=>k<i?v:'—'),i)
  buttons=tiles(teams43.map((_,k)=>{const pos=p.indexOf(k);return pos<i?'<span class="used43">✓ '+times[pos]+'</span>':choice(k,times[pos],'기록 '+code[pos],pos===i)}).join(''))
  hint='다음은 '+times[i]+' 카드예요.'
 }else if(stage===5){
  const target=stationNum43(c)
  ask='기록에 적힌 '+dialText43(target)+' MHz에 다이얼을 맞추고 수신하세요.'
  body=waves(c.dial,target)
  buttons=tiles(choice('minus','− 0.2','낮추기',c.dial>target)+choice('tune',dialText43(c.dial)+' MHz','수신',c.dial===target)+choice('plus','+ 0.2','높이기',c.dial<target))
  hint=c.dial===target?'지금 수신을 누르세요.':(target>c.dial?'높이기':'낮추기')+'를 '+Math.abs(target-c.dial)+'번 누르세요.'
 }else if(stage===6){
  const code=radioCode43(c)
  if(i<3){
   ask='기록 카드의 암호 '+code.join(' · ')+'을 차례로 입력하세요.'
   body=lamps(code.map((v,k)=>k<i?v:'—'),i)
   buttons=tiles([1,2,3,4,5,6,7,8,9].map(n=>choice(n,n,'',code[i]===n)).join(''),'digits43')
   hint='이제 '+code[i]+'번을 누르세요.'
  }else{
   ask='“여기는 한려초입니다.” 누구에게 먼저 방송할까요?'
   body=waves(4,4)
   buttons=tiles(choice('direct',team.call+' 먼저','한 팀이 다른 두 팀을 부릅니다.')+choice('network','세 팀 동시 송신','마지막에 구조망을 유지할 수 있어요.'),'two43')
   hint='두 방법 모두 구조 방송이 나가요. 여수 전체를 연결하려면 동시 송신을 고르세요.'
  }
 }else if(stage===7){
  const g=person43(c)
  ask='도착한 팀의 부탁에 맞춰 구호품을 나눠 주세요.'
  body=label((i+1)+'/3 · '+g.call,g.clue)
  buttons=tiles(gear43.map((v,k)=>choice(k,v,'',k===g.item)).join(''))
  hint='지금 필요한 것은 '+gear43[g.item]+'입니다.'
 }else if(stage===8){
  ask='화면 속 불빛 ✣을 1, 2, 3번 유도등까지 차례로 옮기세요.'
  body=landing43(c,b)
  hint='밝게 표시한 방향을 따라가세요. 번호가 있는 칸에 닿으면 다음 불빛이 켜집니다.'
 }else{
  ask='세 팀이 모두 도착했습니다. 여수에 남길 마지막 무전을 고르세요.'
  const available=validEnds43(a)
  body=archive43(a)
  buttons=tiles(epilogues43.map(([name,title],k)=>available[k]?choice(k,title,['동료와 휴식','다음 구조 준비','헬기 출발','구조망 유지','기록의 비밀 공개'][k]):'<span class="used43">'+(k===3?'동시 송신을 선택하면 열려요':'바다 기록 '+archiveCount43(a)+'/3 · 모두 찾으면 열려요')+'</span>').join(''),'two43 endings43')
  hint='답장을 보내면 이번 결말이 정해집니다. 더 찾고 싶다면 닫고 기록을 모으세요.'
 }
 const feedbackLine=(show?hint:feedback.note||'')
 const bottom=(stage!==9?b(code43(c,'hint'),show?'힌트 표시 중':'힌트 보기'):'')+b('resume',stage===9?'기록 더 찾기':'닫고 둘러보기')
 return pane('한려초 구조 작전　'+(stage+1)+' / 10　·　'+mark.short,titles43[stage],
  stars43(stage)+'<p class="question43">'+ask+'</p>'+body+buttons+'<p class="feedback43'+(feedback.bad?' bad':'')+'" role="status">'+feedbackLine+'</p>'+
  '<div class="bottom43">'+bottom+'</div>','task43')
}
export function end43(d,b,ends,won=[]){
 const a=d.road33,c=a.campus43,[name,,copy]=epilogues43[c.choice]
 const again=d.seat>=0||d.flight43?.active?'':'<details class="replay43"><summary>학교 작전 다시 하기</summary>'+
  '<p>학교에서 새 단서로 1단계부터 시작합니다. 이번 작전의 시간과 힌트 횟수는 초기화됩니다. 도착 기록과 찾은 물품, 발견한 결말은 남아요.</p>'+
  b('campusAgain43','새 작전 시작')+'</details>'
 return '<div class="endSignal43"><small>'+weather43(c)+'　/　'+team43(c).call+'</small><h3>'+name+'</h3><p>'+copy+'</p>'+
 stars43(10)+'<div class="metrics43"><span>작전 이동 '+clock43(c.until-c.start)+'</span><span>힌트 '+c.helps+'회</span><span>기록 '+c.archive+'/3</span></div>'+
 '<p>발견한 결말 '+won.length+'/5</p><div class="collection43">'+epilogues43.map(([x],i)=>'<span class="'+(won.includes(i)?'found':'')+'">'+(won.includes(i)?'✓ '+x:'미발견 '+(i+1))+'</span>').join('')+'</div></div>'+ends+again
}
