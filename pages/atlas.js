import {createView} from './atlas-view.js?v=34'
import {planner} from './journey.js'
import {placeSearch} from './place-search.js?v=34'
import {companyNews,connections} from './companies.js'
import {cities,landmarkFor} from './places.js'
import {journal,photograph,backup,restore} from './journal.js?v=2'
import {directory,loadCatalog,site,topics,renderDirectory} from './catalog.js?v=3'
import {chains,showChain,heatmap,places,townLabel,readTrack} from './explore.js?v=3'

function nearest(lon,lat){
 const distance=city=>Math.hypot((city.lon-lon)*Math.cos(lat*Math.PI/180),city.lat-lat)
 const city=[...cities].sort((a,b)=>distance(a)-distance(b))[0]
 return distance(city)<.35?city.name:''
}
function km(a,b){
 const rad=Math.PI/180
 const h=Math.sin((a.lat-b.lat)*rad/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin((a.lon-b.lon)*rad/2)**2
 return 12742*Math.asin(Math.min(1,Math.sqrt(h)))
}
const coords=p=>p.lat.toFixed(4)+'°, '+p.lon.toFixed(4)+'°'
const currentYear=new Date().getFullYear()

export async function openAtlas(root){
 for(const file of ['runtime/atlas/leaflet.css','pages/atlas.css?v=34','pages/journey.css?v=34']){
  if(document.querySelector('link[href="'+file+'"]'))continue
  const link=document.createElement('link')
  link.rel='stylesheet'
  link.href=file
  document.head.append(link)
 }
 root.innerHTML=`<div class="atlas">
  <div class="atTop"><h1>星迹地图</h1><div class="atTray">
   <button id="techMode" aria-pressed="true">科技世界</button><button id="myMode" aria-pressed="false">我的足迹</button><button id="planMode" aria-pressed="false">出行规划</button>
  </div><button id="addPlace" class="primary">＋ 记录足迹</button></div>
  <div class="atStage">
   <div class="atSky">
    <canvas aria-label="地球，拖动旋转，滚轮缩放，点选位置" tabindex="0"></canvas>
    <div id="street" hidden></div>
    <div class="atBar"><button id="viewMode">二维地图</button><button id="here">我的位置</button></div>
    <div class="atOptions">
     <button id="metroButton" aria-label="地铁线路" aria-pressed="false" title="地铁线路">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="5" y="3" width="14" height="15" rx="4"/><path d="M5 11h14M9 15h.2M15 15h.2M9 18l-3 3m9-3 3 3"/></svg><span>地铁</span>
     </button>
     <button id="viewSettings" aria-controls="atStyle" aria-expanded="false">${icon('layers',18)}视图</button>
    </div>
    <div id="atStyle" hidden>
     <div class="themeTiles" role="group" aria-label="地图主题">
      ${['真实地球','夜景','卫星','数字地球','行政地图'].map((name,i)=>'<button data-theme="'+name+'"><i></i>'+['真实','夜景','卫星','数字','行政'][i]+'</button>').join('')}
     </div>
     <label>地铁线路<input id="atMetro" type="checkbox" role="switch"></label>
     <label>动态云层<input id="atClouds" type="checkbox" role="switch" checked></label>
     <label>自动旋转<input id="atSpin" type="checkbox" role="switch"></label>
     <button id="atTour">城市巡航</button>
    </div>
    <div class="atZoom"><button aria-label="放大" data-zoom="in"></button><button aria-label="缩小" data-zoom="out"></button></div>
    <div id="metroStatus" hidden role="status"></div>
    <div id="atClock"></div>
   </div>
   <aside>
    <form class="atSearch">
     <select aria-label="搜索范围"><option value="all">综合</option><option value="place">地点</option><option value="metro">地铁</option><option value="company">机构</option></select>
     <input type="search" placeholder="地址、地标、车站、公司" aria-label="搜索地点或机构" required maxlength="120">
     <button aria-label="搜索">${icon('search',19)}</button>
    </form>
    <div id="atResults" aria-live="polite"></div>
    <div id="tripPanel" hidden></div>
    <div id="atTech">
     <select id="atLayer" aria-label="科技图层"><option>全球机构</option><option>新闻热力</option><option>产业链</option><option>时间机器</option><option>心愿地图</option></select>
     <small id="atSize">正在加载机构名录…</small>
     <details id="atIndustry"><summary>筛选行业</summary>
      <div>${Object.keys(topics).map(tag=>'<label><input type="checkbox" value="'+tag+'"> '+tag+'</label>').join('')}</div>
      <small>依机构名称关键词归类，多选取并集。</small><button type="button">清空筛选</button>
     </details>
     <div id="atPeriod" hidden><label>成立截至 <output></output><input type="range" min="1900" max="${currentYear}" value="2000"></label><small>仅统计有成立年份、当前仍在名录中的记录。</small></div>
     <select id="atDays" aria-label="报道时间范围" hidden><option value="1">最近 24 小时</option><option value="7">最近 7 天</option><option value="30">最近 30 天</option></select>
     <select id="atChain" aria-label="产业合作" hidden>${[...new Set(chains.map(c=>c[0]))].map(s=>'<option>'+s+'</option>').join('')}</select>
     <div id="atInsight"></div>
    </div>
    <div id="atTrips" hidden><select id="tripYear" aria-label="年度回顾"><option value="">全部年份</option></select><input type="month" aria-label="按月份筛选"><button id="atPlay">轨迹回放</button><button id="atGpx">导入 GPX</button><input type="file" hidden accept=".gpx" id="atTrack"></div>
    <div id="atCard"></div>
    <div id="atCompanies"></div><div id="atlasNews"></div>
   </aside>
  </div>
  <div class="atBottom"><span id="atStats"></span><button id="atExport">导出 ZIP</button><button id="atImport">导入备份</button>
   <input hidden type="file" id="atFile" accept=".zip"></div>
  <small class="atCredits">足迹与照片保存在本浏览器，请定期导出。地点间连线为示意。地点 · Photon / <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap 贡献者</a>　地铁 · <a href="data/metro-stations.gz">站点</a> / <a href="data/metro-tracks.gz">线路</a>（2026-12-30，<a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL</a>）　名录 · <a href="https://zenodo.org/records/25205091">ROR 2.17</a> / <a href="https://www.szse.cn/market/product/stock/list/index.html">深交所</a> / Wikidata　城市 · Open-Meteo / <a href="https://www.geonames.org/">GeoNames</a>　边界示意 · Natural Earth　影像 · NASA / three-globe　地标 · Wikipedia</small>
  <div id="atToast" role="status" hidden></div>
  <dialog class="atEditor"><form>
   <div class="atTop"><h2>记录足迹</h2><button type="button" id="cancelPlace" aria-label="关闭">×</button></div>
   <label>地点<input name="place" maxlength="100" required placeholder="填写城市或地点"></label>
   <div class="atPair"><label>纬度<input name="lat" type="number" step="any" min="-90" max="90" required></label>
    <label>经度<input name="lon" type="number" step="any" min="-180" max="180" required></label></div>
   <label>到访日期<input name="date" type="date" required></label>
   <label>交通方式<select name="travel"><option>未指定</option><option>飞机</option><option>高铁</option><option>自驾</option><option>骑行</option><option>徒步</option><option>轮船</option></select></label>
   <label>个人照片 · 最多 12 张<input name="photo" type="file" multiple accept="image/jpeg,image/png,image/webp"></label>
   <small id="photoInfo">留空会按地点名在线查找地标图。照片在本地处理，GPS 和日期可修改。</small>
   <img id="photoPreview" hidden alt="照片预览"><button type="button" id="clearPhoto" hidden>移除照片</button>
   <label>此刻的记忆<textarea name="notes" rows="2" maxlength="3000"></textarea></label>
   <p role="status"></p><button class="primary">保存足迹</button>
  </form></dialog>
 </div>`
 const el=selector=>root.querySelector(selector)
 const eventScope=new AbortController()
 let selected=cities[1],records=[],personal=false,objectUrl,previewUrl,editing,photo
 let photoIndex=0,toastTimer,cardIndex=0
 const editor=el('.atEditor'),form=editor.querySelector('form'),fields=form.elements
 const view=createView(el,choose,locate,message,eventScope.signal)
 let planning=false
 const alive=()=>!eventScope.signal.aborted
 const filters=new Set()
 const wishes=new Set(preference('atlas-wishes')||[])
 let album=[],year=0,playTimer,routeTimer,hot=new Map(),edges=[],shown=[],sites=[],journeys=[],pendingVisit
 const colors={飞机:'#3aa2ff',高铁:'#d9762c',自驾:'#20a98a',骑行:'#ae72e9',徒步:'#ed6585',轮船:'#159cc7'}
 const mode=()=>el('#atLayer').value
 function message(text){
  if(!alive())return
  const toast=el('#atToast')
  toast.textContent=text
  toast.hidden=false
  clearTimeout(toastTimer)
  toastTimer=setTimeout(()=>toast.hidden=true,4300)
 }
 function clock(){
  el('#atClock').textContent='UTC  '+new Date().toISOString().slice(11,16)+'  ·  实时光照'
 }
 clock()
 const tick=setInterval(clock,30000)
 root.atlasCleanup=()=>{
  eventScope.abort()
  clearInterval(tick)
  clearTimeout(toastTimer)
  clearInterval(playTimer)
  clearInterval(routeTimer)
  URL.revokeObjectURL(objectUrl)
  URL.revokeObjectURL(previewUrl)
  delete root.atlasCleanup
 }
 function locate(lon,lat){
  if(planning)return trip.add({name:'地图选点',lon,lat,picked:true})
  choose({name:nearest(lon,lat)||'选定位置',lon,lat,picked:true})
 }
 function choose(point){
  if(planning){
   cancelSearch()
   trip.add(point,true)
   return
  }
  selected=point
  cancelSearch()
  render()
  if(point.entry&&!personal&&!point.entry.parent&&connections(point.entry).length>1)view.network(point)
  else if(point.zoom){
   if(point.routes)setMetro(true,false)
   view.dive(point)
  }
  else if(point.entry)view.dive(point)
  else view.focus(point)
  if(point.entry||point.zoom){
   const panel=el('aside')
   panel.scrollTop=el('#atCard').getBoundingClientRect().top-panel.getBoundingClientRect().top+panel.scrollTop-12
  }
 }
 function drawMarkers(){
  const companySites=!personal&&selected.entry?connections(selected.entry):[]
  const points=personal?[...journeys]:companySites.length>1?companySites.map(site):[...shown,...sites]
  if(!points.includes(selected)&&selected.name!=='暂无匹配'&&(!personal||selected.id||selected.picked||selected.zoom)){
   const same=points.findIndex(p=>p.entry&&p.entry===selected.entry)
   if(same>=0)points[same]=selected
   else points.push(selected)
  }
  const trail=[]
  if(personal)for(const item of journeys){
   if(!item.track?.length){
    trail.push({...item,color:colors[item.travel],start:trail.at(-1)?.trackPoint})
    continue
   }
   const stride=Math.ceil(item.track.length/2000)
   for(let i=0;i<item.track.length;i++){
    if(i%stride&&i!==item.track.length-1)continue
    const [lat,lon]=item.track[i]
    trail.push({lat,lon,trackPoint:true,start:i===0,color:'#14a08b'})
   }
  }
  view.set(points,trail,selected,personal?new Map():hot,personal?[]:edges)
 }
 function related(){
  const box=el('#atlasNews')
  box.replaceChildren()
  if(personal){
   box.innerHTML='<h3>足迹时间线</h3>'
   if(!journeys.length)box.insertAdjacentHTML('beforeend','<p>在地图上点选位置，记录第一段旅程。</p>')
   const visited=new Set(journeys.map(p=>p.name))
   const gallery=journeys.reduce((sum,p)=>sum+(p.photo?1:0)+(p.album?.length||0),0)
   const summary=document.createElement('small')
   summary.textContent=visited.size+' 个地点 · '+gallery+' 张照片 · 科技打卡 '+journeys.filter(p=>p.visit).length+' 次'
   box.append(summary)
   const visitedAreas=new Set()
   const months=Array(12).fill(0)
   for(const record of journeys){
    months[Number(record.date.slice(5,7))-1]++
    const city=directory.find(c=>c.province&&c.name===record.name&&Math.hypot(c.lat-record.lat,c.lon-record.lon)<.5)
    if(city)visitedAreas.add(city.province)
   }
   if(el('#tripYear').value){
    const chart=document.createElement('div')
    chart.className='tripChart'
    for(const [i,n] of months.entries()){
     const bar=document.createElement('span')
     bar.style.setProperty('--month',2+48*n/Math.max(1,...months)+'px')
     bar.textContent=String(i+1)
     bar.title=(i+1)+' 月 · '+n+' 条足迹'
     chart.append(bar)
    }
    box.append(chart)
   }
   if(visitedAreas.size){
    const provinces=document.createElement('small')
    provinces.textContent='已匹配省区 · '+[...visitedAreas].join('、')
    box.append(provinces)
   }
   const stamps=document.createElement('div')
   stamps.className='stamps'
   for(const name of [...visited].slice(0,16)){
    const stamp=document.createElement('span')
    stamp.textContent=name.slice(0,10)
    stamps.append(stamp)
   }
   box.append(stamps)
   for(const record of journeys.slice().reverse()){
    const button=document.createElement('button')
    button.textContent=record.date+'　'+record.name+' · '+(record.track?.length?'GPX':record.travel||'足迹')
    button.onclick=()=>choose(record)
    box.append(button)
   }
   return
  }
  const items=mergedNews()
  if(selected.entry)return companyNews(box,selected.entry,items)
  const grouped=[]
  for(const city of [selected,...cities.filter(c=>c!==selected)]){
   if(grouped.length>=6)break
   if(!city.org)continue
   const words=[city.name,city.english,...city.org.split('|')].filter(Boolean).map(s=>s.toLowerCase())
   const item=items.find(story=>words.some(word=>story.title.toLowerCase().includes(word))&&!grouped.some(row=>row.item===story))
   if(item)grouped.push({city,item})
  }
  box.innerHTML='<h3>科技动态</h3><small>按城市和关联机构匹配 · 标记为城市中心</small>'
  for(const {city,item} of grouped.slice(0,6)){
   const row=document.createElement('div')
   const button=document.createElement('button')
   button.textContent=city.name
   button.onclick=()=>choose(city)
   const link=document.createElement('a')
   link.href=item.url
   link.target='_blank'
   link.rel='noopener noreferrer'
   link.textContent=item.title
   const time=document.createElement('small')
   time.textContent=item.source+' · '+newsTime(item.date)
   row.append(button,time,link)
   box.append(row)
  }
  if(!grouped.length)box.insertAdjacentHTML('beforeend','<p>暂无匹配的城市新闻。</p>')
 }
 async function card(){
  const index=++cardIndex
  const item=selected
  const box=el('#atCard')
  URL.revokeObjectURL(objectUrl)
  box.innerHTML='<div class="atCover"><img hidden alt=""><a hidden target="_blank" rel="noopener noreferrer"></a></div>'+
   '<h2>'+escapeText(item.name)+'</h2><small>'+escapeText(item.date||townLabel(item))+' · '+coords(item)+'</small>'+
   '<p>'+escapeText(item.entry?'':item.notes||item.org?.replaceAll('|',' · ')||'')+'</p>'+
   (item.id?'<button id="atEdit">编辑足迹</button> <button id="atDelete">删除</button>':'<button id="atVisit">我来过这里</button>')
  if(item.name==='暂无匹配'){
   box.textContent='当前条件下没有匹配地点。'
   el('#atCompanies').replaceChildren()
   return
  }
  if(item.id){
   el('#atEdit').onclick=()=>edit(item)
   el('#atDelete').onclick=async()=>{
    if(!confirm('删除这条足迹及其本地照片？'))return
    try{
     records=await journal('delete',[item])
     if(alive())choose(records.at(-1)||cities[1])
    }catch{message('删除失败，请重试')}
   }
  }else el('#atVisit').onclick=()=>edit(item)
  renderDirectory(el('#atCompanies'),personal?{}:item,filters,year,choose,toggleWish,wishes.has(item.entry?.key))
  if(item.zoom){
   box.querySelector('.atCover').remove()
   const links=document.createElement('div')
   links.className='stationRoutes'
   for(const route of item.routes||[]){
    const link=document.createElement('a')
    link.textContent=route.name+' ↗'
    link.href='https://www.openstreetmap.org/relation/'+route.id
    link.target='_blank'
    link.rel='noopener noreferrer'
    link.style.setProperty('--rail',route.color)
    links.append(link)
   }
   if(item.url){
    const osm=document.createElement('a')
    osm.href=item.url
    osm.target='_blank'
    osm.rel='noopener noreferrer'
    osm.textContent=item.kind+' · '+(item.provider||'OpenStreetMap')+' ↗'
    links.append(osm)
   }
   box.append(links)
   return
  }
  if(item.entry){
   const cover=box.querySelector('.atCover')
   cover.remove()
   const zoom=document.createElement('button')
   zoom.textContent=item.entry.qid?'定位总部':'放大地点'
   zoom.onclick=()=>view.dive(item)
   const actions=document.createElement('div')
   actions.className='atCompanyActions'
   actions.append(el('#atVisit'),zoom)
   box.append(actions)
   if(connections(item.entry).length>1){
    const all=document.createElement('button')
    all.textContent='全部地点'
    all.onclick=()=>view.network(item)
    actions.append(all)
   }
   const news=document.createElement('button')
   news.textContent='相关新闻 ↓'
   news.onclick=()=>el('#atlasNews').scrollIntoView({block:'nearest',behavior:quietGlass()?'instant':'smooth'})
   actions.append(news)
   return
  }
  if(item.track?.length)return box.querySelector('.atCover').remove()
  const img=box.querySelector('img')
  img.onload=()=>{img.hidden=false}
  if(item.photo){
   objectUrl=URL.createObjectURL(item.photo)
   img.alt='个人照片'
   img.src=objectUrl
   if(item.album?.length){
    const all=[item.photo,...item.album]
    const next=document.createElement('button')
    next.className='albumNext'
    let position=0
    next.textContent='1 / '+all.length+' ›'
    next.onclick=()=>{
     position=(position+1)%all.length
     URL.revokeObjectURL(objectUrl)
     objectUrl=URL.createObjectURL(all[position])
     img.src=objectUrl
     next.textContent=position+1+' / '+all.length+' ›'
    }
    img.parentNode.append(next)
   }
   return
  }
  if(item.name==='选定位置')return
  const cover=await landmarkFor(item)
  if(!alive()||index!==cardIndex)return
  if(!cover){
   box.querySelector('.atCover').textContent='暂无可用地标照片'
   return
  }
  const credit=box.querySelector('a')
  img.onerror=()=>{box.querySelector('.atCover')?.contains(img)&&(img.parentNode.textContent='地标图片暂时不可用')}
  img.src=cover.image
  img.alt=cover.title
  credit.href=cover.credit
  credit.textContent='地标图 · '+cover.title+' ↗'
  credit.hidden=false
 }
 function render(){
  if(planning)return
  el('#atTech').hidden=personal
  el('#atTrips').hidden=!personal
  const yearSelect=el('#tripYear')
  const period=yearSelect.value
  const years=[...new Set(records.map(r=>r.date.slice(0,4)))].sort().reverse()
  yearSelect.replaceChildren(new Option('全部年份',''),...years.map(y=>new Option(y+' 年回顾',y)))
  if(years.includes(period))yearSelect.value=period
  const month=el('#atTrips input').value||yearSelect.value
  journeys=records.filter(r=>r.date.startsWith(month))
  el('#techMode').setAttribute('aria-pressed',!personal)
  el('#myMode').setAttribute('aria-pressed',personal)
  const distance=journeys.reduce((sum,item,i)=>{
   if(!item.track?.length)return sum+(i&&!journeys[i-1].track?.length?km(journeys[i-1],item):0)
   return sum+item.track.slice(1).reduce((d,[lat,lon],j)=>d+km({lat,lon},{lat:item.track[j][0],lon:item.track[j][1]}),0)
  },0)
  el('#atStats').textContent=journeys.length+' 条足迹　'+journeys.reduce((n,r)=>n+(r.photo?1:0)+(r.album?.length||0),0)+' 张照片　'+Math.round(distance).toLocaleString()+' 公里'
  if(personal&&month)el('#atStats').prepend(month+' · ')
  el('#atExport').disabled=!records.length
  drawMarkers()
  card()
  related()
 }
 function preview(blob){
  URL.revokeObjectURL(previewUrl)
  photo=blob
  el('#photoPreview').hidden=el('#clearPhoto').hidden=!blob
  if(blob){
   previewUrl=URL.createObjectURL(blob)
   el('#photoPreview').src=previewUrl
  }
 }
 function edit(item){
  photoIndex++
  form.reset()
  editing=item.id?item:null
  fields.place.value=item.name==='选定位置'?'':item.name
  fields.lon.value=item.lon.toFixed(6)
  fields.lat.value=item.lat.toFixed(6)
  fields.date.value=item.date||localDay(Date.now())
  fields.notes.value=item.notes||''
  form.querySelector('p').textContent=''
  form.querySelector('.primary').disabled=false
  fields.travel.value=item.travel||'未指定'
  pendingVisit=item.entry?.key||item.visit
  album=item.album||[]
  preview(item.photo)
  editor.showModal()
 }
 el('#cancelPlace').onclick=()=>editor.close()
 el('#clearPhoto').onclick=()=>{
  photoIndex++
  fields.photo.value=''
  album=[]
  preview(null)
  form.querySelector('.primary').disabled=false
 }
 fields.photo.onchange=async()=>{
  const file=fields.photo.files[0]
  if(!file)return
  const index=++photoIndex
  const status=form.querySelector('p')
  status.textContent='正在本地处理…'
  form.querySelector('.primary').disabled=true
  try{
   const files=[...fields.photo.files]
   if(files.length>12)throw Error('最多选择 12 张照片')
   const result=await photograph(file)
   const extra=[]
   for(const next of files.slice(1))extra.push((await photograph(next)).photo)
   if(!alive()||index!==photoIndex)return
   album=extra
   preview(result.photo)
   const meta=result.metadata
   if(meta?.DateTimeOriginal instanceof Date)fields.date.value=localDay(meta.DateTimeOriginal)
   const gps=Number.isFinite(meta?.latitude)&&Number.isFinite(meta?.longitude)
   if(gps){
    fields.lat.value=meta.latitude.toFixed(6)
    fields.lon.value=meta.longitude.toFixed(6)
    fields.place.value=nearest(meta.longitude,meta.latitude)
   }
   status.textContent=gps?'已读取照片位置，请核对地点与日期。':'照片没有可用定位，沿用表单坐标。'
  }catch{status.textContent='无法读取，请重新选择 JPG、PNG 或 WebP 照片。'}
  finally{if(index===photoIndex)form.querySelector('.primary').disabled=false}
 }
 form.onsubmit=async event=>{
  event.preventDefault()
  const name=fields.place.value.trim()
  if(!name)return fields.place.focus()
  const item={id:editing?.id||crypto.randomUUID(),created:editing?.created||Date.now(),name,
   lat:Number(fields.lat.value),lon:Number(fields.lon.value),date:fields.date.value,notes:fields.notes.value,photo,album,travel:fields.travel.value,visit:pendingVisit,track:editing?.track}
  form.querySelector('.primary').disabled=true
  try{
   records=await journal('save',[item])
   if(!alive())return
   editor.close()
   personal=true
   el('#atTrips input').value=el('#tripYear').value=''
   choose(records.find(record=>record.id===item.id))
   message('足迹已保存到本浏览器')
  }catch{form.querySelector('p').textContent='保存失败，请检查浏览器存储空间。'}
  finally{form.querySelector('.primary').disabled=false}
 }
 el('#atExport').onclick=()=>backup(records).catch(()=>message('导出失败，请检查可用空间'))
 el('#atImport').onclick=()=>el('#atFile').click()
 el('#atFile').onchange=async event=>{
  const file=event.target.files[0]
  if(!file)return
  event.target.value=''
  try{
   const before=records.length
   records=await restore(file,records)
   if(!alive())return
   personal=true
   el('#atTrips input').value=el('#tripYear').value=''
   choose(records.at(-1)||selected)
   message('已导入 '+(records.length-before)+' 条新足迹，重复项已跳过')
  }catch{message('导入失败，请检查星迹 ZIP 备份格式和大小')}
 }
 el('#addPlace').onclick=()=>edit({...selected,id:null,notes:'',photo:null,date:null,album:[]})
 const trip=planner(el('#tripPanel'),view,()=>selected,()=>{
  const saved=records.slice().reverse()
  for(const city of directory)for(const entry of city.entries||[])if(wishes.has(entry.key))saved.push(site(entry))
  return saved
 },()=>directory,message,eventScope.signal)
 function planningMode(open){
  stopPlay()
  cancelSearch()
  if(planning===open)return
  planning=open
  el('.atlas').classList.toggle('isPlanning',open)
  el('#tripPanel').hidden=!open
  el('#planMode').setAttribute('aria-pressed',open)
  el('#addPlace').hidden=open
  el('aside').scrollTop=0
  view.planning(open)
  if(open){
   el('#techMode').setAttribute('aria-pressed',false)
   el('#myMode').setAttribute('aria-pressed',false)
   trip.enter()
  }else trip.leave()
 }
 el('#planMode').onclick=()=>planningMode(true)
 el('#techMode').onclick=()=>{planningMode(false);personal=false;updateLayer(true)}
 el('#myMode').onclick=()=>{planningMode(false);personal=true;choose(journeys.at(-1)||selected)}
 el('#here').onclick=()=>{
  if(!navigator.geolocation)return message('此设备无法定位，可点选地图。')
  navigator.geolocation.getCurrentPosition(position=>{
   if(alive())locate(position.coords.longitude,position.coords.latitude)
  },()=>message('未取得位置，可搜索城市或点选地图。'),{timeout:10000})
 }
 const cancelSearch=placeSearch(el('.atSearch'),el('#atResults'),point=>{
  stopPlay()
   if(point.entry)personal=false
  choose(point)
  if(point.zoom&&innerWidth<=850)el('.atSky').scrollIntoView({block:'center',behavior:quietGlass()?'instant':'smooth'})
 },eventScope.signal)
 function stopPlay(){
  clearInterval(playTimer)
  playTimer=null
  el('#atTour').textContent='城市巡航'
  el('#atPlay').textContent='轨迹回放'
 }
 function play(personalTour){
  if(playTimer)return stopPlay()
  const list=personalTour?journeys:shown.slice(0,40)
  if(!list.length)return message('当前没有可回放的地点。')
  let i=0
  const step=()=>{
   if(i===list.length)return stopPlay()
   choose(list[i++])
  }
  el(personalTour?'#atPlay':'#atTour').textContent='停止播放'
  step()
  playTimer=setInterval(step,3400)
 }
 function toggleWish(entry){
  if(wishes.has(entry.key))wishes.delete(entry.key)
  else wishes.add(entry.key)
  preference('atlas-wishes',[...wishes])
  updateLayer(mode()==='心愿地图')
 }
 function updateLayer(recenter){
  const layer=mode()
  const time=layer==='时间机器',heat=layer==='新闻热力',chain=layer==='产业链',wish=layer==='心愿地图'
  el('#atIndustry').hidden=heat||chain||wish
  if(heat||chain||wish){
   filters.clear()
   el('#atIndustry').querySelectorAll('input').forEach(input=>input.checked=false)
  }
  el('#atPeriod').hidden=!time
  el('#atDays').hidden=!heat
  el('#atChain').hidden=!chain
  year=time?Number(el('#atPeriod input').value):0
  el('#atPeriod output').value=year
  const info=el('#atInsight')
  info.replaceChildren()
  hot=new Map()
  edges=[]
  sites=[]
  if(heat){
   hot=heatmap(Number(el('#atDays').value),mergedNews())
   shown=[...hot.keys()]
   info.innerHTML='<small>按当前新闻样本中命中城市或机构的标题数统计，一条报道可关联多城。</small>'
   for(const [city,count] of hot){
    const button=document.createElement('button')
    button.textContent=city.name+' · '+count
    button.onclick=()=>choose(city)
    info.append(button)
   }
  }else if(chain){
   edges=showChain(info,el('#atChain').value,choose)
   shown=[...new Set(edges.flat())]
  }else if(wish){
   shown=[]
   for(const c of directory)for(const entry of c.entries||[]){
    if(!wishes.has(entry.key))continue
    const point=site(entry)
    shown.push(point)
    const button=document.createElement('button')
    button.textContent=point.name+(records.some(p=>p.visit===entry.key)?' · 已到访':'')
    button.onclick=()=>choose(point)
    info.append(button)
   }
   if(!shown.length)info.textContent='在机构详情中选择「加入心愿」。'
  }else{
   const result=places(filters,year)
   shown=result.points
   sites=result.sites
  }
  el('#atSize').textContent=heat||chain||wish?shown.length+' 个关联地点':
   shown.length.toLocaleString()+' 个地区 · '+shown.reduce((n,c)=>n+c.total,0).toLocaleString()+' 条机构记录'
  if(recenter&&shown.length&&!personal)choose(chain?shown.at(-1):shown[0])
  else if(recenter&&!personal)choose({name:'暂无匹配',lat:27,lon:104})
  else render()
 }
 el('#atIndustry div').onchange=event=>{
  if(event.target.checked)filters.add(event.target.value)
  else filters.delete(event.target.value)
  updateLayer(true)
 }
 el('#atIndustry button').onclick=()=>{
  filters.clear()
  el('#atIndustry').querySelectorAll('input').forEach(input=>input.checked=false)
  updateLayer(false)
 }
 for(const selector of ['#atDays','#atChain','#atLayer']){
  el(selector).onchange=()=>{stopPlay();updateLayer(true)}
 }
 el('#atPeriod input').oninput=event=>{
  el('#atPeriod output').value=event.target.value
  clearTimeout(routeTimer)
  routeTimer=setTimeout(()=>updateLayer(false),110)
 }
 const settings=el('#atStyle')
 const trigger=el('#viewSettings')
 function panelOpen(open){
  settings.hidden=!open
  trigger.setAttribute('aria-expanded',open)
 }
 trigger.onclick=()=>panelOpen(settings.hidden)
 document.addEventListener('pointerdown',e=>{
  if(!settings.hidden&&!settings.contains(e.target)&&!trigger.contains(e.target))panelOpen(false)
 },{signal:eventScope.signal})
 let style=preference('atlas-theme')||'真实地球'
 function appearance(){
  for(const button of settings.querySelectorAll('[data-theme]'))button.setAttribute('aria-pressed',button.dataset.theme===style)
  preference('atlas-theme',style)
  view.style(style,el('#atClouds').checked,el('#atSpin').checked)
 }
 for(const button of settings.querySelectorAll('[data-theme]'))button.onclick=()=>{
  style=button.dataset.theme
  appearance()
 }
 el('#atClouds').onchange=appearance
 el('#atSpin').onchange=appearance
 function setMetro(enabled,navigate){
  el('#atMetro').checked=enabled
  el('#metroButton').setAttribute('aria-pressed',enabled)
  preference('atlas-metro',enabled)
  view.metro(enabled,navigate)
 }
 el('#metroButton').onclick=()=>setMetro(!el('#atMetro').checked,true)
 el('#atMetro').onchange=e=>setMetro(e.target.checked,true)
 setMetro(preference('atlas-metro')===true,false)
 appearance()
 el('#atTour').onclick=()=>{if(!planning)play(false)}
 el('#atPlay').onclick=()=>play(true)
 el('#tripYear').onchange=el('#atTrips input').onchange=event=>{
  stopPlay()
  const field=event.target===el('#tripYear')?'#atTrips input':'#tripYear'
  el(field).value=''
  const last=records.filter(r=>r.date.startsWith(event.target.value)).at(-1)
  choose(last||{name:'暂无匹配',lat:27,lon:104})
 }
 el('#atGpx').onclick=()=>el('#atTrack').click()
 el('#atTrack').onchange=async event=>{
  const file=event.target.files[0]
  if(!file)return
  event.target.value=''
  try{
   if(file.size>25000000)throw Error('文件超过 25 MB')
   const track=readTrack(await file.text())
   const [lat,lon]=track[0]
   const item={id:crypto.randomUUID(),created:Date.now(),name:file.name.slice(0,100),date:localDay(file.lastModified),notes:'',track,lat,lon}
   records=await journal('save',[item])
   if(!alive())return
   el('#atTrips input').value=el('#tripYear').value=''
   choose(item)
   view.dive(item)
  }catch(error){message('GPX 导入失败，'+error.message)}
 }
 document.addEventListener('keydown',event=>{
  if(event.key!=='Escape'||editor.open||event.defaultPrevented)return
  if(!settings.hidden){panelOpen(false);trigger.focus();return}
  stopPlay()
  view.back()
 },{signal:eventScope.signal})
 document.addEventListener('news-updated',()=>{
  if(mode()==='新闻热力')updateLayer(false)
  else related()
 },{signal:eventScope.signal})
 refreshNews()
 try{records=await journal('read')}catch{message('本地存储不可用，请检查浏览器权限。')}
 if(!alive())return
 render()
 updateLayer(false)
 loadCatalog().then(()=>{if(alive())updateLayer(false)}).catch(()=>message('扩展名录暂时不可用，已载入内置城市。'))
}
