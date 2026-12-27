function dateText(timestamp){return new Date(timestamp).toLocaleString('zh-CN',{dateStyle:'short',timeStyle:'short'})}
function reviewPage(){
 const missed=Object.values(state.errors).sort((a,b)=>a.resolved-b.resolved||a.due-b.due)
 main.innerHTML='<h1>错题与复习</h1><p>按复习时间排列。通过原题或答对原测验后更新记录。</p>'+
 (missed.length?missed.map((item,index)=>'<section class="study-part"><div class="actions"><h2>第 '+item.day+' 天 · '+escapeText(course[item.day-1].title)+'</h2><small>'+ (item.resolved?'已订正':item.due<=Date.now()?'现在可复习':'计划 '+dateText(item.due))+'</small></div><p>'+escapeText(item.detail)+' · 错误 '+item.count+' 次</p><div class="actions"><a href="#concept-'+item.day+'">查知识</a><a href="'+(item.key.startsWith('problem')?'#problem-'+Number(item.key.slice(7)):item.key.startsWith('fill')?'#fill-'+Number(item.key.slice(4)):'#day-'+item.day)+'">重做</a>'+(item.resolved?'':'<button class="v-link" data-postpone="'+index+'">明天再练</button>')+'</div></section>').join(''):'<section class="study-part"><p>暂无错题。课堂测验和编程练习中的错误会自动记在这里。</p><a href="#bank" class="primary">开始练习</a></section>')+
 '<a class="v-link" href="#report">查看学习报告 →</a>'
 main.querySelectorAll('[data-postpone]').forEach(button=>button.onclick=()=>{
  missed[Number(button.dataset.postpone)].due=Date.now()+86400000
  save()
  reviewPage()
 })
}
function reportPage(){
 const metrics=course.map(c=>progressFor(c.day))
 const prior=Object.values(state.errors).filter(item=>!item.resolved).sort((a,b)=>b.count-a.count)
 const examList=state.exams.slice().reverse()
 main.innerHTML='<h1>学习报告</h1><div class="labgrid"><section><h2>课程完成</h2><p>已阅读 '+metrics.filter(x=>x.read).length+' / 120 课，完成实验 '+metrics.filter(x=>x.example).length+' 课。</p></section><section><h2>能力进度</h2><p>已掌握 '+metrics.filter(x=>x.mastered).length+' / 120 个主题，独立编程通过 '+metrics.filter(x=>x.primary).length+' 课。</p></section></div>'+
 '<section class="study-part"><h2>薄弱知识点</h2>'+(prior.length?prior.slice(0,8).map(item=>'<p>'+conceptLink(item.day)+' · '+escapeText(item.detail)+' · '+item.count+' 次</p>').join(''):'<p>练习后逐步积累实际数据。</p>')+'<a href="#review">打开全部错题</a></section>'+
 '<section class="study-part"><h2>阶段考核成绩</h2>'+(examList.length?examList.slice(0,20).map(item=>'<p>'+dateText(item.finished)+'　'+phases[item.index][0]+'　'+item.passed.length+' / '+item.paper.length+' 题　·　'+Math.ceil((item.finished-item.started)/60000)+' 分钟</p>').join(''):'<p>完成一套阶段卷后显示本次得分。</p>')+'<a href="#contest">前往竞赛训练</a></section>'+
 '<section class="study-part"><h2>最近学习</h2>'+state.history.slice(-12).reverse().map(item=>'<p>'+dateText(item.at)+'　'+conceptLink(item.day)+'　'+(item.pass?'完成或通过':'课堂操作或未通过')+'</p>').join('')+'</section>'+
 '<section class="study-part"><h2>备份和恢复</h2><p>进度存在当前浏览器中。导出 JSON 后可在其他设备导入。导入会先保存现有记录作为恢复备份。</p><div class="actions"><button class="primary" id="exportProgress">导出记录</button><label>导入记录 <input type="file" id="importProgress" accept=".json,application/json"></label></div><p id="importStatus" role="status"></p></section>'
 $('#exportProgress').onclick=()=>{
  const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}))
  const link=document.createElement('a')
  link.href=url
  link.download='蓝桥计划-v2-学习记录.json'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(url),1000)
 }
 $('#importProgress').onchange=async event=>{
  const file=event.target.files[0]
  if(!file)return
  try{
   if(file.size>2000000)throw Error('备份文件超过 2 MB')
   const imported=validateProgress(JSON.parse(await file.text()))
   localStorage.setItem('lq-plan-v2-before-import',JSON.stringify(state))
   localStorage.setItem('lq-plan-v2',JSON.stringify(imported))
   state=imported
   save()
   reportPage()
   $('#importStatus').textContent='导入成功，先前记录已保留在恢复备份中。'
  }catch(error){$('#importStatus').textContent='无法导入。'+error.message}
 }
}
