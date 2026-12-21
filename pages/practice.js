const originalProblems=problems.length
for(const c of course){
 if(c.task){
   c.primary=problems.push({...c.task,day:c.day,v2:true})
   c.alt=problems.push({...c.variant,day:c.day,v2:true})
 }else c.primary=c.problem||c.src
}
for(const courseLesson of course){
 if(courseLesson.alt)continue
 const primary=problems[courseLesson.primary-1]
 const index=problems.findIndex((problem,position)=>position+1!==courseLesson.primary&&!problem.v2&&problem.kind===primary.kind&&problem.level>=primary.level)
 if(index>=0)courseLesson.alt=index+1
}
function lessonProblemUrl(id,day){
 return '#problem-'+id+'-'+day
}
function exerciseSequence(id,day){
 const lesson=course[day-1]
 const ids=lesson?[...new Set([lesson.primary,lesson.alt].filter(Boolean))]:[]
 const index=ids.indexOf(id)
 return {index,total:ids.length,next:index>=0?ids[index+1]:undefined}
}
function practiceLinks(c){
 const target=problems[c.primary-1]
 return `<div class="ladder"><a href="#lab-${c.day}">L1　模仿练习 · 修改示例</a>
 <a href="${lessonProblemUrl(c.primary,c.day)}">L2　独立编程 · ${escapeText(target.name)}</a>
 ${c.alt?`<a href="${lessonProblemUrl(c.alt,c.day)}">L3　变式练习 · ${escapeText(problems[c.alt-1].name)}</a>`:`<a href="#variation-${c.day}">L3　独立推演 · 输出核对</a>`}
 <a href="#exam-${c.phase}">L4　阶段综合训练</a></div>`
}
function variation(day){
 const lesson=course[day-1]
 main.innerHTML='<h1>第 '+day+' 天 · 变式练习</h1><section class="study-part"><h2>拓展问题</h2><p>'+escapeText(lesson.quiz[1][0])+'</p><details><summary>参考解析</summary><article>'+escapeText(lesson.quiz[1][1])+'</article></details><h2>独立推演</h2><p>结合本课概念逐行推演下面的程序，填写完整输出。</p><pre>'+escapeText(lesson.fix)+'</pre><form id="variationForm"><label>程序输出<textarea id="variationAnswer" rows="3" required></textarea></label><button class="primary">核对输出</button><p id="variationResult" role="status"></p></form></section><a href="#day-'+day+'">回到本课</a>'
 $('#variationForm').onsubmit=event=>{
  event.preventDefault()
  const output=observations[day-1].fix
  const correct=$('#variationAnswer').value.trim()===output.trim()
  record(day,'alt',correct,'变式推演')
  $('#variationResult').textContent=correct?'输出正确。':'请逐行核对。实际输出为 '+output
 }
}
function practice(day){
 const c=course[day-1]
 const progress=progressFor(day)
 main.innerHTML=`<h1>第 ${day} 天练习</h1><p>${escapeText(c.title)}</p>
 <section class="study-part"><h2>本课完成情况</h2><p>独立编程 · ${progress.primary?'已通过':'待通过'}　｜　变式练习 · ${progress.alt?'已完成':'待完成'}</p>
 <div class="actions"><a href="#day-${day}">查看当天任务清单</a>${progress.completed?nextDayAction(day):''}</div></section>
 <section class="study-part"><h2>本课练习</h2>${practiceLinks(c)}</section>
 <section class="study-part"><h2>独立思考</h2>${c.quiz.map(([q,a])=>'<details><summary>'+escapeText(q)+'</summary><article>'+escapeText(a)+'</article></details>').join('')}
 ${c.oldIds.map(n=>exerciseLinks(n)).join('')}</section><a href="#day-${day}">回到本课</a>`
}
