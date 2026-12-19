// A visible window can briefly lose focus to browser controls. Hold the
// simulation immediately but leave its menu, dialogue and action intact.
export function focusGuard30(active,pause,hold,clock=()=>performance.now()){
 let start=null,timer
 function clear(){
  if(start===null)return
  clearTimeout(timer);start=null
 }
 function protect(){
  clear()
  if(active())pause()
 }
 function blur(){
  if(!active()||start!==null)return
  start=clock()
  hold(true)
  timer=setTimeout(protect,1500)
 }
 function focus(){
  if(start===null)return
  // A backgrounded window may throttle the timeout until focus returns.
  if(clock()-start>=1500)return protect()
  clear()
  if(active())hold(false)
 }
 return {blur,focus,clear,hidden:protect,get held(){return start!==null}}
}
