function study(day){
 const c=course[day-1], pending=c.pre.filter(n=>!progressFor(n).mastered)
 const title=escapeText(c.title)
 const warning=pending.length?`<div class="guide">建议先复习 ${pending.map(conceptLink).join('、')}。这些先修课尚未通过掌握测试。</div>`:''
 const editor=`<a href="#lab-${day}" class="primary">打开本课实验室</a>`
 const links=`<a href="#practice-${day}">分层练习</a> · <a href="#concept-${day}">知识档案</a>`
 const summary=`<span class="state-text">${progressFor(day).status}</span>　${links}`
 const gate=pending.length&&day>=31&&!state.preview?.[day]
 main.innerHTML=`<div class="study">
 <div class="v-side"><details ${innerWidth>900?'open':''}><summary>第 ${c.phase} 阶段 · 课程目录</summary>
 ${course.filter(x=>x.phase===c.phase).map(x=>`<a href="#day-${x.day}" ${x.day===day?'aria-current="page"':''}>${num(x.day)}　${escapeText(x.title)}</a>`).join('')}
 <a href="#road">查看完整路线</a></details></div>
 <div class="v-reading"><small>DAY ${num(day)} / 120　·　${phases[c.phase][0]}</small>
 <h1>${title}</h1>${summary}${warning}
 ${gate?`<section class="study-part"><h2>这节课需要哪些准备？</h2><p>${escapeText(c.goal)}</p><p>先看懂前置知识，再尝试独立求解。可以先预览，预览不会获得掌握记录。</p><div class="actions"><a href="#day-${pending[0]}">先补第 ${pending[0]} 天</a><button id="preview" class="primary">继续预览</button></div></section>`:
 `<section class="study-part task-card" data-task-day="${day}">${taskChecklist(c)}</section>${lessonSections(c,editor,practiceLinks(c),assessmentLinks(c))}`}
 <div class="actions">${day>1?`<a href="#day-${day-1}">上一课</a>`:''}
 ${gate?'':`<button class="primary" id="readLesson">${progressFor(day).read?'已阅读 · 撤销':'标记已阅读'}</button>`}
 <div id="lessonNext">${progressFor(day).completed?nextDayAction(day):''}</div></div>
 </div>
 <aside class="v-side"><section><b>本节目标</b><p>${escapeText(c.goal)}</p><a href="#lab-${day}">打开实验室 ↗</a>
 ${c.src>0&&c.src<=20?`<a href="#syntax-${c.src}">查看对应语法</a>`:'<a href="#syntax">语法手册</a>'}
 ${c.oldIds.map(n=>`<a href="#legacy-${n}">原课 ${n} · ${titles[n-1]}</a>`).join('')}</section>
 ${gate?'':'<details open><summary>本节导航</summary>'+syllabus.map((s,i)=>'<button data-scroll="'+(i+1)+'">'+num(i+1)+'　'+s+'</button>').join('')+'</details>'}</aside>
 </div>`
 if(gate){$('#preview').onclick=()=>{state.preview??={};state.preview[day]=true;study(day)};return}
 main.querySelectorAll('[data-scroll]').forEach(b=>b.onclick=()=>$('#part-'+b.dataset.scroll).scrollIntoView())
 bindQuestions(main,c,(i,ok,q)=>{record(day,'q'+i,ok,q.type);$('.state-text').textContent=progressFor(day).status})
 $('#readLesson').onclick=()=>{
  record(day,'read',!progressFor(day).read)
  $('#readLesson').textContent=progressFor(day).read?'已阅读 · 撤销':'标记已阅读'
  $('.state-text').textContent=progressFor(day).status
 }
}
function assessmentLinks(c){
 return `<p>完成情况查看课首的任务清单。</p><a class="primary" href="${lessonProblemUrl(c.primary,c.day)}">独立编程 · ${escapeText(problems[c.primary-1].name)}</a>`
}
