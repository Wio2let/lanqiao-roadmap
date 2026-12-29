import {additions,offices,profiles} from './company-profiles.js'

export const normalize=value=>value.normalize('NFKC').toLowerCase().replace(/[\s.·:：_-]/g,'')
const cityLabels={'6077243':'蒙特利尔','5368361':'洛杉矶','5392171':'圣何塞','2964574':'都柏林'}

export function attachCompanies(directory,extraData){
 const {extra=[],aliases={},parents={},wiki={}}=extraData
 const cities=new Map(directory.map(city=>[city.geo,city]))
 const entries=new Map()
 for(const city of directory){
  for(const item of city.entries||[]){
   entries.set(item.key,item)
   item.aliases=aliases[item.key]||[]
   item.wiki=wiki[item.key]
  }
 }
 function insert(geo,entry){
  const city=cities.get(geo)
  if(!city)return
  entry.city=city
  city.entries.push(entry)
  entries.set(entry.key,entry)
 }
 for(const [geo,id,name,english,host,year,labels] of extra){
  const tags=['互联网',...labels]
  if(labels.some(s=>s.includes('游戏')))tags.push('游戏与互动娱乐')
  insert(geo,{key:'wd:'+id,name,other:name===english?'':english,host,year,tags,url:'https://www.wikidata.org/wiki/'+id,origin:'Wikidata · '+id})
 }
 for(const [key,geo,name,other,host,year,url] of additions){
  insert(geo,{key,name,other,host,year,url,tags:['互联网'],origin:'公开资料',role:key==='mihoyo'?'总部':'所在城市'})
 }
 for(const [key,[brand,names,about,topic]] of Object.entries(profiles)){
  const entry=entries.get(key)
  if(!entry)continue
  entry.profile={brand,names:names.split('|'),about}
  entry.tags=[...new Set([topic,...entry.tags,...(topic==='游戏与互动娱乐'?['互联网']:[])])]
 }
 function connect(parent,child){
  if(!parent||!child||parent===child)return
  child.parent=parent
  const children=parent.children??=[]
  children.push(child)
 }
 for(const [id,parent] of Object.entries(parents))connect(entries.get(parent),entries.get(id))
 for(const [key,branches] of Object.entries(offices)){
  const company=entries.get(key)
  if(!company)continue
  for(const [geo,name,role,url] of branches){
   const city=cities.get(geo)
   if(!city)continue
   const child={key:key+'-'+geo,name,other:cityLabels[geo]||city.name,role,url,origin:'公开地点资料',tags:company.tags,host:company.host}
   insert(geo,child)
   connect(company,child)
  }
 }
 for(const item of entries.values()){
  const brand=item.profile||item.parent?.profile
  const terms=[item.name,item.other,item.host,item.key,...(item.aliases||[])]
  if(brand)terms.push(brand.brand,...brand.names)
  if(item.parent){
   const label=item.parent.profile?.brand||item.parent.name
   const city=cityLabels[item.city.geo]||item.city.name
   terms.push(item.parent.name,label+city,city+label)
   if(item.role?.includes('分公司'))terms.push(label+city+'分公司')
  }
  item.search=terms.filter(Boolean).map(normalize).join('|')
 }
 for(const city of directory)city.entries?.sort((a,b)=>Number(!!b.profile)-Number(!!a.profile))
}

export function connections(item){
 const main=item.parent||item
 return [...new Set([main,...(main.children||[]),...(item.children||[])])]
}
export function locationLabel(item){
 return item.role||(item.qid?'总部坐标':item.parent?'下属机构':item.key.startsWith('sz')?'登记城市':'所在城市')
}
export function companyDetails(container,item,focus){
 const profile=item.profile||item.parent?.profile
 function line(text){
  const p=document.createElement('p')
  p.textContent=text
  container.append(p)
  return p
 }
 if(profile){
  line(profile.about)
  line('品牌与产品 · '+profile.names.join('、')).className='brandNames'
 }else if(item.wiki||item.key.startsWith('wd:')){
  const excerpt=line('')
  readOverview(item).then(data=>{
    if(!excerpt.isConnected||!data?.extract||data.type==='disambiguation')return
    excerpt.textContent=data.extract.slice(0,250)+(data.extract.length>250?'… ':' ')
    const link=document.createElement('a')
    link.textContent='维基百科 ↗'
    link.href=data.article
    link.target='_blank'
    link.rel='noopener noreferrer'
    excerpt.append(link)
   }).catch(()=>{})
 }
 const group=connections(item)
 if(group.length<2)return
 const title=document.createElement('h3')
 title.textContent='关联机构与地点 · '+group.length
 const list=document.createElement('div')
 list.className='orgList companySites'
 for(const entry of group){
  const button=document.createElement('button')
  button.type='button'
  button.textContent=(cityLabels[entry.city.geo]||entry.city.name)+' · '+entry.name
  const type=document.createElement('small')
  type.textContent=locationLabel(entry)
  button.append(type)
  button.setAttribute('aria-pressed',String(item===entry))
  button.onclick=()=>focus(entry)
  list.append(button)
 }
 container.append(title,list)
}

async function readOverview(item){
 const options={signal:AbortSignal.timeout(6500),referrerPolicy:'no-referrer'}
 let wiki=item.wiki
 if(!wiki){
  const id=item.key.slice(3)
  const response=await fetch('https://www.wikidata.org/w/api.php?action=wbgetentities&props=sitelinks&sitefilter=zhwiki%7Cenwiki&format=json&origin=*&ids='+id,options)
  if(!response.ok)return
  const sites=(await response.json()).entities[id].sitelinks
  const site=sites.zhwiki||sites.enwiki
  if(!site)return
  wiki=[sites.zhwiki?'zh':'en',encodeURIComponent(site.title)]
 }
 const [lang,slug]=wiki
 return fetch('https://'+lang+'.wikipedia.org/api/rest_v1/page/summary/'+slug,options)
   .then(r=>r.ok?r.json():null).then(data=>{
    if(data)return {...data,article:'https://'+lang+'.wikipedia.org/wiki/'+slug}
   })
}

const snapshot='https://raw.githubusercontent.com/Wio2let/lanqiao-roadmap/news-snapshot/data/company-news.json'
let pending,loaded=0
let latest=[]
async function getNews(){
 if(pending)return pending
 if(loaded&&Date.now()-loaded<300000)return latest
 pending=Promise.allSettled([snapshot,'data/company-news.json'].map(async url=>{
  const response=await fetch(url,{signal:AbortSignal.timeout(6500),cache:'no-store'})
  if(!response.ok)throw Error('企业资讯暂时不可用')
  const items=await response.json()
  return items.filter(article=>typeof article?.title==='string'&&typeof article.source==='string'&&
   /^https:\/\/news\.google\.com\/rss\/articles\/[\w-]+(\?.*)?$/.test(article.url)&&Date.parse(article.date)<=Date.now())
 })).then(results=>{
  const fresh=results.flatMap(result=>result.status==='fulfilled'?result.value:[])
  if(fresh.length){
   latest=fresh
   loaded=Date.now()
  }
  return latest
 }).finally(()=>{pending=null})
 return pending
}
function newsTerms(item){
 const profile=item.profile||item.parent?.profile
 const names=profile?[profile.brand,...profile.names]:[item.name,item.other,item.parent?.name]
 return [...new Set(names.filter(Boolean).map(name=>name.replace(/\s+\([^()]+\)$/,'').trim())
  .filter(value=>/[\u3400-\u9fff]/.test(value)?value.length>=2:value.length>=3))]
}
export function companyNews(box,item,feed){
 const title=document.createElement('h3')
 title.textContent='公司相关新闻'
 const list=document.createElement('section')
 list.className='companyNews'
 const more=document.createElement('a')
 const terms=newsTerms(item)
 more.href='https://news.google.com/search?hl=zh-CN&gl=CN&ceid=CN:zh-Hans&q='+encodeURIComponent('"'+(terms[0]||item.name)+'"')
 more.textContent='搜索更多报道 ↗'
 more.target='_blank'
 more.rel='noopener noreferrer'
 box.replaceChildren(title,list,more)
 const patterns=terms.map(term=>{
  const safe=term.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&')
  return new RegExp(/[a-z]/i.test(term)?'(?<![a-z0-9])'+safe+'(?![a-z0-9])':safe,'i')
 })
 function show(stories,loading){
  if(!list.isConnected)return
  list.replaceChildren()
  const titles=new Set(),links=new Set()
  for(const article of [...stories,...feed].sort((a,b)=>Date.parse(b.date)-Date.parse(a.date))){
   const key=normalize(article.title)
   if(titles.has(key)||links.has(article.url)||!patterns.some(p=>p.test(article.title)))continue
   titles.add(key)
   links.add(article.url)
   const link=document.createElement('a')
   link.textContent=article.title
   link.href=article.url
   link.target='_blank'
   link.rel='noopener noreferrer'
   const source=document.createElement('small')
   source.textContent=article.source+' · '+newsTime(article.date)
   list.append(source,link)
   if(titles.size===8)break
  }
  if(!titles.size)list.textContent=loading?'正在查找公司与产品报道…':'暂未收录匹配报道。'
 }
 show(latest,true)
 getNews().then(stories=>show(stories,false))
}
