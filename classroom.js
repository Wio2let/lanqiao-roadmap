// 课程正文和用户输入统一用纯文本呈现。
const escapeText = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const drafts = new Map()
let runtime, timer, activeRun
function stopPython(message){
  clearTimeout(timer)
  runtime?.terminate()
  runtime = null
  if(activeRun) activeRun(message)
}
function navigateDay(day){
  history.replaceState(null,'','#day-'+day)
  lesson(day)
}
function lesson(day){
  if(activeRun) stopPython('已停止')
  const data = lessons[day-1], index = stage(day)
  const source = data.lines.map(([line])=>line).join('\n')
  const draft = drafts.get(day) || {source, input:data.input}
  const [range,topic,task,tip] = rows.find(([range])=>day<=Number(range.split('～').pop()))
  const practice = linked[day]?.map(j=>question(qs[j])).join('')
  const paper = day>=96
  const mock = day===111 || day===114
  const mainBody = $('dialog section')
  mainBody.innerHTML = `
    <small>第 ${index+1} 阶段 · ${stages[index]}　/　Day ${num(day)}</small>
    <h2 id="lessonTitle">${titles[day-1]}</h2>
    ${day<=20?`<a class="syntax-entry" href="#syntax-${day}">查语法 · ${syntaxChapters[day-1].title} →</a>`:''}
    ${day===1?'<div class="guide">第一次写代码？点一下「运行代码」就可以开工啦！改错了也别慌，旁边有「还原示例」帮你回到起点。</div>':''}
    ${paper?`<div class="guide">这轮咱们练什么？第 ${range} 天，${topic}。做完别急着翻篇，记得${task}。<a href="https://www.lanqiao.cn/paper/" target="_blank" rel="noopener">打开真题卷 ↗</a></div>`:''}
    <h3>${mock?'交卷后再看 · 原创复盘题':'先猜一猜'}</h3>
    <p class="prose">${escapeText(data.body)}</p>
    <h3>停一下，咱们动手试试</h3><p class="prose">${escapeText(data.walk)}</p>
    ${tip?`<p class="focus">给自己出个小考题，${tip}？</p>`:''}
    <div class="editorHead"><h3>轮到你写 Python 了</h3><button id="restore">还原示例</button></div>
    <textarea id="source" aria-label="Python 代码" autocapitalize="off" spellcheck="false" wrap="off" rows="${Math.min(data.lines.length+1,17)}"></textarea>
    <p id="inputHint">这段示例无需输入，直接点击「运行代码」。</p>
    <details class="stdin" hidden><summary>标准输入 · 每次 input() 读一行</summary>
    <textarea id="stdin" aria-label="标准输入" rows="${Math.max(2,draft.input.split('\n').length)}" placeholder="按题意输入数据，每次 input() 读取一行"></textarea></details>
    <div class="runRow"><button class="primary" id="run">▷　运行代码</button><small>首次运行需联网加载 Python，代码在浏览器执行</small></div>
    <pre class="out" id="out" aria-live="polite">运行结果将显示在这里</pre>
    <details><summary>对照原始示例的输出</summary><pre class="out">${escapeText(expected[day-1])}</pre></details>
    <h3>拆开看看，每一行干了什么？</h3>
    <div class="steps">${data.lines.map(([code,note],i)=>`<div><b>${i+1}</b><div><code>${escapeText(code.trimStart())}</code><p>${escapeText(note)}</p></div></div>`).join('')}</div>
    <h3>写完就能判 · 课后挑战</h3>${exerciseLinks(day)}<h3>想好再揭晓 · 课堂练习</h3>
    ${data.quiz.map(([q,a],i)=>`<div class="quiz"><label><input type="checkbox" data-mark="Q${day}-${i+1}" ${state['Q'+day+'-'+(i+1)]?'checked':''}> <b>练习 ${i+1} · 想明白了就打勾</b></label><p class="prose">${escapeText(q)}</p>
      <button class="backCode">回到代码区 ↑</button><details><summary>想好了吗？揭晓答案</summary><p>${escapeText(a)}</p></details></div>`).join('')}
    ${practice?'<h3>拓展题 · 洛谷</h3>'+practice:!paper?'<a class="resource" href="https://www.lanqiao.cn/problems/" target="_blank" rel="noopener">在蓝桥云课练习同类题 ↗</a>':''}
    <details><summary>还想再捋一遍？翻翻阶段手册</summary><article>${chapters[index+2][1]}</article></details>
    <div class="actions"><button data-day="${day-1}" ${day===1?'disabled':''}>上一天</button><button class="primary" data-finish="${day}">${done(day)?'撤销完成':'标记完成'}</button><button data-day="${day+1}" ${day===120?'disabled':''}>下一天</button></div>`
  const editor=$('#source'), stdin=$('#stdin'), out=$('#out'), run=$('#run')
  editor.value=draft.source
  stdin.value=draft.input
  function showInput(){
    const box=stdin.closest('details')
    const needsInput=/\binput\s*\(|\bstdin\b/.test(editor.value)
    if(needsInput && box.hidden)box.open=true
    box.hidden=!needsInput
    $('#inputHint').hidden=needsInput
  }
  showInput()
  function remember(){drafts.set(day,{source:editor.value,input:stdin.value});showInput()}
  editor.oninput=stdin.oninput=remember
  editor.onkeydown=e=>{
    if(e.key==='Tab'&&!e.shiftKey){
      e.preventDefault()
      editor.setRangeText('    ',editor.selectionStart,editor.selectionEnd,'end')
      remember()
    }
    if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();run.click()}
  }
  mainBody.querySelectorAll('.backCode').forEach(b=>b.onclick=()=>editor.scrollIntoView({block:'center'}))
  $('#restore').onclick=()=>{
    if(activeRun)stopPython('已停止')
    editor.value=source
    stdin.value=data.input
    remember()
    out.textContent='已还原示例，可以重新运行'
  }
  run.onclick=()=>{
    if(activeRun){stopPython('已停止运行');return}
    out.textContent=runtime?'正在执行…':'正在加载 Python，首次约需下载 12 MB…'
    run.textContent='停止运行'
    activeRun=msg=>{
      clearTimeout(timer)
      out.textContent=msg
      run.textContent='▷　运行代码'
      activeRun=null
    }
    try{
      runtime ||= new Worker('python-worker.js')
      const fail=()=>stopPython('Python 加载失败。请确认已联网并使用在线网址打开，再点运行重试。仍可展开下方示例输出学习。')
      runtime.onerror=fail
      timer=setTimeout(fail,90000)
      runtime.onmessage=({data})=>{
        if(data.error)return fail()
        if(data.ready){
          clearTimeout(timer)
          out.textContent='正在执行…'
          timer=setTimeout(()=>stopPython('运行超过 8 秒，已停止。检查循环终止条件或缩小数据规模。'),8000)
        }else if(activeRun) activeRun(data.result||'程序执行结束，没有输出。试试 print()。')
      }
      runtime.postMessage({code:editor.value,input:stdin.value})
    }catch{stopPython('无法启动 Python。请通过在线网址打开网页。')}
  }
  modal.setAttribute('aria-labelledby','lessonTitle')
  if(!modal.open) modal.showModal()
  modal.scrollTop=0
}
document.querySelector('dialog').addEventListener('close',()=>{
  if(activeRun)stopPython('已停止')
  if(location.hash.startsWith('#day-'))history.replaceState(null,'','#road')
  if(/^#(quiz|problem|fill)-/.test(location.hash))history.replaceState(null,'','#bank')
})
