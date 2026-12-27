// 用原始双面玩偶的局部裁片做关节动作，正反面共用步态。
function turtleFigure(){
 const feet='<i class="foot left"></i><i class="foot right"></i>'
 return `<span class="pet-turn" aria-hidden="true">
 <span class="pet-front">${feet}<i class="arm left"></i><i class="arm right"></i><i class="torso"></i><i class="head"><b></b><b></b></i></span>
 <span class="pet-back">${feet}<i class="arm left"></i><i class="arm right"></i><i class="torso"></i><i class="head"></i></span>
 </span>`
}

function animateTurtle(companion,pet,card,toggle){
 const track=document.createElement('div')
 track.className='pet-track'
 track.append(companion)
 document.querySelector('header').after(track)
 document.body.append(card)
 let ratio=preference('pet-position')?.x ?? .84
 let drag,walk,restTimer,waveTimer
 let visible=true
 let lastX=0
 const limit=()=>Math.max(0,track.clientWidth-pet.offsetWidth)
 function place(x){
  lastX=Math.min(limit(),Math.max(0,x))
  companion.style.left=lastX+'px'
 }
 function pause(){
  clearTimeout(restTimer)
  if(walk){
   const x=companion.getBoundingClientRect().left-track.getBoundingClientRect().left
   walk.cancel()
   walk=null
   place(x)
  }
  companion.classList.remove('walking')
 }
 function canWalk(){
  return visible&&toggle.checked&&!quietGlass()&&!document.hidden&&!modal.open&&card.hidden&&!pet.matches(':hover,:focus-visible')
 }
 function resume(){
  clearTimeout(restTimer)
  if(walk||!canWalk())return
  restTimer=setTimeout(stroll,3200+Math.random()*3500)
 }
 function wave(){
  if(quietGlass())return
  clearTimeout(waveTimer)
  companion.classList.add('waving')
  waveTimer=setTimeout(()=>companion.classList.remove('waving'),1600)
 }
 function stroll(){
  if(!canWalk())return
  const distance=Math.min(150+Math.random()*160,limit()*.65)
  const direction=lastX>limit()*.65?-1:lastX<limit()*.35?1:Math.random()<.5?1:-1
  const target=Math.max(0,Math.min(limit(),lastX+direction*distance))
  const dx=target-lastX
  if(Math.abs(dx)<4)return
  companion.classList.toggle('going-left',dx<0)
  companion.classList.add('walking')
  walk=companion.animate([{transform:'translateX(0)'},{transform:'translateX('+dx+'px)'}],
   {duration:Math.max(1200,Math.abs(dx)*22),easing:'cubic-bezier(.32,.2,.68,.8)'})
  walk.onfinish=()=>{
   walk=null
   place(target)
   companion.classList.remove('walking')
   wave()
   resume()
  }
 }
 function open(value){
  pause()
  card.hidden=!value
  pet.setAttribute('aria-expanded',String(value))
  if(!value){resume();return}
  const r=pet.getBoundingClientRect()
  card.style.left=Math.min(innerWidth-card.offsetWidth-12,Math.max(12,r.left+r.width/2-card.offsetWidth/2))+'px'
  card.style.top=Math.max(6,Math.min(innerHeight-card.offsetHeight-6,r.top>card.offsetHeight+12?r.top-card.offsetHeight-6:r.bottom+4))+'px'
  wave()
 }
 function reset(){
  pause()
  track.hidden=!toggle.checked
  place(ratio*limit())
  open(false)
 }
 pet.onpointerenter=pause
 pet.onpointerleave=resume
 pet.onfocus=pause
 pet.onblur=resume
 pet.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  pause()
  drag={x:e.clientX,start:lastX}
  pet.setPointerCapture(e.pointerId)
 }
 pet.onpointermove=e=>{
  if(!drag||!pet.hasPointerCapture(e.pointerId))return
  const dx=e.clientX-drag.x
  if(Math.abs(dx)>5)drag.moved=true
  if(drag.moved){open(false);place(drag.start+dx)}
 }
 pet.onpointerup=()=>{
  if(drag?.moved){
   ratio=lastX/(limit()||1)
   preference('pet-position',{x:ratio})
  }
  resume()
 }
 pet.onpointercancel=()=>{drag=null;resume()}
 pet.onclick=e=>{
  if(e.detail&&drag?.moved)return
  const day=nextDay()
  card.querySelector('p').textContent='第 '+day+' 天还有 '+dayTasks(course[day-1]).filter(t=>!t.done).length+' 项任务。要一起加油吗？'
  open(card.hidden)
 }
 toggle.onchange=()=>{preference('pet',toggle.checked);reset()}
 document.addEventListener('click',e=>{
  if(!card.hidden&&!pet.contains(e.target)&&(!card.contains(e.target)||e.target.closest('a')))open(false)
 })
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!card.hidden)open(false)})
 window.addEventListener('scroll',()=>{if(!card.hidden)open(false)},{passive:true})
 window.addEventListener('resize',reset)
 document.addEventListener('visibilitychange',reset)
 quietSystem.addEventListener('change',reset)
 $('#still').addEventListener('change',reset)
 window.addEventListener('hashchange',reset)
 new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  if(visible)resume()
  else pause()
 }).observe(track)
 new ResizeObserver(()=>{pause();place(ratio*limit());resume()}).observe(track)
 document.addEventListener('lq-progress',({detail})=>{
  const {key,pass}=detail
  if(!toggle.checked||!pass||!modal.open||!/^(problem|fill)\d+$/.test(key))return
  const output=modal.querySelector('#out,#feedback')
  if(!output)return
  const cheer=document.createElement('span')
  cheer.className='pet-cheer'
  cheer.setAttribute('aria-hidden','true')
  cheer.innerHTML=turtleFigure()
  output.prepend(cheer)
  output.scrollTop=0
  const box=output.getBoundingClientRect()
  const viewport=modal.getBoundingClientRect()
  if(box.bottom>viewport.bottom-20||box.top<viewport.top)output.scrollIntoView({block:'center'})
 })
 reset()
 return {open,wave}
}
