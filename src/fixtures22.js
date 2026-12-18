import {group,box,cyl,beam,label,batch,prune} from './art.js'
import {exitPoint,rescuePoint,ropeStart} from './passage22.js'
import {exit18} from './district18.js'
const steel='metal:6c7876',amber='lit:ffb34a'
export function fixtures22(root,c){
 const cover=group(root),lamp=group(root),bolt=group(root)
 for(let d of [-1,1]){
  box(cover,steel,d*.42,.47,0,.082,.94,.09)
  box(cover,0x3c4342,d*.42,.054,0,.15,.11,.68)
  box(cover,0xb04e23,0,.69+d*.198,0,1.08,.24,.134)
  for(let j=-2;j<=2;j++)box(cover,0xe4cf99,j*.2,.69+d*.198,0,.09,.24,.146).rotation.z=-.36
 }
 cyl(lamp,steel,0,.21,0,.093,.137,.41,10)
 cyl(lamp,'lit:fff6b4',0,.5,0,.13,.13,.26,10)
 cyl(lamp,steel,0,.659,0,.16,.16,.062,10)
 beam(bolt,0x7d958a,[0,0,-.05],[0,0,.57],.018,6)
 for(let d of [-1,1])box(bolt,amber,d*.021,0,.47,.045,.015,.125)
 const shutterLight=group(root,6.9,2.52,-9.15)
 if(c==='G')label(shutterLight,'셔터 고정',0,0,.2,1.59,.37,'#175346')
 const hook=group(root,ropeStart.x,0,ropeStart.z),line=group(root)
 const green=group(root,6.86,2.76,-9)
 const extra=group(root),base=group(root,exit18.x,0,exit18.z)
 if(c==='G'){
  for(let side of [-1,1])box(green,'lit:49ffaf',side*2.36,0,0,.37,.08,.12)
  label(hook,'하역장 고리',0,1.63,0,1.73,.41,'#254354')
  for(let j=0;j<=8;j++)cyl(hook,'cloth:af895a',0,.38+j*.039,0,.18,.18,.035,12)
  beam(line,'cloth:d6ac6a',[12.45,2.53,-10],[12.45,1.26,-18.9],.034,7)
  label(extra,'구조자 출구',0,2.16,0,2.28,.46,'#17705d')
  label(base,'중앙 출구',0,1.58,.41,1.62,.37,'#1c5564')
 }
 for(const g of [cover,lamp,bolt,hook,line,green,extra,base,shutterLight]){batch(g);prune(g)}
 return (a,q)=>{
  const dest=exitPoint(a),person=rescuePoint(a)
  q.exit.position.set(dest.x,0,dest.z)
  q.rescue.position.set(person.x,0,person.z)
  extra.visible=base.visible=dest!==exit18
  extra.position.copy(q.exit.position)
  hook.visible=c==='G'&&a.cleared&&!a.task19&&!!(a.items?.rope||a.line22)
  line.visible=!!a.line22
  shutterLight.visible=!!a.fixed22
  green.visible=c==='G'&&a.cleared&&!a.task19
  cover.visible=!!a.cover22;lamp.visible=!!a.beacon22;bolt.visible=!!a.bolt
  if(cover.visible)cover.position.set(a.cover22.x,0,a.cover22.z)
  if(lamp.visible)lamp.position.set(a.beacon22.x,0,a.beacon22.z)
  if(bolt.visible){
   bolt.position.set(a.bolt.x,a.bolt.y??.12,a.bolt.z)
   bolt.rotation.y=-(a.bolt.yaw||0)
  }
 }
}
