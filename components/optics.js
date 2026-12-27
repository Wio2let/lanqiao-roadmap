// 给浮动胶囊生成沿边缘法线变化的位移贴图。只折射背景，文字保持原来的位置。
function installOptics(){
 const supported=CSS.supports('backdrop-filter','url("#lens")') && typeof SVGFEDisplacementMapElement!=='undefined'
 if(!supported)return ()=>{}
 const svgNS='http://www.w3.org/2000/svg'
 const svg=document.createElementNS(svgNS,'svg')
 svg.setAttribute('width','0')
 svg.setAttribute('height','0')
 svg.style.position='absolute'
 svg.setAttribute('aria-hidden','true')
 const defs=document.createElementNS(svgNS,'defs')
 svg.append(defs)
 document.body.prepend(svg)
 const cache=new Map()
 function displacement(width,height,radius){
  const key='edge-'+width+'-'+height+'-'+radius
  if(cache.has(key))return cache.get(key)
  const canvas=document.createElement('canvas')
  canvas.width=width
  canvas.height=height
  const context=canvas.getContext('2d')
  const field=context.createImageData(width,height)
  const rim=Math.min(16,radius*.5)
  for(let y=0;y<height;y++){
   for(let x=0;x<width;x++){
    const dx=x+.5-Math.max(radius,Math.min(width-radius,x+.5))
    const dy=y+.5-Math.max(radius,Math.min(height-radius,y+.5))
    const distance=Math.hypot(dx,dy)
    const depth=(radius-distance)/rim
    const pull=depth>0&&depth<1?Math.sin(Math.PI*Math.pow(depth,.55)):0
    const offset=(y*width+x)*4
    field.data[offset]=128-125*pull*dx/(distance||1)
    field.data[offset+1]=128-125*pull*dy/(distance||1)
    field.data[offset+2]=128
    field.data[offset+3]=255
   }
  }
  context.putImageData(field,0,0)
  const filter=document.createElementNS(svgNS,'filter')
  filter.id=key
  filter.setAttribute('color-interpolation-filters','sRGB')
  for(const axis of ['x','y'])filter.setAttribute(axis,0)
  for(const axis of ['width','height'])filter.setAttribute(axis,'100%')
  const texture=document.createElementNS(svgNS,'feImage')
  texture.setAttribute('href',canvas.toDataURL())
  texture.setAttribute('preserveAspectRatio','none')
  texture.setAttribute('result','map')
  const refraction=document.createElementNS(svgNS,'feDisplacementMap')
  for(const [attr,value] of Object.entries({in:'SourceGraphic',in2:'map',xChannelSelector:'R',yChannelSelector:'G',scale:rim*1.7})){
   refraction.setAttribute(attr,value)
  }
  filter.append(texture,refraction)
  defs.append(filter)
  const value='url("#'+key+'")'
  cache.set(key,value)
  return value
 }
 const observer=new ResizeObserver(entries=>{
  for(const {target} of entries){
   const width=target.offsetWidth,height=target.offsetHeight
   if(!height||width<height||height>72){
    target.style.removeProperty('--optics')
    continue
   }
   const bucket=width===height?width:Math.ceil(width/12)*12
   target.style.setProperty('--optics',displacement(bucket,height,height/2))
  }
 })
 // 进度面板共用一张可缩放的矩形贴图，长列表沿用普通磨砂效果。
 return ()=>{
  const metrics=document.querySelector('.hp-metrics')
  if(metrics)metrics.style.setProperty('--edge-map',displacement(444,214,28))
  observer.disconnect()
  document.querySelectorAll('#sections,.bar-tools .optical,.home-intro .tag,.path-link,.start-action').forEach(el=>observer.observe(el))
 }
}
const observeHomepageGlass=installOptics()
