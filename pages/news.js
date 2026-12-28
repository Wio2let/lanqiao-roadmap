// 从公开源按需读取标题、时间与原文地址。各源独立缓存，失败时保留最近一次结果。
const newsSources=[
 {name:'Google AI',type:'官方发布',url:'https://blog.google/technology/ai/rss/',async read(response){
  const xml=new DOMParser().parseFromString(await response.text(),'application/xml')
  return [...xml.querySelectorAll('item')].map(item=>{
   const value=tag=>item.querySelector(tag)?.textContent.trim()
   return {title:value('title'),url:value('link'),date:value('pubDate')}
  })
 }},
 {name:'Hugging Face',type:'研究论文',url:'https://huggingface.co/api/daily_papers?limit=20',async read(response){
  return (await response.json()).map(item=>({
   title:item.paper.title,summary:item.paper.summary,date:item.paper.publishedAt||item.publishedAt,
   url:'https://huggingface.co/papers/'+encodeURIComponent(item.paper.id)
  }))
 }},
 ...[['量子位','qbitai.com','feed'],['爱范儿','ifanr.com','feed'],['IT之家','ithome.com','rss/']].map(([name,domain,path])=>({
  name,domain,type:'中文精选',url:'https://api.rss2json.com/v1/api.json?rss_url='+encodeURIComponent('https://www.'+domain+'/'+path),
  async read(response){
   const {items}=await response.json()
   return items.filter(item=>name==='量子位'||/AI|人工智能|智能体|机器人|大模型|算力|英伟达|多模态|智谱|豆包|Claude|OpenAI|DeepSeek|GPT|Gemini|Kimi|千问/i.test(item.title))
    .map(item=>({title:item.title,url:item.link,date:item.pubDate.replace(' ','T')+'Z',summary:item.description}))
  }
 })),
 {name:'中文导读',type:'中文精选',url:'data/news.json',read:response=>response.json(),local:true}
]
const newsInterval=5*60*1000
let refreshTime=0
let fetchingNews=false
const newsCache=new Map()
function safeStories(items,src){
 const stories=[]
 for(const item of items){
  try{
   const url=new URL(item.url)
   const date=Date.parse(item.date)
   if(url.protocol!=='https:'||!Number.isFinite(date)||!item.title?.trim())continue
   const domain=url.hostname.replace(/^www\./,'')
   if(!['qbitai.com','ithome.com','ifanr.com','36kr.com','blog.google','huggingface.co'].includes(domain)||url.pathname==='/'||src.domain&&domain!==src.domain)continue
   const summary=String(item.summary||'').replace(/<[^>]*>/g,' ').split('#欢迎关注')[0].replace(/\s+/g,' ').trim()
   stories.push({source:src.local?String(item.source):src.name,summary:summary.slice(0,105)+(summary.length>105?'…':''),title:item.title.trim().slice(0,300),date:new Date(date).toISOString(),url:url.href})
  }catch{}
 }
 return stories.sort((a,b)=>b.date.localeCompare(a.date)).slice(0,36)
}
for(const src of newsSources){
 const cache=preference('feed-'+src.name)
 if(Number.isFinite(cache?.time)&&Array.isArray(cache.items))newsCache.set(src.name,{items:safeStories(cache.items,src),time:cache.time,cached:true})
}
function displayNews(){
 if(!$('#feedList'))return
 const source=$('#feedType').value
 const term=$('#feedQuery').value.trim().toLowerCase()
 const seen=new Set(),list=[]
 const stamp=t=>new Date(t).toLocaleString('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false})
 const statuses=[]
 for(const src of newsSources){
  if(source&&source!==src.type)continue
  const cache=newsCache.get(src.name)
  const label=cache?.time?(cache.cached?'缓存 ':'更新 ')+stamp(cache.time):fetchingNews?'获取中':'暂时不可用'
  if(!src.local)statuses.push(src.name+' · '+label)
  else if(cache?.items.length)statuses.push('站内收录 '+cache.items.length+' 条')
  for(const item of cache?.items||[]){
   const title=item.title.toLowerCase()
   if(!(title+item.summary.toLowerCase()).includes(term)||seen.has(title))continue
   seen.add(title)
   list.push({...item,src})
  }
 }
 $('#feedStatus').textContent=statuses.join('　 /　')
 $('#feedList').innerHTML=list.sort((a,b)=>b.date.localeCompare(a.date)).map(({source,title,date,url,summary})=>
  `<a href="${escapeText(url).replaceAll('"','&quot;')}" target="_blank" rel="noopener noreferrer"><small>${escapeText(source)} · ${stamp(date)}</small><strong>${escapeText(title)}</strong><p>${escapeText(summary)}</p><small>阅读原文 ↗</small></a>`).join('')||
  '<p>'+(fetchingNews?'正在获取最新动态…':term?'没有匹配的标题。':'暂时无法获取，请稍后刷新。')+'</p>'
 $('#feedRefresh').disabled=fetchingNews
 $('#feedRefresh').textContent=fetchingNews?'更新中…':'立即刷新'
}
async function refreshNews(force=false){
 if(!$('#feedList')||document.hidden||fetchingNews||(!force&&Date.now()-refreshTime<newsInterval))return
 fetchingNews=true
 refreshTime=Date.now()
 displayNews()
 await Promise.allSettled(newsSources.map(async src=>{
  try{
   const response=await fetch(src.url,{signal:AbortSignal.timeout(13000),referrerPolicy:'no-referrer',cache:'no-store'})
   if(!response.ok)throw Error('请求失败')
   const items=safeStories(await src.read(response),src)
   if(!items.length)throw Error('缺少有效条目')
   const data={time:Date.now(),items}
   newsCache.set(src.name,data)
   preference('feed-'+src.name,data)
  }catch{
   const old=newsCache.get(src.name)
   if(old)old.cached=true
  }
  displayNews()
 }))
 fetchingNews=false
 displayNews()
}
function newsPage(){
 main.innerHTML=`<h1>AI 动态</h1><p>点击标题直达原文。每 5 分钟检查订阅，36氪为站内收录。</p>
 <div class="kb-controls"><label>搜索资讯<input type="search" id="feedQuery" placeholder="模型、机器人、AI 编程"></label>
 <label>来源类型<select id="feedType"><option>中文精选</option><option value="">全部来源</option><option>官方发布</option><option>研究论文</option></select></label>
 <button id="feedRefresh" class="primary">立即刷新</button></div>
 <section class="study-part"><small id="feedStatus" role="status"></small><div id="feedList"></div></section>`
 $('#feedQuery').oninput=displayNews
 $('#feedType').oninput=displayNews
 $('#feedRefresh').onclick=()=>refreshNews(true)
 displayNews()
 refreshNews()
}
setInterval(()=>refreshNews(),30000)
document.addEventListener('visibilitychange',()=>refreshNews())
