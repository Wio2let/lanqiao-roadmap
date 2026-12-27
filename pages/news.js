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
   title:item.paper.title,date:item.paper.publishedAt||item.publishedAt,
   url:'https://huggingface.co/papers/'+encodeURIComponent(item.paper.id)
  }))
 }},
 {name:'Hacker News',type:'社区讨论',url:'https://hn.algolia.com/api/v1/search_by_date?query=AI&tags=story&hitsPerPage=40',async read(response){
  return (await response.json()).hits.filter(hit=>/\b(AI|LLMs?|GPT|Claude|Gemini|Anthropic|OpenAI|machine learning|artificial intelligence)\b/i.test(hit.title))
   .map(hit=>({title:hit.title,date:hit.created_at,url:'https://news.ycombinator.com/item?id='+hit.objectID}))
 }}
]
const newsInterval=5*60*1000
let refreshTime=0
let fetchingNews=false
const newsCache=new Map()
function safeStories(items){
 const stories=[]
 for(const item of items){
  try{
   const url=new URL(item.url)
   const date=Date.parse(item.date)
   if(url.protocol!=='https:'||!Number.isFinite(date)||!item.title?.trim())continue
   stories.push({title:item.title.trim().slice(0,300),date:new Date(date).toISOString(),url:url.href})
  }catch{}
 }
 return stories.sort((a,b)=>b.date.localeCompare(a.date)).slice(0,16)
}
for(const src of newsSources){
 const cache=preference('feed-'+src.name)
 if(Number.isFinite(cache?.time)&&Array.isArray(cache.items))newsCache.set(src.name,{items:safeStories(cache.items),time:cache.time,cached:true})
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
  statuses.push(src.name+' · '+label)
  for(const item of cache?.items||[]){
   const title=item.title.toLowerCase()
   if(!title.includes(term)||seen.has(title))continue
   seen.add(title)
   list.push({...item,src})
  }
 }
 $('#feedStatus').textContent=statuses.join('　 /　')
 $('#feedList').innerHTML=list.sort((a,b)=>b.date.localeCompare(a.date)).map(({src,title,date,url})=>
  `<a href="${escapeText(url).replaceAll('"','&quot;')}" target="_blank" rel="noopener noreferrer"><small>${src.type} · ${src.name}　${src.type==='社区讨论'?'提交':'发布'}于 ${stamp(date)}</small><strong>${escapeText(title)} ↗</strong></a>`).join('')||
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
   const items=safeStories(await src.read(response))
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
 main.innerHTML=`<h1>AI 动态</h1><p>按原始时间倒序展示。页面打开时每 5 分钟检查更新，时间按本地时区显示。</p>
 <div class="kb-controls"><label>搜索标题<input type="search" id="feedQuery" placeholder="例如 GPT、Gemini、Claude"></label>
 <label>来源类型<select id="feedType"><option value="">全部来源</option>${newsSources.map(src=>'<option>'+src.type+'</option>').join('')}</select></label>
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
