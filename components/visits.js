// 服务地址在私有数据库和管理员认证均就绪后启用。
const visitService='https://lanqiao-visitor-center.lanqiao-roadmap.workers.dev'
;(()=>{
 const key='lq-analytics-choice'
 const controls=document.getElementById('visitChoice')
 const notice=document.getElementById('visitNotice')
 const status=notice.querySelector('[role=status]')
 const share=notice.querySelector('[data-share]')
 if(!visitService)return
 let enabled=false,choice=null,current=null,position=null,requestId=0
 try{choice=localStorage.getItem(key)}catch{}
 enabled=choice==='yes'
 controls.hidden=false

 function send(){
  if(!enabled||!current)return
  const seconds=Math.min(86400,Math.floor(current.elapsed/1000))
  if(seconds<=current.sent)return
  const view=current
  view.sent=seconds
  fetch(visitService+'/visit',{
   method:'POST',keepalive:true,credentials:'omit',referrerPolicy:'no-referrer',
   headers:{'Content-Type':'application/json'},
   body:JSON.stringify({id:view.id,route:view.route,seconds,consent:true,location:position})
  }).then(response=>{if(!response.ok)throw Error()}).catch(()=>{
   if(view.sent===seconds)view.sent=-1
  })
 }
 function pause(){
  if(!current||current.since===null)return
  current.elapsed+=performance.now()-current.since
  current.since=null
  send()
 }
 function resume(){
  if(!enabled||document.hidden||location.hash==='#visitors')return
  if(!current){
   const name=location.hash.slice(1)||'home'
   const route=/^(home|road|day|bank|practice|quiz|problem|fill|lab|knowledge|concept|book|legacy|syntax|contest|exam|review|report|achievements|news|atlas|variation)(-\d{1,6}){0,2}$/.test(name)?name:'other'
   current={id:crypto.randomUUID(),route,since:null,elapsed:0,sent:-1}
  }
  if(current.since===null)current.since=performance.now()
  send()
 }
 function reflect(){
  notice.querySelector('[data-yes]').hidden=enabled
  notice.querySelector('[data-no]').textContent=enabled?'停用统计':'不同意'
  share.hidden=!enabled||!!position
  status.textContent=position?'已允许本站分享本次页面的位置。':enabled?'基础统计已开启。':''
  controls.textContent=enabled?'访客隐私 · 已同意':'访客隐私'
 }
 function reset(){
  requestId++
  current=null
  position=null
  share.disabled=false
  reflect()
 }
 function decide(allow){
  enabled=allow
  choice=allow?'yes':'no'
  try{localStorage.setItem(key,choice)}catch{}
  reset()
  if(allow)resume()
  notice.hidden=true
 }
 controls.onclick=()=>{notice.hidden=!notice.hidden;reflect()}
 notice.querySelector('[data-close]').onclick=()=>notice.hidden=true
 notice.querySelector('[data-no]').onclick=()=>decide(false)
 notice.querySelector('[data-yes]').onclick=()=>decide(true)
 share.onclick=()=>{
  if(!enabled||!current||!navigator.geolocation){
   status.textContent='当前无法定位。'
   return
  }
  const sequence=++requestId
  const page=location.href
  share.disabled=true
  status.textContent='等待浏览器定位授权…'
  navigator.geolocation.getCurrentPosition(({coords})=>{
   if(sequence!==requestId||!enabled||!current||document.hidden||page!==location.href)return
   pause()
   current.sent=-1
   position={shared:true,latitude:coords.latitude,longitude:coords.longitude,accuracy:coords.accuracy}
   resume()
   reflect()
  },()=>{
   if(sequence!==requestId)return
   share.disabled=false
   status.textContent='未取得授权或定位失败，仅保留基础统计。'
  },{enableHighAccuracy:true,timeout:12000,maximumAge:0})
 }
 window.addEventListener('storage',event=>{
  if(event.key!==key&&event.key!==null)return
  enabled=event.newValue==='yes'
  reset()
  resume()
 })
 window.addEventListener('hashchange',()=>{
  pause()
  reset()
  if(location.hash==='#visitors')notice.hidden=true
  resume()
 })
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
   requestId++
   share.disabled=false
   pause()
  }else resume()
 })
 window.addEventListener('pagehide',pause)
 window.addEventListener('pageshow',resume)
 setInterval(()=>{if(current&&!document.hidden){pause();resume()}},30000)
 reflect()
 notice.hidden=choice!==null||location.hash==='#visitors'
 resume()
})()
