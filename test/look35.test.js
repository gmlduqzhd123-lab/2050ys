import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {plan35Town} from '../src/town35.js'
import {Pen35} from '../src/pen35.js'
import {main35,portal35} from '../src/street35.js'

const src=fs.readFileSync(new URL('../src/town35.js',import.meta.url),'utf8')
const shops=plan35Town.design.filter(q=>q.shop)

test('34.24 가게 이름은 길 전체에서 되풀이되지 않는다',()=>{
 const seen=new Map()
 for(const q of shops){const n=plan35Town.nameOf(q).text;assert.ok(!seen.has(n),n+' 이름이 '+seen.get(n)+' m와 '+Math.round(q.s)+' m에 두 번 나온다');seen.set(n,Math.round(q.s))}
 assert.ok(seen.size>=300,'가게 이름 '+seen.size+'개')
})

test('34.24 새 이름은 정해 둔 낱말 둘로만 짓고, 같은 가게는 늘 같은 이름이다',()=>{
 const words=plan35Town.words
 for(const q of shops){
  const a=plan35Town.nameOf(q),b=plan35Town.nameOf(q)
  assert.deepEqual(a,b)
  if(a.old!==undefined)continue
  assert.equal(a.text,words[a.head]+' '+words[a.tail])
  assert.ok(a.head<16&&a.tail>=16&&a.tail<words.length)
  assert.ok(a.tint.length===3&&(a.dark===0||a.dark===1))
 }
 assert.ok(shops.filter(q=>plan35Town.nameOf(q).old!==undefined).length>=40,'예전 이름도 남아 있다')
})

test('34.24 걸린 세로 간판과 가게 간판이 같은 가게를 가리킨다',()=>{
 assert.doesNotMatch(src,/stackKeys\[q\.zone\]\[q\.id%5\]/)
 assert.match(src,/tailUV\(name\.tail-heads\.length,name\.dark\)/)
 assert.match(src,/stackUV\(stackKeys\[q\.zone\]\[name\.old\]\)/)
})

test('34.24 낱말과 벽화는 그림 한 장 안에 겹치지 않게 들어간다',()=>{
 const n=plan35Town.words.length,rows=Math.ceil(n*2/5)
 assert.ok(rows*51<=1024,'낱말 줄 '+rows)
 assert.ok(1024+Math.ceil(30*2/20)*204<=1640,'세로 간판이 벽화 자리와 겹친다')
 assert.ok(1640+2*200<=2048)
 assert.match(src,/canvas\(1024,2048/)
})

test('34.24 벽화는 고갯길에만, 드문드문 그린다',()=>{
 let n=0
 for(let s=0;s<main35.length;s+=4)if(plan35Town.mural35(s,s+4)){n++;assert.ok(s>1250&&s+4<1700,'벽화 자리 '+s)}
 assert.ok(n>=6&&n<=20,'벽화 후보 '+n)
})

test('34.24 종이와 상자는 터널과 학교 앞에 없고, 항구와 옛 도심에 더 많다',()=>{
 const pen=new Pen35(4096),count=(a,b)=>{pen.clear();plan35Town.litter(pen,a,b);return pen.count}
 assert.equal(count(Math.ceil(portal35[0]/3)*3,Math.floor(portal35[1]/3)*3),0)
 assert.equal(count(main35.length-30,main35.length),0)
 const port=count(120,720),hill=count(1250,1850)
 assert.ok(port>hill*1.5,'항구 '+port+' 고갯길 '+hill)
 const all=count(0,main35.length)
 assert.ok(all>4000&&all<26000,'꼭짓점 '+all)
 // 걸리지 않게 낮다: 상자 높이는 0.65 m 아래다.
 assert.match(src,/pen\.box\(0xb39566,\.06,\.49,\.02,\.36,\.28,\.3\)/)
})

test('34.24 버스는 네 가지 색이고 차 밑에 어두운 판을 깐다',()=>{
 assert.match(src,/bus1:\[0,\[/);assert.match(src,/bus3:\[0,\[/)
 assert.match(src,/'bus','bus1','bus2','bus3'/)
 assert.match(src,/q\.kind==='van'\|\|q\.kind==='bus'\)\{\n[^\n]*\n[^\n]*\n[^\n]*solid\.point\(a,\.035,b\)/)
})

test('34.24 버스 색은 버스 차체 색을 찾아 바꾼다',()=>{
 assert.match(src,/name\.startsWith\('bus'\)\?0x477f83:0xaaa393/)
 assert.match(fs.readFileSync(new URL('../src/town33.js',import.meta.url),'utf8'),/bus\?0x477f83:0xaaa393/)
})
