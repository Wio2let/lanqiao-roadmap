let playback
const labDrafts=new Map()
function labPage(day){
 const c=course[day-1],draft=labDrafts.get(day)||{code:c.code,input:c.input}
 main.innerHTML=`<div class="lab"><div class="actions"><h1>Python 实验室</h1><a class="v-link" href="#day-${day}">回到第 ${day} 课</a></div>
 <div class="filters">${[[1,'输出'],[10,'循环'],[26,'递归'],[56,'DFS'],[62,'BFS'],[72,'动态规划'],[77,'背包']].map(([d,t])=>'<a href="#lab-'+d+'">'+t+'</a>').join('')}</div>
 <div class="guide"><b>${num(day)}　${escapeText(c.title)}</b>　${escapeText(c.experiment)}</div>
 <div class="labgrid"><section>
 <div class="actions"><h2>编辑代码</h2><button id="resetLab">还原示例</button></div>
 <textarea wrap="off" id="labcode" aria-label="Python 代码" spellcheck="false" autocapitalize="off" rows="${Math.min(17,c.lines.length+3)}"></textarea>
 <details id="labin"><summary>标准输入 · 每次 input() 读取一行</summary><textarea id="labdata" aria-label="标准输入" rows="3"></textarea></details>
 <p id="nothing">本例无需输入。直接点击「运行代码」。</p>
 <div class="actions"><button class="primary" id="execute">运行代码</button><small>Ctrl + Enter</small></div>
 <h3>运行结果</h3><pre class="out" aria-live="polite" id="labout">尚未运行</pre>
 <p id="runhint">首次使用需要联网加载 Python。只运行自己信任的代码。</p>
 <details><summary>课本示例输出</summary><pre class="out">${escapeText(c.output)}</pre></details>
 <a class="v-link" href="#practice-${day}">练习本课题目 →</a>
 </section>
 <section><h2>逐步回放</h2>
 <p>运行后按真实执行顺序回看。点击行号设置停靠点，播放到该行就暂停。回放不会改变已运行的程序。</p>
 <div class="labcontrols">${['上一步','下一步','播放','回到开头'].map((t,i)=>'<button id="step'+i+'" disabled>'+t+'</button>').join('')}</div>
 <input id="timeline" aria-label="拖动查看执行步骤" type="range" min="0" max="1" value="0" disabled>
 <p id="where" aria-live="polite">点击运行后开始记录</p>
 <div id="codeTrace"></div><div id="frame"></div>
 <details><summary>回放范围</summary><p>单次最多显示 800 次事件或约 150 万字符。深层调用只展示最近 16 层，容器只显示前 20 项。每一步展示该行执行前的变量。要看赋值后的新值，请点下一步。</p></details>
 </section></div>
 <details><summary>实验 · 比较两种写法的执行次数</summary><article><p>同样求数组中所有下标对的数量。一种用双层循环逐对计数，另一种直接计算 n × (n−1) ÷ 2。选择数据规模后，观察 Python 实际触发的行事件。它能比较本例工作量，不等于真实耗时。</p>
 <div class="labcontrols">${[10,30,100].map(n=>'<button data-scale="'+n+'">n = '+n+'</button>').join('')}</div><pre class="out" id="cost">请选择数据规模</pre></article></details></div>`
 const editor=$('#labcode'),stdin=$('#labdata'),result=$('#labout'),hint=$('#runhint'),run=$('#execute')
 let frames=[],index=0,stops=new Set(),truncated=false
 const buttons=[0,1,2,3].map(i=>$('#step'+i))
 const timeline=$('#timeline')
 timeline.oninput=()=>{pause();show(Number(timeline.value))}
 function pause(){clearInterval(playback);playback=null;buttons[2].textContent='播放'}
 function sync(){
  pause()
  labDrafts.set(day,{code:editor.value,input:stdin.value})
  const needs=/\binput\s*\(|\bstdin\b/.test(editor.value)
  if(needs&&$('#labin').hidden)$('#labin').open=true
  $('#labin').hidden=!needs;$('#nothing').hidden=needs
  frames=[];index=0
  timeline.disabled=true
  timeline.value=0
  timeline.style.setProperty('--played','0%')
  buttons.forEach(b=>b.disabled=true)
  $('#frame').textContent=''
  $('#where').textContent='运行后可查看每一步'
  $('#codeTrace').innerHTML=editor.value.split('\n').slice(0,1000).map((s,i)=>'<button aria-pressed="'+stops.has(i+1)+'" data-line="'+(i+1)+'"><b>'+(i+1)+'</b><code>'+escapeText(s)+'</code></button>').join('')
  result.textContent='尚未运行'
  hint.textContent='首次使用需要联网加载 Python。只运行自己信任的代码。'
 }
 function reset(code,input){
  editor.value=code;stdin.value=input;stops.clear();sync();$('#labin').open=!$('#labin').hidden
 }
 reset(draft.code,draft.input)
 editor.oninput=stdin.oninput=sync
 editor.onkeydown=e=>{
  if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();editor.setRangeText('    ',editor.selectionStart,editor.selectionEnd,'end');sync()}
  if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();run.click()}
 }
 $('#resetLab').onclick=()=>reset(c.code,c.input)
 $('#codeTrace').onclick=e=>{
  const b=e.target.closest('[data-line]');if(!b)return
  const line=+b.dataset.line
  if(stops.has(line))stops.delete(line);else stops.add(line)
  b.setAttribute('aria-pressed',stops.has(line))
 }
 function show(i){
  if(!frames.length)return
  index=Math.max(0,Math.min(i,frames.length-1))
  timeline.max=frames.length-1
  timeline.disabled=frames.length<2
  timeline.value=index
  timeline.setAttribute('aria-valuetext','第 '+(index+1)+' 步，共 '+frames.length+' 步')
  timeline.style.setProperty('--played',100*index/Math.max(frames.length-1,1)+'%')
  const f=frames[index],where={line:'即将执行',call:'进入调用',return:'结束调用',exception:'出现异常'}
  $('#where').textContent=(index+1)+' / '+frames.length+'　'+where[f.event]+(f.line?' · 第 '+f.line+' 行':'')+(truncated?' · 仅前段':'')
  buttons[0].disabled=buttons[3].disabled=index===0
  buttons[1].disabled=index===frames.length-1
  buttons[2].disabled=frames.length<2
  $('#frame').innerHTML=frameView(f,frames[index-1])
  const box=$('#codeTrace')
  box.querySelector('.current')?.classList.remove('current')
  const line=box.querySelector('[data-line="'+f.line+'"]')
  if(line){line.classList.add('current');box.scrollTop=line.offsetTop-box.clientHeight/2}
 }
 buttons[0].onclick=()=>{pause();show(index-1)}
 buttons[1].onclick=()=>{pause();show(index+1)}
 buttons[3].onclick=()=>{pause();show(0)}
 buttons[2].onclick=()=>{
  if(playback)return pause()
  if(index===frames.length-1)show(0)
  buttons[2].textContent='暂停'
  playback=setInterval(()=>{show(index+1);if(index===frames.length-1||stops.has(frames[index].line))pause()},550)
 }
 run.onclick=()=>{
  if(activeRun){stopPython('已停止运行');return}
  sync()
  const code=editor.value, input=stdin.value
  runExperiment(code,input,data=>{
   editor.disabled=stdin.disabled=$('#resetLab').disabled=!!data.waiting
   run.textContent=data.waiting?'停止运行':'运行代码'
   result.textContent=data.waiting||data.error||data.result||'程序结束，没有输出。'
   if(data.waiting||data.error)return
   frames=data.frames;truncated=data.truncated
   hint.textContent=data.failed?explainFailure(data.result):'执行完成，共触发 '+data.lineCount+' 次行事件。'
   if(!data.failed&&code.trim()===c.code.trim()&&input.trim()===c.input.trim()&&data.result===c.output.trimEnd()){
    record(day,'example',true);hint.textContent+=' 已完成本课示例。'
   }else if(!data.failed&&!progressFor(day).example)hint.textContent+=' 要完成任务，请先点「还原示例」，再运行原始代码。'
   if(!frames.length)$('#where').textContent='没有可回放的记录，请先检查语法。'
   show(0)
  })
 }
 main.querySelectorAll('[data-scale]').forEach(b=>b.onclick=()=>{
  if(activeRun)return
  const n=+b.dataset.scale,display=$('#cost')
  const runCase=(src,first)=>runExperiment(src,'',data=>{
   if(data.waiting||data.error||data.failed){display.textContent=data.waiting||data.error||data.result;return}
   const summary='输出 '+data.result+'，触发行事件 '+data.lineCount+' 次'
   if(first)display.textContent='n = '+n+'\n枚举　'+first+'\n公式　'+summary
   else runCase('n='+n+'\nprint(n*(n-1)//2)',summary)
  })
  runCase('n='+n+'\ns=0\nfor i in range(n):\n    for j in range(i):\n        s+=1\nprint(s)')
 })
}
