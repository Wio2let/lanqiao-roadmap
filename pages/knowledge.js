// 分类按新版日号组织，跨阶段的概念共用同一检索入口。
const knowledgeGroups = {
  '编程与语法':[1,2,3,4,6,7,8,9,10,11,12,15,16,17,22,23,24,25],
  '调试与测试':[5,27,28,29,30,105,109,116,118,120],
  '容器与数据结构':[13,14,18,19,20,21,31,53,54],
  '算法与复杂度':[32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,67,68,69,70,95,96,97,98,99],
  '递归与搜索':[26,51,52,56,57,58,59,60,61,62,63,64,65,66,85,86,87],
  '递推与动态规划':[71,72,73,74,75,76,77,78,79,80,81],
  '图论':[55,82,83,84,100],
  '数论与位运算':[88,89,90,91,92,93,94],
  '竞赛训练':[101,102,103,104,106,107,108,110,111,112,113,114,115,117,119]
}
const knowledgeFilter={query:'',phase:'',group:''}
const groupOf = day => Object.keys(knowledgeGroups).find(key=>knowledgeGroups[key].includes(day))
const knowledgeLevels=['','入门','基础','进阶','提高','综合']

function knowledge(day){
  const c=course[Number(day)-1]
  if(c) return conceptPage(c)
  main.innerHTML=`<div class="kb">
    <div class="kb-heading"><h1>系统知识库</h1><a href="#syntax">Python 语法手册 →</a></div>
    <p>按名称、函数或错误提示查找。打开条目，查看先修知识和示例。</p>
    <div class="kb-controls">
      <label>关键词<input type="search" placeholder="例如 input()、递归、IndexError" autocomplete="off"></label>
      <label>阶段<select><option value="">全部阶段</option>${phases.map(([title],i)=>`<option value="${i}">${i} · ${title}</option>`).join('')}</select></label>
      <label>分类<select><option value="">全部分类</option>${Object.keys(knowledgeGroups).map(g=>`<option>${g}</option>`).join('')}</select></label>
    </div>
    <div class="kb-heading"><small role="status"></small><button>清除筛选</button></div>
    <div class="kb-list"></div>
  </div>`
  const controls=main.querySelectorAll('.kb-controls input,.kb-controls select')
  const list=main.querySelector('.kb-list')
  const norm=s=>s.normalize('NFKC').toLowerCase().replace(/\(\)/g,'').trim()
  const index=course.map(item=>{
    const {day,src,title,id,mini,plus,code,goal,rule,reason,bad,fix}=item
    const syntax=src>0&&src<=20?syntaxChapters[src-1].sections.map(s=>[s.title,s.keys,s.code].join(' ')):[]
    const fields=[id,title,observations[day-1].errorType,terms[day]||'',...syntax,mini,plus,code,goal,rule,reason,bad,fix]
    return {item,group:groupOf(day),fields:fields.map(norm)}
  })
  function filter(){
    const {phase,group,query}=knowledgeFilter
    const q=norm(query).replace(/^(?:list|str|dict|set)?\.(?=[a-z])/,'')
    const word=/^[a-z_]\w*$/.test(q)?new RegExp('\\b'+q+'\\b'):null
    const found=[]
    for(const entry of index){
      if(phase && String(entry.item.phase)!==phase || group && entry.group!==group)continue
      const rank=entry.fields.findIndex(s=>word?word.test(s):s.includes(q))
      if(rank>=0)found.push({...entry,rank})
    }
    main.querySelector('.kb [role=status]').textContent=`共 ${found.length} 条知识档案`
    list.innerHTML=found.sort((a,b)=>a.rank-b.rank).map(({item:c,group})=>`<a class="kb-tile" href="#concept-${c.day}">
      <small>Day ${num(c.day)}　·　${group}</small>
      <strong>${escapeText(c.title)}</strong><p>${escapeText(c.goal)}</p>
      <small>${knowledgeLevels[c.level]}　·　${progressFor(c.day).status}</small>
    </a>`).join('')||'<p>没有匹配条目。试试更短的关键词，或清除筛选条件。</p>'
  }
  function sync(){
    controls.forEach((el,i)=>{
      const key=['query','phase','group'][i]
      el.value=knowledgeFilter[key]
      el.oninput=()=>{knowledgeFilter[key]=el.value;filter()}
    })
    filter()
  }
  main.querySelector('.kb-heading button').onclick=()=>{Object.assign(knowledgeFilter,{query:'',phase:'',group:''});sync()}
  sync()
}

function conceptPage(c){
  const missing=c.pre.filter(n=>!progressFor(n).mastered)
  const state=progressFor(c.day)
  const jumps=`<div class="kb-links"><a href="#day-${c.day}">学习本课</a><a href="#lab-${c.day}">在实验室运行</a><a href="#practice-${c.day}">对应练习</a></div>`
  main.innerHTML=`<div class="kb kb-page">
    <div class="kb-heading"><a href="#knowledge">← 返回知识库</a><small>${c.id} · Day ${num(c.day)} · ${state.status}</small></div>
    <h1>${escapeText(c.title)}</h1>
    <p>阶段 ${c.phase} · ${phases[c.phase][0]}　/　${groupOf(c.day)}　/　${knowledgeLevels[c.level]}</p>
    ${jumps}
    <section>
      <h2>先修知识</h2>
      <p>${c.pre.map(conceptLink).join('、')||'无需编程经验，可以直接开始。'}</p>
      ${missing.length?`<div class="guide">尚未通过掌握测试，建议先复习 ${missing.map(conceptLink).join('、')}。</div>`:''}
      <h2>概念与用法</h2>
      ${[terms[c.day],c.body,c.rule,c.walk].filter(Boolean).map(s=>'<p>'+escapeText(s)+'</p>').join('')}
      <h2>代码示例</h2>${sample(c.code,c.output,c.input)}
      <p>${escapeText(c.experiment)}</p>
      <h2>错误与修复</h2>${correction(c)}
      <h2>接下来可以学</h2><p>${c.follow.map(conceptLink).join('、')||'<a href="#road">返回学习路线，继续本阶段课程</a>'}</p>
      ${c.src>0&&c.src<=20?`<a href="#syntax-${c.src}">查阅本节语法手册 →</a>`:''}
      ${jumps}
    </section>
  </div>`
}
