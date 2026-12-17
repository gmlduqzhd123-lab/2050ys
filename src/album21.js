const byName=new Intl.Collator('ko',{numeric:true})
/** @typedef {{id:number, name:string, owned:boolean}} Photo */
/** @param {Photo[]} items @param {{q?:string,scope?:string,order?:string}} filters */
export function filterPhotos(items,{q='',scope='all',order='route'}={}){
 const value=q.trim().normalize().toLowerCase()
 const result=items.filter(item=>(scope==='all'||item.owned===(scope==='owned'))&&
  (!value||item.name.normalize().toLowerCase().includes(value)))
 if(order==='name')result.sort((a,b)=>byName.compare(a.name,b.name))
 return result
}

export const albumForm='<div class="filters21"><input type="search" maxlength="50" placeholder="장소 이름" aria-label="장소 이름 검색" autocomplete="off">'+
 '<select aria-label="복원 상태"><option value="all">전체</option><option value="owned">복원 완료</option><option value="lost">미복원</option></select>'+
 '<select aria-label="정렬 기준"><option value="route">탐험 순</option><option value="name">가나다순</option></select>'+
 '<button data-action="clearAlbum21">초기화</button></div><div class="count21" role="status"></div><div class="gallery"></div>'

/** @param {HTMLElement} root @param {Photo[]} photos
 * @param {(item: Photo)=>string} card @param {{q:string,scope:string,order:string}} state */
export function mountAlbum(root,photos,card,state){
 const input=root.querySelector('input')
 const [scope,order]=Array.from(root.querySelectorAll('select'))
 const count=root.querySelector('.count21'),gallery=root.querySelector('.gallery')
 input.value=state.q;scope.value=state.scope;order.value=state.order
 function update(){
  state.q=input.value;state.scope=scope.value;state.order=order.value
  const matches=filterPhotos(photos,state)
  count.textContent=matches.length?'사진 '+matches.length+' / '+photos.length+'장':
   '해당하는 사진이 없어요. 검색어나 복원 상태를 바꿔 보세요.'
  gallery.innerHTML=matches.map(card).join('')
 }
 input.oninput=scope.onchange=order.onchange=update
 update()
}
