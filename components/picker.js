// 保留原生表单和辅助技术语义，在顶层显示统一的玻璃选项面板。
;(()=>{
 let owner,popup,active,previous,buffer='',typedAt=0
 function close(){
  if(!owner)return
  owner.removeAttribute('aria-controls')
  owner.removeAttribute('aria-activedescendant')
  owner.setAttribute('aria-expanded','false')
  popup.remove()
  owner=popup=null
 }
 function highlight(index){
  if(index<0||!popup.children[index])return
  active=index
  for(const row of popup.children)row.classList.toggle('target',row.dataset.index===String(active))
  owner.setAttribute('aria-activedescendant',popup.children[active].id)
  popup.children[active].scrollIntoView({block:'nearest'})
 }
 function commit(index){
  if(owner.options[index]?.disabled)return
  const select=owner
  close()
  select.focus({preventScroll:true})
  if(index===select.selectedIndex)return
  select.selectedIndex=index
  select.dispatchEvent(new Event('input',{bubbles:true}))
  select.dispatchEvent(new Event('change',{bubbles:true}))
 }
 function open(select){
  if(owner===select)return close()
  close()
  owner=select
  previous=select.selectedIndex
  select.focus({preventScroll:true})
  popup=document.createElement('div')
  popup.id='liquidPicker'
  popup.setAttribute('role','listbox')
  popup.setAttribute('aria-label',select.getAttribute('aria-label')||'选项')
  const box=select.getBoundingClientRect()
  for(const option of select.options){
   const row=document.createElement('div')
   row.id='liquidOption'+option.index
   row.dataset.index=option.index
   row.setAttribute('role','option')
   row.setAttribute('aria-selected',option.selected)
   row.setAttribute('aria-disabled',option.disabled)
   row.hidden=option.hidden
   row.textContent=option.label
   row.onclick=()=>commit(option.index)
   popup.append(row)
  }
  const below=innerHeight-box.bottom
  const up=below<Math.min(310,popup.children.length*43+20)&&box.top>below
  popup.style.minWidth=Math.min(innerWidth-18,Math.max(176,box.width))+'px'
  popup.style.maxHeight=Math.min(innerHeight*.52,(up?box.top:below)-15)+'px'
  popup.style.transformOrigin=up?'bottom center':'top center'
  popup.style[up?'bottom':'top']=(up?innerHeight-box.top:box.bottom)+7+'px'
  popup.onpointerdown=e=>e.preventDefault()
  if('showPopover' in popup)popup.popover='manual'
  ;(select.closest('dialog')||document.body).append(popup)
  popup.showPopover?.()
  popup.style.left=Math.max(9,Math.min(box.left,innerWidth-popup.offsetWidth-9))+'px'
  select.setAttribute('aria-expanded','true')
  select.setAttribute('aria-controls',popup.id)
  highlight(Math.max(0,previous))
 }
 function eligible(target){
  return target instanceof HTMLSelectElement&&!target.disabled&&!target.multiple&&target.size<=1
 }
 document.addEventListener('pointerdown',event=>{
  if(popup?.contains(event.target))return
  if(eligible(event.target)&&event.button===0){
   event.preventDefault()
   open(event.target)
  }else close()
 },true)
 document.addEventListener('click',event=>{
  if(eligible(event.target)){
   event.preventDefault()
   if(!event.detail&&!owner)open(event.target)
  }
 },true)
 document.addEventListener('keydown',event=>{
  if(!eligible(event.target))return
  const key=event.key
  if(!owner){
   if([' ','Enter','ArrowDown','ArrowUp','F4'].includes(key)){
    event.preventDefault()
    open(event.target)
   }
   return
  }
  if(key==='Tab')return close()
  if(key==='Escape'){
   event.preventDefault()
   return close()
  }
  if(event.metaKey||event.ctrlKey)return
  event.preventDefault()
  if(key==='Enter'||key===' ')return commit(active)
  const options=[...owner.options].filter(option=>!option.hidden&&!option.disabled)
  const index=options.findIndex(item=>item.index===active)
  if(key==='Home')highlight(options[0]?.index)
  if(key==='End')highlight(options.at(-1)?.index)
  if(key==='ArrowDown'||key==='ArrowUp')highlight(options[index+(key==='ArrowDown'?1:-1)]?.index)
  if(key.length===1){
   buffer=(Date.now()-typedAt>650?'':buffer)+key.toLowerCase()
   typedAt=Date.now()
   highlight(options.find(o=>o.label.toLowerCase().startsWith(buffer))?.index)
  }
 },true)
 document.addEventListener('focusin',event=>{if(owner&&event.target!==owner)close()})
 document.addEventListener('scroll',event=>{
  if(!owner||event.target===popup)return
  const box=owner.getBoundingClientRect()
  if(box.bottom<0||box.top>innerHeight)return close()
  const up=popup.style.bottom!==''
  popup.style[up?'bottom':'top']=(up?innerHeight-box.top:box.bottom)+7+'px'
 },true)
 window.addEventListener('resize',close)
 window.addEventListener('hashchange',close)
})()
