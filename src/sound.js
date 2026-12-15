let ctx,master,sea,wind,noise,opts,voice
export function sound(settings){
 opts=settings
 if(!window.AudioContext)return
 if(!ctx){
 ctx=new AudioContext()
 master=ctx.createGain();master.connect(ctx.destination)
 noise=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate)
 const a=noise.getChannelData(0)
 for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
 for(let n of [260,620]){
 let source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain()
 filter.type='lowpass';filter.frequency.value=n
 source.buffer=noise;source.loop=true;source.playbackRate.value=n/480;source.connect(filter).connect(gain).connect(master)
 gain.gain.value=n===260?.25:.054;source.start()
 let mod=ctx.createOscillator(),mix=ctx.createGain();mix.gain.value=n===260?.133:.03;mod.frequency.value=n===260?.16:.31;mod.connect(mix).connect(gain.gain);mod.start()
 }
 }
 ctx.resume().catch(()=>{});volume(1)
}
export function volume(v){if(ctx)master.gain.setTargetAtTime(opts.mute?0:v*.78,ctx.currentTime,.08)}
export function note(hz,length=.4,loud=.08,delay=0,end=hz,pan=0){
 if(!ctx||opts.mute)return
 let at=ctx.currentTime+delay,g=ctx.createGain(),o=hz?ctx.createOscillator():ctx.createBufferSource(),f=ctx.createBiquadFilter()
 if(hz){o.frequency.setValueAtTime(hz,at);o.frequency.exponentialRampToValueAtTime(end,at+length)}
 else{o.buffer=noise;f.type='lowpass';f.frequency.value=end||510}
 g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(loud,at+Math.min(.085,length*.23));g.gain.exponentialRampToValueAtTime(.00001,at+length)
 let p=ctx.createStereoPanner();p.pan.value=pan;o.connect(f).connect(g).connect(p).connect(master);o.start(at);o.stop(at+length)
}
export function voiceover(text){
 if(!ctx||!opts.voice||opts.mute||!window.speechSynthesis)return
 let v=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith('ko'))
 if(!v)return
 speechSynthesis.cancel()
 let u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang;u.rate=.91;u.pitch=.88;u.volume=.86;speechSynthesis.speak(u)
}
export function stop(){if(window.speechSynthesis)window.speechSynthesis.cancel();volume(0)}
export function horn(){
 for(let f of [98,147,195.6,294.2])note(f,3.8,.086,0,f*.984)
}
export function success(){
 for(let [i,hz] of [220,329.63,440,493.88,659.25].entries())note(hz,2,.06,i*.19)
}
export function danger(pan=0){note(118,1.16,.21,0,52,pan);note(0,.67,.46,.16,880,pan);note(71,.91,.18,.32,39,pan)}

