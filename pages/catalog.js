import {cities} from './places.js'

import {attachCompanies,companyDetails,locationLabel,normalize} from './companies.js'

export const topics={
 '游戏与互动娱乐':/游戏|互娱|Games\b|Gaming\b|Nintendo|Ubisoft|Blizzard/i,
 '人工智能':/人工智能|机器学习|智谱|深度学习|OpenAI|DeepMind|Anthropic|DeepSeek|\bAI\b|Artificial Intelligence/i,
 '半导体':/半导体|集成电路|微电子|芯片|晶圆|Semiconductor|Microelectronics|Nvidia|TSMC|Intel Corporation|ASML/i,
 '机器人':/机器人|Robotics|无人机|大疆|DJI\b/i,
 '汽车科技':/汽车|车联网|Automotive|Motors\b|Automobile|Tesla\b|Volkswagen|BMW\b|比亚迪/i,
 '航空航天':/航天|航空|Aerospace|Aviation|SpaceX|Airbus|Boeing/i,
 '互联网':/互联网|腾讯|字节跳动|阿里巴巴|Google|Meta Platforms|Amazon|Baidu|Yahoo|Tencent/i,
 '能源科技':/能源|电池|光伏|发电|电力|Energy|Solar|Power Systems|Battery|宁德时代/i,
 '通信':/通信|通讯|电信|华为|Telecom|Networks|Ericsson|Huawei|Nokia/i,
 '软件':/软件|操作系统|Software|Microsoft|Oracle|SAP SE|Adobe/i,
 '云与数据':/数据|云计算|Data Center|Cloud Computing|Database/i,
 '硬件':/电子|计算机|电脑|硬件|Electronics|Computer|Hardware|Apple \(|Lenovo|IBM \(/i,
 '智能制造':/自动化|机械|精密|智能制造|Automation|Machinery|Manufacturing/i,
 '生物科技':/生物|基因|Biotech|Bioscience|Genomics/i,
 '医药健康':/医药|医疗|制药|药业|Pharma|Health|Medical/i,
 '材料化工':/材料|化工|化学|Chemic|Materials/i,
 '金融科技':/银行|金融|Fintech|Banking|Payment/i,
 '食品与农业':/农业|食品|Food|Agri/i,
 '科研教育':/大学|学院|Universit|Polytechnic|Institute of Technology/i
}
const displayRegion=new Intl.DisplayNames(['zh-CN'],{type:'region'})
const aliases={英伟达:'nvidia',谷歌:'google',微软:'microsoft',苹果:'apple (united states)',三星:'samsung',台积电:'taiwan semiconductor',特斯拉:'tesla (united states)',脸书:'meta platforms',亚马逊:'amazon',华为:'huawei',腾讯:'tencent'}
const regionNames=new Map()
export function region(city){
 if(!city?.country)return ''
 if(!regionNames.has(city.country))regionNames.set(city.country,displayRegion.of(city.country))
 return regionNames.get(city.country)
}
export const directory=[...cities]
let loading
async function readDirectory(file){
 const response=await fetch('data/'+file+'.json?v=2')
 if(!response.ok)throw Error('目录下载失败')
 return response.json()
}
export function loadCatalog(){
 if(!loading)loading=Promise.all([readDirectory('atlas'),readDirectory('companies').catch(()=>({}))]).then(([data,extraData])=>{
  const provinces=new Map()
  const english='Beijing Shanghai Tianjin Chongqing Hebei Shanxi Liaoning Jilin Heilongjiang Jiangsu Zhejiang Anhui Fujian Jiangxi Shandong Henan Hubei Hunan Guangdong Hainan Sichuan Guizhou Yunnan Shaanxi Gansu Qinghai Guangxi Tibet Ningxia Xinjiang'.split(' ')
  const chinese='北京 上海 天津 重庆 河北 山西 辽宁 吉林 黑龙江 江苏 浙江 安徽 福建 江西 山东 河南 湖北 湖南 广东 海南 四川 贵州 云南 陕西 甘肃 青海 广西 西藏 宁夏 新疆'.split(' ')
  english.forEach((name,i)=>provinces.set(name,chinese[i]))
  provinces.set('Inner Mongolia','内蒙古')
  const mapped=new Set()
  const sorted=[]
  for(const row of data){
   row.province=provinces.get(row.province)||row.province
   const city=cities.find(c=>!mapped.has(c)&&Math.hypot(c.lat-row.lat,c.lon-row.lon)<.16&&
    (c.english.toLowerCase()===row.english.toLowerCase()||c.name===row.name||Math.hypot(c.lat-row.lat,c.lon-row.lon)<.045))
   const place=city||{...row,name:row.name||row.english}
   if(city){
    Object.assign(city,{geo:row.geo,country:row.country,entries:row.entries,province:row.province})
    mapped.add(city)
   }
   for(const [index,entry] of row.entries.entries()){
    const [name,other,key,host,year,qid,lon,lat]=entry
    const text=name+' '+other
    const tags=Object.keys(topics).filter(tag=>topics[tag].test(text))
    if(key.startsWith('edu:')&&!tags.includes('科研教育'))tags.push('科研教育')
    row.entries[index]={name,other,key,host,year,qid,lon,lat,tags,city:place,search:(text+' '+host).toLowerCase()}
   }
   sorted.push(place)
  }
  directory.splice(0,directory.length,...cities,...sorted.filter(c=>!mapped.has(c)))
  attachCompanies(directory,extraData)
 }).catch(error=>{loading=null;throw error})
 return loading
}
export function site(entry){
 const brand=entry.profile?.brand
 const name=brand&&!entry.name.includes(brand)?brand+' · '+entry.name:entry.name
 return {name,english:entry.city.name+' · '+locationLabel(entry)+(entry.qid?'':' · 城市级位置'),
  lon:entry.lon??entry.city.lon,lat:entry.lat??entry.city.lat,entry,org:entry.name.split(' (')[0]}
}
export function searchDirectory(term){
 const lower=term.toLowerCase()
 const matches=directory.filter(c=>[c.name,c.english].some(s=>s.toLowerCase()===lower))
 if(matches.length)return matches
 const keyword=normalize(term)
 if(!keyword)return []
 const translated=Object.hasOwn(aliases,term)?normalize(aliases[term]):keyword
 const names=[],companies=[],leaders=[],exact=[]
 for(const city of directory){
  if(city.name.toLowerCase().includes(lower)||city.english.toLowerCase().includes(lower))names.push(city)
  for(const entry of city.entries||[]){
   if(!entry.search.includes(keyword)&&!entry.search.includes(translated))continue
   if(entry.profile&&[entry.name,entry.profile.brand,...entry.profile.names].some(s=>normalize(s)===keyword))exact.push(site(entry))
   else if(entry.search.startsWith(keyword)||entry.search.startsWith(translated)||entry.role)leaders.push(site(entry))
   else if(companies.length<80)companies.push(site(entry))
  }
 }
 if(exact.length===1&&exact[0].entry.role)return exact
 return [...exact,...leaders,...names,...companies].slice(0,80)
}
export function matchesEntry(entry,filters,year){
 return (!year||(entry.year&&entry.year<=year))&&(!filters.size||entry.tags.some(t=>filters.has(t)))
}
export function source(entry){
 if(entry.url)return entry.url
 if(entry.key.startsWith('sz'))return 'https://www.szse.cn/market/product/stock/list/index.html?code='+entry.key.slice(2)
 return 'https://ror.org/'+entry.key.replace('edu:','')
}
export function renderDirectory(container,point,filters,year,focus,pin,marked){
 container.replaceChildren()
 const item=point.entry
 const city=item?.city||point
 const entries=(city.entries||[]).filter(e=>matchesEntry(e,filters,year))
 if(item){
  const info=document.createElement('p')
  const origin=item.origin||(item.key.startsWith('sz')?'深交所 '+item.key.slice(2):'ROR '+item.key.replace('edu:',''))
  info.textContent=[item.other,item.tags.join(' / '),item.year?item.year+' 年成立':'',origin].filter(Boolean).join(' · ')
  container.append(info)
  function link(title,url){
   const a=document.createElement('a')
   a.textContent=title+' ↗'
   a.href=url
   a.target='_blank'
   a.rel='noopener noreferrer'
   container.append(a)
  }
  link('数据来源',source(item))
  if(item.qid)link('坐标依据','https://www.wikidata.org/wiki/'+item.qid)
  if(item.host)link('登记网站','https://'+item.host)
  const button=document.createElement('button')
  button.textContent=marked?'移出心愿':'加入心愿'
  button.onclick=()=>pin(item)
  const parent=document.createElement('button')
  parent.textContent='返回 '+city.name
  parent.onclick=()=>focus(city)
  container.append(button,parent)
  companyDetails(container,item,e=>focus(site(e)))
  return
 }
 if(!city.entries)return
 const title=document.createElement('h3')
 title.textContent='企业与高校 · '+entries.length
 const input=document.createElement('input')
 input.placeholder='在本市查找机构'
 input.setAttribute('aria-label',input.placeholder)
 const list=document.createElement('div')
 list.className='orgList'
 function update(){
  const matches=entries.filter(e=>e.search.includes(normalize(input.value.trim())))
  list.replaceChildren()
  let count=0
  const more=document.createElement('button')
  function append(){
   more.remove()
   for(const entry of matches.slice(count,count+30)){
    const button=document.createElement('button')
    button.textContent=entry.name
    const hint=document.createElement('small')
    hint.textContent=locationLabel(entry)
    button.append(hint)
    button.onclick=()=>focus(site(entry))
    list.append(button)
   }
   count+=30
   if(count<matches.length){
    more.textContent='继续显示 · 余 '+(matches.length-count)
    list.append(more)
   }
  }
  more.onclick=append
  append()
  if(!matches.length)list.textContent='当前筛选下没有匹配记录'
 }
 input.oninput=update
 update()
 container.append(title,input,list)
}
