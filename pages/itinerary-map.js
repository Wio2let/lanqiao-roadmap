// 规划标记与底图、城市和地铁图层分别管理，避免缩放时丢失行程。
const pair=p=>[p.lat,p.lon]
function continuous(path){
 let last=path[0].lon
 return path.map(point=>{
  last=point.lon+360*Math.round((last-point.lon)/360)
  return [point.lat,last]
 })
}
export function itineraryMap(map){
 const group=L.layerGroup().addTo(map)
 let frame,moving
 function stop(){
  cancelAnimationFrame(frame)
  moving?.remove()
  moving=null
 }
 function clear(){
  stop()
  group.clearLayers()
 }
 function paint(points,legs,fit,range){
  clear()
  if(!points.length)return
  const positions=continuous(points)
  if(range){
   L.circle(positions[0],{radius:range*1000,color:'#097fd9',weight:2,dashArray:'5 6',fillOpacity:.11,interactive:false}).addTo(group)
  }
  const paths=legs.length?legs:[{path:points,color:'#52769c',dashed:true}]
  const extent=[...positions]
  for(const leg of paths){
   const path=continuous(leg.path)
   if(!path.length)continue
   const offset=360*Math.round((positions[leg.from||0][1]-path[0][1])/360)
   for(const coord of path)coord[1]+=offset
   extent.push(...path)
   for(const outline of [true,false]){
    L.polyline(path,{color:outline?'white':leg.color,weight:outline?8:4.5,opacity:.95,
     interactive:false,dashArray:leg.dashed?'8 7':null}).addTo(group)
   }
  }
  // 路径仍以原始索引引用点位，编号采用当前推荐的实际访问顺序。
  const sequence=legs[0]?.sequence||legs.map(leg=>leg.from)
  points.forEach((point,i)=>{
   const label=document.createElement('span')
   label.textContent=point.name
   const marker=document.createElement('span')
   const order=sequence.indexOf(i)
   marker.textContent=i===0?'起':i===points.length-1?'终':order>0?order:i
   const icon=L.divIcon({className:'tripPin '+(i===0?'first':i===points.length-1?'last':''),html:marker,iconSize:[30,30]})
   L.marker(positions[i],{icon,title:point.name,zIndexOffset:500}).bindTooltip(label,{direction:'top',offset:[0,-15]}).addTo(group)
  })
  if(fit){
   if(range)map.fitBounds(L.latLng(positions[0]).toBounds(range*2200),{padding:[20,24],animate:false})
   else if(points.length===1)map.setView(positions[0],12)
   else map.fitBounds(extent,{padding:[45,80],maxZoom:16,animate:false})
  }
 }
 function play(legs,done){
  stop()
  if(!legs.length)return
  const player=document.createElement('span')
  const icon=L.divIcon({className:'tripPlayhead',html:player,iconSize:[48,28]})
  moving=L.marker(pair(legs[0].path[0]),{icon,zIndexOffset:2000,interactive:false}).addTo(map)
  const start=performance.now()
  const paths=legs.map(leg=>continuous(leg.path))
  function tick(now){
   const t=(now-start)/3500
   const i=Math.floor(t)
   if(i>=legs.length){stop();done();return}
   const path=paths[i]
   const progress=(t-i)*(path.length-1)
   const index=Math.floor(progress)
   const a=path[index],b=path[index+1]||a
   const pos=a.map((value,j)=>value+(b[j]-value)*(progress-index))
   moving.setLatLng(pos)
   player.textContent=legs[i].name
   player.style.backgroundColor=legs[i].color
   if(!map.getBounds().pad(-.1).contains(pos))map.panTo(pos,{animate:false})
   frame=requestAnimationFrame(tick)
  }
  frame=requestAnimationFrame(tick)
 }
 function reachable(stops,add){
  for(const stop of stops){
   const label=document.createElement('span')
   label.textContent=stop.name+' · 约 '+stop.minutes+' 分钟 / ¥'+stop.fare
   L.circleMarker(pair(stop),{radius:5,color:'white',weight:1.5,fillColor:'#006e66',fillOpacity:.92,bubblingMouseEvents:false})
    .bindTooltip(label).on('click',()=>add(stop)).addTo(group)
  }
  if(stops.length)map.fitBounds(stops.map(pair),{padding:[36,60],maxZoom:14,animate:false})
 }
 return {paint,play,clear,stop,reachable}
}
