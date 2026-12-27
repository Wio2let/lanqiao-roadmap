const $=s=>document.querySelector(s), main=$('main'),modal=$('dialog')
const paths={
sliders:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
menu:'M4 6h16M4 12h16M4 18h16',
close:'M5 5l14 14M19 5 5 19',
play:'M8 5l11 7-11 7z',
list:'M3 6l1.5 1.5L7 4.5M10 6h11M3 12l1.5 1.5L7 10.5M10 12h11M3 18l1.5 1.5L7 16.5M10 18h11',
chart:'M4 19v-6M11 19V5m7 14V9',
edit:'M13 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M17 3a2.8 2.8 0 0 1 4 4L12 16l-5 1 1-5z',
repeat:'M20 9a8.5 8.5 0 0 0-14-3L3 9m0-6v6h6M4 15a8.5 8.5 0 0 0 14 3l3-3m0 6v-6h-6',
right:'M9 5l7 7-7 7',
search:'M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 5 5',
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
