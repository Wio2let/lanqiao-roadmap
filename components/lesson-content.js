// 课堂四问使用可执行示例的真实输出，答案顺序与日号绑定，刷新不会跳动。
function questionsFor(c){
 const o=observations[c.day-1]
 const [q,answer,wrong,why]=c.check
 const lineIndex=c.lines.findIndex(([line])=>line.trim().startsWith('print('))
 const i=lineIndex<0?c.lines.length-1:lineIndex
 const second=c.lines.findIndex((row,j)=>j!==i&&row[1]!==c.lines[i][1])
 const reading=c.lines[i][1]
 const explanation=o.effects[i]||c.walk
 const distractor=o.plus===o.mini?(o.plus==='0'?'1':'0'):o.mini
 return [
 ['概念理解',q,answer,wrong,why],
 ['代码阅读','主例第 '+(i+1)+' 行的作用是什么？',reading,second>=0?c.lines[second][1]:'把下一行用户输入读入内存。',c.lines[i][0]+'\n'+reading.replace(/。$/,'')+'。'+explanation,c.code],
 ['预测输出','这段代码运行后，屏幕显示什么？',o.plus,distractor,'实际输出为 '+o.plus+'。'+c.rule,c.plus],
 ['错误识别','下面的代码和修正示例对比，问题出在哪里？',c.reason,o.errorType==='逻辑错误'?'程序还没开始执行就会报 SyntaxError。':'所有语句都能正常执行，只有输出的排版不对。',o.bad+'\n'+c.reason+'\n修正代码\n'+c.fix,c.bad]
 ].map(([type,prompt,correct,other,explain,code],index)=>{
   const right=(c.day*7+index*3+prompt.length)%2
   return {type,prompt,options:right?[other,correct]:[correct,other],right,explain,code}
 })
}
function sample(code,output,input=''){
 return '<pre class="py">'+escapeText(code)+'</pre><div class="sample"><div><small>标准输入</small><pre>'+escapeText(input||'无需输入')+'</pre></div><div><small>运行结果</small><pre>'+escapeText(output)+'</pre></div></div>'
}
function fundamentals(c){
 const o=observations[c.day-1]
 return [
 '<p>'+escapeText(c.goal)+'</p><p>先修知识　'+(c.pre.map(conceptLink).join('、')||'不需要任何编程经验')+'</p>',
 '<p>'+escapeText(c.body)+'</p>',
 (terms[c.day]?'<p>'+escapeText(terms[c.day])+'</p>':'')+'<p>'+escapeText(c.rule)+'</p><p>'+escapeText(c.walk)+'</p>',
 '<h3>先看最小例子</h3>'+sample(c.mini,o.mini)+'<h3>再试一步</h3>'+sample(c.plus,o.plus)+'<h3>完整应用</h3>'+sample(c.code,c.output,c.input),
 '<div class="steps">'+c.lines.map(([line,note],i)=>'<div><b>'+(i+1)+'</b><div><code>'+escapeText(line.trimStart())+'</code><p>'+escapeText(note)+'</p><small>'+escapeText(o.effects[i])+'</small></div></div>').join('')+'</div>'
 ]
}
function correction(c){
 const o=observations[c.day-1]
 return '<h3>反例 · '+escapeText(o.errorType)+'</h3>'+sample(c.bad,o.bad)+'<p>'+escapeText(c.reason)+'</p><h3>修正后</h3>'+sample(c.fix,o.fix)
}
function lessonQuiz(c){
 return questionsFor(c).map((q,i)=>`<div class="quiz"><b>${q.type}</b><p>${escapeText(q.prompt)}</p>${q.code?'<pre>'+escapeText(q.code)+'</pre>':''}
 ${q.options.map((x,j)=>`<button class="choice" data-question="${i}" data-option="${j}">${j?'B':'A'}　${escapeText(x)}</button>`).join('')}<p role="status"></p></div>`).join('')
}
function recap(c){
 const nextLesson=course[c.day]
 return '<p>'+escapeText(c.rule)+'</p><p>记住这个写法</p><pre>'+escapeText(c.mini)+'</pre><p>注意 · '+escapeText(c.reason)+'</p><p>接下来　'+(nextLesson?conceptLink(nextLesson.day):'<a href="#contest">查看竞赛记录，准备下一轮训练</a>')+'</p>'
}
function conceptLink(n){return '<a href="#concept-'+n+'">'+escapeText(course[n-1].title)+'</a>'}
function firstSteps(c){
 const frames=observations[c.day-1].frames
 return '<p>这是示例实际执行时留下的记录，最多显示前八步。行号表示即将执行的位置。先看状态，再对照下一步发生的变化。</p><div class="v-table"><table><thead><tr><th>位置</th><th>此时保存的值</th><th>已有输出</th></tr></thead><tbody>'+
 frames.map(([n,event,values,out])=>'<tr><td>'+(event==='return'?'本次调用结束':'第 '+n+' 行')+'</td><td>'+escapeText(Object.entries(values).map(([k,v])=>k+' = '+v).join('，')||'暂无')+'</td><td>'+escapeText(out||'暂无')+'</td></tr>').join('')+'</tbody></table></div>'
}
