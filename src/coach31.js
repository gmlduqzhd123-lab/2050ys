import {attack31,key31} from './input31.js'

export function coachHint31(s,opts,touch,danger,seen){
 const d=s.harbor23,kit=d?.kit,stock=s.stock?.[s.loadout?.selected]
 if(s.mode==='free'&&!d||s.drill||s.finish||s.hide)return
 const key=k=>key31(opts,'Key'+k)
 if(d?.seat>=0){
  if(!seen.brake31)return ['brake31',(touch?'제동 버튼으로':'Space 키로')+' 멈춘 뒤 '+(touch?(d.seat>=3?'정박 · 하선을 누르세요.':'하차를 누르세요.'):key('S')+' 키로 내리세요.')]
  return
 }
 if(!seen.reload31&&(kit?!kit.clip[kit.slot]&&kit.reserve[kit.slot]>0&&!kit.reload:!d&&stock?.ammo===0&&stock.spare>0&&!s.loading18)){
  return ['reload31',touch?(d?'장전 버튼을 누르세요.':'공격 버튼을 눌러 장전하세요.'):key('E')+' · 재장전']
 }
 if(!d&&!seen.heal31&&s.started&&s.kits>0&&s.hp<55)return ['heal31',touch?'회복 버튼으로 구급팩을 쓰세요.':'I → 회복에서 구급팩을 쓰세요.']
 if(!d&&!seen.film31&&s.started&&!s.films)return ['film31','필름이 없습니다. 가방에서 무기를 확인하세요.']
 if(!seen.attack31&&!d&&s.enemies?.length&&(danger.near<8||!s.started)&&!s.killLog.length)
  return ['attack31',(touch?'공격 버튼':attack31(opts))+' · 감염자를 향해 공격하세요.']
 if(!seen.vault31&&d?.cover25)return ['vault31',(touch?'점프':'Space')+' · 낮은 방호벽 넘기']
 if(!seen.ride31&&d&&d.seat<0&&d.clock>35&&d.clock<200)return ['ride31',(d.road33?'차량 옆에서 ':'차량이나 배 옆에서 ')+(touch?'탑승을 누르세요.':key('S')+' 키로 타세요.')]
}
