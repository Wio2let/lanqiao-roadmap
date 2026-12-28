// 每行四格。右行帧水平翻转用于左行，上行展示龟壳，下行展示正脸。
const petFrames={
 right:[0,1,2,3],left:[0,1,2,3],down:[4,5,6,7],up:[8,9,10,11],
 idle:[12],blink:[12,13,12],wave:[12,14,14,12,14,14,12],cheer:[12,14,15,15,14,12,15,15,12]
}
function pose(sprite,action,index=0){
 const frames=petFrames[action]
 const frame=frames[index%frames.length]
 if(sprite.dataset.action===action&&sprite.dataset.frame===String(frame))return
 sprite.dataset.frame=frame
 sprite.dataset.action=action
 sprite.style.backgroundPosition=(frame%4)*100/3+'% '+Math.floor(frame/4)*100/3+'%'
}
function setupCompanion(){
 const toggle=$('#showPet'),motion=$('#petMotion')
 const box=document.createElement('div')
 box.id='companion'
 box.innerHTML='<button type="button" class="pet-body" aria-label="奥乐米拉，点击听一句鼓励，拖动调整位置"><span class="pet-sprite"></span></button><span class="pet-speech" hidden></span>'
 document.body.append(box)
 const pet=box.querySelector('button'),sprite=box.querySelector('.pet-sprite'),bubble=box.querySelector('.pet-speech')
 const phrases=['你已经比昨天多懂了一点！','写一行，跑一次，慢慢来。','这一步想通了就很棒！','试试最小的例子吧。','休息一下，看看远处。','别着急，我陪你一起想。','今天的坚持值得鼓掌！']
 const clamp=(v,max)=>Math.max(0,Math.min(max,v))
 let x=0,y=0,width,height,drag,animation,leg,rest,previousTime
 let direction=Math.random()<.5?1:-1
 let lastPhrase=-1,speakAt=performance.now()+8500,busy=false
 toggle.checked=preference('pet')!==false
 const pin=$('#pinPet')
 pin.checked=preference('pet-pinned')===true
 motion.checked=preference('roaming')??!quietSystem.matches
 function setPin(value){
  pin.checked=value
  preference('pet-pinned',value)
  if(width&&height)preference('pet-position',{x:x/width,y:y/height})
  box.classList.toggle('pinned',value)
  reset()
  speak(value?'已固定位置，右键可解除。':'已解除固定。')
 }
 box.classList.toggle('pinned',pin.checked)
 pet.title='右键固定或解除，拖动调整位置'
 pet.oncontextmenu=e=>{
  e.preventDefault()
  setPin(!pin.checked)
 }
 pin.onchange=()=>setPin(pin.checked)
 const enabled=()=>toggle.checked&&motion.checked&&!document.hidden&&!modal.open
 function place(left,top){
  x=clamp(left,width)
  y=clamp(top,height)
  box.style.transform='translate3d('+x+'px,'+y+'px,0)'
 }
 function measure(){
  const prev=preference('pet-position')
  const rx=width?x/width:prev?.x??.78
  const ry=height?y/height:prev?.y??1
  width=Math.max(0,document.documentElement.clientWidth-pet.offsetWidth)
  height=Math.max(0,innerHeight-pet.offsetHeight)
  place(rx*width,ry*height)
 }
 function speak(message){
  lastPhrase=(lastPhrase+1+Math.floor(Math.random()*(phrases.length-1)))%phrases.length
  bubble.textContent=message||phrases[lastPhrase]
  bubble.hidden=false
  bubble.style.left=clamp(x+(pet.offsetWidth-bubble.offsetWidth)/2,innerWidth-bubble.offsetWidth-8)-x+'px'
  bubble.style.top=(y>bubble.offsetHeight+12?-bubble.offsetHeight-5:pet.offsetHeight+4)+'px'
  speakAt=performance.now()+26000+Math.random()*25000
  clearTimeout(speak.timeout)
  speak.timeout=setTimeout(()=>{bubble.hidden=true},3000)
 }
 function stop(){
  cancelAnimationFrame(animation)
  animation=null
  leg=null
  box.classList.remove('walking','waving')
  pose(sprite,'idle')
 }
 function pause(now,action,duration){
  leg=null
  rest={action,start:now,end:now+duration}
  box.classList.remove('walking')
  box.classList.toggle('waving',action==='wave')
  pose(sprite,action)
 }
 function startWalk(now){
  const edges=[[x,0],[width,y],[x,height],[0,y]]
  const gaps=[y,width-x,height-y,x]
  const closest=gaps.indexOf(Math.min(...gaps))
  let [tx,ty]=edges[closest]
  if(gaps[closest]<1){
   const corners=[[0,0],[width,0],[width,height],[0,height]]
   const corner=corners.findIndex(([a,b])=>Math.hypot(x-a,y-b)<1)
   const edge=corner<0?closest:(corner+(direction>0?0:3))%4
   const target=corners[(edge+(direction>0?1:0))%4]
   const length=Math.hypot(target[0]-x,target[1]-y)
   const ratio=Math.min(1,(190+Math.random()*205)/Math.max(1,length))
   tx=x+(target[0]-x)*ratio
   ty=y+(target[1]-y)*ratio
  }
  const dx=tx-x,dy=ty-y
  const facing=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up')
  leg={start:now,x,y,dx,dy,facing,duration:Math.max(300,Math.hypot(dx,dy)*12)}
  box.classList.remove('waving')
  box.classList.add('walking')
 }
 function tick(now){
  animation=null
  if(!enabled()||drag)return
  animation=requestAnimationFrame(tick)
  if(now-previousTime<16)return
  previousTime=now
  if(!leg&&now>=rest.end&&width&&height){
   if(pin.checked){
    if(now>=speakAt&&!busy&&!document.activeElement.matches('textarea,input'))speak()
    pause(now,Math.random()<.35?'wave':'blink',2400+Math.random()*2000)
   }else startWalk(now)
  }
  if(!leg){
   const index=Math.floor((now-rest.start)/145)
   pose(sprite,rest.action,Math.min(index,petFrames[rest.action].length-1))
   return
  }
  const t=Math.min(1,(now-leg.start)/leg.duration)
  const progress=t-Math.sin(2*Math.PI*t)*.04
  place(leg.x+leg.dx*progress,leg.y+leg.dy*progress)
  const distance=Math.hypot(x-leg.x,y-leg.y)
  pose(sprite,leg.facing,Math.floor(distance/(pet.offsetWidth*.145)))
  if(t>=1){
   if(Math.random()<.15)direction*=-1
   const talk=now>=speakAt&&!busy&&!document.activeElement.matches('textarea,input')
   if(talk)speak()
   pause(now,talk||Math.random()<.52?'wave':'blink',talk?3100:1150+Math.random()*1200)
  }
 }
 function resume(delay=280,action='idle'){
  stop()
  if(!enabled()||drag)return
  const now=performance.now()
  previousTime=now-20
  pause(now,action,delay)
  animation=requestAnimationFrame(tick)
 }
 function reset(){
  drag=null
  box.classList.remove('held')
  bubble.hidden=true
  box.hidden=!toggle.checked
  if(toggle.checked)measure()
  resume()
 }
 pet.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  stop()
  bubble.hidden=true
  drag={dx:e.clientX-x,dy:e.clientY-y,startX:x,startY:y}
  box.classList.add('held')
  pet.setPointerCapture(e.pointerId)
 }
 pet.onpointermove=e=>{
  if(!drag||!pet.hasPointerCapture(e.pointerId))return
  place(e.clientX-drag.dx,e.clientY-drag.dy)
  if(Math.hypot(x-drag.startX,y-drag.startY)>4)drag.moved=true
 }
 function release(e){
  if(!drag)return
  box.classList.remove('held')
  const moved=drag.moved
  drag=null
  if(moved)preference('pet-position',{x:x/(width||1),y:y/(height||1)})
  else if(e.type==='pointerup')speak()
  resume(moved?1400:3100,moved?'blink':'wave')
 }
 pet.onpointerup=pet.onpointercancel=pet.onlostpointercapture=release
 pet.onclick=e=>{if(!e.detail){speak();resume(3100,'wave')}}
 setInterval(()=>{
  if(drag||box.hidden||document.hidden||modal.open)return
  const under=document.elementsFromPoint(x+pet.offsetWidth/2,y+pet.offsetHeight/2).find(el=>!box.contains(el))
  busy=!!under?.closest('p,pre,code,textarea,button,input,select,a,label,summary,h1,h2,h3,li,td,.steps,.problemRow')
  if(enabled()&&animation==null)resume()
  box.classList.toggle('pass-through',!!under?.closest('textarea,button,input,select,a,label,summary'))
 },180)
 toggle.onchange=()=>{preference('pet',toggle.checked);reset()}
 motion.onchange=()=>{
  if(motion.checked&&pin.checked)setPin(false)
  preference('roaming',motion.checked)
  reset()
 }
 quietSystem.addEventListener('change',()=>{
  if(preference('roaming')===null)motion.checked=!quietSystem.matches
  reset()
 })
 window.addEventListener('pageshow',reset)
 window.addEventListener('resize',reset)
 document.addEventListener('visibilitychange',reset)
 window.addEventListener('hashchange',()=>{bubble.hidden=true;if(animation==null)resume()})
 new MutationObserver(()=>resume()).observe(modal,{attributes:true,attributeFilter:['open']})
 document.addEventListener('lq-progress',({detail})=>{
  const {key,pass}=detail
  if(box.hidden||!pass||!modal.open||!/^(problem|fill)\d+$/.test(key))return
  const output=modal.querySelector('#out,#feedback')
  if(!output)return
  const cheer=document.createElement('span')
  cheer.className='pet-sprite pet-cheer'
  cheer.setAttribute('aria-hidden','true')
  output.prepend(cheer)
  let frame=0
  function celebrate(){
   if(!cheer.isConnected)return
   if(!motion.checked||quietGlass()){pose(cheer,'cheer',2);return}
   pose(cheer,'cheer',frame++)
   if(frame<petFrames.cheer.length)setTimeout(celebrate,150)
  }
  celebrate()
  output.scrollTop=0
  const bounds=output.getBoundingClientRect(),viewport=modal.getBoundingClientRect()
  if(bounds.bottom>viewport.bottom-20||bounds.top<viewport.top)output.scrollIntoView({block:'center'})
 })
 reset()
}
