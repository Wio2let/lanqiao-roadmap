// 课程正文和用户输入统一用纯文本呈现。
const escapeText = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const drafts = new Map()
// 前二十天先用具体数值手算，再观察程序。
const beginner = [
  '先认识代码里的符号。length 读作“长”，width 读作“宽”，名字由你决定，但 Python 区分大小写。print 是自带的输出工具，圆括号中放想显示的内容。自己敲代码时，切换到英文输入法输入括号和运算符。每条指令另起一行。试着只把第一行的 10 改成 8，面积和周长会一起改变。',
  '先算 7 ÷ 2，得到商 3 余 1。普通除法 7 / 2 得到小数 3.5，叫浮点数。比较 print(3 * 2) 和 print("3" * 2)，前者计算 6，后者把文字重复两次。试试 print(type(3)) 和 print(type("3"))，输出中的 int 代表整数，str 代表字符串。',
  '先别改代码。在「标准输入」框里保留一行 3 5，点击运行。再在第二行之后插入 print(parts)，看看中间结果。若只有一个数，第三行分给两个人时就会不够，出现 ValueError。可以把输入换回两个数再试。正式交题时记得删去额外输出。',
  '想象程序拿着 -3 从上往下检查。它不等于 0，再检查除以 2 的余数，余数不为 0，于是走最后一支。if、elif、else 要在同一列，受它们控制的 print 要向右缩进四格。空格要用半角，冒号也用英文。',
  '可以把 total 看作账本。第一轮 i 为 1，账本由 0 变成 1；第二轮 i 为 2，账本由 1 变成 3。试着在累加语句下一行同样缩进四格写 print(i, total)，你就能看到每笔变化。最后一行顶格书写，表示循环外的工作。',
  '手指沿代码走一遍。n 变成 2 时，continue 让程序跳回 while 那一行，因此这轮既不比较 5 也不打印。n 变成 7 时，break 让整个循环结束。若运行很久没有结果，点「停止运行」，检查变量有没有朝终点靠近。',
  '把行号固定为 3，内层循环就是 range(1, 4)。j 依次为 1、2、3，所以这一行打印 3、6、9。对比两个 print 的缩进：乘法每格执行一次，换行每行执行一次。把最后的 print 再向右移四格，看看版式怎么变化。',
  '先在纸上画四格，从左到右写下标 0、1、2、3。append 在原有格子后增加一格，赋值只改已有格子。执行完后试着读取 a[4]，Python 会提示超出范围。因为四个格子最后一个下标是 3。',
  '在四个数之间画出五条分隔线，编号 0 到 4。切片 [1:3] 就是拿第 1 条线和第 3 条线之间的数，共两项。运行 print(a, b) 对照排序前后。若想保留原列表，避免把 a 本身重新赋成排序结果。',
  '点号后是这段文字能做的操作。lower() 会返回小写的新串，replace 的第一个参数是旧内容，第二个参数是替换内容。连续两个引号表示长度为零的空串。运行 print(s, t) 验证原始文字 s 仍然保留。',
  '用 banana 的前三个字符练习。读到 b 时，从默认的零加到 1，读完 a、n 后三个键的值都是 1。再读 a 时，取到旧值 1，累加成 2。把 print(cnt) 缩进到循环中能看到字典逐步长大。',
  '把 seen 当作签到表。第一次走到 (1, 2) 时登记，第二次走到相同位置时不会再多一个人。用 print((1, 2) == (2, 1)) 看看顺序是否重要。集合没有可用的位置下标，需要按顺序保存时还要用列表。',
  '先读 a[1]，得到第二行 [4, 5, 6]；再读这一行的下标 2，得到 6。把 print(r, c, a[r][c]) 放到最内层，前面要留八个空格。观察 c 何时从头开始，r 又在什么时候变化。',
  '先在纸上写两行数字。第一列从底部向上是 4、1，第二列是 5、2，第三列是 6、3。推导式里的 r 代表整行列表，c 才是列号。可以先单独打印 a[::-1]，确认倒过来的是行的顺序。',
  '把函数当作一道可重复使用的计算题。area(3, 5) 让 w 临时代表 3、h 代表 5。函数里的 return 会把 15 交回原来调用的地方。若换成 print，虽然能看见数字，调用处却收到 None，后面的加法就会失败。',
  '不用记整段表达式，先拆成两条。能被 400 整除直接算闰年。其余年份要同时满足能被 4 整除、不能被 100 整除。1900 和 2000 都能被 4 整除，恰好能暴露只写一条规则的错误。',
  '49 和 64 是相邻的完全平方数，50 夹在两者之间，所以整数平方根是 7。isqrt 要求输入非负整数。gcd 是 greatest common divisor 的缩写，18 和 24 都能被 6 整除，没有更大的共同因数。',
  '看一眼程序输出中每对圆括号，那是一次选出的两个字符。permutations 和 combinations 本来会逐项产生结果，用 list 才能一次展示全部。练习时从三个字符开始，不要对很长的字符串直接生成所有排列。',
  '若看到红色错误信息或 Traceback，从末尾找错误名称，再往上找“课堂代码”旁的 line 数字。line 3 就是第 3 行。比如这里把输入中的 3 改为 2 会在第 3 行触发断言，原因却来自输入框的数据数量。',
  '先挡住示例独立写一遍。把 59、60、60、90 依次送入程序，人数应从 0 变成 0、1、2、3；集合只保留 59、60、90。若你能说明两种统计为什么碰巧都是 3，就再用 60、60、60 测一次，答案应为 3 和 1。'
]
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
    ${day===1?'<div class="guide">第一次写代码？先点「运行代码」，看看下方出现了什么。对照逐行解释读一遍，再改数字、重新运行。无需安装 Python。</div>':''}
    ${paper?`<div class="guide">第 ${range} 天 · ${topic}。目标是${task}。<a href="https://www.lanqiao.cn/paper/" target="_blank" rel="noopener">打开真题卷 ↗</a></div>`:''}
    <h3>${mock?'交卷后再看 · 原创复盘题':'知识讲解'}</h3>
    <p class="prose">${escapeText(data.body)}</p>
    ${beginner[day-1]?`<h3>跟着做一遍</h3><p class="prose">${beginner[day-1]}</p>`:''}
    ${tip?`<p class="focus">想一想，${tip}？</p>`:''}
    <div class="editorHead"><h3>动手写 Python</h3><button id="restore">还原示例</button></div>
    <textarea id="source" aria-label="Python 代码" autocapitalize="off" spellcheck="false" wrap="off" rows="${Math.min(data.lines.length+1,17)}"></textarea>
    <details class="stdin" ${draft.input?'open':''}><summary>标准输入 · 供 input() 读取</summary>
    <textarea id="stdin" aria-label="标准输入" rows="${Math.max(2,draft.input.split('\n').length)}" placeholder="按题意输入数据，每次 input() 读取一行"></textarea></details>
    <div class="runRow"><button class="primary" id="run">▷　运行代码</button><small>首次运行需联网加载 Python，代码在浏览器执行</small></div>
    <pre class="out" id="out" aria-live="polite">运行结果将显示在这里</pre>
    <details><summary>对照原始示例的输出</summary><pre class="out">${escapeText(expected[day-1])}</pre></details>
    <h3>逐行解释</h3>
    <div class="steps">${data.lines.map(([code,note],i)=>`<div><b>${i+1}</b><div><code>${escapeText(code.trimStart())}</code><p>${escapeText(note)}</p></div></div>`).join('')}</div>
    <h3>独立练习</h3>
    ${data.quiz.map(([q,a],i)=>`<div class="quiz"><b>练习 ${i+1}</b><p class="prose">${escapeText(q)}</p>
      <button class="backCode">回到代码区 ↑</button><details><summary>查看思路与答案</summary><p>${escapeText(a)}</p></details></div>`).join('')}
    ${practice?'<h3>拓展题 · 洛谷</h3>'+practice:!paper?'<a class="resource" href="https://www.lanqiao.cn/problems/" target="_blank" rel="noopener">在蓝桥云课练习同类题 ↗</a>':''}
    <details><summary>查看本阶段完整手册</summary><article>${chapters[index+2][1]}</article></details>
    <div class="actions"><button data-day="${day-1}" ${day===1?'disabled':''}>上一天</button><button class="primary" data-finish="${day}">${done(day)?'撤销完成':'标记完成'}</button><button data-day="${day+1}" ${day===120?'disabled':''}>下一天</button></div>`
  const editor=$('#source'), stdin=$('#stdin'), out=$('#out'), run=$('#run')
  editor.value=draft.source
  stdin.value=draft.input
  function remember(){drafts.set(day,{source:editor.value,input:stdin.value})}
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
})
