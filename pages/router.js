const navTarget={syntax:'knowledge',concept:'knowledge',day:'road',legacy:'road',book:'road',practice:'bank',quiz:'bank',problem:'bank',fill:'bank',exam:'contest',report:'review'}
function render(){
 const match=location.hash.match(/^#([a-z]+)(?:-(\d+))?(?:-(\d+))?$/)
 const page=match?.[1]||'home',day=Number(match?.[2]),sub=Number(match?.[3])
 document.body.classList.toggle('dark',!!state.dark)
 $('#theme').innerHTML=icon(state.dark?'sun':'moon',21)
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(navTarget[page]||page)))
 if(page==='syntax')return manual(day||1,sub)
 if(page==='book')return book()
 if(page==='road'||page==='legacy')return roadmap()
 if(page==='knowledge'||page==='concept')return knowledge(course[day-1]?day:undefined)
 if(page==='day'&&course[day-1])return study(day)
 if(page==='practice'&&course[day-1])return practice(day)
 if(page==='variation'&&course[day-1])return variation(day)
 if(['bank','problem','fill','quiz'].includes(page))return bank()
 if(page==='lab')return labPage(course[day-1]?day:1)
 if(page==='review')return reviewPage()
 if(page==='report')return reportPage()
 if(page==='exam'&&phases[day])return examPage(day)
 if(page==='contest')return contestPage()
 home()
}
function route(){
 clearInterval(playback)
 playback=null
 clearInterval(examTicker)
 if(state.activeExam?.until<=Date.now())finishExam()
 if(activeRun)stopPython('已停止')
 if(modal.open)modal.close()
 const [page,n,k]=location.hash.slice(1).split('-')
 render();scrollTo(0,0)
 if(page==='book'&&$('#ch'+Number(n))){const el=$('#ch'+Number(n));el.open=true;el.scrollIntoView()}
 if(page==='legacy'&&lessons[n-1])lesson(+n)
 if(page==='problem'&&problems[n-1])problem(n-1)
 if(page==='fill'&&fills[n-1])fill(n-1)
 if(page==='quiz'&&lessons[n-1]&&[0,1].includes(+k)){
  lesson(+n)
  document.querySelectorAll('dialog .quiz')[+k].scrollIntoView()
 }
}
modal.addEventListener('close',()=>{
 if(modal.open)return
 if(activeRun)stopPython('已停止')
 if(location.hash.startsWith('#legacy-'))history.replaceState(null,'','#road')
 if(/^#(quiz|problem|fill)-/.test(location.hash)){
  history.replaceState(null,'',state.activeExam?'#exam-'+state.activeExam.index:'#bank')
  render()
 }
})
window.onhashchange=route
route()
