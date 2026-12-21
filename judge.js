function problem(i,requestedDay){
 if(activeRun)stopPython('已停止')
 const item=problems[i],key=pid(i),root=$('dialog section')
 const day=item.v2?item.day:sourceDay(item.day)
 const exam=examIncludes(i+1)
 const courseDay=course[requestedDay-1]&&exerciseSequence(i+1,requestedDay).index>=0?requestedDay:day
 const sequence=exerciseSequence(i+1,courseDay)
 const lesson=course[courseDay-1]
 const hasFollowing=!exam&&sequence.next
 const needsVariation=!exam&&!hasFollowing&&sequence.index>=0&&!lesson.alt
 const destination=exam?'#exam-'+state.activeExam.index:needsVariation?'#variation-'+courseDay:'#practice-'+courseDay
 const footerLabel=exam?'返回阶段考核':needsVariation?'继续输出核对':'查看本课练习'
 const [sample,answer]=item.tests[0]
 let draft=drafts.get(key)||{source:item.starter+'\n',input:sample}
 root.innerHTML=`<div class="problem-surface"><div class="problem-meta"><small>${key} · ${item.kind}</small>${levelTag(item.level)}${sequence.index>=0&&!exam?`<small>第 ${courseDay} 天 · 编程 ${sequence.index+1} / ${sequence.total}</small>`:''}</div>
 <h2 id="lessonTitle">${item.name}</h2>
 <p class="prose">${item.text}</p><h3>输入说明</h3><p class="prose">${item.desc}</p>
 <div class="pair"><div>样例输入<pre class="out">${sample===''?'无需输入':escapeText(sample)}</pre></div><div>样例输出<pre class="out">${escapeText(answer)}</pre></div></div>
 <div class="editorHead"><h3>接着模板写解法</h3><button id="restore">恢复输入模板</button></div>
 <textarea id="source" aria-label="解题代码" spellcheck="false" autocapitalize="off" rows="8" wrap="off"></textarea>
 <details class="stdin"><summary>自测输入 · 只影响试运行</summary><textarea id="stdin" rows="3" aria-label="自测输入"></textarea></details>
 <div class="runRow"><button id="try">▷ 试运行</button><button class="primary" id="judge">提交评测</button></div>
 <pre class="out" id="out" aria-live="polite">${state[key]?'已通过 · 可以再写一次':'共 '+item.tests.length+' 组数据。只输出题目要求的内容。'}</pre>
 <p>本站在浏览器内运行 Python，每组限时 8 秒，仅核对所列题意的测试输出，不限制解法。按行比较输出，忽略行尾空白和末尾空行。首次加载需联网。</p>
 <p>输出格式请按题意及样例填写。系统会补测当前题目提供的其他用例。</p>
 ${exam?'<p>本次限时训练结束后可查看参考解法。</p>':`<details id="solution"><summary>查看参考解法</summary><p>先写清读入、处理和输出，再逐行对照。</p><pre class="out">${escapeText(item.solution)}</pre></details>`}
 <div class="actions problem-footer"><div><a href="#day-${courseDay}">返回第 ${courseDay} 天课程</a>${sequence.index>=0&&!hasFollowing&&!exam&&!needsVariation?'<small>已到本课最后一道练习。提交后可查看完成情况。</small>':''}</div>
 ${hasFollowing?`<a class="primary" href="${lessonProblemUrl(sequence.next,courseDay)}">本课下一题 →</a>`:`<a class="primary" href="${destination}">${footerLabel} →</a>`}</div></div>`
 const editor=$('#source'),stdin=$('#stdin'),out=$('#out'),submit=$('#judge'),run=$('#try')
 editor.value=draft.source;stdin.value=draft.input
 const solution=$('#solution')
 if(solution)solution.ontoggle=()=>{if(solution.open){state['hint'+(i+1)]=true;save()}}
 editor.oninput=stdin.oninput=()=>drafts.set(key,{source:editor.value,input:stdin.value})
 editor.onkeydown=e=>{if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();editor.setRangeText('    ',editor.selectionStart,editor.selectionEnd,'end');editor.oninput()}}
 $('#restore').onclick=()=>{editor.value=item.starter+'\n';stdin.value=sample;editor.oninput();out.textContent='已恢复输入模板'}
 function evaluate(mode){
   if(activeRun){stopPython('已停止评测');return}
   const button=mode?submit:run,other=mode?run:submit
   const code=editor.value,tests=mode?item.tests:[[stdin.value,'']]
   if(!code.trim()){out.textContent='先写几行代码再试试。';return}
   let j=0
   const label=button.textContent
   button.textContent='停止';other.disabled=editor.disabled=stdin.disabled=$('#restore').disabled=true
   out.textContent='正在准备 Python 运行环境…'
   activeRun=(msg,ok=false)=>{
     clearTimeout(timer);activeRun=null
     button.textContent=label;other.disabled=editor.disabled=stdin.disabled=$('#restore').disabled=false
     out.textContent=msg
     if(ok){
      state[key]=true
      if(!state['hint'+(i+1)]&&!solution?.open){
       for(const lesson of course){
        if(lesson.primary===i+1)record(lesson.day,'primary',true,'独立编程')
        if(lesson.alt===i+1)record(lesson.day,'alt',true,'编程变式')
       }
      }
      record(day,'problem'+(i+1),true,'编程练习')
      if(examIncludes(i+1)&&!state.activeExam.passed.includes(i+1))state.activeExam.passed.push(i+1)
      save()
      render()
     }
   }
   const normalize=s=>s.trimEnd().split('\n').map(l=>l.trimEnd()).join('\n')
   const fail=()=>stopPython('加载 Python 失败，请检查网络后重试。')
   try{
     runtime ||= new Worker('python-worker.js')
     const send=()=>{
       clearTimeout(timer)
       timer=setTimeout(fail,90000)
       runtime.postMessage({code,input:tests[j][0]})
     }
     runtime.onerror=fail
     runtime.onmessage=({data})=>{
       if(!activeRun)return
       if(data.error)return fail()
       if(data.ready){
         clearTimeout(timer)
         out.textContent='正在运行 '+(j+1)+' / '+tests.length
         timer=setTimeout(()=>{
           if(mode)record(day,'problem'+(i+1),false,'运行超时 · 检查循环终点或算法复杂度')
           stopPython('第 '+(j+1)+' 组运行超时。请检查循环是否能结束。')
         },8000)
         return
       }
       if(!mode)return activeRun(data.result||'没有输出，试试 print()。')
       const [input,want]=tests[j]
       if(data.failed||normalize(data.result)!==normalize(want)){
         const detail=data.failed?'运行错误 · '+explainFailure(data.result):'输出不一致 · 检查边界、格式和算法步骤'
         record(day,'problem'+(i+1),false,detail)
         return activeRun(detail+' · 已通过 '+j+' / '+tests.length+'\n输入\n'+input+'\n预期输出\n'+want+'\n你的输出\n'+(data.result||'（空）'))
       }
       if(++j===tests.length)return activeRun('✓ 全部通过！ '+j+' / '+j+' 组数据正确，进度已更新。',true)
       send()
     }
     send()
   }catch{fail()}
 }
 run.onclick=()=>evaluate(false);submit.onclick=()=>evaluate(true)
 modal.setAttribute('aria-labelledby','lessonTitle')
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
