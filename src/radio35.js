import {course35} from './route35.js'
import {sceneHint35,scenes35,scenesOf35} from './scenes35.js'
import {gateHint35} from './ending35.js'
// 학교에서 오는 짧은 무전. 왜 가는지, 가서 무엇을 하는지, 앞길에 무엇이 있는지 알려 준다.
// 길 안내와 같은 한 줄을 빌려 쓰고 위험한 때에는 바로 비켜 준다. 1초는 30틱이다.
// s부터 알리고, to를 지나면 띄우지 않고 지도 화면의 목록에만 남긴다. 학교 안은 언제나 to보다
// 멀어서 도착한 뒤에는 나오지 않는다. 저장한 기록이 이 차례의 번호를 쓰므로 새 무전은 맨 뒤에 더한다.
export const calls35=[
 {s:72,to:3700,at:'이순신광장',text:'여기는 학교 구호소예요. 숨어 있는 사람들을 구할 수 있게 학교로 와 주세요.'},
 {s:345,to:3290,at:'여객선터미널 앞',text:'전기가 끊겨 방송을 못 해요. 발전기를 켜고 주파수표를 찾아 구조 방송을 보내 주세요.'},
 {s:905,to:1015,at:'서시장 앞',text:'곧 서시장이에요. 차 경보가 울리면 감염자가 몰리니, 끄거나 멀리 돌아서 오세요.'},
 {s:1255,to:1900,at:'한재로 오르막',text:'이제 고갯길이에요. 비가 오면 감염자 소리가 잘 안 들리니 뒤도 살펴보세요.'},
 {s:1640,to:3290,at:'고갯길',text:'학교 근처 건물에 어른 몇 명이 숨어 있어요. 구조 방송을 들으면 학교로 올 거예요.'},
 {s:2130,to:2290,at:'한재터널 앞',text:'조명을 켜고 한재터널로 들어오세요. 터널을 나오면 절반 넘게 온 거예요.'},
 {s:2785,to:2925,at:'한재로 내리막',text:'내리막 끝 로터리에 감염자가 모여 있어요. 바깥쪽으로 조용히 돌아가세요.'},
 {s:3300,to:3760,at:'여문1로',text:'저는 숨은 사람들을 지키러 나가요. 정문 앞 감염자를 조심하고, 방송을 꼭 부탁해요.'}
]
// 내리막 끝 로터리의 무리는 새 게임마다 있기도 하고 없기도 하다. 없는 여정에서는 다른 말을 한다.
const HERD=6,quiet35='내리막 끝 로터리에서 왼쪽 여서로로 나오세요. 이제 학교까지 1 km 남짓 남았어요.'
export const call35=(a,i)=>i===HERD&&scenesOf35({road33:a}).herd?.s!==scenes35.herd.s?quiet35:calls35[i].text
// 읽을 시간. 6초에서 8초 사이다.
export const airtime35=text=>Math.round(66+text.length*3.4)
const NEAR=9,CALM=45,AGAIN=60,REST=360,TRIES=4,gap=(e,d)=>Math.hypot(e.x-d.x,e.z-d.z)
// 싸움이 벌어졌으면 참. 띄운 무전도 바로 숨긴다.
function fighting(d,tip){
 if(tip?.cue||d.held35||d.cling35||d.clock-d.bang35<45||d.run24?.hurt>d.clock)return true
 if(d.seat<0)for(const e of d.foes)if(!e.down&&(e.move35&&gap(e,d)<8||e.swing26&&gap(e,d)<3))return true
 return false
}
// 새 무전을 시작해도 될 만큼 조용한 때. 사건을 안내하는 동안과 꺾을 곳 앞에서는 길 안내가 먼저다.
function quiet(d,s,tip,aim,turns){
 const k=d.kit,foot=d.seat<0
 if(aim||d.search35||d.road33.evade||d.air29||d.jump25||d.high29||fighting(d,tip))return false
 if(foot){
  if(k.reload||d.ready>d.clock||d.shot24&&d.clock-d.shot24.at<60)return false
  for(const e of d.foes)if(!e.down&&!e.hide35&&e.target&&!e.target.listen&&gap(e,d)<NEAR)return false
 }
 for(const q of turns)if(s>q[0]-(foot?35:90)&&s<q[1])return false
 return !sceneHint35(d)&&!gateHint35(d)
}
// 지금 띄웠거나 끊겨서 기다리는 무전. 저장하지 않고 지도의 목록에만 함께 보인다.
const onair=new WeakMap()
export function radio35(){
 const turns=Object.values(course35.turnAt)
 let last,clock=0,calm=0,now=-1,left=0,seen=0,opened=0,rest=0,press=0,hidden=false
 const open=()=>{left=airtime35(call35(last.road33,now));hidden=false;opened++;box.sound=opened>1?'again':'open'}
 const end=list=>{list.push(now);now=-1;rest=clock+REST}
 // 곧 지나칠 곳의 이야기부터 고른다. 지나친 것은 목록에만 넣는다.
 const pick=(s,got)=>{
  let next=-1
  for(let i=0;i<calls35.length;i++){
   const q=calls35[i]
   if(q.s>s||i===now||got.includes(i))continue
   if(q.to<s)got.push(i)
   else if(next<0||next&&q.to<calls35[next].to)next=i
  }
  return next
 }
 // 화면에 띄울 무전 한 줄을 돌려준다. sound에는 이번에 낼 소리의 이름이 남는다.
 const box=(d,s,tip,line='',aim=false)=>{
  // 들은 무전과 지나친 무전은 번호만 기록에 남는다. 무전이 없던 때의 기록은 빈 목록에서 시작한다.
  const got=d.road33.radio35??=[]
  if(d!==last||d.clock<clock){last=d;clock=d.clock;now=-1;calm=rest=press=0}
  const step=Math.min(8,d.clock-clock);clock=d.clock;box.sound=''
  // 빈 총처럼 오래 이어지는 급한 안내는 8초까지만 앞세운다.
  press=tip?.now?press+step:0
  const under=!!line||!!tip?.help||!!tip?.now&&press<240||!!tip?.jam
  if(step&&now>=0){
   const q=calls35[now]
   if(s>q.to+70)end(got)
   else if(fighting(d,tip)){
    calm=0
    if(!hidden){hidden=true;box.sound='cut'}
    // 웬만큼 읽었거나 여러 번 끊겼으면 다시 띄우지 않는다. 지도에서 읽을 수 있다.
    if(seen>airtime35(call35(d.road33,now))*.65||opened>=TRIES)end(got)
   }else if(hidden){calm=!under&&quiet(d,s,tip,aim,turns)?calm+step:0;if(calm>=AGAIN){
    // 끊긴 사이에 더 급한 이야기가 생겼으면 그것부터 알리고, 끊긴 것은 목록에 남긴다.
    const next=pick(s,got);if(now&&next>=0&&calls35[next].to<q.to){got.push(now);now=next;opened=seen=0}
    open()
   }}
   else if(!under){seen+=step;if((left-=step)<=0){end(got);box.sound='close'}}
  }else if(step){
   // 첫 인사가 먼저고, 그다음은 곧 지나칠 곳의 이야기부터 알린다.
   const next=pick(s,got)
   // 알릴 것이 있을 때만 주위를 살핀다.
   calm=next>=0&&clock>=rest-CALM&&!under&&quiet(d,s,tip,aim,turns)?calm+step:0
   if(calm>=CALM&&clock>=rest){now=next;opened=seen=0;open()}
  }
  box.air=now>=0&&!hidden
  if(now>=0)onair.set(d.road33,now);else onair.delete(d.road33)
  return now>=0&&!hidden&&!under?call35(d.road33,now):''
 }
 box.sound='';box.air=false
 return box
}
// 무전기를 켜고 끄는 짧은 소리. 음높이가 있는 소리는 350Hz 위가 깎이므로 낮게 잡는다.
export function crackle35(note,kind){
 if(kind==='close'){note(0,.06,.09,0,3000,.15);note(0,.18,.035,.04,1700,.15);return}
 const k=kind==='again'?.6:1
 note(0,.07,.13*k,0,3200,.15);note(0,.42,.055*k,.05,2300,.15);note(294,.09,.12*k,.16,294,.15);note(349,.12,.12*k,.28,349,.15)
}
// 지도 화면에 접어 두는 목록. 새로 들은 것이 위에 온다.
export const heard35=a=>{const list=(a.radio35||[]).filter(i=>calls35[i]),n=onair.get(a);return n===undefined||list.includes(n)?list:[...list,n]}
export function radioLog35(a){
 const list=heard35(a).reverse()
 return list.length?'<details class="calls35"><summary>학교 무전 '+list.length+'건 읽기</summary><ol>'+list.map(i=>'<li><b>'+calls35[i].at+'</b> '+call35(a,i)+'</li>').join('')+'</ol></details>':''
}
// 나중에 늘어난 번호가 있어도 기록을 버리지 않는다.
export const validRadio35=a=>a.radio35===undefined||a.map==='yeosu'&&Array.isArray(a.radio35)&&a.radio35.length<=64&&new Set(a.radio35).size===a.radio35.length&&a.radio35.every(i=>Number.isInteger(i)&&i>=0&&i<64)
