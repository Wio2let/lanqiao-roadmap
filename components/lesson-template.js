function lessonSections(c,lab,practice,mastery){
 const content=[
  ...fundamentals(c),
  firstSteps(c),
  correction(c),
  '<p>'+escapeText(c.experiment)+'</p>'+lab,
  lessonQuiz(c),
  practice,
  recap(c),
  mastery
 ]
 return content.map((html,i)=>`<section class="study-part" id="part-${i+1}"><h2><small>${num(i+1)}</small> ${syllabus[i]}</h2>${html}</section>`).join('')
}
function bindQuestions(root,c,log){
 const all=questionsFor(c)
 root.querySelectorAll('.choice').forEach(b=>b.onclick=()=>{
  const i=Number(b.dataset.question),item=all[i],pass=item.right===Number(b.dataset.option)
  const box=b.closest('.quiz')
  box.querySelectorAll('.choice').forEach(el=>el.classList.remove('good','retry'))
  b.classList.add(pass?'good':'retry')
  const status=box.querySelector('[role=status]')
  status.textContent=(pass?'答对了。':'再试一次。')+item.explain
  log(i,pass,item)
 })
}
