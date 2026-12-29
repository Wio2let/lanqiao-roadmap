import {makeEarth} from './earth.js'
import {cities,findPlaces,landmarkFor,industries} from './places.js'
import {journal,photograph,backup,restore} from './journal.js'
import '../runtime/atlas/leaflet.js'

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
const latlng=p=>[p.lat,p.lon]

export async function openAtlas(root){
 for(const file of ['runtime/atlas/leaflet.css','pages/atlas.css?v=1']){
  if(document.querySelector('link[href="'+file+'"]'))continue
  const link=document.createElement('link')
  link.rel='stylesheet'
  link.href=file
  document.head.append(link)
 }
 root.innerHTML=`<div class="atlas">
  <div class="atTop"><h1>星迹地图</h1><div class="atTray">
   <button id="techMode" aria-pressed="true">科技世界</button><button id="myMode" aria-pressed="false">我的足迹</button>
  </div><button id="addPlace" class="primary">＋ 记录足迹</button></div>
  <div class="atStage">
   <div class="atSky">
    <canvas aria-label="地球，拖动旋转，滚轮缩放，点选位置" tabindex="0"></canvas>
    <div id="street" hidden></div>
    <div class="atBar"><button id="viewMode">二维地图</button><button id="here">我的位置</button></div>
    <div class="atZoom"><button aria-label="放大">＋</button><button aria-label="缩小">−</button></div>
    <div id="atClock"></div>
   </div>
   <aside>
    <form class="atSearch"><input type="search" placeholder="搜索城市、公司或机构" aria-label="搜索城市、公司或机构" required maxlength="70"><button>搜索</button></form>
    <select id="atIndustry" aria-label="科技行业"><option value="">全部科技行业</option>${Object.keys(industries).map(name=>'<option>'+name+'</option>').join('')}</select>
    <div id="atResults"></div>
    <div id="atCard"></div>
    <div id="atlasNews"></div>
   </aside>
  </div>
  <div class="atBottom"><span id="atStats"></span><button id="atExport">导出 ZIP</button><button id="atImport">导入备份</button>
   <input hidden type="file" id="atFile" accept=".zip"></div>
  <small class="atCredits">足迹与照片保存在本浏览器，请定期导出。地点间连线为示意。城市检索 · Open-Meteo / GeoNames　影像 · NASA / three-globe　地标 · Wikipedia</small>
  <div id="atToast" role="status" hidden></div>
  <dialog class="atEditor"><form>
   <div class="atTop"><h2>记录足迹</h2><button type="button" id="cancelPlace" aria-label="关闭">×</button></div>
   <label>地点<input name="place" maxlength="100" required placeholder="填写城市或地点"></label>
   <div class="atPair"><label>纬度<input name="lat" type="number" step="any" min="-90" max="90" required></label>
    <label>经度<input name="lon" type="number" step="any" min="-180" max="180" required></label></div>
   <label>到访日期<input name="date" type="date" required></label>
   <label>个人照片 · 可选<input name="photo" type="file" accept="image/jpeg,image/png,image/webp"></label>
   <small id="photoInfo">留空会按地点名在线查找地标图。照片在本地处理，GPS 和日期可修改。</small>
   <img id="photoPreview" hidden alt="照片预览"><button type="button" id="clearPhoto" hidden>移除照片</button>
   <label>此刻的记忆<textarea name="notes" rows="2" maxlength="3000"></textarea></label>
   <p role="status"></p><button class="primary">保存足迹</button>
  </form></dialog>
 </div>`
 const el=selector=>root.querySelector(selector)
 const eventScope=new AbortController()
 let selected=cities[1],records=[],personal=false,map,layer,objectUrl,previewUrl,editing,photo
 let searchIndex=0,photoIndex=0,toastTimer,cardIndex=0
 const editor=el('.atEditor'),form=editor.querySelector('form'),fields=form.elements
 const earth=makeEarth(el('canvas'),choose,locate)
 const alive=()=>!eventScope.signal.aborted
 function filteredCities(){
  const selectedIndustry=el('#atIndustry').value
  return selectedIndustry?cities.filter(c=>industries[selectedIndustry].split(' ').includes(c.name)):cities
 }
 el('#atIndustry').onchange=()=>choose(filteredCities()[0])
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
  earth.destroy()
  map?.remove()
  URL.revokeObjectURL(objectUrl)
  URL.revokeObjectURL(previewUrl)
  delete root.atlasCleanup
 }
 function locate(lon,lat){
  choose({name:nearest(lon,lat)||'选定位置',lon,lat})
 }
 function choose(point){
  selected=point
  el('#atResults').replaceChildren()
  searchIndex++
  render()
  if(map)map.flyTo(latlng(point),Math.max(map.getZoom(),8),{animate:!quietGlass()})
  else earth.focus(point)
 }
 function toggleMap(){
  const street=el('#street')
  street.hidden=!!map
  el('canvas').hidden=!map
  el('#atClock').hidden=!map
  el('#viewMode').textContent=map?'二维地图':'三维地球'
  if(map){
   map.remove()
   map=null
   earth.focus(selected)
   return
  }
  map=L.map(street,{zoomControl:false,worldCopyJump:true}).setView(latlng(selected),8)
  const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'})
  tiles.once('tileerror',()=>{if(map)message('部分街道图块未加载，可切回三维地球。')})
  tiles.addTo(map)
  layer=L.layerGroup().addTo(map)
  map.on('click',e=>locate(e.latlng.wrap().lng,e.latlng.lat))
  drawMarkers()
 }
 function drawMarkers(){
  const points=personal?[...records]:[...filteredCities()]
  if(!points.includes(selected))points.push(selected)
  const route=personal?records:[]
  earth.set(points,route,selected)
  if(!map)return
  layer.clearLayers()
  if(route.length)L.polyline(route.map(latlng),{color:'#bc6507',dashArray:'6 5'}).addTo(layer)
  for(const point of points){
   const label=document.createElement('span')
   label.textContent=point.name
   L.circleMarker(latlng(point),{radius:point===selected?10:6,color:point.id?'#bc6507':'#056dd9',fillOpacity:.8,bubblingMouseEvents:false})
    .bindTooltip(label).on('click',()=>choose(point)).addTo(layer)
  }
 }
 function related(){
  const box=el('#atlasNews')
  box.replaceChildren()
  if(personal){
   box.innerHTML='<h3>足迹时间线</h3>'
   if(!records.length)box.insertAdjacentHTML('beforeend','<p>在地图上点选位置，记录第一段旅程。</p>')
   for(const record of records.slice().reverse()){
    const button=document.createElement('button')
    button.textContent=record.date+'　'+record.name
    button.onclick=()=>choose(record)
    box.append(button)
   }
   return
  }
  const items=mergedNews()
  const grouped=[]
  for(const city of [selected,...filteredCities().filter(c=>c!==selected)]){
   if(!city.org)continue
   const words=[city.name,city.english,...city.org.split('|')].map(s=>s.toLowerCase())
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
   '<h2>'+escapeText(item.name)+'</h2><small>'+escapeText(item.date||item.english||'地图选点')+' · '+coords(item)+'</small>'+
   '<p>'+escapeText(item.notes||item.org?.replaceAll('|',' · ')||'')+'</p>'+
   (item.id?'<button id="atEdit">编辑足迹</button> <button id="atDelete">删除</button>':'<button id="atVisit">我来过这里</button>')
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
  const img=box.querySelector('img')
  img.onload=()=>{img.hidden=false}
  if(item.photo){
   objectUrl=URL.createObjectURL(item.photo)
   img.alt='个人照片'
   img.src=objectUrl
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
  el('#atIndustry').hidden=personal
  el('#techMode').setAttribute('aria-pressed',!personal)
  el('#myMode').setAttribute('aria-pressed',personal)
  const distance=records.slice(1).reduce((sum,item,i)=>sum+km(records[i],item),0)
  el('#atStats').textContent=records.length+' 条足迹　'+records.filter(r=>r.photo).length+' 张照片　'+Math.round(distance).toLocaleString()+' 公里'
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
  preview(item.photo)
  editor.showModal()
 }
 el('#cancelPlace').onclick=()=>editor.close()
 el('#clearPhoto').onclick=()=>{
  photoIndex++
  fields.photo.value=''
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
   const result=await photograph(file)
   if(!alive()||index!==photoIndex)return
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
   lat:Number(fields.lat.value),lon:Number(fields.lon.value),date:fields.date.value,notes:fields.notes.value,photo}
  form.querySelector('.primary').disabled=true
  try{
   records=await journal('save',[item])
   if(!alive())return
   editor.close()
   personal=true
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
   choose(records.at(-1)||selected)
   message('已导入 '+(records.length-before)+' 条新足迹，重复项已跳过')
  }catch{message('导入失败，请检查星迹 ZIP 备份格式和大小')}
 }
 el('#addPlace').onclick=()=>edit({...selected,id:null,notes:'',photo:null,date:null})
 el('#techMode').onclick=()=>{personal=false;choose(filteredCities().find(c=>c.name===selected.name)||filteredCities()[0])}
 el('#myMode').onclick=()=>{personal=true;choose(records.at(-1)||selected)}
 el('#viewMode').onclick=toggleMap
 el('#here').onclick=()=>{
  if(!navigator.geolocation)return message('此设备无法定位，可点选地图。')
  navigator.geolocation.getCurrentPosition(position=>{
   if(alive())locate(position.coords.longitude,position.coords.latitude)
  },()=>message('未取得位置，可搜索城市或点选地图。'),{timeout:10000})
 }
 el('.atZoom').onclick=e=>{
  if(!e.target.closest('button'))return
  const plus=e.target.textContent==='＋'
  if(map)map.setZoom(map.getZoom()+(plus?1:-1))
  else earth.magnify(plus?1.35:1/1.35)
 }
 el('.atSearch').onsubmit=async e=>{
  e.preventDefault()
  const term=e.target.querySelector('input').value.trim()
  if(!term)return
  const index=++searchIndex
  const results=el('#atResults')
  results.textContent='正在搜索…'
  try{
   const found=await findPlaces(term)
   if(!alive()||index!==searchIndex)return
   results.replaceChildren()
   if(found.length===1)return choose(found[0])
   if(!found.length)results.textContent='未找到，请换个名称或在地图上点选。'
   for(const place of found){
    const button=document.createElement('button')
    button.textContent=place.name+' · '+place.english
    button.onclick=()=>choose(place)
    results.append(button)
   }
  }catch{if(index===searchIndex)results.textContent='在线检索暂不可用，可直接点选地图。'}
 }
 document.addEventListener('news-updated',related,{signal:eventScope.signal})
 refreshNews()
 try{records=await journal('read')}catch{message('本地存储不可用，请检查浏览器权限。')}
 if(!alive())return
 render()
 earth.ready.catch(()=>{if(alive()&&!map)toggleMap()})
}
