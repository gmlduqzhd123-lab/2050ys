// 실제로 표시한 장면 사이의 시간을 잰다. 게임 규칙은 기존 30 Hz 시계를 사용한다.
// 한 프레임에서 반복되는 진단용 배열 할당이나 플레이 기록 저장은 하지 않는다.
const time=1000/60
export function frameBudget35(){
 const samples=new Float32Array(300)
 let last=null,index=0,count=0,pressure=0,cpu=false
 let elapsed=0,n=0,miss=0,busy=0,bad=0,good=0,locked=0
 let since=0,world,ms=0,draw=0,hud=0,worst=0,spike='',over=0,latest=null
 function fresh(){
  last=null;elapsed=n=miss=busy=bad=good=0;ms=draw=hud=0
 }
 function reset(owner){
  fresh()
  world=owner;index=count=pressure=locked=since=worst=over=0
  cpu=false;latest=null;spike=''
 }
 function start(now,owner,rate){
  if(owner!==world)reset(owner)
  if(last!==null&&now>last){
   const delta=now-last,goal=rate?1000/rate:time
   samples[index]=delta;index=(index+1)%samples.length;count=Math.min(count+1,samples.length)
   if(delta>45){
    if(delta>50)over++
    if(delta>worst){
     worst=delta
     // 직전 콜백에서 오래 걸린 구간만 표기한다. 브라우저·기기 대기는 따로 구분한다.
     const peak=Math.max(ms,draw,hud)
     spike=peak<delta*.45?'표시 대기':peak===draw?'장면':peak===ms?'진행':'안내'
    }
   }
   // 단발성 지연에 반응하지 않도록 0.5초 창에서 여러 장의 비용을 본다.
   elapsed+=Math.min(delta,goal*2.5);n++
   if(delta>goal*1.43)miss++
   if(ms+draw+hud>goal*.8)busy++
   if(elapsed>=500){
    const strained=miss>=3&&miss/n>.16
    if(strained){
     good=0;bad++
     const next=miss/n>.52||bad>=3?2:1
     if(next>pressure){pressure=next;locked=8}
     if(busy/n>.32)cpu=true
    }else{
     bad=0
     if(locked>0)locked--
     else if(miss/n<.06&&busy/n<.22){
      if(++good>=20){pressure=Math.max(0,pressure-1);good=0;if(!pressure)cpu=false}
     }else good=0
    }
    elapsed=n=miss=busy=0
   }
  }else since=now
  last=now
 }
 function read(){
  if(!count)return latest
  const sorted=samples.slice(0,count).sort(),low=Math.ceil(count*.01)
  let sum=0,tail=0
  for(let i=0;i<count;i++){sum+=sorted[i];if(i>=count-low)tail+=sorted[i]}
  return latest={fps:Math.round(count*1000/sum),low:count<100?null:Math.round(low*1000/tail),
   p95:Math.round(sorted[Math.ceil(.95*count)-1]),worst:Math.round(worst),over,spike,pressure,cpu}
 }
 return {start,reset,pause:fresh,read,
  end(a,b,c,d){ms=b-a;draw=c-b;hud=d-c},
  due(now){if(now-since<1000)return false;since=now;return true},
  get level(){return pressure},get cpu(){return cpu}}
}
export function frameText35(data,w,h){
 if(!data)return '측정 중'
 return data.fps+' FPS · 하위 1% '+(data.low??'…')+' · '+w+' × '+h+
  (data.worst?' · '+data.spike+' '+data.worst+'ms':'')
}
