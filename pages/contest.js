const examDays=[[1,4,5],[17,23,30],[35,41,50],[61,70,74],[77,83,89],[103,108,114]]
const examMinutes=[20,25,30,35,40,60]
let examTicker
function contestPage(){
 main.innerHTML='<h1>竞赛训练中心</h1><p>蓝桥杯 Python 程序设计研究生组</p><div class="labgrid">'+
 '<section><h2>历年真题与 OJ 题单</h2><p>在蓝桥云课选择 Python、省赛、研究生组与届数。洛谷按省赛和国赛整理收录的历年题，可在线提交。</p><div class="oj-links"><a class="primary" href="https://www.lanqiao.cn/paper/" target="_blank" rel="noopener">蓝桥云课真题卷 ↗</a><a href="https://www.luogu.com.cn/problem/list?tag=363" target="_blank" rel="noopener">洛谷蓝桥杯省赛题库 ↗</a><a href="https://www.luogu.com.cn/problem/list?tag=361" target="_blank" rel="noopener">洛谷蓝桥杯国赛题库 ↗</a><a href="https://www.luogu.com.cn/training/100" target="_blank" rel="noopener">洛谷入门题单 ↗</a><a href="https://www.luogu.com.cn/training/106" target="_blank" rel="noopener">洛谷算法题单 ↗</a><a href="https://www.acwing.com/activity/content/19/" target="_blank" rel="noopener">AcWing 算法基础课 ↗</a></div><p>报名和考试规则以<a href="https://dasai.lanqiao.cn/pages/v7/dasai/competition/individual_competition.html" target="_blank" rel="noopener">蓝桥杯大赛官网公告 ↗</a>为准。</p></section>'+
 '<section><h2>考前检查</h2><ol><li>圈出数据范围、输入格式和输出要求。</li><li>估算直接解法的计算量，再决定是否优化。</li><li>用最小值、重复项和无解样例检查。</li><li>核对提交内容，留出检查时间。</li></ol><a href="#review" class="v-link">回顾历史错误 →</a></section></div>'+
 '<section class="study-part"><h2>限时训练</h2><p>六套站内练习卷，成绩统计本次计时期间的通过题数。第六套用于综合模拟，时长为本站训练设置。</p><div class="ladder">'+phases.map((phase,index)=>'<a href="#exam-'+index+'">'+phase[0]+' · '+examMinutes[index]+' 分钟</a>').join('')+'</div></section>'+
 '<section class="study-part"><h2>专题训练</h2><div class="ladder">'+[[41,'前缀和'],[50,'二分答案'],[62,'广度优先搜索'],[77,'背包'],[83,'最短路'],[89,'数论']].map(([day,label])=>'<a href="#practice-'+day+'">'+label+'</a>').join('')+'</div></section>'
}
function examPage(index){
 if(state.activeExam?.until<=Date.now())finishExam()
 const paper=examDays[index].map(day=>course[day-1].primary)
 const attempt=state.activeExam
 const same=attempt?.index===index
 main.innerHTML='<h1>'+phases[index][0]+' · '+(index===5?'限时综合模拟':'阶段考核')+'</h1><section class="study-part"><p>目标 · '+phases[index][3]+'</p><p>训练时间 '+examMinutes[index]+' 分钟。每题一分，计时期间隐藏本卷参考解法。</p>'+
 (attempt&&!same?'<a class="primary" href="#exam-'+attempt.index+'">返回进行中的考核</a>':same?'<p id="examClock" role="status"></p><div class="ladder">'+paper.map(id=>'<a href="#problem-'+id+'">'+escapeText(problems[id-1].name)+(attempt.passed.includes(id)?' · 已通过':'')+'</a>').join('')+'</div><button class="primary" id="endExam">交卷并查看成绩</button>':'<button class="primary" id="startExam">开始计时</button>')+
 '</section><a class="v-link" href="#report">查看历史成绩 →</a>'
 if(same){
  const tick=()=>{
   const left=Math.max(0,Math.ceil((attempt.until-Date.now())/1000))
   const clock=$('#examClock')
   if(!clock)return clearInterval(examTicker)
   clock.textContent='剩余 '+Math.floor(left/60)+' 分 '+left%60+' 秒'
   if(!left){finishExam();location.hash='#report'}
  }
  $('#endExam').onclick=()=>{finishExam();location.hash='#report'}
  clearInterval(examTicker)
  examTicker=setInterval(tick,1000)
  tick()
 }
 if($('#startExam'))$('#startExam').onclick=()=>{
  state.activeExam={index,started:Date.now(),until:Date.now()+examMinutes[index]*60000,paper,passed:[]}
  save()
  examPage(index)
 }
}
function finishExam(){
 clearInterval(examTicker)
 if(!state.activeExam)return
 const attempt=state.activeExam
 state.exams.push({...attempt,finished:Math.min(Date.now(),attempt.until)})
 delete state.activeExam
 save()
}
function examIncludes(id){
 const attempt=state.activeExam
 return !!(attempt&&attempt.until>Date.now()&&attempt.paper.includes(id))
}
