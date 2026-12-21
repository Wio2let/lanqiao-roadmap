// 原版键只读，迁移时保留原始内容，原来的日号不会平移到新日号。
function initialProgress(){
 try{
  const raw=localStorage.getItem('lq-plan-v1')
  const current=localStorage.getItem('lq-plan-v2')
  if(current)return JSON.parse(current)
  const previous=JSON.parse(raw||'{}')||{}
  if(raw&&!localStorage.getItem('lq-plan-v1-backup'))localStorage.setItem('lq-plan-v1-backup',raw)
  const state={...previous,version:2,days:{},history:[],errors:{},exams:[]}
  for(const c of course){
   if(c.src>0&&previous['d'+c.src])state.days[c.day]={read:true}
  }
  return state
 }catch{
  $('#status').textContent='本地存储不可用，请及时导出学习记录。'
  return {version:2,days:{},history:[],errors:{},exams:[]}
 }
}
let state=initialProgress()
function save(){
 try{localStorage.setItem('lq-plan-v2',JSON.stringify(state))}
 catch{$('#status').textContent='无法保存本次进度，请先导出记录。'}
}
function progressFor(day){
 const d=state.days[day]||{}
 const mastered=!!(d.example&&d.primary&&d.alt&&d.q0&&d.q1&&d.q2&&d.q3)
 const status=mastered?'真正掌握':d.primary?'练习通过':d.read?'已学习':d.last?'学习中':'未学习'
 return {...d,mastered,status}
}
function nextDay(){return course.find(c=>!progressFor(c.day).mastered)?.day||120}
function record(day,key,pass,detail){
 const d=state.days[day]??={}
 d[key]=pass;d.last=Date.now()
 save()
}
