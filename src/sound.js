import {relativeSound} from './listening.js'
import {mixer43} from './mixer43.js'
import {audioDefaults43} from './listen43.js'
let loops=[],layers=null,field,mix
const sent=new Map()
let delay,send,heartbeat=0,stepsAt=0,rainAt=0,ctx,master,shore,sea,wind,noise,opts,voice
export function sound(settings){
 opts=settings
 if(!window.AudioContext)return
 if(!ctx){
 ctx=new AudioContext()
 master=ctx.createGain();master.connect(ctx.destination);field=ctx.createGain();field.connect(master);mix=mixer43(ctx,master)
 window.addEventListener?.('online',mix.connected)
 delay=ctx.createDelay();delay.delayTime.value=.117;send=ctx.createGain();send.gain.value=.08;delay.connect(send);send.connect(field);send.connect(delay);shore=ctx.createGain();shore.connect(field)
 noise=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate)
 const a=noise.getChannelData(0)
 for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
 for(let n of [260,620]){
 let source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain()
 filter.type='lowpass';filter.frequency.value=n
 if(n===260)sea=filter;else wind=filter
 source.buffer=noise;source.loop=true;source.playbackRate.value=n/480;source.connect(filter).connect(gain).connect(shore)
 gain.gain.value=n===260?.25:.054;source.start()
 let mod=ctx.createOscillator(),mix=ctx.createGain();mix.gain.value=n===260?.133:.03;mod.frequency.value=n===260?.16:.31;mod.connect(mix).connect(gain.gain);mod.start()
 loops.push({filter,gain,mix,hz:n,loud:gain.gain.value,sway:mix.gain.value})
 }
 }
 ctx.resume().catch(()=>{});mix.cut();levels43(settings);rest35();volume(1)
}
export function volume(v){if(ctx&&v&&!opts.mute&&ctx.state!=='running')ctx.resume().catch(()=>{});if(ctx)master.gain.setTargetAtTime(opts.mute?0:v*.78,ctx.currentTime,.08)}
// 음높이가 있는 소리는 350Hz 위가 깎인다. 높은 소리를 그대로 내려면 cut에 밝기를 준다.
export function note(hz,length=.4,loud=.08,offset=0,end=hz,pan=0,cut=0){
 // 크기가 0인 소리를 넘기면 브라우저가 오류를 내고 게임이 멈춘다.
 if(!ctx||opts.mute||!(loud>.00002))return
 let at=ctx.currentTime+offset,g=ctx.createGain(),o=hz?ctx.createOscillator():ctx.createBufferSource(),f=ctx.createBiquadFilter()
 if(hz){o.frequency.setValueAtTime(hz,at);o.frequency.exponentialRampToValueAtTime(end,at+length);if(cut)f.frequency.value=cut}
 else{o.buffer=noise;f.type='lowpass';f.frequency.value=end||510}
 g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(loud,at+Math.min(.085,length*.23));g.gain.exponentialRampToValueAtTime(.00001,at+length)
 let p=ctx.createStereoPanner();p.pan.value=pan;o.connect(f).connect(g).connect(p).connect(field);p.connect(delay);o.start(at);o.stop(at+length)
}
// 실제 거리 길에서만 쓰는 이어지는 소리. 마디는 처음 한 번만 만들고 그 뒤로는 크기와 밝기만
// 옮긴다. 값이 2% 넘게 달라졌을 때만 보내므로 걷는 동안 새로 만드는 것이 없다.
function glide(param,value,slow){
 const was=sent.get(param)
 if(was!==undefined&&Math.abs(was-value)<=value*.02)return
 sent.set(param,value);param.setTargetAtTime(value,ctx.currentTime,was===undefined?.05:slow)
}
// 빗소리 3초. 잔 빗발 위에 1초에 300방울쯤 굵은 방울이 튄다.
function shower35(){
 const b=ctx.createBuffer(1,noise.length,ctx.sampleRate),a=b.getChannelData(0),w=noise.getChannelData(0),fade=Math.exp(-1/(.0016*ctx.sampleRate))
 for(let i=0,drop=0;i<a.length;i++){if(Math.random()<300/ctx.sampleRate)drop=.25+.75*Math.random()**3;a[i]=w[i]*(.22+drop);drop*=fade}
 return b
}
function build35(){
 const bus=ctx.createGain(),rainy=shower35();bus.connect(field)
 const pass=(type,hz,q)=>{const f=ctx.createBiquadFilter();f.type=type;f.frequency.value=hz;if(q)f.Q.value=q;return f}
 const layer=(sources,...filters)=>{const g=ctx.createGain();g.gain.value=0;for(const o of sources){o.connect(filters[0]);o.start()}filters.reduce((q,f)=>q.connect(f)).connect(g).connect(bus);return g}
 const fall=rate=>{const o=ctx.createBufferSource();o.buffer=rainy;o.loop=true;o.playbackRate.value=rate;return o}
 const hum=hz=>{const o=ctx.createOscillator();o.type='sawtooth';o.frequency.value=hz;return o}
 const edge=pass('lowpass',300)
 layers={bus,edge,rain:layer([fall(1)],pass('highpass',1100),pass('lowpass',7200)),roof:layer([fall(.53)],pass('bandpass',560,.7)),tense:layer([hum(110),hum(116.5)],edge)}
}
function blow35(l,hz,loud,sway){glide(l.filter.frequency,hz,.9);glide(l.gain.gain,loud,.9);glide(l.mix.gain,loud*sway,.9)}
export function air35(q){
 if(!ctx)return
 if(!layers)build35()
 blow35(loops[0],q.seaHz,q.sea,q.surf);blow35(loops[1],q.windHz,q.wind,.556)
 glide(send.gain,q.send,.3);glide(delay.delayTime,q.delay,.3)
 glide(layers.rain.gain,q.rain,.7);glide(layers.roof.gain,q.roof,.7)
 glide(layers.tense.gain,q.tense,.35);glide(layers.edge.frequency,q.edge,.35)
 for(const g of [layers.bus,shore])glide(g.gain,q.duck,q.duck<1?.03:.35)
}
// 다른 게임을 시작하면 처음 만들었을 때의 바람과 바다로 되돌린다.
function rest35(){
 if(!layers)return
 const t=ctx.currentTime
 sent.clear();shore.gain.setTargetAtTime(1,t,.05)
 for(const l of loops){l.filter.frequency.setTargetAtTime(l.hz,t,.05);l.gain.gain.setTargetAtTime(l.loud,t,.05);l.mix.gain.setTargetAtTime(l.sway,t,.05)}
 send.gain.setTargetAtTime(.08,t,.05);delay.delayTime.setTargetAtTime(.117,t,.05)
 for(const k of ['rain','roof','tense'])layers[k].gain.setTargetAtTime(0,t,.05)
}
export function voiceover(text){
 if(!ctx||!opts.voice||opts.mute||!window.speechSynthesis)return
 let v=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith('ko'))
 if(!v)return
 speechSynthesis.cancel()
 if(!opts.radio43&&opts.radio43!==undefined)return
 let u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang;u.rate=.91;u.pitch=.88;u.volume=(opts.radio43??86)/100;speechSynthesis.speak(u)
}
export function hush(){mix?.hush();window.speechSynthesis?.cancel()}
export function levels43(o){
 if(!mix)return
 opts=o;mix.tune(o)
 field.gain.value=(o.effects43??audioDefaults43.effects43)/audioDefaults43.effects43
}
export function direct43(d,o,speed,push,tense,ride){
 return !o.mute&&d.road33?.map==='yeosu'&&mix?.update(d,o,speed,push,tense,ride)
}
export const speak43=id=>mix?.speak(id)
export const effect43=(key,gain,pan)=>mix?.accent(key,gain,pan)
export const cancel43=()=>mix?.cancel()
export async function preview43(o,key,id,onEnd){
 if(!window.AudioContext)return '이 기기에서는 자막을 이용해 주세요.'
 if(!ctx){sound(o);master.gain.value=0;volume(0)}
 else if(ctx.state!=='running')ctx.resume().catch(()=>{})
 levels43(o)
 return mix.preview(key,id,onEnd)
}
export function stop(){mix?.cut();if(window.speechSynthesis)window.speechSynthesis.cancel();volume(0);if(layers)for(const k of ['rain','roof','tense'])glide(layers[k].gain,0,.12)}
export function horn(){
 for(let f of [98,147,195.6,294.2])note(f,3.8,.086,0,f*.984)
}
export function success(){
 for(let [i,hz] of [220,329.63,440,493.88,659.25].entries())note(hz,2,.06,i*.19)
}
export function danger(pan=0){note(118,1.16,.21,0,52,pan);note(0,.67,.46,.16,880,pan);note(71,.91,.18,.32,39,pan)}


let musicAt=0,measure=0
export function ambience(s,near,speed,left,audible=[]){
 if(!ctx||opts.mute)return
 let t=ctx.currentTime
 if(t>musicAt){
  const rush=near<7||s.pressure>55,inside=s.room?.trip<0,beat=rush?.372:inside?1.36:.94
  const tone=(s.area==='C'||s.area==='B'?110:98)*2**([0,7,12,15,10,7,3,2][measure%8]/12)
  if(rush||measure%2===0)note(tone*(rush?.5:1),beat*2.4,rush?.062:.027,0,tone*(rush?.495:.999),.32*Math.sin(measure))
  if(rush){note(84,.23,.111,0,35);note(0,.13,.038,beat*.48,467,Math.cos(measure))}
  if(!rush&&measure%4===0)note(tone*2.003,beat*2.65,.016,beat*.5,tone*2,-.53)
  musicAt=t+beat;measure++
 }
 if(s.tick%10===0){
  const indoor=s.room?.trip<0,coast=/[ADF]/.test(s.area)
  send.gain.setTargetAtTime(indoor?.27:.048,t,.15)
  delay.delayTime.setTargetAtTime(indoor?.076:.147,t,.34)
  sea.frequency.setTargetAtTime(indoor?68:coast?312:152,t,.53)
  wind.frequency.setTargetAtTime(indoor?97:s.weather==='storm'?1260:s.weather==='rain'?884:540,t,.37)
  volume(near<7?.73:1)
 }
 if(t>portAt){
  portAt=t+6.13+3.4*Math.sin(t*.37)
  if(s.room?.trip<0){
   const store=['A','M','D'].includes(s.room.unit)
   note(store?79:163,.73,.039,0,store?76:112,-.57)
   note(0,.24,.04,.24,920,.72)
  }else if(!s.room&&/[ADF]/.test(s.area)&&near>8){
   const pan=relativeSound(s,{x:118,z:31}).pan
   note(0,2.75,.145,0,360,pan)
   note(619,.43,.022,.45,733,pan);note(739,.39,.021,.78,521,pan)
  }
 }
 if(t>heartbeat&&(left<=60||s.hp<60||near<10||speed>3)){
 let level=left<=60||near<6?.32:.16
 heartbeat=t+(left<15||near<6?.46:.81)
 note(67,.25,level,0,41);note(72,.19,level*.76,.16,42)
 note(0,.59,.081,.09,1100)
 }
 if(t>stepsAt&&audible.length){
 let a=audible[0]
 stepsAt=t+(a.enemy.ai==='chase'?[.35,.211,.31,.42,.39,.28,.49,.243][a.enemy.kind]||.283:.641)
 for(let [i,q] of audible.slice(0,2).entries()){
  let volume=q.strength*(i?.14:.255),metal=s.area==='DF'||s.area==='EF'
  let freq=q.muffled?238:q.enemy.kind===3?1830:q.enemy.kind===6?301:metal?1098:590
  if(!q.muffled&&q.enemy.kind===3)note(0,.39,volume*.33,.107,2350,q.pan)
  note(0,.21,volume,.12*i,freq,q.pan)
  note(metal?164:91,.13,volume*.27,.12*i,57,q.pan)
 }
 }
 if(s.pressure>65&&t>nextChord&&!s.hide&&!s.room){
  let f=35+s.pressure*.047
  note(f,1.5,.025+s.pressure*.00017,0,f*.92)
  note(f*1.512,1.2,.03,.27,f*1.49)
  nextChord=t+1.75
 }
 if(t>rainAt&&(s.weather==='storm'||s.weather==='rain')){
 const tarp=s.room?.field==='P'&&Math.abs(s.room.x)>2.8
 rainAt=t+.38;note(0,.81,tarp?.078:s.room?.052:.14,0,tarp?629:1970,Math.sin(t)*.8)
 if(s.weather==='storm'&&t%19.7<.4)note(36,2.38,.33,.48,22)
 }
}


let nextChord=0,portAt=0
export function radio(s,point){
 if(s.room)return
 const q=relativeSound(s,point),level=.125/(1+.19*q.distance)
 for(let [i,f] of [515,676,462].entries())note(f,.171,level,i*.162,f*.91,q.pan)
 note(0,.473,level*.91,0,1340,q.pan)
}

