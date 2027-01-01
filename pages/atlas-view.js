import {makeEarth} from './earth.js?v=2'
import {transitLayer} from './metro.js?v=34'
import {itineraryMap} from './itinerary-map.js'
import '../runtime/atlas/leaflet.js'

const latlng=point=>[point.lat,point.lon]
const toPoint=pos=>({lon:pos.wrap().lng,lat:pos.lat})
export function createView(el,choose,locate,message,signal){
 const canvas=el('canvas'),street=el('#street'),sky=el('.atSky')
 let map,layer,tiles,wait,transition,visible=false,crossing=false,mouse,theme='真实地球',returnZoom=2.8
 let points=[],route=[],chosen,heat=new Map(),links=[]
 let updateTransit,showMetro=false
 let planning=false,journey,tap
 const earth=makeEarth(canvas,choose,locate,enter)
 const control=el('#viewMode')
 function setMode(flat){
  visible=flat
  control.textContent=flat?'三维地球':'二维地图'
  el('#atClock').hidden=flat
  el('#metroStatus').hidden=!flat||!showMetro
  sky.classList.toggle('flat',flat)
 }
 function drawMap(){
  if(!map||!visible)return
  // 只绘制当前视野附近的点，分组数字表示地理位置数。
  layer.clearLayers()
  if(planning)return
  let previous
  let line
  for(const point of route){
   if(!previous||point.start)line=null
   else if(!line||point.color!==previous.color){
    line=L.polyline([latlng(previous),latlng(point)],{color:point.color||'#bc6507',dashArray:point.trackPoint?null:'6 5',interactive:false}).addTo(layer)
   }else  line.addLatLng(latlng(point))
   previous=point
  }
  for(const edge of links)L.polyline(edge.map(latlng),{color:'#0067ac',weight:3,interactive:false}).addTo(layer)
  const bounds=map.getBounds().pad(.06)
  const buckets=new Map()
  const network=points.length>1&&points.every(p=>p.entry)
  const detail=map.getZoom()>=9
  const dense=points.length>1200
  for(const p of points){
   if(!bounds.contains(latlng(p))||dense&&!detail&&p.entry&&p!==chosen)continue
   if(showMetro&&p!==chosen&&!p.id&&!network)continue
   if(p===chosen&&(p.zoom||p.picked)){
    const label=document.createElement('span')
    label.textContent=p.name
    L.marker(latlng(p),{icon:L.divIcon({className:'atDropPin',iconSize:[26,32],iconAnchor:[13,32]})})
     .bindTooltip(label,{permanent:true,direction:'top',offset:[0,-32],className:'atOffice'}).addTo(layer)
    continue
   }
   const pixel=map.latLngToContainerPoint(latlng(p))
   const size=detail?38:48
   const i=Math.floor(pixel.x/size),j=Math.floor(pixel.y/size)
   let key=i+':'+j
   if(network)key=p.entry.city.geo
   else if(p===chosen)key='active'
   else {
    nearby: for(let x=i-1;x<=i+1;x++)for(let y=j-1;y<=j+1;y++){
     const candidate=buckets.get(x+':'+y)
     if(candidate&&(x===i&&y===j||pixel.distanceTo(candidate.origin)<size)){
      key=x+':'+y
      break nearby
     }
    }
   }
   if(!buckets.has(key)){
    const group=[]
    group.origin=pixel
    buckets.set(key,group)
   }
   buckets.get(key).push(p)
  }
  for(const group of buckets.values()){
   const first=group.includes(chosen)?chosen:group[0]
   const count=group.length
   const title=document.createElement('span')
   title.textContent=first.name+(group.length>1?' 等 '+group.length+' 个地点':'')
   const pos=latlng(first)
   if(heat.has(first))L.circleMarker(pos,{radius:20+Math.log1p(heat.get(first))*6,stroke:false,fillColor:'#ff4816',fillOpacity:.4,interactive:false}).addTo(layer)
   const marker=L.circleMarker(pos,{radius:group.length>1?16:first===chosen?10:7,
    color:'#fff',weight:2,fillColor:first.id?'#bd6400':first.entry?'#006d5b':'#075ccb',
    fillOpacity:.94,bubblingMouseEvents:false})
   if(network){
    title.textContent=first.entry.city.name+(count>1?' · '+count:'')
    marker.bindTooltip(title,{permanent:first===chosen||detail,direction:'left',className:'atOffice'})
   }else if(group.length>1)marker.bindTooltip(String(count),{permanent:true,direction:'center',className:'atCount'})
   else marker.bindTooltip(title)
   marker.on('click',()=>{
    if(network)choose(group[(group.indexOf(first)+1)%count])
    else if(group.length>1&&map.getZoom()<18){
     map.setView(pos,Math.min(18,map.getZoom()+2))
    }else choose(first)
   }).addTo(layer)
  }
 }
 function baseLayer(){
  if(tiles)tiles.remove()
  const satellite=theme==='卫星'
  tiles=L.tileLayer(satellite?'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}':'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
   {maxZoom:19,attribution:satellite?'Tiles © Esri · Maxar · Earthstar Geographics':'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'})
  tiles.once('tileerror',()=>{if(visible)message('部分在线图块暂不可用，可切回三维地球。')})
  tiles.addTo(map)
 }
 function enter(point,x,y,dive=true,level=9){
  if(visible||signal.aborted)return
  clearTimeout(transition)
  earth.stop()
  street.hidden=false
  canvas.hidden=false
  if(planning)street.classList.add('shown')
  if(!map){
   map=L.map(street,{zoomControl:false,worldCopyJump:true,scrollWheelZoom:false,minZoom:0,maxZoom:19,zoomSnap:.25,zoomAnimation:false})
   layer=L.layerGroup().addTo(map)
   updateTransit=transitLayer(map,choose,el('#metroStatus'))
   journey=itineraryMap(map)
   map.on('click',e=>{
    const position=e.latlng.wrap()
    if(!planning)return locate(position.lng,position.lat)
    clearTimeout(tap)
    tap=setTimeout(()=>locate(position.lng,position.lat),270)
   })
   map.on('dblclick',()=>clearTimeout(tap))
   map.on('moveend',drawMap)
   map.on('zoomend',()=>{
    if(!planning&&!crossing&&visible&&map.getZoom()<=returnZoom)leave(mouse)
   })
  }
  crossing=true
  returnZoom=2.8
  setMode(true)
  map.invalidateSize({pan:false})
  const size=map.getSize()
  const anchor=dive?size.divideBy(2):L.point(x,y)
  const z=dive?Math.max(4,level):Math.max(3.25,Math.log2(Math.min(size.x,size.y)*.424*2.7*2*Math.PI*Math.cos(point.lat*Math.PI/180)/256))
  const zoom=Math.round(z*4)/4
  const projected=map.project(latlng(point),zoom).subtract(anchor).add(size.divideBy(2))
  map.setView(map.unproject(projected,zoom),zoom,{animate:false})
  if(!tiles)baseLayer()
  updateTransit(showMetro,chosen)
  drawMap()
  crossing=false
  mouse=anchor
  const started=performance.now()
  let revealed=false
  const reveal=()=>{
   if(!visible||signal.aborted||revealed)return
   if(!street.querySelector('.leaflet-tile-loaded')&&tiles.isLoading()&&performance.now()-started<4500){
    wait=setTimeout(reveal,450)
    return
   }
   revealed=true
   clearTimeout(wait)
   street.classList.add('shown')
   transition=setTimeout(()=>{if(visible)canvas.hidden=true},420)
  }
  if(!tiles.isLoading())reveal()
  else{
   tiles.once('load',reveal)
   wait=setTimeout(reveal,2400)
  }
 }
 function leave(pixel){
  if(!map||!visible)return
  clearTimeout(wait)
  clearTimeout(transition)
  setMode(false)
  map.stop()
  tiles.off('load')
  const pos=pixel||map.getSize().divideBy(2)
  const point=toPoint(map.containerPointToLatLng(pos))
  canvas.hidden=false
  earth.resume(point,pos.x,pos.y,pixel?2.15:1)
  street.classList.remove('shown')
  transition=setTimeout(()=>{if(!visible)street.hidden=true},420)
 }
 function zoom(factor,anchor){
  if(!visible)return earth.magnify(factor)
  mouse=anchor||map.getSize().divideBy(2)
  const next=map.getZoom()+Math.log2(factor)*1.6
  if(!planning&&next<=returnZoom)leave(mouse)
  else map.setZoomAround(mouse,Math.min(19,next),{animate:false})
 }
 street.addEventListener('wheel',event=>{
  event.preventDefault()
  if(!visible)return
  const amount=event.deltaY*(event.deltaMode===1?18:event.deltaMode===2?360:1)
  zoom(2**Math.max(-1,Math.min(1,-amount/260)),map.mouseEventToContainerPoint(event))
 },{signal,passive:false})
 street.addEventListener('touchstart',event=>{
  if(event.touches.length!==2||!map)return
  const [a,b]=event.touches
  mouse=map.mouseEventToContainerPoint(a).add(map.mouseEventToContainerPoint(b)).divideBy(2)
 },{signal,passive:true})
 control.onclick=()=>visible?leave():enter(chosen)
 el('.atZoom').onclick=e=>{
  const button=e.target.closest('[data-zoom]')
  if(button)zoom(button.dataset.zoom==='in'?1.55:1/1.55)
 }
 signal.addEventListener('abort',()=>{
  clearTimeout(wait)
  clearTimeout(transition)
  clearTimeout(tap)
  journey?.clear()
  earth.destroy()
  map?.remove()
 })
 earth.ready.catch(()=>{if(!signal.aborted)enter(chosen)})
 return {
  planning(enabled){
   planning=enabled
   clearTimeout(tap)
   control.hidden=enabled
   journey?.clear()
   if(enabled&&!visible)enter(chosen,null,null,true,11)
   map?.invalidateSize({pan:false})
   drawMap()
  },
  paintTrip(points,legs,fit,range){journey?.paint(points,legs,fit,range)},
  reachable(stops,add){journey?.reachable(stops,add)},
  playTrip(legs,done){journey?.play(legs,done)},
  stopTrip(){journey?.stop()},
  focus(point){
   if(visible)map.flyTo(latlng(point),Math.max(map.getZoom(),point.entry?.qid?15:8),{animate:!quietGlass(),duration:.6})
   else earth.focus(point)
  },
  set(all,path,active,hot,edges){
   points=all
   route=path
   chosen=active
   heat=hot
   links=edges
   const globe=all.length>1200?all.filter(p=>!p.entry||p===active):all
  const featured=active.name==='暂无匹配'?[]:[active]
   earth.set([...new Set([...featured,...hot.keys(),...globe.slice(0,300)])],path,active,hot,edges)
   if(visible&&showMetro)updateTransit(true,chosen)
   drawMap()
  },
  metro(enabled,navigate){
   showMetro=enabled
   if(enabled&&navigate&&!visible){
    enter(chosen,null,null,true,chosen.zoom||11)
    return
   }
   if(!visible)return
   if(enabled&&navigate&&map.getZoom()<9)map.setView(map.getCenter(),11)
   updateTransit(enabled,chosen)
   drawMap()
  },
  style(mode,clouds,spin){
   const changed=(theme==='卫星')!==(mode==='卫星')
   theme=mode
   earth.style(mode,clouds,spin)
   sky.dataset.theme=mode
   if(map&&changed)baseLayer()
  },
  network(point){
   if(!visible)enter(point,null,null,true,4)
   if(!map)return
   crossing=true
   map.stop()
   map.fitBounds(points.map(latlng),{padding:[36,60],maxZoom:9,animate:false})
   returnZoom=Math.min(2.8,map.getZoom()-.15)
   crossing=false
   drawMap()
  },
  dive(point){
   returnZoom=2.8
   const level=point.zoom||(point.entry?.qid?16:10)
   if(visible)map.setView(latlng(point),level)
   else enter(point,null,null,true,level)
  },
  back(){if(planning)return; if(visible)leave();else earth.resume(chosen,null,null,1)}
 }
}
