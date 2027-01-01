import '../runtime/atlas/fflate.js'

// 同一份 OSM 快照供地图与站名检索共用；只在打开图层时读取轨道几何。
const cache=new Map()
export async function loadPart(part){
 if(!cache.has(part)){
  const task=fetch('data/metro-'+part+'.gz?v=20261231').then(async response=>{
   if(!response.ok)throw Error('地铁数据不可用')
   const bytes=new Uint8Array(await response.arrayBuffer())
   return JSON.parse(new TextDecoder().decode(bytes[0]===31?fflate.gunzipSync(bytes):bytes))
  }).catch(error=>{
   cache.delete(part)
   throw error
  })
  cache.set(part,task)
 }
 return cache.get(part)
}

const palette=['#007b78','#bd3069','#3965ba','#ca6310','#6650b0','#158132']
export function color(line){
 return line[2]?'#'+line[2]:palette[line[5]%palette.length]
}
export function lineName(line){
 const [network,ref,,name]=line
 if(!network)return name||ref
 if(!ref)return network
 return network+' '+(/^\d+$/.test(ref)&&/地铁|轨道交通/.test(network)?ref+'号线':ref)
}
const compact=text=>text.toLowerCase().normalize('NFKC').replace(/[\s'’·\-]/g,'')
export function stationPoint(row,lines){
 const [x,y,name,alias,ids]=row
 const routes=ids.map(i=>lines[i])
 const networks=[...new Set(routes.map(line=>line[0]).filter(Boolean))]
 return {name,lat:y/1e5,lon:x/1e5,kind:'地铁站',zoom:15,english:networks.join(' / ')||alias,
  routes:routes.map(line=>({name:lineName(line),color:color(line),id:line[5]}))}
}

export async function searchMetro(text){
 const {stations,lines}=await loadPart('stations')
 const query=compact(text).replace(/地铁站$|站$|station$/,'')
 if(!query)return []
 const matches=[]
 for(const row of stations){
  const primary=compact(row[2])
  const alternative=compact(row[3])
  let score=primary===query||alternative===query?0:primary.includes(query)||alternative.includes(query)?2:-1
  if(score<0){
   for(const id of row[4]){
    const [network,ref,,,en]=lines[id]
    const city=compact(network).replace(/地铁|轨道交通|metro|subway/g,'')
    if((city&&query===city+primary)||(en&&query===compact(en).replace(/metro|subway/g,'')+alternative)){
     score=1
     break
    }
    if(ref&&compact(lineName(lines[id])).includes(query)){score=3;break}
   }
  }
  if(score>=0)matches.push({row,score})
 }
 return matches.sort((a,b)=>a.score-b.score).slice(0,45).map(m=>stationPoint(m.row,lines))
}

async function trackIndex(){
 const {segments,date}=await loadPart('tracks')
 const tracks=segments.map(values=>{
  const [line,startX,startY]=values
  let x=startX,y=startY,left=x,right=x,top=y,bottom=y
  const path=[[y/1e5,x/1e5]]
  for(let i=3;i<values.length;i+=2){
   x+=values[i]
   y+=values[i+1]
   left=Math.min(left,x)
   right=Math.max(right,x)
   top=Math.max(top,y)
   bottom=Math.min(bottom,y)
   path.push([y/1e5,x/1e5])
  }
  return {line,path,left,right,top,bottom}
 })
 return {tracks,date}
}
let indexed
function shortLine(line){
 const ref=line[1]||line[3].split(/[：:→]/)[0]
 return /^\d+$/.test(ref)&&/地铁|轨道交通/.test(line[0])?ref+'号线':ref.slice(0,26)
}

// 在线路可见部分间隔放置编号，先给每条线路留一个位置。
function badges(map,group,visible,lines,highlight,focused){
 const size=map.getSize(),reserved=[],options=[]
 for(const [id,paths] of visible){
  if(focused!==null&&focused!==id)continue
  const text=shortLine(lines[id])
  if(!text)continue
  const seats=[]
  for(const path of paths){
   for(let i=1;i<path.length;i++){
    const a=map.latLngToContainerPoint(path[i-1]),b=map.latLngToContainerPoint(path[i])
    const count=Math.max(1,Math.ceil(a.distanceTo(b)/85))
    for(let j=0;j<count;j++){
     const pos=a.add(b.subtract(a).multiplyBy((j+.5)/count))
     if(pos.x<34||pos.y<70||pos.x>size.x-44||pos.y>size.y-42)continue
     if(!seats.length||seats.at(-1).distanceTo(pos)>65)seats.push(pos)
    }
   }
  }
  if(seats.length)options.push({id,text,seats})
 }
 for(let pass=0;pass<5;pass++)for(const {id,text,seats} of options){
  const width=Math.min(152,20+text.length*11)
  const pos=seats.find(p=>reserved.every(q=>q.id===id?p.distanceTo(q.pos)>225:
   Math.abs(p.x-q.pos.x)>(width+q.width)/2+6||Math.abs(p.y-q.pos.y)>32))
  if(!pos)continue
  reserved.push({pos,id,width})
  const badge=document.createElement('span')
  badge.textContent=text
  const hex=color(lines[id])
  badge.style.background=hex
  const [red,green,blue]=hex.slice(1).match(/../g).map(v=>parseInt(v,16))
  badge.style.color=red*.299+green*.587+blue*.114>155?'#0b1930':'#fff'
  L.marker(map.containerPointToLatLng(pos),{
   icon:L.divIcon({html:badge,className:'lineBadge',iconSize:[width,24]}),
   title:lineName(lines[id]),zIndexOffset:200,riseOnHover:true
  }).on('click',()=>highlight(id)).addTo(group)
 }
 return reserved
}

export function transitLayer(map,choose,status){
 const pane=map.createPane('atlasTransit')
 pane.style.zIndex='430'
 const renderer=L.canvas({pane:'atlasTransit',padding:.1})
 const group=L.layerGroup()
 let enabled=false,data,active,focused=null
 const detail=document.createElement('div')
 detail.className='lineInfo'
 detail.hidden=true
 status.after(detail)
 function highlight(id){
  focused=focused===id?null:id
  detail.hidden=focused===null
  detail.replaceChildren()
  if(focused!==null){
   const title=document.createElement('strong')
   title.textContent=lineName(data.lines[id])
   const clear=document.createElement('button')
   clear.textContent='显示全部'
   clear.onclick=()=>highlight(id)
   detail.append(title,clear)
   const patterns=data.patterns.filter(p=>p[0]===id).sort((a,b)=>b.length-a.length)
   const list=document.createElement('p')
   if(patterns.length){
    const direction=document.createElement('select')
    direction.setAttribute('aria-label','线路方向')
    patterns.forEach((path,i)=>direction.add(new Option(data.stations[path[1]][2]+' → '+data.stations[path.at(-1)][2],i)))
    direction.onchange=()=>list.textContent=patterns[direction.value].slice(1).map(s=>data.stations[s][2]).join(' → ')
    direction.onchange()
    detail.append(direction)
   }else list.textContent='未收录有序停站信息'
   detail.append(list)
  }
  draw()
 }
 function draw(){
  group.clearLayers()
  if(!enabled||!data)return
  const z=map.getZoom()
  if(z<9){
   status.textContent='放大至城市查看地铁'
   return
  }
  const {stations,lines,tracks}=data
  const bounds=map.getBounds().pad(.12)
  const south=bounds.getSouth()*1e5,north=bounds.getNorth()*1e5
  const west=bounds.getWest()*1e5,east=bounds.getEast()*1e5
  const visible=new Map()
  for(const part of tracks){
   if(part.left>east||part.right<west||part.bottom>north||part.top<south)continue
   if(!visible.has(part.line))visible.set(part.line,[])
   visible.get(part.line).push(part.path)
  }
  const weight=z<11?2.6:z<14?4:5
  for(const outline of [true,false]){
   for(const [id,paths] of visible){
    const line=lines[id]
    const rail=L.polyline(paths,{renderer,pane:'atlasTransit',color:outline?'#fff':color(line),
     weight:(outline?weight+2:weight)+(focused===id?2:0),opacity:focused!==null&&focused!==id ? .15 : (outline ? .87 : .96),interactive:!outline,bubblingMouseEvents:false})
    if(!outline){
     const label=document.createElement('span')
     label.textContent=lineName(line)
     rail.bindTooltip(label,{sticky:true})
     rail.on('click',()=>highlight(id))
    }
    rail.addTo(group)
   }
  }
  const names=new Set([...visible.keys()].map(i=>lineName(lines[i])))
  status.textContent=names.size?'地铁 · '+names.size+' 条线路':'此区域暂无收录线路'
  const labels=badges(map,group,visible,lines,highlight,focused).map(b=>({...b.pos,width:b.width}))
  if(z<11)return
  for(const row of stations){
   const [x,y,name,,ids]=row
   if(x<west||x>east||y<south||y>north)continue
   if(focused!==null&&!ids.includes(focused))continue
   const interchange=ids.length>1
   if(z<12&&!interchange)continue
   const point=stationPoint(row,lines)
   const selected=active?.routes&&active.lat===point.lat&&active.lon===point.lon
   const marker=L.circleMarker([point.lat,point.lon],{
    renderer,pane:'atlasTransit',radius:selected?8:interchange?5:3.6,weight:selected?3:1.8,
    color:interchange?'#152847':color(lines[ids[0]]),fillColor:selected?'#ffe895':'#fff',
    fillOpacity:1,bubblingMouseEvents:false
   })
   const label=document.createElement('span')
   label.textContent=name
   const pos=map.latLngToContainerPoint(marker.getLatLng())
   const width=Math.min(175,name.length*12+16)
   const permanent=!selected&&z>=13&&!labels.some(p=>Math.abs(pos.y-p.y)<26&&Math.abs(pos.x-p.x)<(p.width+width)/2)
   if(permanent)labels.push({x:pos.x,y:pos.y,width})
   marker.bindTooltip(label,{direction:'top',offset:[0,-4],permanent,className:'railLabel'})
   marker.on('click',()=>choose(point))
   marker.addTo(group)
  }
 }
 map.on('moveend',draw)
 return async function update(show,point){
  active=point
  enabled=show
  status.hidden=!enabled
  if(!enabled){
   focused=null
   detail.hidden=true
   group.clearLayers()
   group.remove()
   renderer.remove()
   return
  }
  if(!data){
   status.textContent='正在加载地铁线路…'
   try{
    indexed??=trackIndex().catch(error=>{indexed=null;throw error})
    const [index,network]=await Promise.all([indexed,loadPart('stations')])
    if(index.date!==network.date)throw Error('快照版本不一致')
    data={...index,...network}
   }catch{
    status.textContent='地铁数据加载失败，请重新开启'
    return
   }
  }
  if(!enabled||!status.isConnected)return
  group.addTo(map)
  draw()
 }
}
