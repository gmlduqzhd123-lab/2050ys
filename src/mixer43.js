import {effects43} from './effects43.js'
import {voice43} from './voice43.js'
import {audioDefaults43,track43} from './listen43.js'

// 게임 시작 뒤에 필요한 파일만 읽는다. 느리거나 끊긴 연결은 게임 진행에 영향을 주지 않는다.
// 음악은 현재 곡과 전환할 곡, 두 개까지만 보관한다. 원본은 오프라인 캐시에 따로 남는다.
export function library43(ctx,read=async key=>{
 const abort=new AbortController(),limit=setTimeout(()=>abort.abort(),13000)
 try{
  const url=window.files?.[key+'43']||'./assets/'+key+'43.mp3'
  const reply=await fetch(url,{signal:abort.signal})
  if(!reply.ok)throw Error('음원 응답 오류')
  return await reply.arrayBuffer()
 }finally{clearTimeout(limit)}
}){
 const buffers=new Map(),pending=new Map(),again=new Map(),songs=new Set()
 function remove(key){songs.delete(key);buffers.delete(key)}
 function load(key){
  if(buffers.has(key))return Promise.resolve(buffers.get(key))
  if(pending.has(key))return pending.get(key)
  if(again.get(key)>Date.now())return Promise.resolve(null)
  const result=read(key).then(raw=>ctx.decodeAudioData(raw)).then(b=>{
   if(key!=='soundscape'&&key!=='yeop'){
    if(songs.size>=2)remove(songs.values().next().value)
    songs.add(key)
   }
   buffers.set(key,b);again.delete(key)
   return b
  }).catch(()=>{again.set(key,Date.now()+15000);return null}).finally(()=>pending.delete(key))
  pending.set(key,result)
  return result
 }
 return {get:key=>buffers.get(key),load,retry:()=>again.clear()}
}
const cap=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v))
const level=(o,key)=>(o[key]??audioDefaults43[key])*.01
const fx='soundscape',vox='yeop'
const shots={8:1,9:.68,14:.86,15:1.23,16:.77}
export function mixer43(ctx,master,clips=library43(ctx)){
 const ramp=(p,x,t)=>p.setTargetAtTime(x,ctx.currentTime,t)
 function channel(bus){const g=ctx.createGain();g.connect(bus);return g}
 const music=channel(master),effects=channel(master),radio=channel(master)
 const motor=ctx.createBiquadFilter()
 motor.type='lowpass';motor.frequency.value=5500
 // 공진 조절을 제공하지 않는 오디오 장치에서는 기본값으로 연결한다.
 if(motor.Q)motor.Q.value=.26
 motor.connect(effects)
 let o={},current,engine,spoken,trial,desired='',vehicle='',last,request=0,test=0,sequence=0
 let hp=100,reload=false,prevShot=null,gear=0,step=0,host='',lastVoice=0,duck=false
 let retryAt=Infinity,refresh=-1,hold=0,change=0,squeal=0,rev=0,echo=0,horn=0,boardTime=0
 const oneShots=new Set()
 function play(buffer,range,bus,gain,rate=1,pan=0,repeat=false,attack=0){
  if(!buffer||gain<=0||!Number.isFinite(rate))return
  const [from,length]=range||[0,buffer.duration]
  const span=Math.min(buffer.duration-from,length)
  if(span<=0)return
  const src=ctx.createBufferSource(),g=ctx.createGain()
  src.buffer=buffer;src.playbackRate.value=rate;g.gain.value=attack?.00001:gain
  if(attack)ramp(g.gain,gain,attack)
  src.connect(g)
  if(pan&&ctx.createStereoPanner){
   const dir=ctx.createStereoPanner();dir.pan.value=cap(pan,-1,1);g.connect(dir).connect(bus)
  }else g.connect(bus)
  if(repeat){src.loop=true;src.loopStart=from;src.loopEnd=from+span;src.start(ctx.currentTime,from)}
  else src.start(ctx.currentTime,from,span)
  return {src,g}
 }
 function end(handle,time=.04){
  if(!handle)return
  ramp(handle.g.gain,.00001,time*.25)
  handle.src.stop(ctx.currentTime+time)
 }
 function sound(name,gain,rate=1,pan=0,seconds){
  const clip=effects43[name]
  if(o.mute||!clip||!level(o,'effects43')||oneShots.size>=10)return false
  const q=play(clips.get(fx),seconds?[clip[0],Math.min(seconds,clip[1])]:clip,effects,gain,rate,pan)
  if(!q)return false
  oneShots.add(q);q.src.onended=()=>oneShots.delete(q)
  return true
 }
 function tune(next){
  o=next
  ramp(music.gain,level(o,'music43')*(duck?.23:.91),.065)
  ramp(effects.gain,level(o,'effects43')*(duck?.4:.82),.066)
  ramp(radio.gain,level(o,'radio43')*.95,.04)
 }
 function lower(v){
  if(duck===v)return
  duck=v;tune(o)
 }
 function hush(){
  ++sequence;end(spoken);spoken=null;lower(false)
 }
 function speak(id){
  if(!voice43[id]||o.mute||o.teacher43===false||!level(o,'radio43'))return
  hush()
  const token=sequence,at=ctx.currentTime
  clips.load(vox).then(b=>{
   if(!b||sequence!==token||ctx.currentTime-at>1.9||o.mute)return
   const q=spoken=play(b,voice43[id],radio,1)
   if(q){lower(true);q.src.onended=()=>{if(spoken===q){spoken=null;lower(false)}}}
  })
 }
 function cancel(){
  ++test;end(trial);trial=null
 }
 async function preview(key,id,onEnd){
  cancel()
  const token=test,voice=key===vox,volume=level(o,voice?'radio43':'music43')
  if(voice&&!Object.hasOwn(voice43,id))return '이 무전은 자막으로 확인해 주세요.'
  if(o.mute||!volume||voice&&o.teacher43===false)return '볼륨과 소리 설정을 확인해 주세요.'
  const b=await clips.load(key)
  if(token!==test)return ''
  if(!b)return '소리를 불러오지 못했습니다. 연결을 확인하고 다시 눌러 주세요.'
  const range=voice?voice43[id]:[0,Math.min(12,b.duration)]
  trial=play(b,range,ctx.destination,.76*volume)
  if(!trial)return '이 무전은 자막으로 확인해 주세요.'
  if(!voice){
   trial.g.gain.setTargetAtTime(.0001,ctx.currentTime+range[1]-.8,.18)
  }
  trial.src.onended=()=>{if(token===test){trial=null;onEnd()}}
  return voice?'엽쌤 무전 재생 중':'배경음악 재생 중'
 }
 function cut(){
  ++request;cancel();hush();end(current,.3);end(engine,.14);engine=current=null
  desired=vehicle='';refresh=-1;retryAt=Infinity;hold=0
  for(const q of oneShots)end(q)
  oneShots.clear()
 }
 function connected(){
  clips.retry?.()
  if(!current&&desired)retryAt=0
  change=lastVoice=0
 }
 function song(key){
  if(desired===key&&ctx.currentTime<retryAt)return
  desired=key;retryAt=Infinity
  const token=++request
  if(!key){end(current,1.2);current=null;return}
  clips.load(key).then(b=>{
   if(token!==request)return
   if(!b){end(current,.55);current=null;retryAt=ctx.currentTime+16;return}
   end(current,1.33)
   current=play(b,null,music,1,1,0,true,.44)
  })
 }
 function run(name,pitch,volume,cutoff){
  if(name!==vehicle){
   end(engine,.27);vehicle=name;engine=null
   if(name)engine=play(clips.get(fx),effects43[name],motor,volume,pitch,0,true,.14)
  }
  if(engine){
   ramp(engine.src.playbackRate,pitch,.108)
   ramp(engine.g.gain,volume,.117)
   ramp(motor.frequency,cutoff,.2)
  }
  return !!engine
 }
 function moving(d,v,ride,push,speed,t){
  const air=d.flight43?.active?d.flight43:null
  const who=air?'H'+air.kind:v?'V'+d.seat+(v.model34||''):''
  const land=!!(v&&ride)
  if(host!==who){
   sound(air||!land||ride.open?'latch':'door',.68)
   hp=v?.hp??100;gear=0;host=who;boardTime=t
  }
  if(air)return run('rotor',.55+air.rpm*.54+speed*.0017,.16+.46*air.rpm,600+air.rpm*3100)
  const rescue=d.road33?.fourth44
  if(!land&&rescue&&!rescue.parked&&rescue.step===9&&!rescue.part&&rescue.phase<700){
   // 7초 접근, 14초에 착지, 23초에 철수. 플레이어의 헬기와 같은 효과음 채널을 이어 쓴다.
   const k=cap(Math.min(rescue.phase/210,(700-rescue.phase)/195))
   return run('rotor',.95+.11*k,.05+.31*k,650+2410*k)
  }
  if(!land)return run('',0,0,0)
  if(v.hp<hp)sound(hp-v.hp>9?'crash':'bump',cap(.21+(hp-v.hp)*.022,.22,.88),.96+speed*.003)
  hp=v.hp
  if(!v.hp||!v.fuel||!ride.fuel||ride.power35)return run('',0,0,0)
  const fast=!!ride.kmh&&!ride.open,bike=!!ride.open
  const name=bike?(v.model34==='glide'||v.model34==='moto'?'scooter':'bike'):fast?'sport':'motor'
  const load=cap(speed/ride.top),accelerating=push>0&&v.v>=0
  const gears=fast?7:5,g=load*gears
  if(g>gear+1.05||g<gear-.18){
   if(speed>3)sound('gear',.26,bike?1.22:1)
   gear=Math.min(gears-1,Math.floor(g))
  }
  if(accelerating&&t>rev&&speed<4&&t-boardTime<4&&(fast||bike)){
   sound(bike?'throttle':'rev',.27,1.07);rev=t+9
  }
  if((v.brake||push*v.v<0)&&speed>9&&t>squeal){sound('skid',.18+load*.11,1+load*.19,0,.64);squeal=t+1.5}
  if(v.v<-.3&&t>echo&&!ride.open){sound('gear',.18,1.34);echo=t+.85}
  const rpm=(accelerating?.17:0)+.48*load+.36*cap(g-gear)
  return run(name,(bike?.78:fast?.68:.7)+rpm,.2+.21*rpm,(ride.open?6200:1500)+rpm*2600)
 }
 function update(d,settings,speed,push,tense,ride){
  const t=ctx.currentTime
  if(d!==last){
   cut();last=d;tune(settings);hold=change=rev=squeal=echo=0;horn=t+.4;host='';prevShot=d.shot24;reload=false;lastVoice=0
  }
  if(o.mute)return false
  const k=d.kit
  if(d.shot24&&d.shot24!==prevShot){
   prevShot=d.shot24
   const rate=shots[prevShot.id]
   if(rate)sound('pistol',.58,rate)
   else if(prevShot.id)sound('thud',.33,.91)
  }
  if(!!k?.reload!==reload){
   reload=!!k?.reload
   if(reload)sound('reload',.38,cap(73/k.reload,1.1,1.83))
  }
  if(t<refresh)return !!engine
  refresh=t+.082
  if(!clips.get(fx)&&level(o,'effects43')&&t>=change){clips.load(fx);change=t+16}
  if(!clips.get(vox)&&o.teacher43!==false&&level(o,'radio43')&&t>=lastVoice){clips.load(vox);lastVoice=t+16}
  let key=level(o,'music43')?track43(d,o,tense):''
  if(key==='fight'||key==='chase')hold=t+2.1
  else if(t<hold&&(key==='dawn'||key==='stroll'))key=desired
  song(key)
  const v=d.cars[d.seat]
  if(!v&&d.clock<400&&!d.flight43?.active&&t>horn&&sound('harbor',.25,.99,-.26))horn=t+60
  if(!clips.get(fx)||!level(o,'effects43'))return run('',0,0,0)
  return moving(d,v,ride,push,speed,t)
 }
 function accent(name,gain,pan){
  if(name==='step')sound('step'+(1+step++%4),gain,1+(step%4)*.025,pan)
  else sound(name,gain,1,pan)
 }
 return {update,accent,tune,connected,cut,speak,hush,preview,cancel,enabled:()=>!!engine}
}
