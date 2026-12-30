import {makeEarth} from './earth.js?v=2'

const titles={home:'首页',road:'学习路线',day:'课程',bank:'练习评测',practice:'练习',quiz:'测验',problem:'编程题',fill:'填空题',lab:'实验室',knowledge:'知识库',concept:'知识点',book:'备赛手册',legacy:'早期课程',syntax:'语法手册',contest:'竞赛训练',exam:'阶段考核',review:'错题复习',report:'学习报告',achievements:'成就中心',news:'AI 动态',atlas:'星迹地图',variation:'变式练习',other:'其他页面'}
function pageTitle(route){
 const [page,...numbers]=route.split('-')
 return [titles[page]||'其他页面',...numbers].join(' ')
}
function duration(seconds){
 return [Math.floor(seconds/3600),Math.floor(seconds%3600/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':')
}
function stamp(time){
 return new Date(time).toLocaleString('zh-CN',{dateStyle:'short',timeStyle:'medium',hour12:false})
}
function coordinates(row){
 if(row.latitude===null||row.longitude===null)return '未取得位置'
 const digits=row.accuracy===null?2:6
 const point=row.latitude.toFixed(digits)+', '+row.longitude.toFixed(digits)
 return row.accuracy===null?'IP 估算 · '+point:'设备定位 · '+point+' · ±'+Math.ceil(row.accuracy)+' 米'
}

export function openVisitors(root,service){
 const el=s=>root.querySelector(s)
 let token='',earth,idle,abort,visits=[],cursor=null,selected,closed=false
 function clear(){
  clearTimeout(idle)
  abort?.abort()
  earth?.destroy()
  earth=null
  visits=[]
  cursor=null
  token=''
  selected=null
  root.replaceChildren()
 }
 function resetLock(){
  clearTimeout(idle)
  if(token)idle=setTimeout(()=>login('已自动锁定'),300000)
 }
 function hide(){if(token)login('已锁定')}
 root.addEventListener('pointerdown',resetLock)
 root.addEventListener('keydown',resetLock)
 window.addEventListener('pagehide',hide)
 root.closeVisitors=()=>{
  closed=true
  clear()
  window.removeEventListener('pagehide',hide)
  root.removeEventListener('pointerdown',resetLock)
  root.removeEventListener('keydown',resetLock)
  delete root.closeVisitors
 }
 function login(reason=''){
  clear()
  if(closed)return
  root.innerHTML=`<div class="visitorDesk"><section class="visitorLock study-part">
   <h1>访客数据中心</h1>
   <form><label>站主访问密钥<input type="password" autocomplete="off" required maxlength="64" spellcheck="false"></label>
   <button class="primary">解锁</button>
   <label class="ownerFile">或选择本机密钥文件<input type="file" accept=".key,.txt"></label></form>
   <p role="status"></p></section></div>`
  el('[role=status]').textContent=service?reason:'等待站主连接私有数据服务。'
  el('form').hidden=!service
  el('input[type=file]').onchange=async event=>{
   const file=event.target.files[0]
   if(!file||file.size>100)return
   const key=(await file.text()).trim()
   if(closed||!event.target.isConnected)return
   if(!/^[a-f0-9]{64}$/.test(key)){
    el('[role=status]').textContent='密钥文件格式无效。'
    return
   }
   token=key
   event.target.value=''
   resetLock()
   load(false)
  }
  el('form').onsubmit=event=>{
   event.preventDefault()
   if(!service)return
   token=el('input').value.trim()
   el('input').value=''
   resetLock()
   load(false)
  }
 }
 async function load(append){
  abort?.abort()
  const request=abort=new AbortController()
  const days=el('select')?.value||'7'
  el('[role=status]').textContent='正在验证并读取记录…'
  try{
   const url=new URL('/visits',service)
   url.searchParams.set('days',days)
   if(append&&cursor)url.searchParams.set('before',cursor)
   const response=await fetch(url,{headers:{Authorization:'Bearer '+token},credentials:'omit',referrerPolicy:'no-referrer',
    cache:'no-store',redirect:'error',signal:AbortSignal.any([request.signal,AbortSignal.timeout(15000)])})
   if(request.signal.aborted)return
   if(response.status===401||response.status===403)return login('密钥无效或没有访问权限。')
   if(!response.ok)throw Error()
   const data=await response.json()
   if(request.signal.aborted)return
   visits=append?visits.concat(data.rows):data.rows
   cursor=data.next
   if(!el('#visitRows'))dashboard()
   filter()
  }catch{
   if(!request.signal.aborted)login('无法读取私有服务，请稍后重试。')
  }
 }
 function dashboard(){
  root.innerHTML=`<div class="visitorDesk">
   <div class="visitHead"><h1>访客数据中心</h1>
    <button id="visitRefresh">刷新</button><button id="visitLock">锁定</button>
   </div>
   <section class="study-part visitFilters">
    <select aria-label="访问范围"><option value="1">近 24 小时</option><option value="7" selected>近 7 天</option><option value="30">近 30 天</option></select>
    <input type="search" aria-label="筛选访问记录" placeholder="搜索 IP、地区、页面">
    <label><input type="checkbox"> 仅设备授权</label>
   </section>
   <section class="visitOverview">
    <div class="visitEarth"><canvas aria-label="星迹访客位置，拖动旋转，点击位置查看访问记录"></canvas>
     <button id="visitHome">复位</button></div>
    <div class="study-part visitSummary"><h2>星迹 · 访客分布</h2>
     <p id="visitTotals"></p><div id="visitDetail"></div>
     <small>蓝绿色为网络估算，金色为设备授权位置。仅统计页面在前台可见的时长。</small></div>
   </section>
   <section class="study-part"><p role="status"></p><div class="visitScroll">
    <table><thead><tr><th>访问时间</th><th>访客 IP</th><th>页面</th><th>停留时长</th><th>位置与精度</th></tr></thead>
    <tbody id="visitRows"></tbody></table></div>
    <button id="visitMore">加载更早记录</button>
   </section></div>`
  el('#visitRefresh').onclick=()=>load(false)
  el('#visitMore').onclick=()=>load(true)
  el('#visitLock').onclick=()=>login()
  el('select').onchange=()=>load(false)
  el('input[type=search]').oninput=filter
  el('input[type=checkbox]').onchange=filter
  const canvas=el('canvas')
  earth=makeEarth(canvas,select,()=>{},()=>earth.resume(selected||{lon:104,lat:27},null,null,1))
  earth.ready.catch(()=>{if(canvas.isConnected)canvas.replaceWith('地球影像加载失败，位置可在下方列表查看。')})
  el('#visitHome').onclick=()=>earth.resume({lon:104,lat:27},null,null,1)
 }
 function select(point){
  selected=point
  const row=point.row
  const box=el('#visitDetail')
  box.replaceChildren()
  for(const value of [row.ip,stamp(row.started),pageTitle(row.route)+' · '+duration(row.seconds),row.place||'地区未知',coordinates(row)]){
   const line=document.createElement('div')
   line.textContent=value
   box.append(line)
  }
  for(const tr of el('#visitRows').rows)tr.classList.toggle('isActive',tr.dataset.view===row.id)
  if(point.lat!==null&&point.lon!==null)earth.focus(point)
 }
 function filter(){
  const query=el('input[type=search]').value.trim().toLowerCase()
  const precise=el('input[type=checkbox]').checked
  const points=visits.filter(row=>(!precise||row.accuracy!==null)&&
   [row.ip,row.place,row.route,pageTitle(row.route)].join(' ').toLowerCase().includes(query))
   .map(row=>({row,id:row.accuracy===null?null:row.id,name:row.place?.split(' · ').at(-1)||'访问地点',lat:row.latitude,lon:row.longitude}))
  const plotted=points.filter(p=>p.lat!==null&&p.lon!==null)
  const tbody=el('#visitRows')
  tbody.replaceChildren()
  selected=null
  for(const point of points){
   const row=point.row
   const tr=tbody.insertRow()
   tr.dataset.view=row.id
   const open=document.createElement('button')
   open.textContent=stamp(row.started)
   open.onclick=()=>select(point)
   tr.insertCell().append(open)
   for(const value of [row.ip,pageTitle(row.route),duration(row.seconds),(row.place||'地区未知')+' · '+coordinates(row)]){
    tr.insertCell().textContent=value
   }
  }
  el('#visitTotals').textContent=points.length+' 次页面访问 · '+new Set(points.map(p=>p.row.ip)).size+' 个 IP · '+plotted.length+' 条可定位'
  el('[role=status]').textContent='已载入 '+visits.length+' 条 · 点击时间查看位置'+(cursor?' · 统计仅含已载入记录':'')
  el('#visitMore').hidden=!cursor
  el('#visitDetail').textContent=points.length?'选择一条访问记录':'暂无符合条件的记录'
  earth.set(plotted,[],plotted[0])
  if(points.length)select(plotted[0]||points[0])
 }
 login()
}
