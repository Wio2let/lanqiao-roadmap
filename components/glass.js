// 玻璃外观采用独立偏好键，学习记录和备份仍由原进度模块管理。
const glassNav = $('#sections')
const mobileNav = matchMedia('(max-width: 940px)')
const quietSystem = matchMedia('(prefers-reduced-motion: reduce)')
const panelButton = $('#settingsToggle')
const menuButton = $('#menuToggle')
const panel = $('#preferences')
const navLens = document.createElement('span')
navLens.className='moving-lens'
navLens.setAttribute('aria-hidden','true')
glassNav.prepend(navLens)
enableDrag(glassNav,navLens)

$('.brand-mark').innerHTML=icon('code',23)
panelButton.innerHTML=icon('sliders',20)
menuButton.innerHTML=icon('menu',20)

function quietGlass(){
 return quietSystem.matches || $('#still').checked
}
const opacitySlider=$('#opaque')
function updateOpacity(){
 const amount=Number(opacitySlider.value)
 document.documentElement.style.setProperty('--density',amount+'%')
 document.documentElement.style.setProperty('--scenery',String(1-amount/100))
 document.documentElement.classList.toggle('opaque',amount===100)
 $('#opacityValue').value=amount+'%'
 opacitySlider.setAttribute('aria-valuetext',amount+'%')
}
try{
 const value=localStorage.getItem('lq-display-opaque')
 opacitySlider.value=value==='true'?100:Number(value)||0
}catch{}
opacitySlider.oninput=updateOpacity
opacitySlider.onchange=()=>{
 updateOpacity()
 try{localStorage.setItem('lq-display-opaque',opacitySlider.value)}catch{}
}
updateOpacity()
for(const id of ['still','chime']){
 const input=$('#'+id)
 const key='lq-display-'+id
 try{
  const saved=localStorage.getItem(key)
  if(saved!==null)input.checked=saved==='true'
 }catch{}
 function apply(){
  if(id!=='chime')document.documentElement.classList.toggle(id,input.checked)
 }
 apply()
 input.onchange=()=>{
  apply()
  try{localStorage.setItem(key,String(input.checked))}catch{}
 }
}

function showPanel(name){
 const menu=name==='nav' && mobileNav.matches
 glassNav.classList.toggle('unfolded',menu)
 menuButton.setAttribute('aria-expanded',String(menu))
 menuButton.setAttribute('aria-label',menu?'收起导航':'展开导航')
 menuButton.innerHTML=icon(menu?'close':'menu',20)
 panel.hidden=name!=='prefs'
 panelButton.setAttribute('aria-expanded',String(!panel.hidden))
}
panelButton.onclick=()=>showPanel(panel.hidden?'prefs':null)
menuButton.onclick=event=>{
 const open=!glassNav.classList.contains('unfolded')
 showPanel(open?'nav':null)
 if(open&&event.detail===0)glassNav.querySelector('a').focus()
}
document.addEventListener('click',event=>{
 if(panel.hidden&&!glassNav.classList.contains('unfolded'))return
 if(!event.composedPath().some(node=>node===panel||node===panelButton||node===menuButton))showPanel(null)
})
document.addEventListener('keydown',event=>{
 if(event.key!=='Escape')return
 if(!panel.hidden)panelButton.focus()
 if(glassNav.classList.contains('unfolded'))menuButton.focus()
 showPanel(null)
})
document.addEventListener('focusin',event=>{
 if(!event.target.closest('header'))showPanel(null)
})

// 选中态的宽度和位置取自真实文字尺寸，字体和窗口改变时重新测量。
function moveLens(target,lens){
 if(!target||!target.offsetWidth)return
 lens.style.width=target.offsetWidth+'px'
 lens.style.height=target.offsetHeight+'px'
 lens.style.translate=target.offsetLeft+'px '+target.offsetTop+'px'
}

// 仅从已选项启动拖拽。窄屏需要左右滚动时保留原生滑动。
function enableDrag(host,lens){
 let drag
 host.addEventListener('dragstart',event=>event.preventDefault())
 host.addEventListener('pointerdown',event=>{
  if(event.button!==0||!event.isPrimary||quietGlass()||lens.hidden)return
  if(host===glassNav&&mobileNav.matches)return
  if(host.scrollWidth>host.clientWidth+1&&event.pointerType!=='mouse')return
  if(host.offsetHeight>76)return
  const active=event.target.closest('.chosen,.active')
  if(!active||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return
  const controls=[...host.querySelectorAll('a,button')]
  drag={pointer:event.pointerId,start:event.clientX,active,controls}
 })
 host.addEventListener('pointermove',event=>{
  if(!drag||drag.pointer!==event.pointerId)return
  const dx=event.clientX-drag.start
  if(!drag.moved){
   if(Math.abs(dx)<5||!event.buttons)return
   drag.moved=true
   host.setPointerCapture(event.pointerId)
   host.classList.add('tracking')
  }
  const center=drag.active.offsetLeft+drag.active.offsetWidth/2+dx
  const distance=element=>Math.abs(center-element.offsetLeft-element.offsetWidth/2)
  drag.choice=drag.controls.reduce((a,b)=>distance(a)<distance(b)?a:b)
  const width=drag.choice.offsetWidth
  const left=Math.min(host.scrollWidth-width-3,Math.max(3,center-width/2))
  lens.style.width=width+'px'
  lens.style.translate=left+'px '+drag.active.offsetTop+'px'
 })
 function stopDrag(event){
  if(!drag||event.pointerId!==drag.pointer)return
  const {choice,moved,active}=drag
  drag=null
  if(!moved)return
  host.classList.remove('tracking')
  if(event.type==='pointerup'&&choice!==active)choice.click()
  syncGlass()
 }
 host.addEventListener('pointerup',stopDrag)
 host.addEventListener('pointercancel',stopDrag)
 host.addEventListener('lostpointercapture',stopDrag)
 host.addEventListener('pointerleave',event=>{
  if(drag&&!drag.moved)stopDrag(event)
 })
}
function setGlassNavigation(page){
 showPanel(null)
 for(const a of glassNav.querySelectorAll('a')){
  const current=a.hash==='#'+page
  a.classList.toggle('active',current)
  if(current)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 }
 moveLens(glassNav.querySelector('.active'),navLens)
}
function syncSegments(){
 for(const host of document.querySelectorAll('.segmented')){
  moveLens(host.querySelector('.chosen'),host.querySelector('.moving-lens'))
 }
}
function syncGlass(){
 moveLens(glassNav.querySelector('.active'),navLens)
 syncSegments()
}
mobileNav.addEventListener('change',()=>{showPanel(null);syncGlass()})
window.addEventListener('resize',syncGlass)
document.fonts.ready.then(syncGlass)
new ResizeObserver(syncGlass).observe(glassNav)
function reflectScroll(){
 document.body.classList.toggle('scrolled',scrollY>54)
}
window.addEventListener('scroll',reflectScroll,{passive:true})
reflectScroll()

function prepareGlassPage(page,animate){
 document.body.dataset.page=page
 observeHomepageGlass()
 const tabs=main.querySelector('.lab .filters, .bank-tabs')
 if(tabs){
  tabs.classList.add('segmented')
  const lens=document.createElement('span')
  lens.className='moving-lens'
  lens.setAttribute('aria-hidden','true')
  tabs.prepend(lens)
  enableDrag(tabs,lens)
  if(page==='lab'){
   const tab=tabs.querySelector('a[href="#lab-'+(Number(location.hash.split('-')[1])||1)+'"]')
   if(tab){tab.classList.add('chosen');tab.setAttribute('aria-current','page')}
  }
  if(!tabs.querySelector('.chosen'))lens.hidden=true
  syncSegments()
  const current=tabs.querySelector('.chosen')
  if(current&&tabs.scrollWidth>tabs.clientWidth)tabs.scrollLeft=current.offsetLeft-(tabs.clientWidth-current.offsetWidth)/2
 }
 // 保留原生搜索框、键盘、表单与自动填充行为。
 for(const input of main.querySelectorAll('input[type="search"]')){
  const shell=document.createElement('span')
  shell.className='glass-search'
  input.before(shell)
  shell.innerHTML=icon('search',18)
  shell.append(input)
  const clear=document.createElement('button')
  clear.type='button'
  clear.setAttribute('aria-label','清空搜索')
  clear.innerHTML=icon('close',14)
  clear.onclick=event=>{
   event.preventDefault()
   event.stopPropagation()
   input.value=''
   input.dispatchEvent(new Event('input',{bubbles:true}))
   input.focus()
  }
  shell.append(clear)
 }
 main.getAnimations().filter(a=>a.id==="page-entry").forEach(a=>a.cancel())
 if(animate && !quietGlass() && !exerciseRoute.test(location.hash)){
  main.animate([{translate:'0 6px'},{translate:'0 0'}],
    {id:"page-entry",duration:240,easing:'cubic-bezier(.2,.8,.25,1)'})
 }
}

let litControl
let lightFrame=0
function clearGlint(){
 litControl?.style.removeProperty('--light-x')
 litControl?.style.removeProperty('--light-y')
 litControl=null
}
document.addEventListener('pointermove',event=>{
 if(event.pointerType!=='mouse'||quietGlass()||lightFrame)return
 lightFrame=requestAnimationFrame(()=>{
  lightFrame=0
  const control=event.target.closest('.primary,.optical,nav,.task-link,.segmented,.kb-tile,.hp-grid section,.labcontrols button')
  if(control!==litControl)clearGlint()
  if(!control)return
  litControl=control
  const bounds=control.getBoundingClientRect()
  control.style.setProperty('--light-x',event.clientX-bounds.left+'px')
  control.style.setProperty('--light-y',event.clientY-bounds.top+'px')
 })
},{passive:true})
document.documentElement.addEventListener('pointerleave',clearGlint)
