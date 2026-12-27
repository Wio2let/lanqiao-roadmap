// 天气偏好和伙伴位置只保存在当前浏览器中。
function preference(key,value){
 try{
  if(value!==undefined)localStorage.setItem('lq-'+key,JSON.stringify(value))
  return JSON.parse(localStorage.getItem('lq-'+key))
 }catch{return null}
}

function weatherKind(code,daylight){
 if([71,73,75,77,85,86].includes(code))return 'snow'
 if([51,53,55,56,57,61,63,65,66,67,80,81,82,95,96,99].includes(code))return 'rain'
 if(code<=1)return daylight?'sun':'night'
 return 'cloud'
}
function setupWeather(){
 const trigger=$('#weatherSettings')
 const sheet=document.createElement('div')
 sheet.className='weather-controls'
 sheet.hidden=true
 sheet.innerHTML=`<label>背景天气<select id="weatherMode"><option value="off">关闭</option><option value="auto">跟随城市天气</option><option value="sun">阳光预览</option><option value="rain">雨滴预览</option><option value="snow">落雪预览</option></select></label>
 <form id="findCity"><small>城市名会发往 Open-Meteo 查询天气。</small><div><input type="text" maxlength="50" placeholder="例如 上海" aria-label="天气城市" required><button>查询</button></div><div id="cities"></div></form>
 <p role="status"></p><a href="https://open-meteo.com/" target="_blank" rel="noopener">天气数据 · Open-Meteo ↗</a>`
 trigger.after(sheet)
 trigger.setAttribute('aria-expanded','false')
 trigger.onclick=()=>{sheet.hidden=!sheet.hidden;trigger.setAttribute('aria-expanded',String(!sheet.hidden))}
 const mode=$('#weatherMode'),form=$('#findCity'),status=sheet.querySelector('[role=status]')
 const layer=document.createElement('div')
 layer.className='weather-layer'
 layer.setAttribute('aria-hidden','true')
 $('.horizon').after(layer)
 let city=preference('city'),request=0
 const names={off:'已关闭',sun:'晴朗',rain:'降雨',snow:'降雪',night:'晴夜',cloud:'多云或雾'}
 function paint(kind,message){
  layer.dataset.kind=kind
  status.textContent=message
  trigger.textContent='天气 · '+message
  layer.replaceChildren()
  if(kind!=='snow'&&kind!=='rain')return
  for(let i=0;i<68;i++){
   const drop=document.createElement('i')
   drop.style.left=Math.random()*100+'%'
   drop.style.opacity=.28+Math.random()*.55
   drop.style.animationDelay=-Math.random()*12+'s'
   drop.style.animationDuration=(kind==='rain'?.65+Math.random()*.6:6+Math.random()*7)+'s'
   layer.append(drop)
  }
 }
 async function query(url){
  const res=await fetch(url,{signal:AbortSignal.timeout(12000),referrerPolicy:'no-referrer'})
  if(!res.ok)throw Error('网络错误')
  return res.json()
 }
 async function refresh(){
  const id=++request
  const auto=mode.value==='auto'
  form.hidden=!auto
  if(!auto)return paint(mode.value,names[mode.value]+(mode.value==='off'?'':'预览'))
  if(!city)return paint('off','请选择城市')
  status.textContent='正在更新天气…'
  try{
   const data=await query('https://api.open-meteo.com/v1/forecast?latitude='+city.latitude+'&longitude='+city.longitude+'&current=weather_code,temperature_2m,is_day')
   if(id!==request)return
   const {weather_code,temperature_2m,is_day}=data.current
   if(!Number.isFinite(weather_code)||!Number.isFinite(temperature_2m))throw Error()
   const kind=weatherKind(weather_code,is_day)
   paint(kind,city.name+' '+names[kind]+' '+Math.round(temperature_2m)+'°C')
  }catch{if(id===request)paint('off','天气更新失败，请稍后重试')}
 }
 form.onsubmit=async e=>{
  e.preventDefault()
  const input=form.querySelector('input')
  const name=input.value.trim()
  if(!name)return
  const id=++request
  $('#cities').replaceChildren()
  status.textContent='正在查询城市…'
  try{
   const json=await query('https://geocoding-api.open-meteo.com/v1/search?count=5&language=zh&name='+encodeURIComponent(name))
   if(id!==request)return
   status.textContent=json.results?.length?'请选择对应城市':'找不到该城市，试试拼音。'
   for(const {name,admin1,country,latitude,longitude} of json.results||[]){
    const button=document.createElement('button')
    button.type='button'
    button.textContent=[name,admin1,country].filter(Boolean).join(' · ')
    button.onclick=()=>{
     city={name,latitude,longitude}
     preference('city',city)
     $('#cities').replaceChildren()
     input.value=name
     refresh()
    }
    $('#cities').append(button)
   }
  }catch{if(id===request)status.textContent='城市查询失败，请检查网络。'}
 }
 mode.value=preference('weather')||'off'
 mode.onchange=()=>{preference('weather',mode.value);refresh()}
 refresh()
 setInterval(()=>{if(mode.value==='auto'&&!document.hidden)refresh()},30*60*1000)
}
function setupCompanion(){
 const toggle=$('#showPet')
 const companion=document.createElement('div')
 companion.id='companion'
 companion.innerHTML=`<button class="pet-body" aria-label="和冬日小海龟互动" aria-expanded="false" title="点击互动，拖动换位置">
 <span class="pet-turn"><span class="pet-front"></span><span class="pet-back"></span></span></button>
 <div class="pet-card" hidden><button class="pet-close" aria-label="关闭互动">×</button><b>奥乐米拉</b><p role="status"></p>
 <div class="pet-actions"><button class="pet-play">摸摸头</button><button class="pet-flip">转个身</button></div>
 <a href="#achievements">我的成就</a><button class="pet-hide">隐藏伙伴</button></div>`
 document.body.append(companion)
 const pet=companion.querySelector('.pet-body'),card=companion.querySelector('.pet-card')
 const say=message=>card.querySelector('p').textContent=message
 function open(value){
  card.hidden=!value
  pet.setAttribute('aria-expanded',String(value))
  const r=pet.getBoundingClientRect()
  card.style.left=Math.min(innerWidth-card.offsetWidth-12,Math.max(12,r.left-60))+'px'
  card.style.top=(r.top>card.offsetHeight+12?r.top-card.offsetHeight-6:r.bottom+4)+'px'
 }
 toggle.checked=preference('pet')!==false
 companion.hidden=!toggle.checked
 toggle.onchange=()=>{open(false);companion.hidden=!toggle.checked;preference('pet',toggle.checked)}
 card.querySelector('.pet-close').onclick=()=>{open(false);pet.focus()}
 card.querySelector('.pet-hide').onclick=()=>{toggle.checked=false;toggle.onchange()}
 card.querySelector('.pet-flip').onclick=e=>{
  const back=pet.classList.toggle('turned')
  e.currentTarget.textContent=back?'转回来':'转个身'
  say(back?'背上的星星也来陪你学习啦！':'回来啦，今天学到哪里了？')
 }
 let index=0
 card.querySelector('.pet-play').onclick=()=>{
  if(!quietGlass())pet.animate([{rotate:'0deg'},{rotate:'-10deg',translate:'0 -9px'},{rotate:'9deg'},{rotate:'0deg'}],{duration:490})
  say(['送你一个暖乎乎的拥抱！','眼睛累了？看看远处吧。','今天也一起写 Python 吧！','碰到报错时，先读最后一行。'][index++%4])
 }
 let pos=preference('pet-position'),drag
 function place(x,y){
  const w=innerWidth-pet.offsetWidth,h=innerHeight-pet.offsetHeight
  companion.style.left=Math.max(0,Math.min(w,x))+'px'
  companion.style.top=Math.max(0,Math.min(h,y))+'px'
 }
 function resize(){open(false);if(pos)place(pos.x*innerWidth,pos.y*innerHeight)}
 window.addEventListener('resize',resize)
 resize()
 pet.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  const rect=pet.getBoundingClientRect()
  drag={x:e.clientX,y:e.clientY,left:rect.left,top:rect.top}
  pet.setPointerCapture(e.pointerId)
 }
 pet.onpointermove=e=>{
  if(!drag||!pet.hasPointerCapture(e.pointerId))return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(Math.hypot(dx,dy)>5)drag.moved=true
  if(drag.moved){open(false);place(drag.left+dx,drag.top+dy)}
 }
 pet.onpointerup=()=>{
  if(drag?.moved){
   pos={x:companion.offsetLeft/innerWidth,y:companion.offsetTop/innerHeight}
   preference('pet-position',pos)
  }
 }
 pet.onpointercancel=()=>{drag=null}
 pet.onclick=e=>{
  if(e.detail&&drag?.moved)return
  const day=nextDay()
  say('第 '+day+' 天还有 '+dayTasks(course[day-1]).filter(t=>!t.done).length+' 项任务。要一起加油吗？')
  open(card.hidden)
 }
 document.addEventListener('click',e=>{if(!companion.contains(e.target)||e.target.closest('a'))open(false)})
 document.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)})
}
setupWeather()
setupCompanion()
