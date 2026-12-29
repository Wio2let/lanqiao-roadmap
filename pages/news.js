// 新闻与学习存档分开。站内快照、定时快照和各个实时源可以独立失效。
const newsDomains={
 'Tibo':'x.com','Andrej Karpathy':'x.com','Simon Willison':'bsky.app',
 '量子位':'qbitai.com','爱范儿':'ifanr.com','IT之家':'ithome.com','36氪':'36kr.com',
 'OpenAI':'openai.com','Google AI':'blog.google','Hugging Face':'huggingface.co','Hacker News':'news.ycombinator.com'
}
const newsTopics={
 '大模型':/大模型|模型发布|推理模型|GPT|Claude|Gemini|DeepSeek|千问|Qwen|Kimi|Grok|LLM|language model/i,
 '编程与工具':/代码|编程|开发者|智能体|助手|工具|Codex|Cursor|agent|MCP|coding|copilot|Claude Code/i,
 '开源':/开源|GitHub|open.source|open.weights|Ollama/i,
 '芯片与算力':/芯片|显卡|算力|英伟达|GPU|TPU|NVIDIA|AMD|inference/i,
 '机器人':/机器人|具身|自动驾驶|robot|embodied/i,
 '多模态':/视频|音乐|图像|图片|语音|多模态|video|image|audio|diffusion|multimodal/i,
 '产业':/投资|收购|融资|上市|估值|财报|裁员|funding|acquisition/i,
 '论文':/论文|研究团队|arxiv|researchers/i
}
const aiHeadline=/(?<![a-z])AI(?![a-z])|人工智能|智能体|机器人|大模型|算力|英伟达|多模态|智谱|豆包|Claude|OpenAI|DeepSeek|GPT|Gemini|Kimi|千问|LLM|Anthropic|Codex|Qwen|machine learning|language model|neural network|ollama|hugging face|Grok|Mistral|Copilot|深度学习|具身智能/i
const newsSources=[
 ...[['Tibo','1953337039510003712','thsottiaux'],['Andrej Karpathy','33836629','karpathy']].map(([name,id,handle])=>({
  name,url:'https://api.fxtwitter.com/2/profile/id:'+id+'/statuses?count=100&with_replies=1',
  async read(response){
   const data=await response.json()
   if(data.code!==200||data.stale)return []
   return data.results.filter(post=>String(post.author?.id)===id&&post.author?.screen_name?.toLowerCase()===handle&&!post.reposted_by)
    .map(post=>({title:post.text,date:new Date(post.created_timestamp*1000),url:'https://x.com/'+handle+'/status/'+post.id}))
  }
 })),
 {name:'Simon Willison',url:'https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed?actor=simonwillison.net&limit=30',async read(response){
  const {feed}=await response.json()
  return feed.filter(entry=>!entry.reason&&entry.post.author.handle==='simonwillison.net').map(({post})=>({
   title:post.record.text,date:post.record.createdAt,url:'https://bsky.app/profile/simonwillison.net/post/'+post.uri.split('/').pop()
  }))
 }},
 {name:'站内',url:'data/news.json'},
 {name:'定时快照',url:'https://raw.githubusercontent.com/Wio2let/lanqiao-roadmap/news-snapshot/data/news.json'},
 ...['量子位','爱范儿','IT之家'].map(name=>({
  name,url:'https://api.rss2json.com/v1/api.json?rss_url='+encodeURIComponent('https://www.'+newsDomains[name]+(name==='IT之家'?'/rss/':'/feed')),
  async read(response){
   const {items}=await response.json()
   return items.filter(item=>name==='量子位'||aiHeadline.test(item.title)).map(item=>({
    title:item.title,url:item.link,date:item.pubDate.replace(' ','T')+'Z',summary:item.description
   }))
  }
 })),
 {name:'Google AI',url:'https://blog.google/technology/ai/rss/',async read(response){
  const xml=new DOMParser().parseFromString(await response.text(),'application/xml')
  return [...xml.querySelectorAll('item')].map(item=>{
   const value=tag=>item.querySelector(tag)?.textContent.trim()
   return {title:value('title'),url:value('link'),date:value('pubDate'),summary:value('description')}
  })
 }},
 {name:'Hugging Face',url:'https://huggingface.co/api/daily_papers?limit=20',async read(response){
  return (await response.json()).map(({paper})=>({
   title:paper.title,summary:paper.summary,date:paper.publishedAt,votes:paper.upvotes,
   url:'https://huggingface.co/papers/'+encodeURIComponent(paper.id)
  }))
 }},
 {name:'Hacker News',url:'https://hn.algolia.com/api/v1/search?tags=front_page&hitsPerPage=50',async read(response){
  const {hits}=await response.json()
  return hits.filter(hit=>aiHeadline.test(hit.title)).map(hit=>({
   title:hit.title,date:hit.created_at,votes:hit.points,comments:hit.num_comments,
   url:'https://news.ycombinator.com/item?id='+encodeURIComponent(hit.objectID)
  }))
 }}
]
const newsCache=new Map()
let refreshTime=0
let fetchingNews=false
let newsTab='最新动态'
let newsBoard='中文话题'
let newsQuery=''
let newsType='中文精选'
const newsDay=86400000
const newsTime=time=>new Date(time).toLocaleString('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false})

function safeStories(items,name){
 const stories=[]
 if(!Array.isArray(items))return stories
 for(const item of items){
  try{
   const source=Object.hasOwn(newsDomains,name)?name:item.source
   const url=new URL(item.url)
   const date=Date.parse(item.date)
   if(source==='Tibo'&&!/^\/thsottiaux\/status\/\d+$/.test(url.pathname))continue
   if(source==='Andrej Karpathy'&&!/^\/karpathy\/status\/\d+$/.test(url.pathname))continue
   if(source==='Simon Willison'&&!/^\/profile\/simonwillison\.net\/post\/[\w-]+$/.test(url.pathname))continue
   if(url.protocol!=='https:'||url.username||url.password||url.port||url.pathname==='/'||
      !Object.hasOwn(newsDomains,source)||url.hostname.replace(/^www\./,'')!==newsDomains[source])continue
   if(!Number.isFinite(date)||date>Date.now()||!item.title?.trim())continue
   for(const key of [...url.searchParams.keys()]){
    if(/^utm_/i.test(key)||key==='f'&&url.searchParams.get(key)==='rss')url.searchParams.delete(key)
   }
   url.hash=''
   const title=item.title.trim().slice(0,300)
   const text=String(item.summary||'').replace(/<[^>]*>/g,' ').split('#欢迎关注')[0].replace(/\s+/g,' ').trim()
   const summary=text===title?'':text.slice(0,160)+(text.length>160?'…':'')
   const story={source,title,summary,url:url.href,date:new Date(date).toISOString()}
   for(const key of ['votes','comments']){
    if(Number.isSafeInteger(item[key])&&item[key]>=0)story[key]=item[key]
   }
   stories.push(story)
  }catch{}
 }
 return stories.sort((a,b)=>b.date.localeCompare(a.date))
}
for(const src of newsSources){
 const cache=preference('feed-'+src.name)
 if(Number.isFinite(cache?.time)&&Array.isArray(cache.items)){
  newsCache.set(src.name,{items:safeStories(cache.items,src.name),time:cache.time,cached:true})
 }
}
let savedNews=safeStories(preference('news-stars'))
const newsInterests=new Set([preference('news-interests')].flat().filter(term=>typeof term==='string'&&term.trim()))
function newsCategory(item){
 if(['x.com','bsky.app'].includes(newsDomains[item.source]))return '人物动态'
 if(item.source==='Hugging Face')return '研究论文'
 if(item.source==='Hacker News')return '社区讨论'
 return ['Google AI','OpenAI'].includes(item.source)?'官方发布':'中文精选'
}
function newsMatches(item,term){
 if(term==='论文'&&item.source==='Hugging Face')return true
 const text=item.source+' '+item.title+' '+item.summary
 return Object.hasOwn(newsTopics,term)?newsTopics[term].test(text):text.toLowerCase().includes(term.toLowerCase())
}
function mergedNews(){
 const urls=new Set(),titles=new Set(),list=[]
 for(const src of [...newsSources].reverse().sort((a,b)=>Number(!a.read)-Number(!b.read))){
  for(const item of newsCache.get(src.name)?.items||[]){
   if(['Hacker News','Hugging Face'].includes(item.source)&&src.name!==item.source){
    const live=newsCache.get(item.source)
    if(live&&!live.cached)continue
   }
   const title=item.title.toLowerCase().replace(/\s+/g,'')
   if(urls.has(item.url)||titles.has(title))continue
   titles.add(title)
   urls.add(item.url)
   list.push(item)
  }
 }
 return list.sort((a,b)=>b.date.localeCompare(a.date))
}

// 同一主题的转载不增加媒体数，同一篇文章只展示一次。
function newsRanking(list){
 if(newsBoard!=='中文话题'){
  const source=newsBoard==='论文投票'?'Hugging Face':'Hacker News'
  return list.filter(item=>item.source===source&&Number.isInteger(item.votes))
   .sort((a,b)=>b.votes-a.votes).slice(0,10)
 }
 const groups=[]
 for(const [topic,pattern] of Object.entries(newsTopics)){
  const items=list.filter(item=>newsCategory(item)==='中文精选'&&Date.parse(item.date)>Date.now()-2*newsDay&&pattern.test(item.title))
  if(items.length)groups.push({topic,items,count:new Set(items.map(item=>item.source)).size})
 }
 groups.sort((a,b)=>b.count-a.count||b.items.length-a.items.length)
 const used=new Set(),ranked=[]
 for(const {topic,items,count} of groups){
  const lead=items.find(item=>!used.has(item.url))
  if(!lead)continue
  used.add(lead.url)
  ranked.push({...lead,reason:topic+' · '+count+' 家媒体 / '+items.length+' 篇'})
 }
 return ranked
}
function newsBrief(list){
 const recent=list.filter(item=>Date.parse(item.date)>Date.now()-newsDay&&item.summary&&newsCategory(item)!=='社区讨论')
 const selected=[],sources=new Set()
 for(const item of recent){
  if(sources.has(item.source))continue
  selected.push(item)
  sources.add(item.source)
  if(selected.length===5)break
 }
 return [...selected,...recent.filter(item=>!selected.includes(item))].slice(0,5)
}
function newsChips(values,current,action){
 return values.map(value=>'<button type="button" data-'+action+' aria-pressed="'+current.has(value)+'">'+escapeText(value)+'</button>').join('')
}
function showInterests(){
 const choices=new Set([...Object.keys(newsTopics),'OpenAI','Claude','DeepSeek','Gemini','Tibo','Andrej Karpathy','Simon Willison',...newsInterests])
 $('#newsChoices').innerHTML=newsChips([...choices],newsInterests,'interest')
}
let visibleNews=[]
function displayNews(){
 if(!$('#feedList'))return
 const all=mergedNews()
 const latest=newsTab==='最新动态',ranked=newsTab==='热榜',brief=newsTab==='每日简报'
 $('#feedType').hidden=!latest
 $('#newsSettings').hidden=newsTab!=='兴趣订阅'
 $('#newsBoards').hidden=!ranked
 $('#newsTabs').innerHTML=newsChips(['最新动态','热榜','人物动态','每日简报','收藏','兴趣订阅'],new Set([newsTab]),'section')
 $('#newsBoards').innerHTML=newsChips(['中文话题','开发者讨论','论文投票'],new Set([newsBoard]),'board')
 let list=all
 let note='',empty='没有匹配的资讯。'
 if(latest)list=all.filter(item=>!newsType||newsCategory(item)===newsType)
 if(newsTab==='人物动态'){
  list=all.filter(item=>newsCategory(item)==='人物动态')
  note='X 经 FxEmbed 和公开监测快照获取 · Bluesky 公开动态 · 点击查看本人原帖。每 5 分钟检查，来源异常时显示已收录内容。'
  empty='暂未取得公开帖子，请稍后刷新。'
 }
 if(ranked){
  list=newsRanking(all)
  note={'中文话题':'近 48 小时按报道该话题的媒体数排名，篇数用于同分排序。每个话题展示一篇代表报道。',
   '开发者讨论':'Hacker News 首页的 AI 相关讨论，按社区得分排序。','论文投票':'Hugging Face 每日论文样本，按社区票数排序。'}[newsBoard]
  empty='当前样本暂无可排名条目，请稍后刷新。'
 }
 if(brief){
  list=newsBrief(all)
  note=new Date().toLocaleDateString('zh-CN',{month:'long',day:'numeric'})+' · 近 24 小时，优先选取不同来源的 5 条原文摘录。'
  empty='过去 24 小时暂无可用摘录。'
 }
 if(newsTab==='收藏'){
  list=savedNews
  empty='点击文章旁的星标，保存在当前浏览器。'
 }
 if(newsTab==='兴趣订阅'){
  list=all.filter(item=>[...newsInterests].some(term=>newsMatches(item,term)))
  empty=newsInterests.size?'目前没有命中订阅的文章。':'选择感兴趣的话题，或输入关键词。'
 }
 const term=newsQuery.trim().toLowerCase()
 visibleNews=list.filter(item=>(item.title+' '+item.summary+' '+item.source+' '+(item.reason||'')).toLowerCase().includes(term))
 $('#newsNote').textContent=note
 $('#feedList').innerHTML=visibleNews.map((item,index)=>{
  const starred=savedNews.some(saved=>saved.url===item.url)
  const score=item.source==='Hacker News'?item.votes+' 分 · '+(item.comments??0)+' 条评论':item.votes+' 票'
  const attribution=/消息称|爆料|据传|网传|传闻|被曝|^曝|传出/.test(item.title)?' · 待核实': ['OpenAI','Google AI'].includes(item.source)?' · 官方发布':''
  const detail=item.reason||(ranked?score:'')
  const action=item.source==='Hacker News'?'查看讨论':newsCategory(item)==='人物动态'?(newsDomains[item.source]==='x.com'?'X':'Bluesky')+' 原帖':'阅读原文'
  return '<article>'+(ranked||brief?'<b>'+String(list.indexOf(item)+1).padStart(2,'0')+'</b>':'')+
   '<a href="'+escapeText(item.url).replaceAll('"','&quot;')+'" target="_blank" rel="noopener noreferrer">'+
   '<small>'+escapeText(item.source)+attribution+' · '+newsTime(item.date)+(detail?'　'+detail:'')+'</small>'+
   '<strong>'+escapeText(item.title)+'</strong><p>'+escapeText(item.summary||action+' ↗')+'</p></a>'+
   '<button data-star="'+index+'" aria-label="'+(starred?'取消收藏':'收藏')+'" aria-pressed="'+starred+'">'+(starred?'★':'☆')+'</button></article>'
 }).join('')||'<p>'+(term?'没有匹配的资讯。':fetchingNews&&!all.length&&newsTab!=='收藏'?'正在获取动态…':empty)+'</p>'
 const statuses=newsSources.map(src=>{
  const entry=newsCache.get(src.name)
  return src.name+' · '+(entry?(entry.cached?'缓存 ':'获取 ')+newsTime(entry.time):fetchingNews?'获取中':'暂不可用')
 })
 $('#newsSources').textContent='页面可见时每 5 分钟检查订阅。以下为获取时间，文章时间见各条来源。 '+statuses.join('　/　')
 const cached=[...newsCache.values()].filter(entry=>entry.cached).length
 const newest=Math.max(...visibleNews.map(item=>Date.parse(item.date)))
 $('#feedStatus').textContent=visibleNews.length+' 条'+(visibleNews.length?' · 最新发布 '+newsTime(newest):'')+(cached?' · '+cached+' 个缓存源':'')
 $('#feedRefresh').disabled=fetchingNews
 $('#feedRefresh').textContent=fetchingNews?'更新中…':'立即刷新'
}
async function refreshNews(force=false){
 if(!$('#feedList,#atlasNews')||document.hidden||fetchingNews||(!force&&Date.now()-refreshTime<300000))return
 fetchingNews=true
 refreshTime=Date.now()
 displayNews()
 await Promise.allSettled(newsSources.map(async src=>{
  try{
   const response=await fetch(src.url,{signal:AbortSignal.timeout(13000),referrerPolicy:'no-referrer',cache:'no-store'})
   if(!response.ok)throw Error('请求失败')
   const items=safeStories(src.read?await src.read(response):await response.json(),src.name)
   if(!items.length&&src.name!=='Hacker News')throw Error('缺少有效条目')
   const data={time:Date.now(),items:items.slice(0,240)}
   newsCache.set(src.name,data)
   preference('feed-'+src.name,data)
  }catch{
   const old=newsCache.get(src.name)
   if(old)old.cached=true
  }
  if(src.name==='站内')displayNews()
 }))
 fetchingNews=false
 displayNews()
 document.dispatchEvent(new Event('news-updated'))
}
function newsPage(){
 main.innerHTML='<div class="newsDesk"><div class="newsHeading"><h1>AI 动态</h1><button id="feedRefresh" class="primary">立即刷新</button></div>'+
  '<section class="study-part"><div id="newsTabs" class="newsChips"></div>'+
  '<div class="newsTools"><input id="feedQuery" aria-label="搜索资讯" type="search" placeholder="搜索标题、摘要或来源">'+
  '<select id="feedType" aria-label="来源类型"><option>中文精选</option><option value="">全部来源</option><option>官方发布</option><option>研究论文</option><option>社区讨论</option></select></div>'+
  '<div id="newsBoards" class="newsChips"></div><div id="newsSettings"><div class="newsChips" id="newsChoices"></div>'+
  '<form class="newsTools"><input aria-label="订阅关键词" placeholder="输入关键词，如 NVIDIA" maxlength="40" required><button>添加订阅</button></form></div>'+
  '<p id="newsNote"></p><details><summary id="feedStatus" role="status"></summary><small id="newsSources"></small></details>'+
  '<div id="feedList"></div></section></div>'
 $('#feedQuery').value=newsQuery
 $('#feedType').value=newsType
 $('#feedQuery').oninput=event=>{newsQuery=event.target.value;displayNews()}
 $('#feedType').onchange=event=>{newsType=event.target.value;displayNews()}
 $('#feedRefresh').onclick=()=>refreshNews(true)
 function updateInterests(){
  if(!preference('news-interests',[...newsInterests]))alert('订阅未能保存到浏览器。')
  showInterests()
  displayNews()
 }
 $('#newsSettings form').onsubmit=event=>{
  event.preventDefault()
  const input=event.target.querySelector('input')
  if(input.value.trim())newsInterests.add(input.value.trim())
  input.value=''
  updateInterests()
 }
 $('.newsDesk').onclick=event=>{
  const button=event.target.closest('button')
  if(!button)return
  const value=button.textContent
  if(button.hasAttribute('data-section'))newsTab=value
  else if(button.hasAttribute('data-board'))newsBoard=value
  else if(button.hasAttribute('data-interest')){
   if(newsInterests.has(value))newsInterests.delete(value)
   else newsInterests.add(value)
   return updateInterests()
  }else if(button.hasAttribute('data-star')){
   const item=visibleNews[Number(button.dataset.star)]
   const filtered=savedNews.filter(saved=>saved.url!==item.url)
   const next=filtered.length===savedNews.length?[item,...savedNews]:filtered
   if(!preference('news-stars',next))return alert('收藏保存失败，请检查浏览器存储空间。')
   savedNews=next
  }else return
  displayNews()
 }
 showInterests()
 displayNews()
 refreshNews()
}
setInterval(()=>refreshNews(),30000)
document.addEventListener('visibilitychange',()=>refreshNews())
