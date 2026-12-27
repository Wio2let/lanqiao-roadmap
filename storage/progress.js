// 原版键只读，迁移时保留原始内容，原来的日号不会平移到新日号。
const progressStorageKey='lq-plan-v2'
const progressBackupKey='lq-plan-v2-backup'
function emptyProgress(){
 return {version:2,days:{},history:[],errors:{},exams:[],dark:false}
}
function readJson(key){
 try{
  const value=localStorage.getItem(key)
  return value?JSON.parse(value):null
 }catch{return null}
}
function initialProgress(){
 try{return loadProgress()}catch{
  $('#status').textContent='本次无法使用浏览器存储，请导出备份。'
  return emptyProgress()
 }
}
function loadProgress(){
 const currentText=localStorage.getItem(progressStorageKey)
 const previousText=localStorage.getItem('lq-plan-v1')
 const backupText=localStorage.getItem(progressBackupKey)
 if(currentText){
  try{return validateProgress(JSON.parse(currentText))}
  catch{
   try{localStorage.setItem('lq-plan-v2-recovery',currentText)}catch{}
   const recovered=readJson(progressBackupKey)
   if(recovered)try{
    const valid=validateProgress(recovered)
    try{localStorage.setItem(progressStorageKey,JSON.stringify(valid))}catch{}
    return valid
   }catch{}
  }
 }
 if(backupText){
  const backup=readJson(progressBackupKey)
  if(backup)try{return validateProgress(backup)}catch{}
 }
 const previous=readJson('lq-plan-v1')
 if(previous){
  if(!localStorage.getItem('lq-plan-v1-backup'))try{localStorage.setItem('lq-plan-v1-backup',previousText)}catch{}
  const migrated={...emptyProgress(),...previous}
  for(const c of course){
   if(c.src>0&&previous['d'+c.src])migrated.days[c.day]={read:true}
  }
  try{localStorage.setItem(progressStorageKey,JSON.stringify(migrated))}catch{}
  return migrated
 }
 return emptyProgress()
}
function localDay(time){
 const d=new Date(time)
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
function logActivity(calendar,{at,key,day,pass}){
 if(key==='primary'||key==='alt'&&course[day-1]?.alt||key==='read'&&!pass)return
 const date=localDay(at)
 const group=key.startsWith('problem')||key.startsWith('fill')?'练习':key.startsWith('q')?'测验':key==='example'?'实验':key==='read'?'阅读':'推演'
 const entry=calendar[date]??={}
 const label=day+'-'+group
 entry[label]=(entry[label]||0)+1
}
let state=initialProgress()
function save(){
 try{
  const serialized=JSON.stringify(state)
  localStorage.setItem(progressStorageKey,serialized)
  localStorage.setItem(progressBackupKey,serialized)
 }catch{$('#status').textContent='无法保存本次进度，请先导出记录。'}
}
function progressFor(day){
 // 旧版可能只保存了题号通过标记。按课程当前关联的题号补齐显示，保留原来的推演记录。
 const lesson=course[day-1]
 const d={...state.days[day]}
 if(lesson.primary && state[pid(lesson.primary-1)])d.primary=true
 if(lesson.alt && state[pid(lesson.alt-1)])d.alt=true
 const mastered=!!(d.example&&d.primary&&d.alt&&d.q0&&d.q1&&d.q2&&d.q3)
 const review=Object.values(state.errors).some(item=>item.day===day&&!item.resolved&&item.due<=Date.now())
 const status=review?'需要复习':mastered?'真正掌握':d.primary?'练习通过':d.read?'已学习':d.last?'学习中':'未学习'
 return {...d,mastered,completed:!!(d.read&&mastered),status,review}
}
function nextDay(){return course.find(c=>!progressFor(c.day).completed)?.day||120}
function record(day,key,pass,detail){
 const before=progressFor(day)
 const d=state.days[day]??={}
 d.last=Date.now()
 if(pass||key==='read')d[key]=pass
 if(detail){
  const id=day+':'+key
  const previous=state.errors[id]
  if(!pass){
   d.wrong=(d.wrong||0)+1
   state.errors[id]={day,key,detail,count:(previous?.count||0)+1,due:Date.now(),resolved:false}
  }else if(previous){
   previous.resolved=true
   d.reviewed=Date.now()
  }
 }
 const event={day,key,pass,at:d.last}
 logActivity(state.calendar??={},event)
 state.history.push(event)
 state.history=state.history.slice(-1000)
 save()
 document.dispatchEvent(new CustomEvent('lq-progress',{detail:{day,key,pass,before,after:progressFor(day)}}))
}
function validateProgress(data){
 const object=value=>value&&typeof value==='object'&&!Array.isArray(value)
 if(!object(data)||data.version!==2||!object(data.days)||!object(data.errors)||!Array.isArray(data.history)||!Array.isArray(data.exams))throw Error('不支持的备份格式')
 const inCourse=day=>Number.isInteger(day)&&day>=1&&day<=120
 const validTime=value=>typeof value==='number'&&Number.isFinite(value)&&value>=0&&value<=8640000000000000
 const validExam=value=>object(value)&&Number.isInteger(value.index)&&value.index>=0&&value.index<6&&validTime(value.started)&&validTime(value.until)&&Array.isArray(value.paper)&&Array.isArray(value.passed)&&[...value.paper,...value.passed].every(n=>Number.isInteger(n)&&n>0&&n<=10000)
 const safe={version:2,days:{},errors:{},history:[],exams:[],dark:data.dark===true}
 for(const [day,item] of Object.entries(data.days)){
  if(!inCourse(+day)||!object(item))throw Error('课次记录格式错误')
  safe.days[day]=Object.fromEntries(Object.entries(item).filter(([key,value])=>/^(read|example|primary|alt|q[0-3])$/.test(key)&&typeof value==='boolean'||/^(last|wrong|reviewed)$/.test(key)&&validTime(value)))
 }
 for(const [id,item] of Object.entries(data.errors)){
  if(!object(item)||!inCourse(item.day)||typeof item.key!=='string'||id!==item.day+':'+item.key||typeof item.detail!=='string'||!validTime(item.due)||!validTime(item.count))throw Error('错题记录格式错误')
  safe.errors[id]={day:item.day,key:item.key,detail:item.detail.slice(0,250),due:item.due,count:item.count,resolved:item.resolved===true}
 }
 safe.history=data.history.filter(x=>object(x)&&inCourse(x.day)&&typeof x.key==='string'&&typeof x.pass==='boolean'&&validTime(x.at)).slice(-1000)
 safe.calendar={}
 if(object(data.calendar)){
  for(const [date,entries] of Object.entries(data.calendar)){
   if(!/^\d{4}-\d\d-\d\d$/.test(date)||!object(entries))continue
   safe.calendar[date]=Object.fromEntries(Object.entries(entries).filter(([key,n])=>/^\d{1,3}-(阅读|测验|实验|推演|练习)$/.test(key)&&inCourse(Number(key.split('-')[0]))&&Number.isSafeInteger(n)&&n>0))
  }
 }else for(const event of safe.history){
  if(event.key==='alt'&&safe.history.some(x=>x.key.startsWith('problem')&&Math.abs(x.at-event.at)<100))continue
  logActivity(safe.calendar,event)
 }
 if(!data.exams.every(x=>validExam(x)&&validTime(x.finished))||(data.activeExam&&!validExam(data.activeExam)))throw Error('考试记录格式错误')
 safe.exams=data.exams
 if(data.activeExam)safe.activeExam=data.activeExam
 for(const key of Object.keys(data))if(/^(d\d+|L\d+|p\d+|F\d+|Q\d+-\d+|hint\d+)$/.test(key)&&typeof data[key]==='boolean')safe[key]=data[key]
 return safe
}
