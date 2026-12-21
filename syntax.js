function manual(day, section) {
  const chapter = syntaxChapters.find(c => c.day === day) || syntaxChapters[0]
  const esc = s => escapeText(String(s))
  const prose = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>')
  const link = c => '#syntax-' + c.day
  const adjacent = (offset, label) => {
    const c = syntaxChapters[chapter.day - 1 + offset]
    return c ? `<a href="${link(c)}">${label} · ${esc(c.title)}</a>` : ''
  }
  function grid(rows) {
    return `<div class="ref-table"><table>${rows.map((row,i) => {
      const cell = i ? 'td' : 'th'
      return '<tr>' + row.map(v => '<'+cell+'>'+prose(v)+'</'+cell+'>').join('') + '</tr>'
    }).join('')}</table></div>`
  }
  function example(s,i) {
    return `<div class="ref-example">
      <div><b>Python</b><button type="button" data-copy="${i}">复制代码</button></div>
      <pre>${esc(s.code)}</pre>
      <div class="ref-io"><div><small>标准输入</small><pre>${s.input ? esc(s.input) : '无需输入，直接运行'}</pre></div>
      <div><small>运行结果</small><pre>${esc(s.output)}</pre></div></div>
    </div>`
  }
  main.innerHTML = `<div class="ref">
    <aside>
      <h2>Python 语法手册</h2>
      <input type="search" placeholder="查 input()、变量、//" aria-label="搜索 Python 语法" autocomplete="off">
      <div class="ref-results" aria-live="polite"></div>
      <details open><summary>章节目录</summary><div class="ref-toc">
        ${syntaxChapters.map(c => `<a href="${link(c)}" ${c === chapter?'aria-current="page"':''}><small>${num(c.day)}</small>${esc(c.title)}</a>`).join('')}
      </div></details>
    </aside>
    <article>
      <div class="ref-top"><small>Python 入门　/　第 ${num(chapter.day)} 章</small><a href="#day-${sourceDay(chapter.day)}">动手练习 ↗</a></div>
      <h1>${esc(chapter.title)}</h1>
      <p>${prose(chapter.intro)}</p>
      <div class="ref-outline">${chapter.sections.map((s,i)=>`<button data-jump="${i}">${esc(s.title)}</button>`).join('')}</div>
      ${chapter.sections.map((s,i)=>`<div class="ref-part" tabindex="-1">
        <h2>${esc(s.title)}</h2><p>${prose(s.text)}</p>
        ${s.table ? grid(s.table) : ''}
        ${s.code ? example(s,i) : ''}
        ${s.tip ? '<p class="ref-tip">'+prose(s.tip)+'</p>' : ''}
      </div>`).join('')}
      <a class="ref-go" href="#day-${sourceDay(chapter.day)}">打开第 ${sourceDay(chapter.day)} 天的代码编辑器与练习 →</a>
      <div class="ref-top">${adjacent(-1,'上一章')}${adjacent(1,'下一章')}</div>
      <p class="ref-credit">编排参考 <a href="https://github.com/jackfrued/Python-100-Days/blob/master/Day01-20/03.Python语言中的变量.md" target="_blank" rel="noopener">Python-100-Days · Python 语言中的变量 ↗</a></p>
    </article>
  </div>`
  const root = main.querySelector('.ref')
  const input = root.querySelector('input')
  const results = root.querySelector('.ref-results')
  const toc = root.querySelector('details')
  function reveal(index){
    const part=root.querySelectorAll('.ref-part')[index]
    if(!part)return
    part.focus({preventScroll:true})
    part.scrollIntoView({block:'start'})
  }
  if(section)requestAnimationFrame(()=>reveal(section-1))
  toc.open = !matchMedia('(max-width: 760px)').matches
  toc.querySelector('.ref-toc').scrollTop = Math.max(0,toc.querySelector('[aria-current]').offsetTop - 105)
  const normalize = s => s.normalize('NFKC').toLowerCase().replace(/\s+/g,'').replace(/\(\)/g,'')
  input.oninput = () => {
    const q = normalize(input.value).replace(/^(?:list|str|dict|set)?\.(?=[a-z])/,'')
    toc.hidden = !!q
    if(!q){results.innerHTML='';return}
    const hits = []
    for(const c of syntaxChapters) {
      c.sections.forEach((s,i)=>{
        const fields = [s.title,s.keys,c.title,s.table?.flat().join(' '),s.text,s.tip,s.code,c.intro]
        const matches = /^[a-z_]\w*$/.test(q) ? new RegExp('\\b'+q+'\\b','i') : null
        const rank = fields.findIndex(f=>f && (matches ? matches.test(String(f)) : normalize(String(f)).includes(q)))
        if(rank>=0) hits.push({c,s,i,rank})
      })
    }
    results.innerHTML = hits.length ? hits.sort((a,b)=>a.rank-b.rank).map(({c,s,i}) =>
      `<button data-target="${c.day}" data-jump="${i}"><small>${num(c.day)} · ${esc(c.title)}</small>${esc(s.title)}</button>`).join('') : '<p>没找到，试试“输入”或“切片”。</p>'
  }
  input.onkeydown=e=>{
    if(e.key==='Enter' && !e.isComposing) results.querySelector('button')?.click()
    if(e.key==='Escape'){input.value='';input.oninput()}
  }
  root.onclick=async e=>{
    const button=e.target.closest('button')
    if(!button) return
    const {copy,jump,target}=button.dataset
    if(copy!=null){
      try{
        await navigator.clipboard.writeText(chapter.sections[copy].code)
        button.textContent='已复制'
        setTimeout(()=>button.textContent='复制代码',1800)
      }catch{
        const range=document.createRange()
        range.selectNodeContents(button.parentElement.nextElementSibling)
        getSelection().removeAllRanges()
        getSelection().addRange(range)
        button.textContent='已选中，请手动复制'
      }
      return
    }
    const hash='#syntax-'+(target||chapter.day)+'-'+(Number(jump)+1)
    if(location.hash===hash)reveal(Number(jump))
    else location.hash=hash
  }
}
