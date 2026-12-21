const $=s=>document.querySelector(s), main=$('main'),modal=$('dialog')
const paths={
moon:'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',
sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 0-10 0 5 5 0 0 0 10 0',
clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2',
calendar:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16',
target:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
arrow:'M4 12h16m-6-6 6 6-6 6',down:'M6 9l6 6 6-6',
flag:'M5 21V4q4-3 8 0t7 0v10q-3 3-7 0t-8 0',
book:'M12 6Q6 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
code:'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
tree:'M9 3h6v5H9zM2 16h6v5H2zm14 0h6v5h-6zM12 8v4H5v4m7-4h7v4',
check:'M4 12l5 5L20 6'}
const icon=(k,n=18)=>'<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+paths[k]+'"/></svg>'
let state={}
try{state=JSON.parse(localStorage.getItem('lq-plan-v1'))||{}}catch{}
function save(){try{localStorage.setItem('lq-plan-v1',JSON.stringify(state))}catch{$('#status').textContent='浏览器存储不可用，刷新后进度将丢失'}}
const stages=['Python 语法基础','算法入门','核心算法','搜索与动态规划','真题与模拟冲刺'],ends=[20,40,65,95,120],stage=d=>ends.findIndex(n=>n>=d)
const done=d=>!!state['d'+d],next=()=>titles.findIndex((_,i)=>!done(i+1))+1
let openStage=stage(next()||120)
const num=n=>String(n).padStart(2,'0')
function render(){
const syntax=location.hash.match(/^#syntax(?:-(\d+)(?:-(\d+))?)?$/)
const tab=syntax?'syntax':/^#(problem|quiz|fill)-/.test(location.hash)?'bank':['road','bank','book'].includes(location.hash.slice(1))?location.hash.slice(1):'road'
document.body.classList.toggle('dark',!!state.dark)
$('#theme').innerHTML=icon(state.dark?'sun':'moon',21)
document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+tab))
if(tab==='bank')return bank()
if(syntax)return manual(Number(syntax[1])||1,Number(syntax[2]))
if(tab==='book')return book()
const total=titles.filter((_,i)=>done(i+1)).length,pct=Math.round(total/1.2),d=next()
main.innerHTML=`<div class="hero">${landscape()}<div class="copy">
<div class="tag">${icon('flag',16)} 研究生组　·　冲刺省一</div>
<h1>蓝桥杯 <span>Python</span> 学习路线</h1>
<div class="meta">${icon('calendar')}120 天 <i></i>${icon('clock')}每天 2 小时 <i></i>${icon('target')}${bankRows.length} 道练习</div>
<button class="primary" data-day="${d||120}">${!d?'回顾学习':total?'继续学习':'开始学习'} ${icon('arrow')}</button></div></div>
<div class="layout"><div><div class="heading"><h2>阶段计划</h2><small>共 5 个阶段</small></div>
${stages.map((s,i)=>{
let a=ends[i-1]||0,b=ends[i],days=titles.slice(a,b),n=days.filter((_,k)=>done(a+k+1)).length
return `<section class="stage"><button class="head" data-stage="${i}" aria-expanded="${i===openStage}">
<b class="tile t${i}">${icon(['code','layers','target','tree','flag'][i],23)}</b>
<div><small>阶段 ${num(i+1)}　·　第 ${a+1}–${b} 天</small><strong>${s}</strong></div>
<small>${n} / ${b-a} 天</small>${icon('down')}</button>
${i===0?'<a class="syntax-entry" href="#syntax">查阅 Python 语法手册 <small>变量、输入输出、循环等 20 章 →</small></a>':''}
${openStage!==i?'':days.map((t,j)=>{let k=a+j+1;return `<div class="line ${k===d?'current':''}"><input aria-label="第 ${k} 天完成" type="checkbox" data-mark="d${k}" ${done(k)?'checked':''}><button data-day="${k}"><small>Day ${num(k)}</small>${t}${k===d?'<em>当前</em>':''}${icon('down',16)}</button></div>`}).join('')}</section>`
}).join('')}</div>
<aside><section><h3>学习进度</h3><div class="progress"><div class="ring" style="--p:${total/1.2}%"><b>${pct}%</b></div><div>已完成 <strong>${total}</strong> / 120 天<p>剩余 ${120-total} 天</p></div></div>
<div class="today"><small>${d?'下一课 · Day '+num(d):'全部完成'}</small><button data-day="${d||120}">${titles[(d||120)-1]} ${icon('arrow')}</button></div></section>
<section><h3>常用资源</h3>${[['练习题库与自动评测','#bank'],['蓝桥杯历年真题','https://www.lanqiao.cn/paper/'],['Hello 算法 · 中文正文','https://github.com/krahets/hello-algo/blob/main/docs/chapter_introduction/what_is_dsa.md'],['Hello 算法 · 全书目录','https://github.com/krahets/hello-algo/tree/main/docs'],['Python 竞赛速查','#book-9']].map(([t,h])=>`<a class="resource" href="${h}" ${h.startsWith('https')?'target="_blank" rel="noopener"':''}>${t}<span>↗</span></a>`).join('')}</section></aside></div>`
}
function question([id,name]){
return `<div class="line"><input aria-label="已完成 P${id}" data-mark="p${id}" type="checkbox" ${state['p'+id]?'checked':''}><a href="https://www.luogu.com.cn/problem/P${id}" target="_blank" rel="noopener"><small>P${id}</small>${name}<span>↗</span></a></div>`
}
function book(){
main.innerHTML='<h2>备赛手册</h2><p>按章节查阅示例、训练方法与参考资料</p>'+chapters.map(([title,html],i)=>`<details id="ch${i}"><summary>${title}</summary><article>${html}</article></details>`).join('')
}
const linked=[[],[],[2,4],[0,5],[9,10,11],[14,15,18],[16,20],[17],[21,23],[13],[25,26],[22],[12],[24],[6],[27],[7,8],[19],[1],[3]]
document.addEventListener('click',e=>{
const b=e.target.closest('button');if(!b)return
const a=b.dataset
if(b.id==='close')return modal.close()
if(b.id==='theme'){
 state.dark=!state.dark
 document.body.classList.toggle('dark',state.dark)
 b.innerHTML=icon(state.dark?'sun':'moon',21)
 save()
 return
}
else if(!b.dataset.stage&&!b.dataset.day&&!b.dataset.finish)return
if(a.stage)openStage=openStage===+a.stage?-1:+a.stage

if(a.day)return navigateDay(+a.day)
if(a.finish){state['d'+a.finish]=!done(+a.finish);modal.close();openStage=stage(next()||120)}
save();render()
})
document.addEventListener('change',e=>{
const key=e.target.dataset.mark;if(!key)return
state[key]=e.target.checked;save();render()
})
function route(){
const f=location.hash.match(/^#fill-(\d+)$/)
if(f&&fills[+f[1]-1]){render();fill(+f[1]-1);return}
const prob=location.hash.match(/^#problem-(\d+)$/)
if(prob&&problems[+prob[1]-1]){render();problem(+prob[1]-1);return}
const quiz=location.hash.match(/^#quiz-(\d+)-([01])$/)
if(quiz&&lessons[+quiz[1]-1]){
  render();lesson(+quiz[1])
  document.querySelectorAll('dialog .quiz')[+quiz[2]].scrollIntoView({block:'start'})
  return
}
const match = location.hash.match(/^#day-(\d+)$/)
if(match && lessons[Number(match[1])-1]){render();lesson(+match[1]);return}
if(modal.open)modal.close()
const shortcut=location.hash==='#book-9'
if(shortcut)history.replaceState(null,'','#book')
render();scrollTo(0,0)
if(shortcut){$('#ch9').open=true;$('#ch9').scrollIntoView()}
}
window.onhashchange=route
route()
