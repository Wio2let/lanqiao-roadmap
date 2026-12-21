function dayTasks(courseDay, progress = progressFor(courseDay.day)) {
 const {day,primary,alt}=courseDay
 const quizCount=['q0','q1','q2','q3'].filter(key=>progress[key]).length
 return [
  {key:'read',done:progress.read,title:'阅读课程',hint:'读完后点击「标记已阅读」。',label:'阅读本课',url:'#day-'+day},
  {key:'example',done:progress.example,title:'运行本课原始示例',hint:'在实验室点「还原示例」，再点「运行代码」。看到「已完成本课示例」后，可以修改代码试一试。',label:'打开实验室',url:'#lab-'+day},
  {key:'quiz',done:quizCount===4,title:'答对随堂测验 '+quizCount+' / 4 题',hint:'概念理解、代码阅读、预测输出和错误识别，各答对一次。',label:'前往随堂测验',url:'#day-'+day+'-9'},
  {key:'primary',done:progress.primary,title:'通过独立编程题',hint:'自己写代码并点「提交评测」。全部测试通过才计入，提前展开参考解法的提交只记题目通过。',label:'做「'+problems[primary-1].name+'」',url:lessonProblemUrl(primary,day)},
  {key:'alt',done:progress.alt,title:'完成变式练习',hint:alt?'先独立作答，再提交评测。全部测试通过后记为完成。':'填写完整输出，再点「核对输出」。',label:alt?'做「'+problems[alt-1].name+'」':'去核对输出',url:alt?lessonProblemUrl(alt,day):'#variation-'+day}
 ]
}
function nextDayAction(day) {
 return day<course.length
  ? '<a class="primary" href="#day-'+(day+1)+'">继续学习第 '+(day+1)+' 天 →</a>'
  : '<a class="primary" href="#report">查看学习报告 →</a>'
}
function taskChecklist(c){
 const tasks=dayTasks(c), remaining=tasks.find(task=>!task.done)
 return `<div class="hp-spread task-heading"><h2>第 ${c.day} 天任务清单</h2><strong>${tasks.filter(task=>task.done).length} / ${tasks.length} 项完成</strong></div>
 <p>${remaining?'完成下列五项，本节点才算完成。阶段考核可以另做。':'当天任务已全部完成。'}</p>
 <ol class="hp-tasks day-tasks">${tasks.map(task=>`<li class="${task===remaining?'task-next':''}">
 <div class="task-step"><strong>${escapeText(task.title)}</strong><small>${task.done?'已完成':task===remaining?'建议先做':'待完成'}</small></div>
 <p>${escapeText(task.hint)}</p><a class="${task===remaining?'primary':'v-link'}" href="${task.url}">${escapeText(task.label)} →</a></li>`).join('')}</ol>
 ${remaining?'':nextDayAction(c.day)}`
}

let feedbackAudio
document.addEventListener('click',()=>{
 try {
  feedbackAudio ||= new AudioContext()
  if(feedbackAudio.state==='suspended')feedbackAudio.resume().catch(()=>{})
 }catch{}
},{capture:true})
function completionChime(){
 if(!feedbackAudio||feedbackAudio.state!=='running')return
 const start=feedbackAudio.currentTime
 for(const [index,frequency] of [523.25,659.25,783.99].entries()){
  const time=start+index*.09
  const tone=feedbackAudio.createOscillator(), volume=feedbackAudio.createGain()
  tone.type='sine'
  tone.frequency.value=frequency
  volume.gain.setValueAtTime(.001,time)
  volume.gain.exponentialRampToValueAtTime(.10,time+.018)
  volume.gain.exponentialRampToValueAtTime(.001,time+.16)
  tone.connect(volume).connect(feedbackAudio.destination)
  tone.start(time)
  tone.stop(time+.17)
 }
}
document.addEventListener('lq-progress',event=>{
 const {day,before,after}=event.detail
 const checklist=main.querySelector('[data-task-day="'+day+'"]')
 if(checklist)checklist.innerHTML=taskChecklist(course[day-1])
 if(checklist&&$('#lessonNext'))$('#lessonNext').innerHTML=after.completed?nextDayAction(day):''
 const previousTasks=dayTasks(course[day-1],before)
 const tasks=dayTasks(course[day-1],after)
 const task=tasks.find((item,index)=>item.done&&!previousTasks[index].done)
 if(!task)return
 completionChime()
 document.querySelector('.task-celebration')?.remove()
 const notice=document.createElement('div')
 notice.className='task-celebration'
 notice.innerHTML=`<span class="confetti" aria-hidden="true"></span><div role="status"><strong>${after.completed?'第 '+day+' 天完成！':'任务完成 · '+escapeText(task.title)}</strong><p>${after.completed?'今天的五项任务已完成。':'第 '+day+' 天已完成 '+tasks.filter(item=>item.done).length+' / 5 项。'}</p></div>${after.completed?nextDayAction(day):''}<button class="dismiss-celebration" aria-label="关闭完成提示">×</button>`
 ;(modal.open?modal:document.body).append(notice)
 notice.querySelector('button').onclick=()=>notice.remove()
 if(!after.completed)setTimeout(()=>notice.remove(),3600)
})
