// 正射投影：屏幕坐标反算经纬度，按太阳方向混合昼夜纹理。
const rad=Math.PI/180
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
const wrap=v=>((v+540)%360+360)%360-180

async function texture(name){
 const image=new Image()
 image.src='assets/earth-'+name+'.jpg'
 await image.decode()
 const canvas=document.createElement('canvas')
 canvas.width=4096
 canvas.height=2048
 const ctx=canvas.getContext('2d')
 ctx.drawImage(image,0,0,4096,2048)
 return ctx.getImageData(0,0,4096,2048).data
}

export function makeEarth(canvas,select,locate){
 const ctx=canvas.getContext('2d')
 const surface=document.createElement('canvas')
 const paint=surface.getContext('2d')
 const events=new AbortController()
 const listen=(type,fn)=>canvas.addEventListener(type,fn,{signal:events.signal})
 let day,night,frame,timer,drag,zoom=1,longitude=104,latitude=27
 let markers=[],trail=[],hits=[],active,dirty=true
 let width,height,radius,centerX,centerY
 const random=seed=>Math.abs(Math.sin(seed*49.278)*4358.35)%1
 const stars=Array.from({length:620},(_,i)=>[random(i),random(i+1200),random(i+2400)])
 const ready=Promise.all([texture('day'),texture('night')]).then(textures=>{
  if(events.signal.aborted)return
  ;[day,night]=textures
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
    const sun=clamp(.5+light*4,0,1)
    const daylight=.20+sun*(.58+.42*Math.max(light,0))
    const lights=(1-sun)*1.25
    const rim=(1-z)**3
    const index=4*(j*w+i)
    out[index]=day[src]*daylight+night[src]*lights+rim*55
    out[index+1]=day[src+1]*daylight+night[src+1]*lights+rim*168+5
    out[index+2]=day[src+2]*daylight+night[src+2]*lights+rim*250+14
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
  ctx.lineWidth=2
  ctx.strokeStyle='#ffcf85'
  ctx.setLineDash([5,4])
  for(let i=1;i<trail.length;i++){
   const a=trail[i-1],b=trail[i]
   ctx.beginPath()
   let visible=false
   for(let j=0;j<=90;j++){
    const t=j/90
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
   const color=item.id?'#ffcf85':'#65f3ef'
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
 function focus(item){
  cancelAnimationFrame(frame)
  active=item
  const start=performance.now(),oldLon=longitude,oldLat=latitude
  function step(time){
   const t=quietGlass()?1:Math.min(1,(time-start)/650)
   const eased=t*t*(3-2*t)
   longitude=wrap(oldLon+wrap(item.lon-oldLon)*eased)
   latitude=oldLat+(item.lat-oldLat)*eased
   refresh(t<1)
   if(t<1)frame=requestAnimationFrame(step)
  }
  frame=requestAnimationFrame(step)
 }
 function magnify(factor){
  zoom=clamp(zoom*factor,.68,5)
  refresh(true)
  clearTimeout(timer)
  timer=setTimeout(()=>refresh(),140)
 }
 listen('wheel',e=>{e.preventDefault();magnify(e.deltaY<0?1.15:1/1.15)})
 listen('pointerdown',e=>{
  if(!day||!e.isPrimary)return
  cancelAnimationFrame(frame)
  canvas.setPointerCapture(e.pointerId)
  drag={x:e.clientX,y:e.clientY,lon:longitude,lat:latitude}
 })
 listen('pointermove',e=>{
  if(!drag||!e.isPrimary)return
  longitude=wrap(drag.lon-(e.clientX-drag.x)*65/radius)
  latitude=clamp(drag.lat+(e.clientY-drag.y)*65/radius,-89,89)
  refresh(true)
 })
 listen('pointercancel',()=>{drag=null;refresh()})
 listen('pointerup',e=>{
  if(!drag||!e.isPrimary)return
  const click=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6
  drag=null
  refresh()
  if(!click)return
  const hit=hits.find(p=>Math.hypot(p.x-e.offsetX,p.y-e.offsetY)<15)
  if(hit)return select(hit.item)
  const x=(e.offsetX-centerX)/radius,y=(centerY-e.offsetY)/radius
  if(x*x+y*y>1)return
  const z=Math.sqrt(1-x*x-y*y)
  locate(wrap(longitude+Math.atan2(x,z*Math.cos(latitude*rad)-y*Math.sin(latitude*rad))/rad),
   Math.asin(y*Math.cos(latitude*rad)+z*Math.sin(latitude*rad))/rad)
 })
 const observer=new ResizeObserver(()=>refresh())
 observer.observe(canvas)
 const clock=setInterval(()=>refresh(),60000)
 return {ready,focus,magnify,set(points,route,chosen){
  markers=points
  trail=route
  active=chosen
  draw()
 },destroy(){
  events.abort()
  clearTimeout(timer)
  clearInterval(clock)
  cancelAnimationFrame(frame)
  observer.disconnect()
  day=night=null
 }}
}
