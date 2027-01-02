import {present44} from './weather44.js'
// 학교 무전(기존 8건)은 길을 가리킨다. 이쪽은 활동마다 한 번, 위험이 지나간 뒤에만 들려준다.
// 첫 줄은 실제 녹음의 자막, 둘째 줄은 지도에서 다시 읽을 수 있는 상황별 안내다.
export const messages43={
 start:['바로 출발해요.','이순신광장','미니맵의 길을 따라 한려초 정문까지 가세요.'],
 hello:['엽쌤이 알려 줘요.','첫 지도','지도에서 지나온 무전을 다시 들을 수 있어요.'],
 retry:['도전을 이어 가요.','재도전','가까운 경유지에서 다시 걸을 수 있어요.'],
 ready:['바로 쓸 수 있어요.','도로의 탈것','탑승한 뒤 가방을 열면 수리와 보급을 할 수 있어요.'],
 brake:['잠깐 멈추고 장소를 골라요.','구조 헬기','비행 지도에서 다음 착륙장을 골라 보세요.'],
 pick:['장소를 골라요.','자동 운항','직접 조종하면 자동 운항이 풀려요.'],
 change:['마음에 안 들면 바꾸면 돼요.','탑승 음악','정비창에서 듣고 싶은 음악을 고르세요.'],
 swap:['바꿀 수 있어요.','기체 교체','착륙 뒤 정비창에서 구조나 순찰 등 용도에 맞는 헬기를 고르세요.'],
 join:['함께 모여요.','구조 장비','구조 헬기로 새 착륙장에 장비를 전했어요.'],
 rain:['비가 와도 함께 움직여요.','비 오는 날','젖은 노면에서는 멈추는 데 시간이 더 걸려요.'],
 find:['찾아서 쓰면 돼요.','구급품','붕대와 음식은 보급함에서도 찾을 수 있어요.'],
 aim:['각도를 읽고, 조준!','첫 사격','시야를 가리는 벽과 거리를 살피세요.'],
 success:['공격 성공!','첫 처치','앞으로 가기 전에 뒤를 살피세요.'],
 defend:['힘을 모아 물리쳐요.','추격','둘러싸이면 열린 쪽으로 빠져나오세요.'],
 team:['함께 물리쳐요.','경보','경보가 울리면 감염자가 소리를 따라 움직여요.'],
 field:['운동장에 모여요.','학교 도착','정문 안에서는 공격할 필요가 없어요. 운동장을 건너 현관으로 가세요.'],
 squad:['함께 움직여요.','구호소','복도와 계단의 안내를 따라 장비를 찾아보세요.'],
 three:['세 번이면 충분해요.','비상 전원','표시된 순서로 세 회로를 연결하세요.'],
 next:['다음 단계로 넘어가요.','발전기','전기가 돌아왔어요. 이제 구조 방송을 준비하세요.'],
 screen:['TV 화면을 켜 보세요.','교실','교실 화면에서 구조를 기다리는 팀의 단서를 찾아보세요.'],
 stamp:['지도에 도장을 찍어요.','도서실','구조 주파수표를 확보했어요. 지도에서 다음 위치를 확인하세요.'],
 code:['비밀번호가 크게 떠요.','신호 해독','화면에 남은 번호 세 자리를 확인하세요.'],
 password:['비밀번호를 넣고 들어와요.','통신 연결','방송실 수신기에 해독한 번호를 입력하세요.'],
 mission:['함께 미션을 해내면 성공!','구조 방송','방송을 들은 사람들이 움직이기 시작했어요.']
}
export const validDispatch43=a=>a.signals43===undefined||a.map==='yeosu'&&Array.isArray(a.signals43)&&
 a.signals43.length<=Object.keys(messages43).length&&new Set(a.signals43).size===a.signals43.length&&
 a.signals43.every(n=>typeof n==='string'&&Object.hasOwn(messages43,n))
export function dispatchLog43(a,b){
 if(!a.signals43?.length)return ''
 return '<details class="calls35 calls43"><summary>엽쌤 무전 '+a.signals43.length+'건 다시 듣기</summary>'+
 '<p role="status" id="notice43"></p>'+a.signals43.slice().reverse().map(n=>{
  const [caption,title,detail]=messages43[n]
  return '<section>'+b('mix43:'+n,'▷ '+title+' · '+caption,detail)+'</section>'
 }).join('')+'</details>'
}
// 한 번 등록한 무전은 저장한다. 다른 안내, 교전이나 메뉴 때문에 놓치더라도 지도로 다시 들을 수 있다.
export function dispatch43(){
 let active,now,segment,until=0,gap=0,last=-1,seen=-1,queue=[]
 const cue=(d,key)=>{
  const a=d?.road33
  if(!a||a.map!=='yeosu'||!Object.hasOwn(messages43,key))return false
  if(active!==d||last>d.clock){
   active=d;now='';last=seen=-1;until=gap=0;queue=[]
  }
  const log=a.signals43??=[]
  if(log.includes(key))return false
  log.push(key)
  queue.push({key,expires:d.clock+370,air:!!d.flight43?.active})
  if(queue.length>3)queue.shift()
  return true
 }
 function check(d){
  const a=d.road33,t=d.clock,f=d.flight43,v=d.cars[d.seat]
  if(f?.active){
   cue(d,'brake')
   if(f.mode==='assist')cue(d,'pick')
   if(f.legs&&f.mode==='deck')cue(d,'swap')
   if(f.sent.length)cue(d,'join')
   return
  }
  if(a.arrived){
   const op=present44(a)
   if(op){
    const key=['squad','find','screen','','next','join','','rain','','mission',''][op.step]
    if(key)cue(d,key)
    return
   }
   const q=a.inside,c=a.campus43
   // 이어하기 때는 지금 유효한 무전만 한 번 보낸다. 지난 위치의 안내는 지도에 남는다.
   const key=c?['squad','three','next','screen','stamp','code','password','mission','','',''][c.step]:
    q?.cast?'mission':q?.sheet?'stamp':q?.power?'next':q?'squad':'field'
   if(key)cue(d,key)
   return
  }
  if(v){
   if(a.lots43?.length)cue(d,'ready')
   if(Math.abs(v.v)>11)cue(d,'change')
  }else if(t>=15&&t<=90)cue(d,'start')
  if(a.lessons?.deaths>0)cue(d,'retry')
  if(d.weather==='rain'&&t>150)cue(d,'rain')
  if(a.stroll35)return
  if(d.run24.health<48)cue(d,'find')
  if(d.alarm35)cue(d,'team')
  if(d.held35||d.cling35)cue(d,'defend')
  if(d.kill25&&d.marker25>t)cue(d,'success')
  else if(d.shot24&&t-d.shot24.at<=6&&[8,9,14,15,16].includes(d.shot24.id))cue(d,'aim')
 }
 function line(d,blocked,read,stop){
  if(!d||d.road33?.map!=='yeosu')return ''
  const t=d.clock,air=!!d.flight43?.active
  if(active!==d||t<last||t-seen>=4){
   if(active!==d||t<last){active=d;now='';until=gap=0;queue=[]}
   const a=d.road33,q=a.inside
   const stage=present44(a)?30+a.fourth44.step:a.arrived?a.campus43?.step??(q?.cast?17:q?.sheet?15:q?.power?13:q?12:11):air?20:21
   if(stage!==segment){
    if(now&&t<until)stop()
    if(segment!==undefined)queue=queue.filter(q=>q.air===air&&q.expires>=t+366)
    now='';until=gap=0;segment=stage
   }
   seen=t;check(d)
  }
  last=t
  if(blocked||d.held35||d.cling35||d.run24?.hurt>t){
   if(now){if(t<until)stop();now='';gap=t+42}
   return ''
  }
  if(t>=until)now=''
  if(!now&&gap<=t){
   while(queue.length){
    const next=queue.shift()
    if(t>next.expires||air!==next.air)continue
    now=next.key;until=t+107;gap=t+205;read(now);break
   }
  }
  return now?'엽쌤　'+messages43[now][0]:''
 }
 return {cue,line}
}
