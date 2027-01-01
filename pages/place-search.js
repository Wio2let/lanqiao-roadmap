import {searchMetro} from './metro.js?v=34'
import {findPlaces} from './places.js'
import {loadCatalog,searchDirectory} from './catalog.js?v=3'
import {townLabel} from './explore.js?v=3'

const categories={
 restaurant:'餐厅',cafe:'咖啡馆',mall:'购物中心',hotel:'酒店',hospital:'医院',university:'大学',theme_park:'主题乐园',
 school:'学校',museum:'博物馆',attraction:'景点',park:'公园',station:'车站',airport:'机场',
 aerodrome:'机场',bus_stop:'公交站',supermarket:'超市',cinema:'电影院',library:'图书馆',
 city:'城市',town:'城镇',village:'村庄',suburb:'街区',residential:'住宅区',house:'地址',street:'道路'
}
const saved=new Map()
async function searchPOI(term,signal){
 const key=term.toLowerCase()
 if(saved.has(key))return saved.get(key)
 const url=new URL('https://photon.komoot.io/api/')
 url.searchParams.set('q',term)
 url.searchParams.set('limit','15')
 if(/^[a-z\s'-]+$/i.test(term))url.searchParams.set('lang','en')
 const response=await fetch(url,{signal:AbortSignal.any([signal,AbortSignal.timeout(8500)]),referrerPolicy:'no-referrer'})
 if(!response.ok)throw Error('地点服务暂不可用')
 const {features}=await response.json()
 const results=[]
 for(const feature of features){
  const p=feature.properties
  if(feature.geometry?.type!=='Point'||!p)continue
  const [lon,lat]=feature.geometry.coordinates
  if(!Number.isFinite(lon)||!Number.isFinite(lat)||Math.abs(lon)>180||Math.abs(lat)>90)continue
  const address=[p.street,p.housenumber].filter(Boolean).join(' ')
  const name=p.name||address
  if(!name)continue
  const details=[...new Set([p.country,p.state,p.city,p.district,address].filter(v=>v&&v!==name))]
  const kind=categories[p.osm_value]||categories[p.type]||'地点'
  const zoom={country:5,state:7,city:11,district:13,locality:14,street:16,house:18}[p.type]||16
  const type={R:'relation',W:'way',N:'node'}[p.osm_type]
  const url=type&&Number.isSafeInteger(p.osm_id)?'https://www.openstreetmap.org/'+type+'/'+p.osm_id:null
  results.push({name,lat,lon,english:details.join(' · '),kind,zoom,url})
 }
 if(saved.size>=40)saved.delete(saved.keys().next().value)
 saved.set(key,results)
 return results
}

// 同名地点优先提供可核对的地标条目，门牌地址只送往地理检索服务。
async function landmark(term,signal){
 if(term.length<2||term.length>50||/[\d/，,]/.test(term))return null
 const lang=/[\u3400-\u9fff]/.test(term)?'zh':'en'
 const title=encodeURIComponent(term)
 const host='https://'+lang+'.wikipedia.org'
 const response=await fetch(host+'/api/rest_v1/page/summary/'+title,{
  signal:AbortSignal.any([signal,AbortSignal.timeout(4200)]),referrerPolicy:'no-referrer'
 })
 if(!response.ok)return null
 const data=await response.json()
 const {lat,lon}=data.coordinates||{}
 if(data.type!=='standard'||!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)return null
 return {name:lang==='zh'?term:data.title,english:data.description||'维基百科',lat,lon,
  kind:'地理条目',provider:'维基百科',zoom:15,url:host+'/wiki/'+title}
}
function coordinate(text){
 const pair=text.match(/^(-?\d{1,3}(?:\.\d+)?)[,，\s]+\s*(-?\d{1,3}(?:\.\d+)?)$/)
 if(!pair)return
 let lat=Number(pair[1]),lon=Number(pair[2])
 if(Math.abs(lat)>90)[lat,lon]=[lon,lat]
 if(Math.abs(lat)<=90&&Math.abs(lon)<=180)return {name:'选定位置',lat,lon,kind:'坐标',zoom:17}
}
function unique(points){
 const used=new Set()
 return points.filter(p=>{
  const key=p.entry?.key||[p.name,p.lat.toFixed(4),p.lon.toFixed(4)].join('/')
  if(used.has(key))return false
  used.add(key)
  return true
 })
}

export function placeSearch(form,box,open,signal){
 const input=form.querySelector('input')
 const mode=form.querySelector('select')
 let current
 function cancel(){
  current?.abort()
  box.replaceChildren()
 }
 function append(title,points){
  if(!points.length)return
  const heading=document.createElement('small')
  heading.textContent=title+' · '+points.length
  box.append(heading)
  for(const place of points){
   const button=document.createElement('button')
   const detail=document.createElement('small')
   const name=document.createElement('strong')
   name.textContent=place.name
   detail.textContent=place.routes?place.routes.map(r=>r.name).join(' · '):[place.kind,townLabel(place).slice(place.name.length).replace(/^ · /,'')].filter(Boolean).join(' · ')
   button.append(name,detail)
   button.onclick=()=>{cancel();open(place)}
   box.append(button)
  }
 }
 input.oninput=cancel
 mode.onchange=cancel
 signal.addEventListener('abort',cancel)
 form.onsubmit=async e=>{
  e.preventDefault()
  cancel()
  const text=input.value.trim()
  if(!text)return
  const point=coordinate(text)
  if(point)return open(point)
  const request=current=new AbortController()
  const scope=mode.value
  const want=kind=>scope==='all'||scope===kind
  box.textContent='正在搜索…'
  const local=want('company')?loadCatalog().then(()=>searchDirectory(text)).catch(()=>[]):Promise.resolve([])
  const failures=[]
  const metro=want('metro')?searchMetro(text).catch(()=>{failures.push('地铁');return []}):Promise.resolve([])
  const entries=await local
  if(request.signal.aborted)return
  const first=entries[0]
  const exact=[first?.name,first?.english,...(first?.entry?.profile?.names||[])].some(v=>v?.toLowerCase()===text.toLowerCase())
  const instant=entries.length===1&&(scope==='company'||exact&&(!first.entry||first.entry.profile))
  if(instant)return open(entries[0])
  const stations=await metro
  if(request.signal.aborted)return
  const places=[]
  function render(waiting){
   if(request.signal.aborted)return
   box.replaceChildren()
   const showStationsFirst=scope==='metro'||/地铁|站$|号线|station$/i.test(text)
   if(showStationsFirst)append('地铁',stations)
   append('地点与地址',unique(places))
   if(!showStationsFirst)append('地铁',stations)
   append('城市与机构',entries)
   if(waiting)box.append('正在查询在线地点…')
   else if(!box.childElementCount)box.textContent=failures.length?'在线搜索暂不可用，请换个名称或在地图上点选。':'没有匹配结果，试试城市名加地标或街道。'
  }
  const online=want('place')&&!(stations.length&&/地铁站$|号线$/.test(text))
  render(online)
  if(!online)return
  const [poi,article]=await Promise.allSettled([searchPOI(text,request.signal),landmark(text,request.signal)])
  if(poi.status==='fulfilled')places.push(...poi.value)
  else failures.push('Photon')
  if(article.status==='fulfilled'&&article.value){
   const target=article.value
   const nearby=places.findIndex(place=>Math.hypot(place.lon-target.lon,place.lat-target.lat)<.004)
   if(nearby<0)places.unshift(target)
   else if(nearby>0)places.unshift(...places.splice(nearby,1))
  }
  if(request.signal.aborted)return
  if(!places.length){
   try{places.push(...(await findPlaces(text)).map(p=>({...p,kind:'地名',zoom:11})))}
   catch{failures.push('GeoNames')}
  }
  render(false)
 }
 return cancel
}
