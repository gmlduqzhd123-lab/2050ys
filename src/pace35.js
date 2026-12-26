// 화면을 얼마나 크게, 초당 몇 장 그릴지 정한다. 그리는 코드와 떨어져 있어 시험에서 그대로 돌려 볼 수 있다.
export const kinds35=['auto','high','balanced','low','eco']
const names={auto:'자동 조절',high:'고품질',balanced:'균형',low:'저사양',eco:'절전 · 30장'}
export const picker35=o=>'<label>화질<select data-setting="quality">'+kinds35.map(k=>'<option value="'+k+'" '+(o.quality===k?'selected':'')+'>'+names[k]+'</option>').join('')+'</select></label>'

// high 는 그림자와 다듬은 테두리를 켜고 시작한 그래픽 장치인지를 뜻한다. 실행 중에는 바뀌지 않는다.
export function plan35(quality,high){
 const small=quality==='low'||quality==='eco'
 if(small)return {ratio:1.17,long:quality==='eco'?1080:1280,steps:[.86,.78,.7,.62],plain:true}
 if(quality==='balanced')return {ratio:1.65,long:1536,steps:[.85,.76,.68,.62],plain:true}
 return high||quality==='high'?{ratio:1.65,long:1920,steps:[1,.88,.76,.64],plain:false}:{ratio:1.65,long:1280,steps:[.86,.78,.7,.62],plain:false}
}
export function ratio35(plan,step,w,h,dpr){
 // 화소가 촘촘한 화면에서는 저사양도 절전과 같은 크기로 그린다.
 const long=plan.plain&&plan.ratio<1.65&&dpr>1.17?Math.min(1080,plan.long):plan.long
 return Math.min(dpr,plan.ratio,long/Math.max(w,h))*plan.steps[step]
}

// 초당 장수. 0 이면 화면이 받는 대로 그린다.
export function rate35(quality,touch,title){
 if(quality==='eco')return 30
 if(title)return touch?30:60
 return touch&&quality!=='high'?60:0
}
// 화면이 부르는 간격을 재어, 다음번보다 지금이 제때에 가까울 때만 그린다.
// 60~80Hz 화면에서는 한 장도 거르지 않고, 90Hz 처럼 나누어떨어지지 않는 화면에서도 평균이 맞는다.
export function gate35(){
 let due=0,prev=0
 return (now,rate)=>{
  const call=now-prev;prev=now
  if(!rate){due=0;return true}
  const gap=1000/rate,early=due-now
  if(early>Math.min(call,gap)*.4&&early<=gap)return false
  due=now+gap-Math.min(Math.max(0,-early),gap*.5)
  return true
 }
}

// 느린 상태가 이어지면 한 칸씩 가볍게 하고, 한참 여유가 있을 때만 한 칸 되돌린다.
// 그림자를 켠 컴퓨터는 먼 곳과 그림자부터 줄이고(1단계) 그다음에 화면 크기를 줄인다.
// 휴대폰은 처음부터 가볍게 그리므로 곧바로 화면 크기를 줄인다.
export function governor35(shaded=false){
 const deepest=shaded?4:3,sharp=shaded?1:0
 let level=0,sum=0,count=0,skip=1,bad=0,good=0,wait=20,rest=0,start=0,climbed=0,tried=0,vain=0
 const settle=n=>{level=n;sum=count=bad=good=0;skip=1}
 return {
  get level(){return level},
  get step(){return Math.max(0,level-sharp)},
  // 메뉴를 열거나 불러오는 동안의 간격은 세지 않는다.
  pause(){if(count||!skip){sum=count=bad=good=0;skip=1}},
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
    if(start&&load>start*.87){vain=start;settle(sharp);rest=90*3**Math.min(3,tried++);start=0;return true}
    return false
   }
   bad=0
   if(load<1.12)good++;else good=0
   if(level&&good>=wait){settle(level-1);climbed=12;return true}
   return false
  }
 }
}
