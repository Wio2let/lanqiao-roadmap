const levels=['','入门','基础','进阶','困难','挑战']
const pid=i=>'L'+String(i+1).padStart(3,'0')
const bankRows=[
 ...problems.map((p,i)=>({...p,day:p.v2?p.day:sourceDay(p.day),type:'编程评测',i,key:pid(i),url:'#problem-'+(i+1)})),
 ...fills.map(p=>({...p,day:sourceDay(p.day),kind:problems[p.day-1].kind})),
 ...lessons.flatMap((l,i)=>l.quiz.map(([name],j)=>({type:'课堂自测',day:sourceDay(l.day),i:j,key:'Q'+l.day+'-'+(j+1),name,level:Math.min(5,problems[i].level+j),kind:problems[i].kind,url:'#quiz-'+l.day+'-'+j}))),
 ...qs.map(([id,name],i)=>({type:'洛谷拓展',key:'p'+id,name,i,kind:['输入输出','条件判断','循环','列表'][Math.floor(i/7)],level:[0,2,3,4,7,8,9,10,14,15,16,21,25].includes(i)?1:2,url:'https://www.luogu.com.cn/problem/P'+id}))
]
const topics=[...new Set(bankRows.map(r=>r.kind))]
const initFilters={type:'全部',level:'',topic:'',order:'从易到难',search:'',status:'',page:0}
const filters={...initFilters}
const levelTag=n=>'<span class="difficulty lvl'+n+'">'+levels[n]+'</span>'
function picker(name,label,options){
 return '<label>'+label+'<select id="'+name+'">'+options.map(k=>'<option value="'+k+'" '+(k===filters[name]?'selected':'')+'>'+(k||'全部')+'</option>').join('')+'</select></label>'
}
function bank(){
 main.innerHTML=`<h1>练习题库</h1><p>编程题通过 ${problems.filter((_,i)=>state[pid(i)]).length} / ${problems.length}　·　填空答对 ${fills.filter(f=>state[f.key]).length} / ${fills.length}　·　${topics.length} 个专题　·　难度为本站建议</p>
 <div class="filters bank-tabs" role="group" aria-label="题目类型">${['全部','编程评测','结果填空','课堂自测','洛谷拓展'].map(k=>`<button data-type="${k}" aria-pressed="${filters.type===k}" class="${filters.type===k?'chosen':''}">${k} <small>${bankRows.filter(r=>k==='全部'||r.type===k).length}</small></button>`).join('')}</div>
 <div class="tools">
 <label>搜索<input type="search" placeholder="题目、编号、知识点" id="search"></label>
 ${picker('topic','专题',['',...topics])}
 ${picker('level','难度',levels)}
 ${picker('order','排序',['从易到难','从难到易','课程顺序'])}
 ${picker('status','进度',['','未完成','已完成'])}
 </div><div id="matches"></div><a class="resource" target="_blank" rel="noopener" href="https://www.lanqiao.cn/paper/">蓝桥杯历年真题卷 ↗</a>`
 $('#search').value=filters.search
 document.querySelectorAll('.tools input,.tools select').forEach(el=>el.oninput=()=>{filters[el.id]=el.value;filters.page=0;matches()})
 const buttons=main.querySelectorAll('[data-type]')
 buttons.forEach(el=>el.onclick=()=>{
  filters.type=el.dataset.type
  filters.page=0
  for(const button of buttons){
   button.classList.toggle('chosen',button===el)
   button.setAttribute('aria-pressed',String(button===el))
  }
  syncSegments()
  matches()
 })
 matches()
}
function matches(){
 const {type,level,topic,status,order,search}=filters
 const list=bankRows.filter(r=>(type==='全部'||r.type===type)&&(!level||levels[r.level]===level)&&(!topic||topic===r.kind)&&(!status||!!state[r.key]===(status==='已完成'))&&[r.key,r.name,r.kind,r.text,r.kind.includes('DP')?'动态规划':'',r.kind==='深度优先'?'DFS':'',r.kind==='广度优先'?'BFS':'',r.day?course[r.day-1].title:''].join(' ').toLowerCase().includes(search.trim().toLowerCase()))
 list.sort((a,b)=>order==='课程顺序'?(a.day||121)-(b.day||121):(a.level-b.level)*(order==='从易到难'?1:-1))
 const pages=Math.max(1,Math.ceil(list.length/20)),page=filters.page=Math.min(pages-1,filters.page)
 $('#matches').innerHTML=`<div class="resultHead"><small>匹配 ${list.length} 题</small><button id="clear">清除筛选</button></div>
 <section>${list.slice(20*page,20*page+20).map(r=>{
 const external=!r.day
 return `<div class="problemRow">${external?`<input type="checkbox" data-mark="${r.key}" aria-label="洛谷题完成" ${state[r.key]?'checked':''}>`:''}<a href="${r.url}" ${external?'target="_blank" rel="noopener"':''}>${levelTag(r.level)}<div>${escapeText(r.name)}<small>${r.key.toUpperCase()} · ${r.kind} ${r.day?' · Day '+num(r.day):''}</small></div><small>${state[r.key]?'✓ 已完成':r.type}</small></a></div>`
 }).join('')||'<div class="empty">当前条件下没有题目，试试清除筛选。</div>'}</section>
 <div class="pager"><button id="prev" ${page?'':'disabled'}>上一页</button>${page+1} / ${pages}<button id="next" ${page+1===pages?'disabled':''}>下一页</button></div>`
 $('#clear').onclick=()=>{Object.assign(filters,initFilters);render()}
 for(const [k,v] of [['prev',-1],['next',1]])$('#'+k).onclick=()=>{filters.page+=v;matches();scrollTo(0,0)}
}
function exerciseLinks(day){
 return fills.filter(f=>f.day===day).map(f=>`<a class="toTest" href="${f.url}">${levelTag(f.level)}${f.name}<small>${state[f.key]?'✓ 已答对':'填空 →'}</small></a>`).join('')+problems.map((p,i)=>p.v2||p.day!==day?'':`<a class="toTest" href="#problem-${i+1}">${levelTag(p.level)}${p.name}<small>${state[pid(i)]?'✓ 已通过':'去评测 →'}</small></a>`).join('')
}

