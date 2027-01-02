import {target44} from './guide44.js'
import {objective44,landmark44} from './missionHint44.js'
import {journal44} from './panel44.js'
import {log43} from './campusPanel43.js'
import {current43} from './campus43.js'
import {station43} from './listen43.js'
import {pads43,range43} from './airspace43.js'
import {lots43,onLot43,needTitle43} from './mobility43.js'
import {interiorNotice} from './wording40.js'
import {dispatch34,variantName34} from './fleet34.js'
import {condition34} from './field34.js'
import {key31} from './input31.js'
import {shops34,canSail34} from './services34.js'
import {goal33,route33,supplies33} from './route33.js'
import {course35,remain35} from './route35.js'
import {rooms35,doors35,finds35,tasks35,entry35} from './rooms35.js'
import {roomIn35,visited35,places35Inside,nextSchool35,reliefAction35} from './relief35.js'
import {lines35,style35,crew35,gathered35,stamps35} from './ending35.js'
import {jams35,cleared35Jam} from './jam35.js'
import {at35,boxes35,trace35,portal35,side35,west35,sidePortal35,westPortal35,alleys35,houses35,where35,yard35,school35,wing35,inFrame35} from './street35.js'
import {arms24,owned24} from './arsenal24.js'
import {names25} from './scavenge25.js'
import {throws35,stock35,quick35} from './items35.js'
import {offer35,thanks35,price35,bag35Max} from './needs35.js'
import {ride35} from './rides35.js'
import {dispatchLog43} from './dispatch43.js'
import {radioLog35} from './radio35.js'
import {palmLabel35,rule35} from './level35.js'

export function result33(d){
 const a=d.road33
 return '<p>광장에서 정문까지 무사히 도착했습니다.</p><p>보급함 '+a.found.length+' / '+supplies33.length+'　·　광장 사진 '+(a.photo?'확보':'미확인')+'　·　상점 '+(a.visited?.length||0)+'/3　·　남은 체력 '+d.run24.health+'</p>'
}

// 실제 도로 지도. 도로와 건물 윤곽은 OpenStreetMap 자료다.
let ground35=''
const points=list=>list.map(q=>q.x.toFixed(0)+','+q.z.toFixed(0)).join(' ')
const line35=(road,a,b)=>{const out=[];for(let s=a;s<b;s+=16)out.push(road.at(s,0));out.push(road.at(b,0));return points(out)}
const places=[['이순신광장',105,-1120,'end'],['충무동로터리',-520,-1260,'end'],['서시장',-640,-1490,'start'],['한재로',-1150,-1520,'start'],['한재터널',-1950,-1770,'start'],['여서로',-2560,-1900,'end'],['여문문화의 거리',-2830,-2520,'start'],['한려초',-2950,-2700,'start']]
// 여정의 결과. 이번에 새로 쓴 최고 기록에는 표시를 붙인다.
const card35=(d,won=[])=>'<div class="score35">'+lines35(d).map(([k,name,value])=>'<div class="line'+(k==='way'?' wide35':'')+'"><span>'+name+(won.includes(k)?' <i>새 기록</i>':k==='way'&&won.includes('foot')?' <i>도보 최단 시간</i>':'')+'</span><b>'+value+'</b></div>').join('')+'</div>'
// 이번에 새로 받은 도장.
const fresh35=(won=[])=>{const got=won.filter(k=>k.startsWith('stamp:')).map(k=>stamps35.find(q=>q[0]===k.slice(6))?.[1]).filter(Boolean);return got.length?'<p class="fresh35">도전 과제 달성 · '+got.join(' · ')+'</p>':''}
const gift35=d=>thanks35(d)&&'<p>'+thanks35(d)+'</p>'
export function result35(d,won){
 return '<p>이순신광장에서 여수한려초등학교까지 약&nbsp;'+(course35.length/1000).toFixed(1)+'&nbsp;km를 왔습니다. '+style35(d)+'</p>'+card35(d,won)+fresh35(won)+'<p>운동장 건너 본관 현관이 열려 있습니다. 비상 발전기를 켜고 2층에서 구조 방송을 보내세요. 정문 옆 한려관의 급수대에서 체력과 기력을 회복할 수 있습니다. '+(thanks35(d)&&thanks35(d)+' ')+interiorNotice+'</p>'
}
// 구조 방송 장면. 방송 문장이 한 줄씩 나간 뒤에 결과가 나온다. 건너뛸 수 있다.
export const airLines35=['여기는 여수한려초등학교, 본관 방송실입니다.','학교에 전기가 들어왔고, 물과 쉴 곳이 있습니다.','이 방송이 들리는 분은 정문으로 오세요. 문을 열어 두겠습니다.','…… 응답이 들어옵니다. "방송 들었습니다. 지금 갑니다."']
export function air35Panel(d,won,ends){
 return '<div class="air35"><div class="dial35" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="say35" aria-live="polite">'+airLines35.map((t,i)=>'<p style="--n:'+i+'">'+t+'</p>').join('')+'</div><button type="button" class="skip35" data-action="airSkip35">건너뛰기</button><div class="after35">'+relief35Panel(d,won)+ends+'</div></div>'
}
// 임무를 마쳤을 때의 정리. 지도와 일시 정지에서 다시 열 수 있다.
export function relief35Panel(d,won){
 const q=d.road33.inside,here=d.road33.cast35!==undefined&&d.clock-d.road33.cast35>=gathered35
 return '<p>'+(here?'방송을 들은 생존자들이 모두 학교에 모였습니다. '+style35(d):'구조 무전으로 학교 위치를 알렸습니다. 방송을 들은 생존자 '+crew35.length+'명이 정문으로 오고 있습니다.')+'</p>'+card35(d,won)+fresh35(won)+gift35(d)+'<p>둘러본 곳 '+visited35(q)+'/'+places35Inside+' · 찾은 아이템 '+q.taken.length+'/'+finds35.length+' · '+interiorNotice+'</p>'
}
// 본관 안내도. 게임에서 쓰는 가상 배치이며 실제 건물의 도면이 아니다.
export function floors35Plan(d){
 const a=d.road33,q=a.inside,here=roomIn35(d),spot=here&&inFrame35(wing35,d.x,d.z),t44=target44(a),task=nextSchool35(a),level=r=>rooms35.find(e=>e.id===r.room)?.floor,up=spot&&spot[0]>20.025?1:0
 const text=(r,x,y)=>{const words=r.name.replace(/^[12]층 |중앙 /,'').split(' '),thin=r.a1-r.a0<5&&words.length>1,size=r.a1-r.a0<5?1.45:2;return (thin?words:[words.join(' ')]).map((t,i)=>`<text x="${x.toFixed(2)}" y="${(y+.6+(thin?(i-.5)*1.7:0)).toFixed(2)}" style="font-size:${size}px">${t}</text>`).join('')}
 const room=(r,f)=>{const hall=r.id.startsWith('hall')||r.id==='stairs',on=here===r&&(r.id!=='stairs'||up===f);return `<rect x="${r.a0}" y="${r.b0}" width="${(r.a1-r.a0).toFixed(2)}" height="${(r.b1-r.b0).toFixed(2)}" fill="${on?'#3f8f86':hall?'#54706b':'#35554f'}" stroke="#a9c4bb" stroke-width=".16"/>${text(r,(r.a0+r.a1)/2,(r.b0+r.b1)/2+(r.id==='power'?1.6:0))}`}
 const mark=(t,fill,r)=>`<circle cx="${t.a}" cy="${t.b}" r="${r}" fill="${fill}" stroke="#0a2634" stroke-width=".18"/>`
 const plan=(f,box,name)=>`<figure><figcaption>${name}</figcaption><svg role="img" aria-label="${name} 가상 안내도${here&&up===f?', 지금 있는 곳 '+here.name:''}" viewBox="${box}">${rooms35.filter(r=>r.floor===f||r.id==='stairs').map(r=>room(r,f)).join('')}
  ${doors35.filter(r=>level(r)===f).map(r=>`<rect x="${(r.turned?r.a-.2:r.a-r.wide/2).toFixed(2)}" y="${(r.turned?r.b-r.wide/2:r.b-.2).toFixed(2)}" width="${r.turned?.4:r.wide}" height="${r.turned?r.wide:.4}" fill="#f2dfa8"/>`).join('')}${f?'':`<path d="M${entry35.a-1.2} 1.2L${entry35.a} -.3 ${entry35.a+1.2} 1.2Z" fill="#81ffe2"/>`}
  ${finds35.filter(t=>level(t)===f&&!q?.taken.includes(t.id)).map(t=>mark(t,'#7bf4bb',.55)).join('')}${(t44||current43(a)?[task]:tasks35).filter(t=>level(t)===f&&(t44||current43(a)||!q?.[t.id])).map(t=>mark(t,t===task?'#ffd080':'#9aa8a2',t===task?1:.7)).join('')}
  ${spot&&up===f?`<g transform="translate(${spot[0].toFixed(2)} ${spot[1].toFixed(2)}) rotate(${((d.yaw-wing35.yaw)*180/Math.PI).toFixed(0)})"><circle r="1.4" fill="#0a2634" stroke="#fff" stroke-width=".22"/><path fill="#62deff" d="M0 -1.1L.8 .8 0 .4 -.8 .8Z"/></g>`:''}</svg></figure>`
 return `<div class="inner35">${plan(0,'-45.2 -18 68.2 19.6','본관 1층')}${plan(1,'17.2 -11.6 28.2 13.2','본관 2층')}</div>
  <div class="tasks35"><strong>게임 속 본관 안내도</strong>${t44?journal44(a):a.campus43?log43(a):`<ol>${tasks35.map(t=>`<li${t===task?' aria-current="step"':''}>${q?.[t.id]?'✓ ':''}${t.goal}</li>`).join('')}</ol>`}<p>둘러본 곳 ${visited35(q)}/${places35Inside} · 찾은 아이템 ${q?.taken.length||0}/${finds35.length}</p>
  <p>▲ 현관　${task&&level(task)===undefined?'다음 목적지는 본관 밖에 있습니다.　':task?'<span style="color:#ffd080">●</span> 다음 할 일　':''}<span style="color:#7bf4bb">●</span> 쓸 만한 아이템. 정문 곁 한려관의 민트색 점은 급수대입니다. ${interiorNotice}</p></div>`
}
function nextLot43(d,s){
 if(!d.road33.lots43||d.road33.arrived)return ''
 const items=lots43.filter(q=>onLot43(d,q)&&q.s>=s-5)
 const lines=[true,false].map(open=>{
  const q=items.find(p=>!!p.spec.open===open)
  if(!q)return ''
  const distance=Math.round(q.s-s)
  return '<span style="color:'+(open?'#91ebff':'#ffd381')+'">'+(open?'▯ ':'◆ ')+q.spec.name+'</span> '+(distance<6?'바로 옆':distance+' m 앞')+' · '+q.spec.kmh+' km/h'+(q.need?' · '+needTitle43[q.need]+' 1개':'')
 }).filter(Boolean)
 return lines.length?'<p><strong>왼쪽 길가에서 탈 수 있어요</strong><br>'+lines.join('<br>')+'</p>':''
}
function map35(d){
 const a=d.road33,p=d.cars[d.seat]||d,[x0,x1,z0,z1]=boxes35,{s}=where35(p.x,p.z),{route}=course35
 ground35||='<path fill="#1c4a5c" d="M'+x1+' -906L-17 -935L-119 -955L-274 -963L-278 '+(z1+90)+'H'+x1+'Z"/><path fill="#3f5a45" d="M'+yard35.map(q=>q.map(n=>n.toFixed(0)).join(' ')).join('L')+'Z"/><path fill="#8d7f5c" d="M'+school35.pitch.map(q=>q.map(n=>n.toFixed(0)).join(' ')).join('L')+'Z"/><path fill="#44605a" d="'+houses35.map(q=>'M'+q.ring.map(v=>v.map(n=>n.toFixed(0)).join(' ')).join('L')+'Z').join('')+'"/>'+
  '<g fill="none" stroke="#6d8683" stroke-linejoin="round">'+alleys35.filter(q=>q.wide).map(q=>'<polyline stroke-width="8" points="'+line35(q.road,0,q.to)+'"/>').join('')+
  '<polyline stroke-width="12" points="'+line35(side35,0,sidePortal35)+'"/><polyline stroke-width="12" points="'+line35(west35,0,westPortal35)+'"/><polyline stroke-width="26" points="'+points(trace35)+'"/><polyline stroke="#1b2f2c" stroke-width="18" points="'+points(trace35.filter(q=>q.s>=portal35[0]&&q.s<=portal35[1]))+'"/></g>'
 const passed=points([...trace35.filter(q=>q.s<s),p]),rest=points([p,...trace35.filter(q=>q.s>s)])
 const list=route.map((q,i)=>`<li${i===a.stage+1?' aria-current="step"':''}>${i<=a.stage?'✓ ':''}${q.name}</li>`).join('')
 return (a.arrived?floors35Plan(d):'')+`<div class="road33 hill35"><svg role="img" aria-label="이순신광장에서 여수한려초등학교까지의 실제 거리 경로, 내 위치" viewBox="${[x0,z0,x1-x0,z1-z0+90].map(Math.round).join(' ')}">
  ${ground35}
  <polyline points="${passed}" fill="none" stroke="#81ffe2" stroke-width="13" stroke-dasharray="26 20"/><polyline points="${rest}" fill="none" stroke="#ffd080" stroke-width="15"/>
  ${lots43.filter(q=>!q.spec.open&&onLot43(d,q)).map(q=>'<path transform="translate('+Math.round(q.x)+' '+Math.round(q.z)+')" fill="#ffd381" stroke="#322315" stroke-width="8" d="M0 -47L37 0L0 47L-37 0Z"/>').join('')}
  ${route.map((q,i)=>`<circle cx="${q.x.toFixed(0)}" cy="${q.z.toFixed(0)}" r="${i===a.stage+1?36:24}" fill="${i<=a.stage?'#ffc480':i===a.stage+1?'#fff':'#82908d'}"/>`).join('')}
  ${d.cars.slice(0,3).map((q,i)=>i===d.seat?'':`<path transform="translate(${q.x.toFixed(0)} ${q.z.toFixed(0)}) rotate(${(q.yaw*180/Math.PI).toFixed(0)})" d="M-22 -38H22V38H-22Z" fill="#fff4dc" stroke="#173f48" stroke-width="6"/>`).join('')}
  ${jams35.map((q,k)=>cleared35Jam(d,k)?'':`<g transform="translate(${at35(q.s,0).x.toFixed(0)} ${at35(q.s,0).z.toFixed(0)})"><circle r="40" fill="#3a1d12" stroke="#ff9a6b" stroke-width="9"/><path d="M-17 -17L17 17M17 -17L-17 17" stroke="#ff9a6b" stroke-width="11" stroke-linecap="round"/></g>`).join('')}
  ${course35.supplies.map((q,i)=>a.found.includes(i)?'':`<rect x="${(q.x-19).toFixed(0)}" y="${(q.z-19).toFixed(0)}" width="38" height="38" fill="#7bf4bb"/>`).join('')}
  <g transform="translate(${p.x.toFixed(0)} ${p.z.toFixed(0)}) rotate(${(p.yaw*180/Math.PI).toFixed(0)})"><circle r="66" fill="#0a2634" stroke="#fff" stroke-width="9"/><path fill="#62deff" d="M0 -52L39 39 0 19 -39 39Z"/></g>
  ${a.lots43?pads43.map(q=>'<g transform="translate('+q.x+' '+q.z+')"><circle r="37" fill="#183944" stroke="#8cffe6" stroke-width="6"/><path d="M-12 -18V18M12 -18V18M-12 0H12" stroke="#e0fff4" stroke-width="9"/></g>').join(''):''}
  ${places.map(([t,x,z,at])=>`<text x="${x}" y="${z}" style="text-anchor:${at}">${t}</text>`).join('')}</svg>
  <div>${a.arrived?'<strong>'+goal33(d)+'</strong>':''}<p>${a.arrived?'학교까지 지나온 길':'학교 정문까지 '+remain35(d)}</p><ol>${list}</ol></div></div>
  ${nextLot43(d,s)}
  ${a.lots43?'<p><strong>헬기 탑승장</strong>　'+pads43.slice().sort((a,b)=>range43(a,p)-range43(b,p)).slice(0,2).map(q=>q.name+' '+Math.round(range43(q.gate,p))+' m').join(' · ')+'<br>H 표시에서 탑승하세요. 비행 지도에서 6개 착륙장을 고를 수 있습니다.</p>':''}
  <p>▲ 내 위치　<span style="color:#7bf4bb">■ 보급함</span>　▯ 차량　<span style="color:#ff9a6b">✕ 차량 통행이 막힌 곳</span>　금색 선을 따라가세요. ✕가 있는 곳도 걸어서 지나갈 수 있습니다. 장애물을 치우면 표시가 사라집니다. 지도는 북쪽이 위입니다. 쓰러지면 조금 뒤쪽에서 다시 시작합니다. 멀리 두고 온 차량은 앞쪽 길가로 이동합니다.</p>
  <p>길이와 굽이, 건물 윤곽은 실제 자료를, 학교 겉모습은 실제 사진을 참고했습니다. 학교 계단과 계단참의 색과 전시 공간은 실제 영상을 참고했고 전시한 글과 그림은 새로 지었습니다. 다른 건물의 층수와 색, 상점 이름, 학교 안의 다른 방과 임시 구호소는 게임용으로 새롭게 구성했습니다.</p>
  <p>지도 자료 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap 기여자</a> (ODbL)</p>`
}
function map33(d){
 const a=d.road33,p=d.cars[d.seat]||d
 const pt=q=>[179+q.x,360+q.z]
 const path=route33.map(q=>pt(q).join(','))
 const [x,y]=pt(p)
 const image=a.photo?'<figure class="archive33"><img alt="이순신광장 기록 사진" src="'+(window.files?.A||'assets/A.webp')+'"><figcaption>이순신광장　/　출발 기록</figcaption></figure>':''
 const line=(path,color)=>`<polyline points="${path.join(' ')}" fill="none" stroke="${color}" stroke-linejoin="round" stroke-width="7"/>`
 const key=route33.map((q,i)=>`<li${i===a.stage+1?' aria-current="step"':''}>${i<=a.stage?'✓ ':''}${q.name}</li>`).join('')
 return `<div class="road33"><svg role="img" aria-label="이순신광장에서 학교까지의 경로와 내 위치" viewBox="0 0 216 400">
  <path d="M163 292v-16h-56v16" fill="none" stroke="#99c9c3" stroke-dasharray="4 3" stroke-width="3"/>
  ${line(path,'#718181')}${line(path.slice(0,a.stage+1),'#f5bc76')}
  ${path.map((t,i)=>`<circle cx="${pt(route33[i])[0]}" cy="${pt(route33[i])[1]}" r="7" fill="${i<=a.stage?'#ffc480':i===a.stage+1?'#fff':'#82908d'}"/>`).join('')}
  ${d.cars.slice(0,3).map((q,i)=>i===d.seat?'':`<path transform="translate(${pt(q)}) rotate(${q.yaw*180/Math.PI})" d="M-4 -7H4V7H-4Z" fill="#fff4dc" stroke="#173f48"/>`).join('')}
  ${shops34.map(q=>`<path transform="translate(${pt(q)})" d="M-5 4V-2L0 -6L5 -2V4Z" fill="${a.visited?.includes(q.id)?'#658584':'#a9efff'}"/>`).join('')}
  ${supplies33.map((q,i)=>a.found.includes(i)?'':`<rect x="${pt(q)[0]-4}" y="${pt(q)[1]-4}" width="8" height="8" fill="#7bf4bb"/>`).join('')}
  <g transform="translate(${x} ${y}) rotate(${p.yaw*180/Math.PI})"><circle r="13" fill="#0a2634" stroke="#fff"/><path fill="#62deff" d="M0 -10L8 8 0 4 -8 8Z"/></g>
  <text x="52" y="29">정문</text><text x="90" y="380">광장</text></svg>
  <div>${a.arrived?'<strong>'+goal33(d)+'</strong>':''}<ol>${key}</ol></div>${image}</div>
  <p>▲ 내 위치　<span style="color:#7bf4bb">■ 보급함</span>　▯ 차량　┄ 시장 뒤 샛길</p>
  <p>⌂ 수색 가능 장소　${shops34.map(q=>(a.visited?.includes(q.id)?'✓ ':'')+q.name+' ('+q.loot+')').join(' · ')}</p>
  <p>미니맵은 북쪽이 위입니다. 금색 선을 따라가세요. 민트색 점선은 지나온 길입니다. 정문 앞에서는 내려서 걸어가세요. 실제 거리를 줄인 게임 지도입니다.</p>`
}
// 실제 거리 길의 배낭. 네 칸 가운데 하나만 펼친다.
const tabs35=['무기','회복','던지기','도구']
const uses35={
 med:'체력 55 회복',aid:'체력 전부 회복',food:'체력 25 회복',can:'체력 32 · 기력 회복',water:'체력 8 · 기력 회복',pain:'30초간 받는 피해 감소',
 fire:'불길 안의 감염자를 쓰러뜨림',flash:'13초간 주변을 밝히고 감염자를 유인합니다.',smoke:'11초간 감염자의 시야를 가립니다.',
 armor:'자동 적용 · 다음 공격의 피해를 크게 줄입니다.',scope:'멀리 살피기',cell:'1분 동안 손전등을 밝게',tools:'탑승 중 차량 내구도 36 회복'
}
// 구호품이 몇 개이고 어디에 쓰는지 한 줄. 바꿀 수 있을 때만 단추가 붙는다.
const why35=(q,car)=>q.n<price35?price35+'개가 되면 차 옆이나 경유지에서 필요한 보급품으로 교환할 수 있습니다.':!q.lack?'지금은 부족한 보급품이 없습니다.':(car?'차를 세우면 ':'차 옆이나 경유지에서 ')+price35+'개로 '+q.gain+' 채우기.'
function share35(d,b,always){
 const q=offer35(d)
 if(!q)return always&&!d.road33.arrived?'<p class="share35">가방에 다 담지 못한 아이템은 학교에 전할 <b>구호품</b>이 됩니다.</p>':''
 return q.ok?b('trade35','구호품 '+price35+'개 → '+q.gain,'지금 '+q.n+'개 · 남으면 학교에 전합니다'):'<p class="share35"><b>구호품 '+q.n+'</b> · 학교에 전할 아이템입니다. '+why35(q,d.seat>=0)+'</p>'
}
const full=(n,key)=>n+(n<=bag35Max[key]?'/'+bag35Max[key]:'')
function bag35(d,b,o,touch,tab=0,medicine=''){
 const k=d.kit,pack=d.field25.pack,own=owned24(d),grid=list=>'<div class="routes18">'+list.join('')+'</div>'
 const head='<div class="bagTabs35" role="group" aria-label="가방 공간">'+tabs35.map((name,i)=>b('bagTab35:'+i,name,'',i===tab?'primary':'')).join('')+'</div>'+share35(d,b,tab===3)
 const item=key=>b('item25:'+key,names25[key]+' '+full(pack[key],key),uses35[key])
 const held=list=>list.filter(key=>pack[key]>0)
 const choose=(list,which)=>{
  const have=list.filter(key=>stock35(d,key))
  return have.length?'<h3>빠른 사용'+(touch?'':' · '+key31(o,which?'KeyN':'KeyG'))+'</h3>'+grid(have.map(key=>b('pick35:'+key,(quick35(d,which)===key?'✓ ':'')+names25[key],stock35(d,key)+'개'))):''
 }
 if(tab===1)return head+grid([medicine,...held(['aid','can','water','pain']).map(item)])+choose(['med','aid','food','can','water','pain'],1)+'<p>체력 '+d.run24.health+' · 기력 '+Math.round(d.stamina25)+'. '+(touch?'아이템 버튼을 짧게 누르면 해당 아이템을 사용하고, 길게 누르면 다음 아이템으로 바뀝니다.':'다음 아이템 '+key31(o,'KeyX'))+'</p>'
 if(tab===2){
  const have=throws35.filter(key=>pack[key]>0)
  return head+(have.length?grid(have.map(key=>b('pick35:'+key,(quick35(d,0)===key?'✓ ':'')+names25[key]+' '+full(pack[key],key),uses35[key]))):'<p>던질 아이템이 없습니다. 공구 상자, 경찰과 구조 보급함, 세워진 차에서 찾으세요.</p>')+grid([b('aid24:lure','유인기 던지기 '+d.run24.lure,'5초간 소리로 감염자를 유인합니다.')])+
   '<p>'+(touch?'던지기 버튼을 누르고 있으면 떨어질 자리가 보입니다. 누른 채 밀어 겨누고 떼면 던집니다.':key31(o,'KeyG')+' 키를 누르고 있으면 떨어질 자리가 보이고 떼면 던집니다. 종류 바꾸기 '+key31(o,'KeyT'))+' 불길에 가까이 서면 나도 다칩니다.</p>'
 }
 if(tab===3){
  const have=held(['armor','scope','cell','tools'])
  return head+(have.length?grid(have.map(key=>key==='armor'?'<div class="note35"><b>'+names25.armor+' '+full(pack.armor,'armor')+'</b><em>'+uses35.armor+'</em></div>':item(key))):'<p>챙긴 도구가 없습니다.</p>')+
   '<p>연료통 '+d.items.fuel+' · 차량 수리 키트 '+d.items.repair+' · 예비 배터리 '+d.items.battery+'</p>'+
   '<h3>감염자 공격과 대처</h3><p>감염자가 덮치면 옆으로 피하세요. 붙잡으려 하면 물러나고, 붙잡히면 공격을 연타하세요. 기어오는 감염자는 공격하거나 뛰어넘으세요. 감염자가 울부짖기 전에 공격하세요. 포위되면 벽을 등지세요. 차량을 두드리는 소리가 나면 차량 뒤에 숨은 감염자를 조심하세요.</p><p>'+
   (touch?'감염자가 다가오면 회피 버튼을 누르세요.':'회피 '+key31(o,'KeyZ')+' · 빠른 치료 '+key31(o,'KeyV')+' · 방호벽 엄폐 '+key31(o,'KeyC'))+'</p>'
 }
 const w=arms24[k.slot],left=arms24.length-own.length
 return head+grid(own.map(i=>b('kit24:'+i,(i===k.slot?'✓ ':'')+arms24[i].name,i?(arms24[i].cap?k.clip[i]+' / '+k.reserve[i]:'근접')+' · 내구도 '+condition34(d,i)+'%':palmLabel35(d,rule35(o),'무제한'))))+
  grid([w.cap?b('reload24','재장전'):'',condition34(d)<100?b('service34','장착 무기 정비','수리 키트 '+d.items.repair+'개'):'']).replace('<div class="routes18"></div>','')+
  '<p>'+(w.hint?w.name+' · '+w.hint+'. ':'')+(left>0?'미획득 무기 '+left+'가지는 보급함과 세워진 차에 있습니다.':'')+' 무기 내구도가 25% 이하면 공격 속도가 느려집니다.</p>'
}
// 단서를 찾으러 지도를 열었을 때 무전 기록이나 전체 경로까지 내리지 않아도 된다.
function nextMove44(d,o,touch){
 const a=d.road33
 // 무전 기록이 길어져도 다음 경유지를 먼저 볼 수 있게 한다.
 if(!a.arrived)return '<div class="nextMove44"><strong>다음 목적지</strong><span>'+goal33(d)+'</span></div>'
 const t=nextSchool35(a)
 if(!t)return ''
 const use=d.seat<0&&reliefAction35(d)
 let how
 if(use&&use[0]==='wait'&&!use[1])how=use[2]
 else if(use&&use[2]===t.id)how=touch?'계속하기를 누른 뒤 ‘'+t.verb+'’ 버튼을 누르세요.':'게임으로 돌아가 '+key31(o,'KeyS')+' 키를 누르세요.'
 else if(d.seat>=0)how=t.room==='road'?'수송 지점에서 멈춘 뒤 내려서 보급품을 챙기세요.':'정문 앞에서 내린 뒤 걸어서 이동하세요.'
 else how=landmark44(d,t)
 return '<div class="nextMove44"><strong>'+objective44(t)+'</strong><span>'+how+'</span></div>'
}
export function roadPanel33(d,b,map,o={},touch=false,tab=0){
 const a=d.run24,k=d.kit,v=d.cars[d.seat]
 const controls='<div class="bayTabs25">'+b('resume',touch?'계속하기':'게임으로 돌아가기','','primary')+b(map?'bag':'map',map?'가방과 정비':'경로 지도')+
  (touch&&map?b('mapTools41',dispatch34(d)?'차량·복귀 ↓':'안내·복귀 ↓'):'')+'</div>'
 const sailing=d.road33.map?'':d.road33.sailed?'<p>✓ 해상 보급 완료</p>':canSail34(d)?b('sail34','선택 임무 · 해상 보급','현재 위치 저장 → 광장 부두에서 출항 → 부표에서 연료와 탄약 인양'):'<p>'+(d.seat>=0?'차량에서 내린 뒤':d.road33.evade?'추격에서 벗어난 뒤':'지상으로 돌아온 뒤')+' 지도에서 해상 보급을 시작하세요.</p>'
 const garage=dispatch34(d)?'<div class="routes18">'+[0,1].map(i=>{
  const car=d.cars[i],base=i?'SUV':'경차'
  return b('fleet34:'+i,(i?d.road33.map?'터미널 앞':'서시장':'광장')+' · '+variantName34(car,base),car.model34?base+'로 변경':i?'구급차로 변경 · 정차 중 응급 처치 1회':'오토바이로 변경 · 빠른 가속')
 }).join('')+'</div>':''
 if(map)return controls+nextMove44(d,o,touch)+(d.road33.map&&d.road33.arrived?b('result35',d.road33.map==='yeosu'?'학교 임무 결과 보기':'임무 결과 보기'):'')+(d.road33.map?radioLog35(d.road33)+dispatchLog43(d.road33,b)+map35(d):map33(d))+'<div id="mapTools41" tabindex="-1">'+garage+sailing+(d.road33.lessons?.deaths>=2&&!d.road33.rescue34?b('assist34','구조 지원 받기','한 번만 · 체력 회복과 보호구 2개'):'')+'<div class="routes18">'+b('restartGuide34','초보자 안내 다시 켜기')+b('tow23','최근 경유지로 복귀',d.road33.lessons?.deaths>=2?'재도전 도움 · 장비 유지':'장비와 보급품은 유지하고 차량은 두고 갑니다.')+'</div></div>'
 const medicine=b('aid24:med','붕대 사용','체력 '+a.health+' · 붕대 '+a.med)+b('aid24:food','식량 먹기','보유 '+a.food)
 const ride=v&&d.road33.map?ride35(v,d.seat):null,load=ride?ride.load:v?.model34==='bike'?1:d.seat===2?5:2
 if(v)return controls+(d.road33.map?station43(o)+share35(d,b):'')+(ride?'<p>'+ride.name+' · '+ride.note+(ride.open?'. 감염자가 붙으면 탄 사람이 다칩니다.':'.')+'</p>':'')+(v.model34==='medic'&&!v.treated34?b('medic34','구급차 응급 처치','정차 후 체력 전부 회복 · 1회'):'')+(load?b('stow23','연료통 싣기','적재 '+v.cargo+' / '+load)+b('cargo23','연료통 꺼내기','보관 '+v.cargo):'')+(ride?.fuel===0?'':b('fuel23',ride?.power35?'배터리 바꾸기':'연료 보충',Math.ceil(v.fuel)+'% · '+(ride?.power35?'예비 배터리 '+d.items.battery:'연료통 '+d.items.fuel)))+b('repair23','차량 수리',v.hp+'% · 수리 키트 '+d.items.repair)+medicine+(d.road33.map?['tools','aid','can','water'].filter(key=>d.field25.pack[key]>0).map(key=>b('item25:'+key,names25[key]+' '+d.field25.pack[key],uses35[key])).join(''):'')
 if(d.road33.map)return controls+bag35(d,b,o,touch,tab,medicine)
 return controls+'<h3>무기</h3><div class="routes18">'+arms24.slice(0,6).map((w,i)=>b('kit24:'+i,(i===k.slot?'✓ ':'')+w.name,(w.cap?k.clip[i]+' / '+k.reserve[i]:'근접')+(i?' · 내구도 '+condition34(d,i)+'%':' · 무제한'))).join('')+'</div>'+
  (condition34(d)<100?b('service34','장착 무기 정비','수리 키트 '+d.items.repair+'개 · 25% 이하에서 공격 간격 증가'):'')+
  '<p>'+(touch?'감염자가 다가오면 회피 버튼을 누르세요.':'회피 '+key31(o,'KeyZ')+' · 빠른 치료 '+key31(o,'KeyV')+' · 방호벽 엄폐 '+key31(o,'KeyC'))+'</p>'+
  (arms24[k.slot].cap?b('reload24','재장전'):'')+'<h3>생존 도구</h3>'+medicine+b('aid24:lure','유인기 던지기','보유 '+a.lure)
}
