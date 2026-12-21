function learningSnapshot(){
  const items=course.map(c=>({...c,progress:progressFor(c.day)}))
  const current=items[nextDay()-1] || items[0]
  return {
    items,current,
    read:items.filter(c=>c.progress.read).length,
    mastered:items.filter(c=>c.progress.mastered).length,
    weak:items.filter(c=>c.progress.review)
  }
}

function home(){
  const {items,current,read,mastered,weak}=learningSnapshot()
  const {day,title,goal,phase,progress}=current
  const completed=mastered===items.length && !weak.length
  const action=completed?'开始竞赛训练':progress.review?'回到这节课':progress.read||progress.example?'继续练习':'开始学习'
  const group=items.filter(c=>c.phase===phase)
  const meter=(label,value)=>`<div class="hp-stat"><div class="hp-spread"><b>${label}</b>
      <small>${value} / ${items.length}</small></div>
    <progress aria-label="${label}" value="${value}" max="${items.length}"></progress></div>`
  main.innerHTML=`<div class="hp">
    <div class="hero">
      ${landscape()}
      <div class="copy">
        <div class="tag">${icon('flag',16)} 蓝桥杯 Python 研究生组　/　阶段 ${phase} · ${phases[phase][0]}</div>
        <h1>${completed?'完成全部学习目标':`<span>Day ${num(day)}</span>${escapeText(title)}`}</h1>
        <p>${completed?'用限时训练检验审题、编码和调试能力。':escapeText(goal)}</p>
        <div class="hp-row"><a class="primary" href="${completed?'#contest':'#day-'+day}">${action} ${icon('arrow')}</a>
        <a class="hp-link" href="#road">查看学习路线</a></div>
      </div>
    </div>
    <div class="hp-grid">
      <div>
        <section>
          <div class="hp-spread"><h2>今天的任务</h2><small>第 ${day} 天</small></div>
          <ol class="hp-tasks">
            ${[
              ['读懂问题和示例',progress.read,day===1?'找到代码编辑器，了解程序怎样显示文字。':'先想一想程序要解决什么，再逐行阅读代码。'],
              ['运行代码，观察变化',progress.example,day===1?'把双引号里的内容换成自己的名字，重新运行。':'改动一个值，核对实际结果和你的预测。'],
              ['独立完成练习',progress.mastered,'完成随堂测验、独立编程与变式练习。']
            ].map(([label,ok,hint],i)=>`<li><a href="#day-${day}" class="hp-row"><b class="hp-step ${ok?'hp-done':''}">${ok?icon('check',16):i+1}</b><div><strong>${label}</strong><p>${ok?'已完成':hint}</p></div>${icon('arrow',16)}</a></li>`).join('')}
          </ol>
        </section>
        <section>
          <div class="hp-spread"><h2>本阶段课程</h2><a class="hp-link" href="#road">全部阶段 →</a></div>
          ${group.slice(Math.max(0,Math.min(group.indexOf(current),group.length-4))).slice(0,4).map(c=>`<a class="hp-row hp-topic" href="#day-${c.day}"><small>Day ${num(c.day)}</small><b>${escapeText(c.title)}</b><small>${c.day===day?'当前课':escapeText(c.progress.status)}</small></a>`).join('')}
        </section>
      </div>
      <div>
        <section>
          <div class="hp-spread"><h2>学习进度</h2><a class="hp-link" href="#report">学习报告 →</a></div>
          ${meter('课程已读',read)}${meter('能力掌握',mastered)}
          <p>阅读和掌握分别统计。通过练习后再看能力进度。</p>
        </section>
        <section>
          <div class="hp-spread"><h2>优先复习</h2><a class="hp-link" href="#review">错题本 →</a></div>
          ${weak.length?weak.slice(0,4).map(c=>`<a class="hp-row hp-topic" href="#concept-${c.day}"><small>Day ${num(c.day)}</small>${escapeText(c.title)}${icon('arrow',15)}</a>`).join(''):'<p>暂时没有待复习的知识点。遇到错题后，再来这里看复习建议。</p>'}
        </section>
        <section>
          <h2>学习工具</h2>
          ${[['syntax','Python 语法手册'],['lab','交互实验室'],['bank','练习与评测'],['book','原版备赛手册']].map(([id,t])=>`<a href="#${id}" class="hp-spread hp-topic">${t}${icon('arrow',15)}</a>`).join('')}
        </section>
      </div>
    </div>
  </div>`
}

function roadmap(){
  const {current,items,read,mastered}=learningSnapshot()
  main.innerHTML=`<div class="hp hp-road">
    <div class="hp-spread hp-intro">
      <div><div class="tag">蓝桥杯 · Python 研究生组</div><h1>120 天学习路线</h1>
        <p>共 ${phases.length} 个阶段　 ·　已读 ${read} 课　 ·　已掌握 ${mastered} 项</p>
      </div>
      <a href="#day-${current.day}" class="primary">第 ${current.day} 天 · 继续学习 ${icon('arrow')}</a>
    </div>
    ${phases.map(([name,goal,pre,exam],index)=>{
      const group=items.filter(c=>c.phase===index)
      return `<details ${current.phase===index?'open':''}>
        <summary class="hp-row">
          <b class="tile t${index}">${icon(['flag','code','layers','tree','target','book'][index],23)}</b>
          <div><small>阶段 ${index}　·　第 ${group[0].day} 至 ${group.at(-1).day} 天</small><h2>${name}</h2></div>
          <small>掌握 ${group.filter(c=>c.progress.mastered).length} / ${group.length}</small>${icon('down')}
        </summary>
        <div class="hp-about">
          <p><b>目标</b> ${goal}</p><p><b>先修</b> ${pre}</p><p><b>考核</b> ${exam}</p>
          <div class="hp-row"><a class="hp-link" href="#exam-${index}">进入阶段考试 →</a>
          ${index<=1?'<a class="hp-link" href="#syntax">查阅 Python 语法手册 →</a>':''}</div>
        </div>
        ${group.map(c=>`<div class="hp-unit ${c.day===current.day?'hp-current':''}">
          <a href="#day-${c.day}" class="hp-row"><small>Day ${num(c.day)}</small><strong>${escapeText(c.title)}</strong><small>${escapeText(c.progress.status)}</small>${icon('arrow',16)}</a>
          <div class="hp-related">
            <a href="#concept-${c.day}">知识档案</a>
            ${c.pre.length?`<div>先修 ${c.pre.map(n=>`<a href="#day-${n}" title="${escapeText(course[n-1].title)}">第 ${n} 天</a>`).join('、')}</div>`:''}
            ${c.oldIds.map(id=>`<a href="#legacy-${id}">原课 ${num(id)}</a>`).join('')}
          </div>
        </div>`).join('')}
      </details>`
    }).join('')}
  </div>`
}
