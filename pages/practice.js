const originalProblems=problems.length
for(const c of course){
 if(c.task){
   c.primary=problems.push({...c.task,day:c.day,v2:true})
   c.alt=problems.push({...c.variant,day:c.day,v2:true})
 }else c.primary=c.problem||c.src
}
function practiceLinks(c){
 const target=problems[c.primary-1]
 return `<div class="ladder"><a href="#lab-${c.day}">L1　模仿练习 · 修改示例</a>
 <a href="#problem-${c.primary}">L2　独立编程 · ${escapeText(target.name)}</a>
 ${c.alt?`<a href="#problem-${c.alt}">L3　变式练习 · ${escapeText(problems[c.alt-1].name)}</a>`:`<p>L3　${escapeText(c.quiz[1][0])}</p>`}
 <a href="#exam-${c.phase}">L4　阶段综合训练</a></div>`
}
function practice(day){
 const c=course[day-1]
 main.innerHTML=`<h1>第 ${day} 天 · ${escapeText(c.title)}</h1><section class="study-part">${practiceLinks(c)}</section>
 <section class="study-part"><h2>独立思考</h2>${c.quiz.map(([q,a])=>'<details><summary>'+escapeText(q)+'</summary><article>'+escapeText(a)+'</article></details>').join('')}
 ${c.oldIds.map(n=>exerciseLinks(n)).join('')}</section><a href="#day-${day}">回到本课</a>`
}
