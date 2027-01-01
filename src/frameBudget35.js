// 실제로 표시한 장면 사이의 시간을 잰다. 게임 규칙은 기존 30 Hz 시계를 사용한다.
// 한 프레임에서 반복되는 진단용 배열 할당이나 플레이 기록 저장은 하지 않는다.
const time=1000/60
export function frameBudget35(){
 const samples=new Float32Array(300)
 const costs=new Float32Array(4),means=new Float32Array(4)
 let rotationUntil=0,rotationMax=0,rotationCost=0
 let freezes=0,gpu=null,buffers=0,firstBuffer=null
 let last=null,index=0,count=0,pressure=0,cpu=false
 let elapsed=0,n=0,miss=0,busy=0,bad=0,good=0,locked=0
 let since=0,world,ms=0,draw=0,hud=0,worst=0,spike='',over=0,latest=null
 function fresh(){
  rotationUntil=0
  last=null;elapsed=n=miss=busy=bad=good=0;ms=draw=hud=0
 }
 function reset(owner){
  fresh()
  world=owner;index=count=pressure=locked=since=worst=over=0
  cpu=false;latest=null;spike=''
  rotationUntil=rotationMax=rotationCost=0
  means.fill(0);firstBuffer=gpu=null;freezes=buffers=0
 }
 function start(now,owner,rate){
  if(owner!==world)reset(owner)
  if(last!==null&&now>last){
   const delta=now-last,goal=rate?1000/rate:time
   samples[index]=delta;index=(index+1)%samples.length;count=Math.min(count+1,samples.length)
   if(now<rotationUntil){
    rotationMax=Math.max(rotationMax,delta)
    rotationCost=Math.max(rotationCost,ms+draw+hud)
   }
   if(delta>45){
    if(delta>50)over++
    if(delta>=100)freezes++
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
   p99:Math.round(sorted[Math.ceil(.99*count)-1]),count,freezes,buffers,gpu,
   turn:[Math.round(rotationMax),Math.round(rotationCost)],
   parts:Array.from(means,n=>Math.round(n*10)/10),
   p95:Math.round(sorted[Math.ceil(.95*count)-1]),worst:Math.round(worst),over,spike,pressure,cpu}
 }
 return {start,reset,pause:fresh,read,
  rotate(now){rotationUntil=now+750;rotationMax=rotationCost=0},
  end(a,b,c,d,ui){
   ms=b-a;draw=c-b;hud=d-c
   costs[0]=ms;costs[1]=draw;costs[2]=hud;costs[3]=ui?.stream42||0
   for(let i=0;i<4;i++)means[i]+=(costs[i]-means[i])/(Math.min(59,count)+1)
   gpu=ui?.gpu42??null
   firstBuffer??=ui?.allocations42
   buffers=(ui?.allocations42-firstBuffer)||0
  },
  due(now){if(now-since<1000)return false;since=now;return true},
  get level(){return pressure},get cpu(){return cpu}}
}
export function frameText35(data,w,h){
 if(!data)return '측정 중'
 return data.fps+' FPS · 하위 1% '+(data.low??'…')+' · '+w+' × '+h+
   ' · P95 '+data.p95+' / P99 '+data.p99+'ms'+
  (data.worst?' · '+data.spike+' '+data.worst+'ms':'')
}

// 한 번에 하나만 요청하고 결과가 준비된 프레임에만 읽는다. 지원하지 않는 기기는 빈 값으로 둔다.
export function gpuSample42(gl){
 let ext,query,error=false,ms=null,wait=0
 return {
  start(on){
   if(error||(!on&&!query))return false
   try{
    if(ext===undefined)ext=gl.getExtension('EXT_disjoint_timer_query_webgl2')
    if(!ext)return false
    if(query){
     if(!gl.getQueryParameter(query,gl.QUERY_RESULT_AVAILABLE))return false
     ms=gl.getParameter(ext.GPU_DISJOINT_EXT)?null:Math.round(gl.getQueryParameter(query,gl.QUERY_RESULT)/1e5)/10
     gl.deleteQuery(query);query=null
    }
    if(!on||wait-->0)return false
    wait=30
    if(gl.getQuery(ext.TIME_ELAPSED_EXT,gl.CURRENT_QUERY))return false
    query=gl.createQuery()
    if(!query)return false
    gl.beginQuery(ext.TIME_ELAPSED_EXT,query)
    return true
   }catch{error=true;ms=null;return false}
  },
  finish(){gl.endQuery(ext.TIME_ELAPSED_EXT)},
  get ms(){return ms}
 }
}
