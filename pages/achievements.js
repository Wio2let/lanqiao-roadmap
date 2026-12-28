function growthStats(){
 const progress=course.map(c=>progressFor(c.day))
 const solved=problems.filter((p,i)=>state[pid(i)]).length
 const correct=fills.filter(f=>state[f.key]).length
 const labs=progress.filter(p=>p.example).length
 const quizzes=progress.reduce((sum,p)=>sum+['q0','q1','q2','q3'].filter(k=>p[k]).length,0)
 const mastered=progress.filter(p=>p.mastered).length
 const dates=Object.keys(state.calendar||{}).filter(date=>Object.keys(state.calendar[date]).length).sort()
 let longest=0,run=0,prev
 for(const date of dates){
  const time=Date.parse(date)
  run=time-prev===86400000?run+1:1
  longest=Math.max(longest,run)
  prev=time
 }
 const xp=solved*20+correct*5+labs*5+quizzes*2+mastered*25
 const level=Math.floor(xp/100)+1
 const badges=[
  ['code','初次运行','成功运行一课示例',labs,1],
  ['edit','认真推敲','答对 20 道随堂题',quizzes,20],
  ['target','初试身手','通过第一道编程题',solved,1],
  ['calendar','七日坚持','连续学习七天',longest,7],
  ['layers','百题里程碑','通过 100 道编程题',solved,100],
  ['repeat','及时订正','订正 5 项错题',Object.values(state.errors).filter(x=>x.resolved).length,5],
  ['flag','限时挑战','一场考核通过 3 题',Math.max(0,...state.exams.map(e=>e.passed.length)),3],
  ['book','全程掌握','掌握全部课程',mastered,120]
 ]
 return {xp,level,dates,longest,badges,unlocked:badges.filter(([, , ,n,goal])=>n>=goal).length}
}
function growthLink(){
 const stats=growthStats()
 return `<a href="#achievements" class="hp-spread growth-short"><b>Lv. ${stats.level} · ${stats.xp} XP</b>成就中心 ${icon('right')}</a>`
}
function activityCalendar(){
 const end=new Date()
 end.setHours(12,0,0,0)
 const start=new Date(end)
 start.setDate(end.getDate()-364-end.getDay())
 let lastMonth=-1
 const labels=[],cells=[]
 for(let d=new Date(start);d<=end;d.setDate(d.getDate()+1)){
  const date=localDay(d)
  const count=Object.values(state.calendar?.[date]||{}).reduce((s,n)=>s+n,0)
  if(d.getDay()===0){
   const showMonth=lastMonth!==d.getMonth() && (labels.length>0 || d.getDate()<=20)
   labels.push(showMonth?d.getMonth()+1+'月':'')
   lastMonth=d.getMonth()
  }
  const level=[1,3,6,10].filter(n=>count>=n).length
  const title=date+' · '+count+' 次学习活动'
  cells.push(`<button tabindex="-1" data-date="${date}" data-intensity="${level}" title="${title}" aria-label="${title}"></button>`)
 }
 return `<div class="calendar-scroll"><div class="month-axis">${labels.map(m=>'<small>'+m+'</small>').join('')}</div>
 <div class="heatmap">${cells.join('')}</div></div>
 <div class="heat-key">少 <i></i><i data-intensity="1"></i><i data-intensity="2"></i><i data-intensity="3"></i><i data-intensity="4"></i> 多</div>
 <div id="activityInfo" aria-live="polite"></div>`
}
function achievementsPage(){
 const {level,xp,badges,unlocked,longest,dates}=growthStats()
 main.innerHTML=`<h1>成就中心</h1>
 ${awardPanel(level,xp,badges,unlocked)}
 <section class="study-part"><div class="hp-spread"><h2>学习热力图</h2><small>累计 ${dates.length} 天 · 最长连续 ${longest} 天</small></div>
 <p>过去 53 周的阅读、示例、测验与练习。颜色越深，活动越多。点击格子回看当天内容。</p>
 ${activityCalendar()}</section>
 <section class="study-part"><h2>技能树</h2><p>选一个知识点，查看它的先修课和后续分支。绿色代表掌握，蓝色代表已开始。</p>
 <div class="branches">${phases.map(([name],i)=>`<button data-branch="${i}">${name}</button>`).join('')}</div>
 <div id="nodes"></div><div id="relations"></div></section>`
 mountAwards(badges)
 const calendar=$('.calendar-scroll')
 calendar.scrollLeft=calendar.scrollWidth
 function selectDate(date){
  const items=Object.entries(state.calendar?.[date]||{})
  const box=$('#activityInfo')
  box.innerHTML='<b>'+date+'</b> '+(items.length?items.map(([key,count])=>{
   const [day,type]=key.split('-')
   return '<a href="#day-'+day+'">第 '+day+' 天 · '+type+' × '+count+'</a>'
  }).join(''):'当天没有可用的活动记录')
  const old=calendar.querySelector('[aria-pressed=true]')
  if(old){old.tabIndex=-1;old.removeAttribute('aria-pressed')}
  const next=calendar.querySelector('[data-date="'+date+'"]')
  if(next){next.tabIndex=0;next.setAttribute('aria-pressed','true')}
 }
 calendar.onclick=e=>{if(e.target.dataset.date)selectDate(e.target.dataset.date)}
 calendar.onkeydown=e=>{
  const step={ArrowLeft:-7,ArrowRight:7,ArrowUp:-1,ArrowDown:1}[e.key]
  if(!step)return
  e.preventDefault()
  const cells=Array.from(calendar.querySelectorAll('[data-date]'))
  const target=cells[cells.indexOf(e.target)+step]
  if(target){selectDate(target.dataset.date);target.focus()}
 }
 selectDate(localDay(new Date()))
 function pick(day){
  const c=course[day-1]
  const branch=course.filter(x=>x.phase===c.phase)
  for(const btn of main.querySelectorAll('[data-branch]'))btn.setAttribute('aria-pressed',String(+btn.dataset.branch===c.phase))
  $('#nodes').innerHTML=branch.map(x=>{
   const p=progressFor(x.day)
   return `<button data-node="${x.day}" class="${p.mastered?'learned':p.last||p.read?'started':''}" aria-pressed="${day===x.day}">${x.day} · ${escapeText(x.title)}</button>`
  }).join('')
  const links=ids=>ids.map(n=>'<button data-node="'+n+'">'+num(n)+' '+escapeText(course[n-1].title)+'</button>').join('')||'<small>无</small>'
  $('#relations').innerHTML=`<div>先修知识${links(c.pre)}</div><div><strong>${escapeText(c.title)}</strong><small>${progressFor(day).status}</small><a href="#day-${day}" class="primary">学习本课</a></div><div>后续分支${links(c.follow)}</div>`
 }
 $('.branches').onclick=e=>{if(e.target.dataset.branch)pick(course.find(c=>c.phase===+e.target.dataset.branch).day)}
 $('#nodes').onclick=$('#relations').onclick=e=>{if(e.target.dataset.node)pick(+e.target.dataset.node)}
 pick(nextDay())
}
// 每一格对应一枚原创像素徽章。连线表示主题分支，解锁按实际记录独立计算。
const pixelAwards=[
 ['#68edcc','............ .##########. .#wwwwwwww#. .#dddddddd#. .#dxdddddd#. .#ddxddddd#. .#dxddxxxd#. .#dddddddd#. .##########. ....#xx#.... ..########.. ............'],
 ['#9acbff','........##.. .......#ww#. ......#wx#d# .....#wx#d#. ....#wx#d#.. ...#wx#d#... ..#wx#d#.... .#wwwd#..... .#xwd#...... .#dd#....... .###........ ............'],
 ['#ff7976','....####.... ..##wwww##.. .#wwxxxxww#. .#wxwwwwxw#. #wxwwxxwwxw# #wxwxwwxwxw# #wxwxwwxwxw# #wxwwxxwwxw# .#wxwwwwxw#. .#wwxxxxww#. ..##wwww##.. ....####....'],
 ['#ffd05a','......#..... .....#x#.... ....#xx#.... ....#xwx#... .#..#xwx#... .#x##xwxx##. #xxxxwwxxx#d #dxxwwwwxxx# #dxxwwwwxxd# .#dxxwwxxd#. ..#dddddd#.. ...######...'],
 ['#5ee8ff','............ ..########.. .#wwwxxwwx#. #wwxxwwxxxd# #xxxxxxxxxd# .#dxwwxxdd#. ..#dxwxxd#.. ...#dxxd#... ....#dd#.... .....##..... ............ ............'],
 ['#e498ff','..##........ ..#w#...##.. .#wwx###xx#. .#wxxxxxxd#. ..#xxxdd##.. ...#wd##.... ..#wd#...... .#wd#....... #wd#........ #d#......... .#.......... ............'],
 ['#ffb14e','..########.. .##wwxxxx##. #x#wxxxxd#x# #x#wxxxxd#x# .##wxxxxd##. ..#dxxddd#.. ...#dxxd#... ....#xx#.... ....#xd#.... ...#wxxd#... ..########.. ............'],
 ['#ffe66c','.....##..... .....##..... ....#wx#.... ....#wx#.... ####wxxx#### #wwxxxxxxxd# .##xxxxxd##. ...#xxxd#... ..#xxddxd#.. ..#xd##dd#.. .#d##..##d#. .##......##.']
]
function drawAward(canvas,index){
 const [color,pattern]=pixelAwards[index]
 const palette={'#':'#14232b',w:'#fffde6',x:color,d:'#31536b'}
 const ctx=canvas.getContext('2d')
 pattern.split(' ').forEach((row,y)=>[...row].forEach((cell,x)=>{
  if(palette[cell]){ctx.fillStyle=palette[cell];ctx.fillRect(x,y,1,1)}
 }))
}
function awardPanel(level,xp,badges,unlocked){
 const slots=[[1,2],[2,1],[2,2],[2,3],[3,2],[3,1],[3,3],[4,2]]
 const nodes=badges.map(([,name,,value,goal],i)=>{
  const [col,row]=slots[i]
  return `<button class="medal ${value>=goal?'earned':''}" style="--row:${row};--column:${col}" data-award="${i}" aria-label="${name}，${value>=goal?'已解锁':'未解锁'}"><span><canvas width="12" height="12"></canvas></span><b>${name}</b></button>`
 }).join('')
 return `<section class="adv-panel"><div class="adv-title"><h2>成就进度</h2><small>已解锁 ${unlocked} / ${badges.length}</small></div>
 <div class="xp-line"><b>Lv. ${level}</b><div class="xp-strip" role="progressbar" aria-label="本级经验" aria-valuenow="${xp%100}"><i style="width:${xp%100}%"></i></div>${xp} XP</div>
 <div class="adv-map"><svg aria-hidden="true" viewBox="0 0 400 300" preserveAspectRatio="none"></svg>${nodes}</div>
 <div class="adv-detail" aria-live="polite"></div></section>`
}
function mountAwards(badges){
 const nodes=[...main.querySelectorAll('[data-award]')]
 const links=['lab-1','road','bank','home','bank','review','contest','road']
 const actions=['运行示例','查看课程','去编程','今日任务','继续刷题','复习错题','进入考核','查看路线']
 function select(i){
  nodes.forEach((node,j)=>node.setAttribute('aria-pressed',String(i===j)))
  const [,name,hint,value,goal]=badges[i]
  $('.adv-detail').innerHTML=`<strong>${name}</strong><small>${hint} · ${value>=goal?'已解锁':value+' / '+goal}</small><a href="#${links[i]}">${actions[i]} →</a>`
 }
 nodes.forEach((node,i)=>{
  drawAward(node.querySelector('canvas'),i)
  node.onclick=()=>select(i)
 })
 select(Math.max(0,badges.findIndex(([, , ,n,g])=>n<g)))
 const map=$('.adv-map'),svg=map.querySelector('svg')
 function connect(){
  const bounds=map.getBoundingClientRect()
  const horizontal=matchMedia('(min-width:681px)').matches
  const centers=nodes.map(node=>{
   const box=node.querySelector('span').getBoundingClientRect()
   return [box.left+box.width/2-bounds.left-3,box.top+box.height/2-bounds.top-3]
  })
  svg.setAttribute('viewBox','0 0 '+map.clientWidth+' '+map.clientHeight)
  svg.innerHTML=[[0,1],[0,2],[0,3],[1,5],[2,4],[3,6],[5,7],[4,7],[6,7]].map(([from,to])=>{
   const [x,y]=centers[from],[a,b]=centers[to]
   const path=horizontal?'H'+(x+a)/2+'V'+b+'H'+a:'V'+(y+b)/2+'H'+a+'V'+b
   return '<path class="'+(nodes[to].classList.contains('earned')?'lit':'')+'" d="M'+x+' '+y+path+'"/>'
  }).join('')
 }
 connect()
 const resize=new ResizeObserver(()=>{if(map.isConnected)connect();else resize.disconnect()})
 resize.observe(map)
}
