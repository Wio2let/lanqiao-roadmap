const navTarget={syntax:'knowledge',concept:'knowledge',day:'road',legacy:'road',book:'road',practice:'bank',variation:'bank',quiz:'bank',problem:'bank',fill:'bank',exam:'contest'}
history.scrollRestoration='manual'
const routePositions=new Map()
let currentEntry
let currentHash
let restoring=false
const exerciseRoute=/^#(?:problem|fill|quiz)-/
function rememberRoute(){
 if(!currentEntry||restoring||currentHash!==location.hash)return
 routePositions.set(currentEntry,{
  top:scrollY,
  dialogTop:modal.scrollTop,
  details:Array.from(main.querySelectorAll('details'),element=>element.open)
 })
}
window.addEventListener('scroll',rememberRoute,{passive:true})
document.addEventListener('toggle',event=>{
 if(event.target instanceof HTMLDetailsElement)rememberRoute()
},true)
modal.addEventListener('scroll',rememberRoute,{passive:true})
document.addEventListener('click',rememberRoute,true)
function render(animate=false){
 renderPage()
 prepareGlassPage(location.hash.slice(1).split('-')[0]||'home',animate)
}
function renderPage(){
 if(main.closeVisitors)main.closeVisitors()
 if(main.atlasCleanup)main.atlasCleanup()
 const match=location.hash.match(/^#([a-z]+)(?:-(\d+))?(?:-(\d+))?$/)
 const page=match?.[1]||'home',day=Number(match?.[2]),sub=Number(match?.[3])
 document.body.classList.toggle('dark',!!state.dark)
 $('#theme').innerHTML=icon(state.dark?'sun':'moon',21)
 setGlassNavigation(navTarget[page]||page)
 if(page==='syntax')return manual(day||1,sub)
 if(page==='book')return book()
 if(page==='road'||page==='legacy')return roadmap()
 if(page==='knowledge'||page==='concept')return knowledge(course[day-1]?day:undefined)
 if(page==='day'&&course[day-1])return study(day)
 if(page==='practice'&&course[day-1])return practice(day)
 if(page==='variation'&&course[day-1])return variation(day)
 if(page==='problem'&&course[sub-1]&&exerciseSequence(day,sub).index>=0)return practice(sub)
 if(['bank','problem','fill','quiz'].includes(page))return bank()
 if(page==='lab')return labPage(course[day-1]?day:1)
 if(page==='review')return reviewPage()
 if(page==='report')return reportPage()
 if(page==='news')return newsPage()
 if(page==='visitors'){
  main.innerHTML='<p role="status">正在载入访客中心…</p>'
  import('./visitors.js?v=1').then(module=>{
   if(location.hash==='#visitors')module.openVisitors(main,visitService)
  }).catch(()=>{
   if(location.hash==='#visitors')main.innerHTML='<p>访客中心加载失败，请刷新重试。</p>'
  })
  return
 }
 if(page==='atlas'){
  main.innerHTML='<p role="status">正在载入星迹地图…</p>'
  import('./atlas.js?v=34').then(module=>{
   if(location.hash==='#atlas')return module.openAtlas(main)
  }).catch(error=>{
   console.error(error)
   if(location.hash==='#atlas')main.innerHTML='<p>地图资源载入失败，请刷新页面重试。</p>'
  })
  return
 }
 if(page==='achievements')return achievementsPage()
 if(page==='exam'&&phases[day])return examPage(day)
 if(page==='contest')return contestPage()
 home()
}
function route(){
 const previousEntry=currentEntry
 const entry=history.state?.lanqiaoEntry||crypto.randomUUID()
 if(!history.state?.lanqiaoEntry){
  let exerciseDepth=0
  if(previousEntry&&exerciseRoute.test(location.hash)){
   if(!exerciseRoute.test(currentHash))exerciseDepth=1
   else if(currentExerciseDepth)exerciseDepth=currentExerciseDepth+1
  }
  history.replaceState({...history.state,lanqiaoEntry:entry,lanqiaoParent:previousEntry,exerciseDepth},'')
 }
 currentExerciseDepth=history.state.exerciseDepth||0
 currentEntry=entry
 currentHash=location.hash
 const position=routePositions.get(entry)
 restoring=true
 clearInterval(playback)
 playback=null
 clearInterval(examTicker)
 if(state.activeExam?.until<=Date.now())finishExam()
 if(activeRun)stopPython('已停止')
 document.querySelector('.task-celebration')?.remove()
 if(modal.open)modal.close()
 const [page,n,k]=location.hash.slice(1).split('-')
 render(previousEntry!==entry&&!position);scrollTo(0,0)
 if(position){
  main.querySelectorAll('details').forEach((element,index)=>{
   if(index<position.details.length)element.open=position.details[index]
  })
 }
 if(page==='book'&&$('#ch'+Number(n))){const el=$('#ch'+Number(n));el.open=true;el.scrollIntoView()}
 if(page==='legacy'&&lessons[n-1])lesson(+n)
 if(page==='problem'&&problems[n-1])problem(n-1,Number(k))
 if(page==='fill'&&fills[n-1])fill(n-1)
 if(page==='quiz'&&lessons[n-1]&&[0,1].includes(+k)){
  lesson(+n)
  document.querySelectorAll('dialog .quiz')[+k].scrollIntoView()
 }
 requestAnimationFrame(()=>{
  if(currentEntry!==entry)return
  if(position){
   scrollTo(0,position.top)
   modal.scrollTop=position.dialogTop
  }else if(page==='day'&&Number(k)>0)document.getElementById('part-'+Number(k))?.scrollIntoView()
  restoring=false
  rememberRoute()
 })
}
modal.addEventListener('close',()=>{
 if(modal.open)return
 if(activeRun)stopPython('已停止')
 if(currentHash!==location.hash)return
 if(!/^#(legacy|quiz|problem|fill)-/.test(location.hash))return
 if(exerciseRoute.test(location.hash)){
  modal.querySelector('.task-celebration')?.remove()
  if(currentExerciseDepth)return history.go(-currentExerciseDepth)
 }else if(history.state?.lanqiaoParent)return history.back()
 const fallback=location.hash.startsWith('#legacy-')?'#road':state.activeExam?'#exam-'+state.activeExam.index:'#bank'
 history.replaceState(null,'',fallback)
 route()
})
let currentExerciseDepth=0
window.onhashchange=route
route()
