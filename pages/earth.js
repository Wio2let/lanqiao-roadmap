// 正射投影：屏幕坐标反算经纬度，按太阳方向混合昼夜纹理。
const rad=Math.PI/180
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
const wrap=v=>((v+540)%360+360)%360-180

async function texture(name){
 const image=new Image()
 image.src=name==='clouds'?'assets/atlas-clouds.png':'assets/earth-'+name+'.jpg'
 await image.decode()
 const canvas=document.createElement('canvas')
 canvas.width=name==='clouds'?1024:4096
 canvas.height=canvas.width/2
 const ctx=canvas.getContext('2d')
 ctx.drawImage(image,0,0,canvas.width,canvas.height)
 return ctx.getImageData(0,0,canvas.width,canvas.height).data
}

export function makeEarth(canvas,select,locate,enter){
 const ctx=canvas.getContext('2d')
 const surface=document.createElement('canvas')
 const paint=surface.getContext('2d')
 const events=new AbortController()
 const listen=(type,fn)=>canvas.addEventListener(type,fn,{signal:events.signal})
 let day,night,frame,timer,drag,zoom=1,longitude=104,latitude=27
 let outlines,clouds,spin=false,theme='真实地球',cloudy=true,heat=new Map(),edges=[]
 let markers=[],trail=[],hits=[],active,dirty=true
 let width,height,radius,centerX,centerY
 const random=seed=>Math.abs(Math.sin(seed*49.278)*4358.35)%1
 const stars=Array.from({length:620},(_,i)=>[random(i),random(i+1200),random(i+2400)])
 const ready=Promise.all([texture('day'),texture('night'),texture('clouds').catch(()=>null)]).then(textures=>{
  if(events.signal.aborted)return
  ;[day,night,clouds]=textures
  draw()
 })
 function project(lon,lat){
  const angle=(lon-longitude)*rad
  const x=Math.cos(lat*rad)*Math.sin(angle)
  const y=Math.sin(lat*rad)
  const z=Math.cos(lat*rad)*Math.cos(angle)
  return [centerX+x*radius,centerY-(y*Math.cos(latitude*rad)-z*Math.sin(latitude*rad))*radius,
   y*Math.sin(latitude*rad)+z*Math.cos(latitude*rad)]
 }
 function renderSurface(moving){
  const scale=Math.min(moving ? .54 : Math.min(devicePixelRatio,1.7),(moving?500:1400)/Math.max(width,height))
  const w=surface.width=Math.ceil(width*scale)
  const h=surface.height=Math.ceil(height*scale)
  const pixels=paint.createImageData(w,h)
  const out=pixels.data
  const tilt=latitude*rad,cos=Math.cos(tilt),sin=Math.sin(tilt)
  const now=new Date()
  const drift=(+now/3600000/72)%1
  const yearDay=(+now-Date.UTC(now.getUTCFullYear(),0,0))/86400000
  const declination=-23.44*rad*Math.cos((yearDay+10)*2*Math.PI/365.25)
  const hour=(180-(now.getUTCHours()+now.getUTCMinutes()/60)*15-longitude)*rad
  const sx=Math.cos(declination)*Math.sin(hour),sy=Math.sin(declination),sz=Math.cos(declination)*Math.cos(hour)
  for(let j=0;j<h;j++){
   const y=(centerY-j/scale)/radius
   if(Math.abs(y)>1)continue
   for(let i=0;i<w;i++){
    const x=(i/scale-centerX)/radius
    if(x*x+y*y>1)continue
    const z=Math.sqrt(1-x*x-y*y)
    const north=y*cos+z*sin,front=z*cos-y*sin
    const u=(Math.atan2(x,front)/(2*Math.PI)+longitude/360+1.5)%1
    const v=.5-Math.asin(clamp(north,-1,1))/Math.PI
    const src=(Math.min(2047,Math.floor(v*2048))*4096+Math.floor(u*4096))*4
    const light=x*sx+north*sy+front*sz
    const sun=theme==='夜景'?0:theme==='卫星'?1:clamp(.5+light*4,0,1)
    const daylight=theme==='卫星'?1:.19+sun*(.59+.4*Math.max(light,0))
    const lights=(1-sun)*1.25
    const rim=(1-z)**3
    const index=4*(j*w+i)
    out[index]=day[src]*daylight+night[src]*lights+rim*55
    out[index+1]=day[src+1]*daylight+night[src+1]*lights+rim*168+5
    out[index+2]=day[src+2]*daylight+night[src+2]*lights+rim*250+14
    if(theme==='数字地球'){
     const grid=(u*24%1<.005||v*12%1<.006)?44:0
     const land=day[src+1]*.8
     out[index]=land*.25+grid
     out[index+1]=land+18+grid+rim*130
     out[index+2]=land+55+grid+rim*175
    }else if(clouds&&cloudy&&theme==='真实地球'){
     const p=(Math.floor((u+1-drift)%1*1024)+Math.min(511,Math.floor(v*512))*1024)*4
     const alpha=clouds[p]*clouds[p+3]/65025*.52
     for(let k=0;k<3;k++)out[index+k]+=alpha*(55+200*sun-out[index+k])
    }
    out[index+3]=255
   }
  }
  paint.putImageData(pixels,0,0)
  dirty=moving
 }
 function draw(moving=false){
  if(!canvas.clientWidth||!day||events.signal.aborted)return
  width=canvas.clientWidth
  height=canvas.clientHeight
  const ratio=Math.min(devicePixelRatio,2)
  canvas.width=width*ratio
  canvas.height=height*ratio
  ctx.scale(ratio,ratio)
  centerX=width/2
  centerY=height/2
  radius=Math.min(width,height)*.424*zoom
  const halo=ctx.createRadialGradient(centerX,centerY,0,centerX,centerY,radius*1.55)
  halo.addColorStop(0,'#243d7c')
  halo.addColorStop(.60,'#23518d')
  halo.addColorStop(.642,'#6ccaff')
  halo.addColorStop(.66,'#21477a')
  halo.addColorStop(.76,'#0b1e40')
  halo.addColorStop(1,'#050c1d')
  ctx.fillStyle=halo
  ctx.fillRect(0,0,width,height)
  for(const [x,y,size] of stars){
   ctx.fillStyle='rgba(218,235,255,'+(.12+.75*size)+')'
   ctx.fillRect(x*width,y*height,size*1.55,size*1.55)
  }
  if(dirty)renderSurface(moving)
  ctx.drawImage(surface,0,0,width,height)
  for(const [a,b] of edges){
   const [x,y,z]=project(a.lon,a.lat)
   const [u,v,w]=project(b.lon,b.lat)
   if(z<0||w<0)continue
   ctx.beginPath()
   ctx.moveTo(x,y)
   ctx.quadraticCurveTo((x+u)/2,(y+v)/2-Math.hypot(x-u,y-v)*.26,u,v)
   ctx.strokeStyle='#ffdb89'
   ctx.lineWidth=2
   ctx.stroke()
  }
  for(const [point,count] of heat){
   const [x,y,z]=project(point.lon,point.lat)
   if(z<0)continue
   const size=26+12*Math.log1p(count)
   const glow=ctx.createRadialGradient(x,y,0,x,y,size)
   glow.addColorStop(0,'#ffea65eb')
   glow.addColorStop(.38,'#ff5722b8')
   glow.addColorStop(1,'#ff432000')
   ctx.fillStyle=glow
   ctx.fillRect(x-size,y-size,size*2,size*2)
  }
  if(outlines&&theme==='行政地图'){
   ctx.lineWidth=.85
   ctx.strokeStyle='#eefbffd9'
   ctx.beginPath()
   for(const border of outlines){
    let previous=false
    for(const [lon,lat] of border){
     const [x,y,z]=project(lon,lat)
     if(z>0){
      if(previous)ctx.lineTo(x,y)
      else ctx.moveTo(x,y)
     }
     previous=z>0
    }
   }
   ctx.stroke()
  }
  ctx.lineWidth=2
  ctx.strokeStyle='#ffcf85'
  ctx.setLineDash([5,4])
  for(let i=1;i<trail.length;i++){
   const a=trail[i-1],b=trail[i]
   ctx.beginPath()
   let visible=false
   if(b.start)continue
   const steps=b.trackPoint?1:60
   ctx.strokeStyle=b.color||'#ffcf85'
   for(let j=0;j<=steps;j++){
    const t=j/steps
    const [x,y,z]=project(a.lon+wrap(b.lon-a.lon)*t,a.lat+(b.lat-a.lat)*t)
    if(z>0){
     if(visible)ctx.lineTo(x,y)
     else ctx.moveTo(x,y)
    }
    visible=z>0
   }
   ctx.stroke()
  }
  ctx.setLineDash([])
  hits=[]
  ctx.font='600 13px system-ui'
  ctx.textBaseline='middle'
  const boxes=[]
  const labels=[]
  for(const item of [...markers].sort((a,b)=>Number(b===active)-Number(a===active))){
   const [x,y,z]=project(item.lon,item.lat)
   if(z<=0||x<0||y<0||x>width||y>height)continue
   const color=item.id?'#ffcf85':heat.has(item)?'#ffcb7f':'#65f3ef'
   if(item!==active&&hits.some(hit=>Math.hypot(hit.x-x,hit.y-y)<(width<600?19:15)))continue
   hits.push({x,y,item})
   ctx.shadowBlur=12
   ctx.shadowColor=color
   ctx.fillStyle=color
   ctx.beginPath()
   ctx.arc(x,y,item===active?6:4,0,Math.PI*2)
   ctx.fill()
   ctx.shadowBlur=0
   ctx.strokeStyle=color
   ctx.lineWidth=1
   ctx.beginPath()
   ctx.arc(x,y,item===active?12:7,0,Math.PI*2)
   ctx.stroke()
   const text=item.name.slice(0,12)
   const length=ctx.measureText(text).width+16
   const left=clamp(x-length/2,1,width-length-1)
   if(boxes.some(b=>Math.abs(b.y-y)<32&&b.right>left&&left+length>b.left))continue
   hits.at(-1).label={left,right:left+length}
   boxes.push({left,right:left+length,y})
   labels.push({item,left,y,length,text})
  }
  for(const {item,left,y,length,text} of labels){
   ctx.fillStyle='#021024ca'
   ctx.beginPath()
   ctx.roundRect(left,y-36,length,23,10)
   ctx.fill()
   ctx.fillStyle=item===active?'#8bffed':'#f4fbff'
   ctx.fillText(text,left+8,y-24)
  }
 }
 function refresh(moving=false){
  dirty=true
  draw(moving)
 }
 function focus(item,done){
  cancelAnimationFrame(frame)
  active=item
  const start=performance.now(),oldLon=longitude,oldLat=latitude,oldZoom=zoom
  function step(time){
   const t=quietGlass()?1:Math.min(1,(time-start)/650)
   const eased=t*t*(3-2*t)
   longitude=wrap(oldLon+wrap(item.lon-oldLon)*eased)
   latitude=oldLat+(item.lat-oldLat)*eased
   if(done)zoom=oldZoom+(3.2-oldZoom)*eased
   refresh(t<1)
   if(t<1)frame=requestAnimationFrame(step)
   else done?.()
  }
  frame=requestAnimationFrame(step)
 }
 // 逆正射投影，双击时必须在单击动画改变视角之前记录目标。
 function pointAt(px,py){
  const x=(px-centerX)/radius,y=(centerY-py)/radius
  if(!(x*x+y*y<=1))return null
  const z=Math.sqrt(1-x*x-y*y)
  return {lon:wrap(longitude+Math.atan2(x,z*Math.cos(latitude*rad)-y*Math.sin(latitude*rad))/rad),
   lat:Math.asin(clamp(y*Math.cos(latitude*rad)+z*Math.sin(latitude*rad),-1,1))/rad}
 }
 // 反求缩放后的相机经纬度，保持鼠标所指地理点的屏幕坐标。
 function anchor(point,px,py){
  const x=(px-centerX)/radius,y=(centerY-py)/radius
  if(x*x+y*y>=1)return
  const z=Math.sqrt(1-x*x-y*y)
  latitude=clamp((Math.asin(clamp(Math.sin(point.lat*rad)/Math.sqrt(1-x*x),-1,1))-Math.atan2(y,z))/rad,-90,90)
  longitude=wrap(point.lon-Math.atan2(x,z*Math.cos(latitude*rad)-y*Math.sin(latitude*rad))/rad)
 }
 let single,lastTap,pinch
 const pointers=new Map()
 function stop(){
  cancelAnimationFrame(frame)
  clearTimeout(single)
  clearTimeout(timer)
  lastTap=null
 }
 function magnify(factor,px=centerX,py=centerY){
  if(!day||!width)return
  stop()
  const point=pointAt(px,py)
  if(!point)return
  zoom=clamp(zoom*factor,.68,2.7)
  radius=Math.min(width,height)*.424*zoom
  anchor(point,px,py)
  refresh(true)
  timer=setTimeout(()=>refresh(),140)
  if(zoom>=2.7&&factor>1){
   pointers.clear()
   pinch=drag=null
   enter(point,px,py,false)
  }
 }
 function dive(x,y){
  const point=pointAt(x,y)
  if(!point)return
  stop()
  focus(point,()=>enter(point,centerX,centerY,true))
 }
 listen('wheel',e=>{
  e.preventDefault()
  const amount=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?360:1)
  magnify(2**clamp(-amount/385,-.9,.9),e.offsetX,e.offsetY)
 })
 listen('dblclick',e=>{e.preventDefault();dive(e.offsetX,e.offsetY)})
 listen('pointerdown',e=>{
  if(!day)return
  cancelAnimationFrame(frame)
  clearTimeout(single)
  canvas.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId,[e.offsetX,e.offsetY])
  if(pointers.size===2){
   const [a,b]=[...pointers.values()]
   pinch=Math.hypot(a[0]-b[0],a[1]-b[1])
   drag=null
  }else drag={x:e.clientX,y:e.clientY,lon:longitude,lat:latitude}
 })
 listen('pointermove',e=>{
  if(!pointers.has(e.pointerId))return
  pointers.set(e.pointerId,[e.offsetX,e.offsetY])
  if(pinch&&pointers.size===2){
   const [a,b]=[...pointers.values()]
   const distance=Math.hypot(a[0]-b[0],a[1]-b[1])
   const factor=distance/pinch
   pinch=distance
   magnify(factor,(a[0]+b[0])/2,(a[1]+b[1])/2)
   return
  }
  if(!drag||!e.isPrimary)return
  longitude=wrap(drag.lon-(e.clientX-drag.x)*65/radius)
  latitude=clamp(drag.lat+(e.clientY-drag.y)*65/radius,-89,89)
  refresh(true)
 })
 listen('pointercancel',e=>{pointers.delete(e.pointerId);drag=pinch=null;refresh()})
 listen('pointerup',e=>{
  pointers.delete(e.pointerId)
  pinch=null
  if(!drag||!e.isPrimary)return
  const click=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6
  drag=null
  if(!click)return refresh()
  const x=e.offsetX,y=e.offsetY
  if(e.pointerType==='touch'&&lastTap&&e.timeStamp-lastTap.time<480&&Math.hypot(lastTap.x-x,lastTap.y-y)<28)return dive(x,y)
  lastTap={x,y,time:e.timeStamp}
  const hit=hits.find(p=>Math.hypot(p.x-x,p.y-y)<14||p.label&&x>=p.label.left&&x<=p.label.right&&y>p.y-36&&y<p.y-13)
  const point=pointAt(x,y)
  single=setTimeout(()=>{
   if(hit)select(hit.item)
   else if(point)locate(point.lon,point.lat)
  },e.pointerType==='touch'?480:320)
 })
 const observer=new ResizeObserver(()=>refresh())
 observer.observe(canvas)
 const clock=setInterval(()=>{
  if(document.hidden||!canvas.clientWidth||quietGlass()||drag||pinch)return
  if(spin)longitude=wrap(longitude+.4)
  if(spin||Date.now()%5000<160)refresh(spin)
 },160)
 return {ready,focus,magnify,stop,pointAt,style(mode,weather,rotate){
  theme=mode
  if(mode==='行政地图'&&!outlines){
   fetch('data/outlines.json',{signal:events.signal}).then(r=>r.json()).then(data=>{
    outlines=data
    refresh()
   }).catch(()=>{})
  }
  cloudy=weather
  spin=rotate
  refresh()
 },resume(point,x,y,level){
  stop()
  zoom=level
  longitude=wrap(point.lon)
  latitude=point.lat
  radius=Math.min(width,height)*.424*zoom
  if(x!=null)anchor(point,x,y)
  refresh()
 },set(points,route,chosen,hot=new Map(),arcs=[]){
  heat=hot
  edges=arcs
  markers=points
  trail=route
  active=chosen
  draw()
 },destroy(){
  events.abort()
  stop()
  clearInterval(clock)
  cancelAnimationFrame(frame)
  observer.disconnect()
  day=night=null
 }}
}
