// Carried stacks are limited. Quest objects, permanent equipment and film are separate.
export const tiers=['일반','고급','희귀','특수','유일']
export const skills={life:['체력','최대 체력 +15'],stamina:['지구력','달리기 기력 소모 24% 감소'],agility:['민첩성','회피 대기시간 단축'],quiet:['은신','발소리 25% 감소'],scan:['관찰력','탐색 거리 증가'],care:['생존술','회복량 30% 증가'],focus:['기록 능력','초점 시간 20% 단축']}
export const goods={
 diffuser:['손전등 확산 필터',1,'손전등을 켜면 더 넓은 범위를 비춥니다.','wear'],
 drybag:['방수 배낭',2,'물에 젖은 길에서 짐을 보호해 이동 속도 손실을 줄이고 수납 1칸 추가','wear'],
 pocket:['휴대용 라디오',2,'본편에서 숨겨진 구조 신호를 포착하고 송신 위치를 알려 줍니다.','wear'],
 piece:['관광지도 조각',1,'현장 지도에 샛길 방향 표시 · 배낭에 일곱 출구 공개','wear'],
 grip:['작업용 장갑',1,'밀치기와 회피 기력 18 → 14 · 셔터 유지 시간 +3초','wear'],
 ration:['비상식량',1,'기력 +35 · 35초간 기력 소모 방지','stamina',35],
 solution:['사진 복원액',2,'물에 젖은 가족사진을 복원해 시간 조각과 기억을 회수','restore'],
 dockkey:['항구 열쇠 꾸러미',2,'가방 조사 없이 연결 통로와 횟집 후문 즉시 개방','wear'],
 water:['생수',0,'기력 +35','energy',35],meal:['생선 통조림',0,'체력 +22','hp',22],bar:['에너지바',1,'기력 +65','energy',65],
 soda:['유자 음료',0,'기력 +45','energy',45],rice:['갓김치 주먹밥',1,'체력 +32','hp',32],tea:['동백차',1,'기력 +50','energy',50],
 cloth:['천 조각',0,'회복 붕대 재료','part'],herb:['약초',1,'회복 붕대 재료','part'],wire:['전선',0,'예비 전원 재료','part'],
 parts:['전자 부품',1,'예비 전원 재료','part'],glue:['접착제',0,'방수 덧신 재료','part'],rubber:['고무판',0,'방수 덧신 재료','part'],
 crystal:['시간 조각',2,'잔상 필름 재료','part'],paper:['인화지',1,'잔상 필름 재료','part'],salt:['천일염',0,'보존식 재료','part'],
 kelp:['건조 미역',0,'보존식 재료','part'],food:['비상 보존식',2,'체력 +60','hp',60],wrap:['회복 붕대',1,'체력 +45','hp',45],
 kit:['구급팩',1,'체력 +50','kit'],cell:['전지',1,'조명 완전 충전','cell'],film:['잔상 필름',3,'감염자 한 명에 초점 · 최대 3장','film'],
 power:['예비 전원',2,'무대 방송 · 횟집 후문 · 시장 냉각기 중 한 곳에 사용','power'],sole:['방수 덧신',2,'45초간 방수와 발소리 감소 · 시장과 잔교 침수 구간 통과','hush',45],
 scent:['동백 향낭',2,'30초간 발소리 감소','hush',30],tonic:['항구 영양제',2,'40초간 기력 소모 방지','stamina',40],
 lens:['편광 필터',2,'60초간 초점 속도 향상','lens',60],clock:['멈춘 회중시계',3,'20초간 감염자 둔화','slow',20],
 pack:['등산 가방',2,'소지품 공간 +2칸','wear'],boots:['등산화',1,'경사로 이동 속도 증가','wear'],coat:['방수 외투',2,'빗속에서 기력 소모 감소','wear'],
 pass:['항만 출입증',2,'종포 횟집 후문 개방','wear'],tide:['조위표',1,'잔교 개방과 우회로 도보 시간 표시','wear'],
 key:['여인숙 열쇠',1,'B 구역의 옥상 비상문 개방','wear'],research:['연구소 출입증',3,'변이 감염자의 초점 저항 감소','wear'],
 charm:['소원 부적',3,'처음 쓰러질 때 체력 30으로 회복','wear'],bulb:['고효율 램프',2,'전지 소모 절반','wear'],
 map:['구항 안내책자',1,'지도에서 모든 정류장 위치 확인','wear'],photo:['가족사진',2,'네 명의 손이 같은 난간에 놓여 있다.','archive'],
 letter:['여수 관광엽서',1,'내년 여름에도 이 길을 같이 걷자.','archive'],diary:['당직 일기',2,'20시 40분 이후의 날씨가 여섯 번 바뀌었다.','archive'],
 tape:['녹음테이프',2,'안개 속에서 뱃고동이 두 번 울렸다.','archive'],sample:['감염 기록',3,'감염자와 사진 속 그림자의 시간이 다르다.','archive'],
 ticket:['마지막 승선권',4,'배에 오르는 시간을 2초 단축한다.','wear'],star:['별빛 인화지',4,'필름 한도를 4장으로 확대','wear'],
 spool:['기억 필름통',3,'잔상 필름 2장 복구','refill'],heron:['백로 배지',4,'추격 후 회복 속도 증가','wear']
}
export const recipes=[['cloth','herb','wrap'],['wire','parts','power'],['rubber','glue','sole'],['crystal','paper','film'],['kelp','salt','food']]
export const maxLife=s=>s.skills?.life?115:100
export const limit=s=>(s.gear?.includes('pack')?6:4)+(s.gear?.includes('drybag')?1:0)
export const filmLimit=s=>s.gear?.includes('star')?4:3
export function equipment(s){
 return Object.assign(s,{bag:{},gear:[],folio:[],discovered:[],gathered:[],xp:0,spent:0,skills:{},buff:{},films:1,quick:null,killLog:[],faint:[],serial:0,intel:{},stamps:[],fields:{},visits:[],missions:{},passage:null,job:null})
}
export function earn(s,amount){s.xp+=amount}
export const pointsLeft=s=>Math.floor(s.xp/50)-s.spent
export function learn(s,id){
 if(!Object.hasOwn(skills,id)||s.skills[id]||pointsLeft(s)<1)return false
 s.skills[id]=1;s.spent++
 if(id==='life')s.hp=Math.min(maxLife(s),s.hp+15)
 return true
}
export function acquire(s,id){
 const data=goods[id]
 if(!data)return false
 const what=data[3]
 if(what==='kit')s.kits++
 else if(what==='cell')s.cells++
 else if(what==='wear'||what==='archive'){
  let a=what==='wear'?s.gear:s.folio
  if(!a.includes(id))a.push(id)
 }else if(what==='film'||what==='refill'){
  if(s.films>=filmLimit(s))return false
  s.films=Math.min(filmLimit(s),s.films+(what==='refill'?2:1))
 }else{
  if(!s.bag[id]&&Object.keys(s.bag).length>=limit(s))return false
  s.bag[id]=(s.bag[id]||0)+1
  if(!s.quick&&!['power','part'].includes(what))s.quick=id
 }
 if(!s.discovered.includes(id)){s.discovered.push(id);earn(s,10)}
 return true
}
export function consume(s,id){
 if(!s.bag[id])return false
 if(!--s.bag[id]){delete s.bag[id];if(s.quick===id)s.quick=null;if(s.pocket===id)s.pocket=null}
 return true
}
export function craft(s,index){
 let r=recipes[index]
 if(!r||!s.bag[r[0]]||!s.bag[r[1]])return false
 const temp={...s,bag:{...s.bag}}
 consume(temp,r[0]);consume(temp,r[1])
 if(!acquire(temp,r[2]))return false
 Object.assign(s,temp);earn(s,6);return true
}
export function useItem(s,id){
 if(!s.bag[id])return '사용할 소지품이 없습니다.'
 const [name,,,action,n]=goods[id]
 if(action==='restore'){
  consume(s,id);acquire(s,'photo');s.cleaned=(s.cleaned||0)+1;earn(s,18)
  if(!acquire(s,'crystal')){s.cells++;return '가족사진을 복원했습니다. 배낭이 가득 차 전지 1개를 받았습니다.'}
  return '복원한 사진 뒷면　“등대에서 다시 만나.” · 시간 조각 +1'
 }
 if(id==='ration')s.energy=Math.min(100,s.energy+35)
 if(action==='part')return '배낭 아래에서 재료를 조합하세요.'
 if(action==='power')return '종포 무대, 횟집 주방, 시장 냉각기 중 한 곳에서 사용하세요.'
 if(['hp','energy'].includes(action)){
  const cap=action==='hp'?maxLife(s):100
  if(s[action]>=cap)return '이미 가득 찼습니다.'
  s[action]=Math.min(cap,s[action]+Math.ceil(n*(s.skills.care?1.3:1)))
 }else s.buff[action]=Math.max(s.tick,s.buff[action]??s.tick)+n*30
 if(id==='sole')s.woreSoles=true
 if(id==='sole')s.buff.dry=Math.max(s.tick,s.buff.dry||0)+n*30
 consume(s,id);return name+' 사용　·　'+goods[id][2]
}
export const activeBuff=(s,k)=>(s.buff?.[k]??-Infinity)>s.tick
export const lootPools={
 A:['water','cell','kit','bar','glue','map','paper','photo','salt','tonic','coat'],
 B:['key','meal','cloth','herb','diary','bulb','lens','parts','pack','rice','tea'],
 C:['film','paper','crystal','boots','letter','lens','clock','star','spool','water','cell'],
 D:['wire','parts','power','pass','rice','tape','soda','glue','film','kelp','rubber'],
 E:['sample','research','tea','scent','tonic','charm','herb','bar','wrap','photo','heron'],
 F:['tide','ticket','cell','kit','diary','clock','key','food','spool','map','pack'],
 M:['sole','rubber','salt','kelp','meal','glue','wrap','wire','scent','film','food']
}
export function offers(site,index){
 let pool=lootPools[site]||lootPools.A
 return Array.from(new Set([pool[index%pool.length],pool[(index+1)%pool.length],pool[(index+4)%pool.length]]))
}
