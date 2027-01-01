// 화면을 얼마나 크게, 초당 몇 장 그릴지 정한다. 그리는 코드와 떨어져 있어 시험에서 그대로 돌려 볼 수 있다.
export const kinds35=['auto','tablet','high','balanced','performance','mobile','low','eco','ultra']
const names={auto:'자동 조절',tablet:'태블릿 고화질',high:'고품질',balanced:'균형',performance:'성능 우선',mobile:'모바일 안정 모드',low:'저사양',eco:'절전',ultra:'초저사양'}
const tips={
 auto:'화면 크기에 맞춰 해상도를 조절합니다. 터치 기기에서 끊김이 이어지면 30 FPS로 맞춥니다.',
 tablet:'큰 화면에 맞춰 선명하게 표시하고 끊기면 부하를 줄입니다. 세밀한 거리와 옷감은 새로고침 후 적용됩니다.',
 high:'가까운 인물과 거리의 세부 묘사를 우선합니다.',
 balanced:'그림자와 먼 거리의 묘사를 줄여 화면을 가볍게 합니다.',
 performance:'60 FPS를 목표로 이동과 조작 반응을 우선합니다.',
 mobile:'최대 30 FPS로 일정하게 표시하고 터치 화면의 선명도를 유지합니다.',
 low:'해상도를 낮추고 먼 곳의 효과를 줄입니다.',
 eco:'최대 30 FPS로 표시하고 해상도를 낮춰 발열을 줄입니다.',
 ultra:'최대 30 FPS로 표시하며 그림자와 원경을 가장 많이 줄입니다.'
}
export const tip35=q=>tips[q]||tips.auto
export const stable35=q=>q==='eco'||q==='mobile'||q==='ultra'
export const lite35=q=>q==='low'||q==='performance'||stable35(q)
export const picker35=o=>'<label>화질<select data-setting="quality">'+kinds35.map(k=>'<option value="'+k+'" '+(o.quality===k?'selected':'')+'>'+names[k]+'</option>').join('')+'</select></label>'

// 절전을 고르면 그 전에 쓰던 화질을 적어 두고, 단추로 끄면 그리로 돌아간다.
export function quality35(o,quality){
 if(quality==='eco'&&o.quality!=='eco')o.before35=o.quality
 o.quality=quality
}
export const eco35=o=>quality35(o,o.quality==='eco'?o.before35||'auto':'eco')

// wide 는 손가락으로 쓰는 기기가 아닌 컴퓨터를 뜻한다.
export function plan35(quality,wide){
 if(quality==='tablet')return {ratio:1.65,long:1920,steps:[1,.84,.68,.55],plain:false}
 if(quality==='performance')return {ratio:1.42,long:wide?1536:1152,steps:[.94,.83,.73,.64],plain:true}
 if(quality==='mobile')return {ratio:1.52,long:1280,steps:[.92,.81,.72,.63],plain:true}
 if(quality==='ultra')return {ratio:1,long:920,steps:[.85,.75,.68,.61],plain:true}
 const small=quality==='low'||quality==='eco'
 if(small)return {ratio:1.17,long:quality==='eco'?1080:1280,steps:[.86,.78,.7,.62],plain:true,dense:!wide}
 if(quality==='balanced')return {ratio:1.65,long:1536,steps:[.85,.76,.68,.62],plain:true}
 return wide||quality==='high'?{ratio:1.65,long:1920,steps:[1,.88,.76,.64],plain:false}:{ratio:1.65,long:1280,steps:[.86,.78,.7,.62],plain:false,roomy:true}
}
// 자동 설정은 넓은 터치 화면에서만 선명도를 올리고, 부하가 커지면 기존 모바일 예산으로 복귀한다.
const large41={ratio:1.5,long:1536,steps:[.92,.78,.64,.52]}
// 사양 정보를 제공하지 않거나 절약 모드인 기기는 기존 예산을 쓴다. 사용자가 직접 선택한 화질에는 관여하지 않는다.
export function roomy41(device){
 return device?.hardwareConcurrency>=8&&device.deviceMemory>=8&&!device.connection?.saveData
}
export function ratio35(plan,step,w,h,dpr,allowLarge=false){
 if(plan.roomy&&allowLarge&&Math.min(w,h)>=600)plan=large41
 // 화소가 촘촘한 휴대폰에서는 저사양도 절전과 같은 크기로 그린다.
 const long=plan.dense&&dpr>1.17?Math.min(1080,plan.long):plan.long
 return Math.min(dpr,plan.ratio,long/Math.max(w,h))*plan.steps[step]
}

// 초당 장수. 0 이면 화면이 받는 대로 그린다.
export function rate35(quality,touch,title){
 if(stable35(quality))return 30
 if(quality==='performance')return title&&touch?30:60
 if(!touch)return 0
 return title?30:quality==='high'?0:60
}
// 표시한 장수가 아니라 브라우저의 원래 갱신 간격을 관찰한다.
// 고정 주사율이 확인된 휴대폰 자동 모드에서만 정수 분주한다.
export function displayRate38(){
 let last,n=0,agree=0,candidate=60,rate=60
 return (now,active)=>{
  const dt=now-last
  last=now
  if(!active||!(dt>0)||dt>250){
   n=agree=0
   if(!active)rate=60
   return rate
  }
  let pick=60
  if(dt>=10.65&&dt<11.65)pick=45
  else if(dt>=9.55&&dt<10.45)pick=50
  else if(dt>=6.6&&dt<7.3)pick=48
  else if(dt>=5.82&&dt<6.32)pick=55
  if(n===0)candidate=pick
  if(candidate===pick)agree++
  if(++n>=48){
   if(agree>=40)rate=candidate
   n=agree=0
  }
  return rate
 }
}

// 휴대폰 자동 모드에서만 실제로 그린 프레임을 센다. 잠깐의 로딩이나
// 화면 전환은 제외한다. 복귀 직후 다시 느려지면 다음 시도를 늦춘다.
export function mobilePace37(){
 let last,total=0,n=0,slow=0,stable=0,limit=60,rest=20,trial=0,miss=0
 return (now,auto,active,goal=60)=>{
  const gap=now-last
  last=active?now:undefined
  if(!auto){limit=60;rest=20;trial=0}
  if(!auto||!active||!(gap>0)||gap>250){
   total=n=slow=stable=miss=0
   return limit
  }
  total+=gap;n++
  if(gap>1500/goal)miss++
  if(total<1000)return limit
  const mean=total/n,uneven=miss>=4&&miss/n>.21
  total=n=miss=0
  if(limit===60){
   slow=mean>1380/goal||uneven?slow+1:0
   if(slow>=4){
    if(trial)rest=Math.min(180,rest*3)
    limit=30;slow=trial=0
   }else if(trial&&!--trial)rest=20
  }else{
   stable=mean<34.6?stable+1:0
   if(stable>=rest){limit=60;trial=10;stable=0}
  }
  return limit
 }
}
// 화면이 부르는 간격을 재어, 다음번보다 지금이 제때에 가까울 때만 그린다.
// 60~80Hz 화면에서는 한 장도 거르지 않고, 90Hz 처럼 나누어떨어지지 않는 화면에서도 평균이 맞는다.
export function gate35(){
 let due=0,prev,lastRate,period=0
 return (now,rate)=>{
  const call=now-prev;prev=now
  if(!rate||rate!==lastRate||!(call>0)||call>100){
   lastRate=rate;period=0;due=rate?now+1000/rate:0;return true
  }
  const gap=1000/rate,early=due-now
  period=period?period+(Math.min(call,period*1.6)-period)*.16:call
  // 60~75Hz에서는 한 장을 건너뛸 때 생기는 불균등한 간격을 피한다.
  if(rate===60&&period>=12.5){due=now+gap;return true}
  // 90·100·144Hz에서는 일찍 그린 시간도 다음 마감에 합산해 누적 오차를 없앤다.
  if(early>Math.min(period,gap)*.5+.001&&early<=gap)return false
  due=now+gap+Math.max(-gap*.5,Math.min(early,gap*.5))
  return true
 }
}

// 느린 상태가 이어지면 한 칸씩 가볍게 하고, 한참 여유가 있을 때만 한 칸 되돌린다.
// 그림자를 켠 컴퓨터는 먼 곳과 그림자부터 줄이고(1단계) 그다음에 화면 크기를 줄인다.
// 휴대폰은 처음부터 가볍게 그리므로 곧바로 화면 크기를 줄인다.
export function governor35(shaded=false){
 const deepest=shaded?4:3,sharp=shaded?1:0
 let level=0,sum=0,count=0,skip=1,bad=0,good=0,wait=20,rest=0,start=0,climbed=0,tried=0,vain=0,stuck=0,probe=20,least=9
 const settle=n=>{level=n;sum=count=bad=good=stuck=0;least=9;skip=1}
 return {
  get level(){return level},
  get step(){return Math.max(0,level-sharp)},
  // 메뉴를 열거나 불러오는 동안의 간격은 세지 않는다. 한가했던 시간은 그대로 둔다.
  pause(){if(count||!skip){sum=count=bad=0;skip=1}},
  // 간격(초)과 목표 간격을 받아 단계가 바뀌면 참을 준다.
  tick(dt,goal){
   sum+=dt;count++
   if(sum<1)return false
   const mean=sum/count;sum=count=0
   if(skip){skip--;return false}
   if(rest)rest--;if(climbed)climbed--
   const load=mean/goal
   if(load>1.25){
    good=0
    // 헛수고였던 때보다 훨씬 더 느려졌으면 다시 해 본다.
    if(rest&&load>vain*1.3)rest=0
    if(++bad<(load>1.6?1:2)||rest)return false
    if(climbed){
     // 되돌리자마자 다시 느려졌다. 다음에는 훨씬 오래 기다린다.
     wait=Math.min(wait*3,540);climbed=0;settle(Math.min(deepest,level+1));return true
    }
    if(level<=sharp)start=load
    if(level<deepest){settle(Math.min(deepest,level+(load>1.6&&level<2?2:1)));return true}
    // 끝까지 낮춰도 빨라지지 않으면 화면 크기 탓이 아니다. 흐리게 두지 않고 되돌린다.
    // 한 번의 끊김으로 잘못 알지 않도록 느렸던 때를 네 번 넘게 재고 그중 가장 나은 값으로 정한다.
    least=Math.min(least,load);stuck++
    if(start&&stuck>3&&least>start*.87){vain=start;settle(sharp);rest=90*3**Math.min(3,tried++);start=0;return true}
    // 처음 잰 값이 잠깐의 끊김이었을 수 있으니, 계속 느리면 점점 드물게 처음 크기부터 다시 재 본다.
    if(stuck>=probe){probe=Math.min(probe*3,540);start=0;settle(sharp);return true}
    return false
   }
   bad=0;good+=load<1.12?1:.5
   if(level&&good>=wait){settle(level-1);climbed=12;return true}
   return false
  }
 }
}
