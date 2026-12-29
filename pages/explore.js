import {directory,matchesEntry,site,region} from './catalog.js?v=3'
import {cities} from './places.js'

// 以公布的合作项目为单位，连线表达产业关系，端点使用公开城市。
const nvidia='https://blogs.nvidia.com/blog/nvidia-manufacture-american-made-ai-supercomputers-us/'
export const chains=[
 ['AI 服务器','NVIDIA · 圣克拉拉','台积电 · 凤凰城','Blackwell 芯片制造',nvidia],
 ['AI 服务器','NVIDIA · 圣克拉拉','富士康 · 休斯敦','AI 超算制造项目',nvidia],
 ['AI 服务器','NVIDIA · 圣克拉拉','纬创 · 达拉斯','AI 超算制造项目',nvidia],
 ['手机芯片','Apple · 库比蒂诺','Amkor · 皮奥里亚','亚利桑那州封装合作公告','https://www.apple.com/newsroom/2023/11/apple-announces-expanded-partnership-with-amkor-for-silicon-packaging/'],
 ['动力电池','宝马 · 慕尼黑','宁德时代 · 宁德','电芯供应合同','https://www.press.bmwgroup.com/global/article/attachment/T0306828EN/448381'],
 ['工业机器人','NVIDIA · 圣克拉拉','鸿海 · 新北','智能工厂与机器人合作','https://nvidianews.nvidia.com/news/nvidia-partners-with-foxconn-to-build-factories-and-systemsfor-the-ai-industrial-revolution/']
]
const hubs={
 '凤凰城':[-112.074,33.448],'达拉斯':[-96.797,32.777],'库比蒂诺':[-122.032,37.323],
 '皮奥里亚':[-112.239,33.58],'新北':[121.46,25.01]
}
function endpoint(label){
 const name=label.split(' · ')[1]
 const city=cities.find(c=>c.name===name)
 const [lon,lat]=hubs[name]||[city.lon,city.lat]
 return {name:label,lon,lat,english:'关联城市'}
}
export function showChain(host,kind,focus){
 const nodes=new Map()
 function node(label){
  if(!nodes.has(label))nodes.set(label,endpoint(label))
  return nodes.get(label)
 }
 host.innerHTML='<h3>公开合作案例</h3><small>显示合作关联城市，项目阶段以原公告为准。</small>'
 const links=[]
 for(const [industry,a,b,summary,url] of chains){
  if(industry!==kind)continue
  const first=node(a),last=node(b)
  links.push([first,last])
  const button=document.createElement('button')
  button.textContent=a+' ↔ '+b
  button.onclick=()=>focus(last)
  const link=document.createElement('a')
  link.textContent=summary+' ↗'
  link.href=url
  link.target='_blank'
  link.rel='noopener noreferrer'
  host.append(button,link)
 }
 return links
}
export function heatmap(days,items){
 const hot=new Map()
 const since=Date.now()-days*86400000
 for(const city of cities){
  const terms=[city.name,city.english,...city.org.split('|')].map(s=>s.toLowerCase())
  const count=items.filter(item=>Date.parse(item.date)>=since&&terms.some(t=>item.title.toLowerCase().includes(t))).length
  if(count)hot.set(city,count)
 }
 return new Map([...hot].sort((a,b)=>b[1]-a[1]))
}
export function places(filters,year){
 const points=[],sites=[]
 for(const city of directory){
  const entries=city.entries||[]
  let total=0
  for(const e of entries){
   if(!matchesEntry(e,filters,year))continue
   total++
   if(e.qid)sites.push(site(e))
  }
  if(total||(!filters.size&&!year)){
   city.total=total
   points.push(city)
  }
 }
 return {points,sites}
}
export function townLabel(point){
 return [point.name,point.english===point.name?'':point.english,region(point)].filter(Boolean).join(' · ')
}
export function readTrack(xml){
 const doc=new DOMParser().parseFromString(xml,'application/xml')
 if(doc.querySelector('parsererror')||doc.documentElement.localName!=='gpx')throw Error('GPX 格式错误')
 const points=[]
 for(const node of doc.querySelectorAll('trkpt,rtept')){
  const lat=parseFloat(node.getAttribute('lat')),lon=parseFloat(node.getAttribute('lon'))
  if(!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)throw Error('坐标无效')
  points.push([lat,lon])
 }
 if(points.length<2||points.length>100000)throw Error('轨迹点数须在 2 到 100000 之间')
 return points
}
