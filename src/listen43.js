import {present44} from './weather44.js'
// 음악과 효과음은 원래 음량을 기준으로 따로 조절한다. 0은 항상 무음이다.
export const audioDefaults43={music43:46,effects43:82,radio43:86,station43:'auto',teacher43:true}
export const stations43=[
 ['auto','장면에 맞게'],['drive','해안도로 · 펑크 록'],['flight','섬과 하늘 · 전자음악'],
 ['stroll','골목길 · 칠아웃'],['shelter','빈 교실 · 피아노'],['off','탑승 중 음악 끄기']
]
export function station43(o){
 const key=o.station43||'auto'
 return '<label class="station43">탑승 음악<select data-setting="station43">'+stations43.map(([id,name])=>
  '<option value="'+id+'"'+(key===id?' selected':'')+'>'+name+'</option>').join('')+'</select></label>'
}
export function audioPanel43(o,b,withVoice=true){
 const level=(key,name)=>{
  const val=o[key]??audioDefaults43[key]
  return '<label class="fader43"><span>'+name+' <output>'+val+'%</output></span><input type="range" min="0" max="100" step="1" data-setting="'+key+'" value="'+val+'"></label>'
 }
 const check=(key,name)=>'<label class="audioToggle43"><input type="checkbox" data-setting="'+key+'"'+((o[key]??audioDefaults43[key])?' checked':'')+'><span>'+name+'</span></label>'
 return '<details class="sounds43"><summary>음악과 무전</summary>'+level('music43','배경음악')+level('effects43','효과음')+level('radio43','무전 음성')+station43(o)+
  check('teacher43','엽쌤 무전 듣기')+(withVoice?check('voice','긴 안내를 기기의 한국어 음성으로 읽기'):'')+
  '<small>길 안내와 학교 임무에서 녹음을 들을 수 있습니다. 음성을 꺼도 자막은 그대로 나옵니다.</small>'+
  '<div class="try43">'+b('mix43:music','음악 듣기')+b('mix43:voice','무전 듣기')+b('mix43:stop','멈추기')+'</div><p role="status" id="notice43"></p></details>'
}
export function track43(d,o,tense){
 const a=d.road33
 if(!a||a.map!=='yeosu')return ''
 if(d.flight43?.active||d.seat>=0){
  const station=o.station43
  if(station==='off')return ''
  if(station&&station!=='auto')return station
  return d.flight43?.active?'flight':'drive'
 }
 const c=present44(a)
 if(c){
  if(c.step===10)return 'beacon'
  if(c.step>=9)return c.part===0&&c.phase<686?'flight':'dawn'
  if(c.step===8)return 'chase'
  if(c.step===7||c.step===6&&c.supply==='road'&&c.part===5)return tense>.58?'fight':'chase'
  return c.step===6?'stroll':'shelter'
 }
 if(a.campus43?.step===10)return 'beacon'
 if(a.campus43||a.inside&&!a.inside.cast)return 'shelter'
 if(a.arrived)return 'beacon'
 if(d.held35||d.cling35||d.clock-d.bang35<66||tense>.58)return 'fight'
 if(tense>.145||d.run24?.health<25)return 'chase'
 return d.clock<390?'dawn':'stroll'
}
