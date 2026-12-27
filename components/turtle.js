// 用原始双面玩偶的局部裁片做关节动作，正反面共用步态。
function turtleFigure(){
 const feet='<i class="foot left"></i><i class="foot right"></i>'
 return `<span class="pet-turn" aria-hidden="true">
 <span class="pet-front">${feet}<i class="arm left"></i><i class="arm right"></i><i class="torso"></i><i class="head"><b></b><b></b></i></span>
 <span class="pet-back">${feet}<i class="arm left"></i><i class="arm right"></i><i class="torso"></i><i class="head"></i></span>
 </span>`
}

function setupCompanion(){
 const toggle=$('#showPet')
 const companion=document.createElement('div')
 companion.id='companion'
 companion.innerHTML=`<button type="button" class="pet-body" aria-label="奥乐米拉，点击听一句鼓励，拖动调整位置">${turtleFigure()}</button><span class="pet-speech" hidden></span>`
 document.body.append(companion)
 const pet=companion.querySelector('button')
 const bubble=companion.querySelector('.pet-speech')
 const phrases=['你已经比昨天多懂了一点！','写一行，跑一次，慢慢来。','这一步想通了就很棒！','试试最小的例子吧。','休息一下，看看远处。','别着急，我陪你一起想。','报错也能帮你找到答案。','今天的坚持值得鼓掌！']
 const clamp=(v,max)=>Math.max(0,Math.min(max,v))
 let x=0,y=0,width,height,size,drag,walk,rest,speechTimer,waveTimer,hideTimer
 let direction=Math.random()<.5?1:-1
 let lastPhrase=-1
 let busy=false
 toggle.checked=preference('pet')!==false
 function running(){
  return toggle.checked&&!quietGlass()&&!modal.open&&!document.hidden&&!drag
 }
 function place(left,top){
  x=clamp(left,width)
  y=clamp(top,height)
  companion.style.transform='translate3d('+x+'px,'+y+'px,0)'
 }
 function stop(){
  clearTimeout(rest)
  if(walk){
   const rect=companion.getBoundingClientRect()
   walk.cancel()
   walk=null
   place(rect.left,rect.top)
  }
  companion.classList.remove('walking')
 }
 function wave(){
  clearTimeout(waveTimer)
  companion.classList.add('waving')
  waveTimer=setTimeout(()=>companion.classList.remove('waving'),1700)
 }
 function speak(){
  if(!toggle.checked||modal.open||drag||document.hidden)return
  lastPhrase=(lastPhrase+1+Math.floor(Math.random()*(phrases.length-1)))%phrases.length
  bubble.textContent=phrases[lastPhrase]
  bubble.hidden=false
  bubble.style.left=clamp(x+(size-bubble.offsetWidth)/2,innerWidth-bubble.offsetWidth-8)-x+'px'
  bubble.style.top=(y>bubble.offsetHeight+12?-bubble.offsetHeight-5:size+4)+'px'
  wave()
  clearTimeout(hideTimer)
  hideTimer=setTimeout(()=>{bubble.hidden=true},3000)
 }
 function scheduleSpeech(){
  clearTimeout(speechTimer)
  if(!running())return
  speechTimer=setTimeout(()=>{
   if(running()&&!busy&&!document.activeElement.matches('textarea,input')){
    stop()
    speak()
    schedule(3300)
   }
   scheduleSpeech()
  },lastPhrase<0?7500:24000+Math.random()*28000)
 }
 function schedule(delay){
  clearTimeout(rest)
  if(running())rest=setTimeout(step,delay)
 }
 // 周长坐标按上、右、下、左顺序递增。每一段最多走到拐角。
 function step(){
  if(!running()||walk||!width||!height)return
  const points=[[x,0],[width,y],[x,height],[0,y]]
  const distances=[y,width-x,height-y,x]
  const closest=distances.indexOf(Math.min(...distances))
  let [tx,ty]=points[closest]
  if(distances[closest]<1){
   const corners=[[0,0],[width,0],[width,height],[0,height]]
   const corner=corners.findIndex(([a,b])=>Math.hypot(x-a,y-b)<1)
   const edge=corner<0?closest:(corner+(direction>0?0:3))%4
   const target=corners[(edge+(direction>0?1:0))%4]
   const length=Math.hypot(target[0]-x,target[1]-y)
   const ratio=Math.min(1,(175+Math.random()*210)/length)
   tx=x+(target[0]-x)*ratio
   ty=y+(target[1]-y)*ratio
  }
  const distance=Math.hypot(tx-x,ty-y)
  companion.classList.toggle('going-left',tx<x)
  companion.classList.add('walking')
  walk=companion.animate([
   {transform:'translate3d('+x+'px,'+y+'px,0)'},
   {transform:'translate3d('+tx+'px,'+ty+'px,0)'}
  ],{duration:Math.max(450,distance*13),easing:'cubic-bezier(.24,.14,.68,.93)'})
  walk.onfinish=()=>{
   walk=null
   place(tx,ty)
   companion.classList.remove('walking')
   if(Math.random()<.12)direction*=-1
   if(!busy)wave()
   schedule(1700+Math.random()*1600)
  }
 }
 function reset(){
  stop()
  drag=null
  companion.classList.remove("held")
  bubble.hidden=true
  companion.hidden=!toggle.checked
  if(!toggle.checked){clearTimeout(speechTimer);return}
  const oldW=width,oldH=height
  size=pet.offsetWidth
  width=Math.max(0,document.documentElement.clientWidth-size)
  height=Math.max(0,innerHeight-size)
  const pos=preference('pet-position')
  if(oldW&&oldH)place(x/oldW*width,y/oldH*height)
  else place((pos?.x??.82)*width,(pos?.y??1)*height)
  schedule(600)
  scheduleSpeech()
 }
 pet.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  stop()
  bubble.hidden=true
  drag={dx:e.clientX-x,dy:e.clientY-y,startX:x,startY:y}
  companion.classList.add('held')
  pet.setPointerCapture(e.pointerId)
 }
 pet.onpointermove=e=>{
  if(!drag||!pet.hasPointerCapture(e.pointerId))return
  place(e.clientX-drag.dx,e.clientY-drag.dy)
  if(Math.hypot(x-drag.startX,y-drag.startY)>4)drag.moved=true
 }
 function release(e){
  if(!drag)return
  companion.classList.remove('held')
  const moved=drag.moved
  drag=null
  if(moved)preference('pet-position',{x:x/(width||1),y:y/(height||1)})
  else if(e.type==='pointerup')speak()
  schedule(moved?1800:3200)
  scheduleSpeech()
 }
 pet.onpointerup=pet.onpointercancel=pet.onlostpointercapture=release
 pet.onclick=e=>{if(!e.detail){stop();speak();schedule(3200)}}
 // 在交互目标上让出点击区域，滚动到正文时降低遮盖。
 function avoidContent(){
  if(drag||!toggle.checked||document.hidden||modal.open)return
  const r=companion.getBoundingClientRect()
  const under=document.elementsFromPoint(r.left+size/2,r.top+size/2).find(el=>!companion.contains(el))
  busy=!!under?.closest('p,pre,code,textarea,button,input,select,a,label,summary,h1,h2,h3,li,td,.steps,.problemRow')
  companion.classList.toggle('over-content',busy)
  companion.classList.toggle('pass-through',!!under?.closest('textarea,button,input,select,a,label,summary'))
 }
 setInterval(avoidContent,160)
 toggle.onchange=()=>{preference('pet',toggle.checked);reset()}
 window.addEventListener('resize',reset)
 document.addEventListener('visibilitychange',reset)
 quietSystem.addEventListener('change',reset)
 $('#still').addEventListener('change',reset)
 window.addEventListener('hashchange',()=>{bubble.hidden=true;stop();schedule(300)})
 modal.addEventListener('close',()=>schedule(300))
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
}
