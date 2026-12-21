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
const stages=['Python 语法基础','算法入门','核心算法','搜索与动态规划','真题与模拟冲刺'],ends=[20,40,65,95,120],stage=d=>ends.findIndex(n=>n>=d)
const done=d=>!!state['d'+d],next=()=>titles.findIndex((_,i)=>!done(i+1))+1
const num=n=>String(n).padStart(2,'0')
function question([id,name]){
return `<div class="line"><input aria-label="已完成 P${id}" data-mark="p${id}" type="checkbox" ${state['p'+id]?'checked':''}><a href="https://www.luogu.com.cn/problem/P${id}" target="_blank" rel="noopener"><small>P${id}</small>${name}<span>↗</span></a></div>`
}
function book(){
main.innerHTML='<h2>原版备赛手册</h2><p>以下为原版五阶段安排。新版日程请看学习路线。</p>'+chapters.map(([title,html],i)=>`<details id="ch${i}"><summary>${title}</summary><article>${html}</article></details>`).join('')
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

if(a.day)return navigateDay(+a.day)
if(a.finish){state['d'+a.finish]=!done(+a.finish);modal.close();}
save();render()
})
document.addEventListener('change',e=>{
const key=e.target.dataset.mark;if(!key)return
state[key]=e.target.checked;save();render()
})
