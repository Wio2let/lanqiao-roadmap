import {goals,km,modes,matrixFor,optimize,promos,promoUrl} from './journey-engine.js'
import {resources,roadMatrix,roadPath,rangeKm,randomDestination,dailyPlans} from './journey-data.js'

const esc=escapeText
const money=n=>'¥'+Number(n.toFixed(1)).toLocaleString('zh-CN')
const distance=n=>Number(n.toFixed(1)).toLocaleString('zh-CN')+' km'
const duration=n=>n>=60?Math.floor(n/60)+'小时'+(n%60?n%60+'分':''):n+'分钟'
const clock=n=>(n>=1440?'次日 ':'')+String(Math.floor(n/60)%24).padStart(2,'0')+':'+String(n%60).padStart(2,'0')
const compact=p=>({lat:p.lat,lon:p.lon,name:p.picked||p.name==='选定位置'?'地图选点 '+p.lat.toFixed(4)+', '+p.lon.toFixed(4):p.name,stay:0})
const field=(name,label,value,max,min=0)=>`<label>${label}<input type="number" name="${name}" value="${value}" min="${min}" max="${max}" required></label>`
const showOption=o=>modes[o.mode][0]+' · '+duration(o.time)+' · '+money(o.cost)+' · '+distance(o.distance)
function link(url,title){
 return '<a target="_blank" rel="noopener noreferrer" href="'+esc(url).replaceAll('"','&quot;')+'">'+esc(title)+' ↗</a>'
}
function safeSource(url){
 try{
  const u=new URL(url)
  return u.protocol==='https:'&&['trains.ctrip.com','flights.ctrip.com','www.hkexpress.com','www.google.com'].includes(u.hostname)
 }catch{return false}
}
function legDetail(edge){
 const lines=(edge.sections||[]).map(section=>`<details class="ride"><summary><i style="background:${section.color}"></i>${esc(section.label)} · ${section.stops.length-1} 站</summary><p>往 ${esc(section.direction)} 方向<br>${section.stops.map(esc).join(' → ')}</p></details>`).join('')
 const source=safeSource(edge.source)?link(edge.source,'查看来源'):''
 return `<p>${esc(edge.detail)}</p>${lines}${edge.sample?'<div class="fareSample">'+esc(edge.sample)+' '+source+'<br><small>'+(edge.checked?'采集 '+esc(edge.checked.slice(0,10))+' · ':'')+'以购票页班期和结算价为准</small></div>':''}`
}
function html(){
 return `<div class="tripHeader"><h2>出行规划</h2><button data-clear>清空</button></div>
  <div class="tripRoles">${['起点','途经点','终点'].map((s,i)=>'<button data-role="'+i+'">'+s+'</button>').join('')}</div>
  <p class="hint" id="pickHint"></p><div id="tripStops"></div>
  <div class="tripTools"><button data-reverse>反向</button><button data-current>加入当前地点</button><button data-saved>从足迹选择</button></div>
  <div id="pickSaved" hidden></div>
  <form id="tripConfig">
   <div class="tripChecks"><label><input type="checkbox" name="smart" checked>智能排序</label><label><input type="checkbox" name="loop">返回起点</label></div>
   <details><summary>交通方式和路线精度</summary>
    <div class="tripChecks">${Object.entries(modes).map(([id,[name]])=>'<label><input type="checkbox" name="mode" value="'+id+'" '+(['normal','ferry','bus'].includes(id)?'':'checked')+'>'+name+'</label>').join('')}</div>
    <label class="roadConsent"><input type="checkbox" name="online"> 在线查询驾车路网</label>
    <small>开启后将选点坐标发送到 OSRM 公共服务，获取道路里程、耗时与驾车路线。关闭时在本机按距离估算。</small>
   </details>
   <details><summary>多日计划与旅行预算</summary>
    <div class="tripGrid">
     <label>出发日期<input name="tripDate" type="date" value="${localDay(Date.now())}" required></label>
     ${field('people','人数',1,30,1)}${field('days','天数',1,60,1)}${field('budget','总预算 ¥',2000,9999999)}
     ${field('start','每天出发时刻',8,22)}${field('end','结束时刻',21,24,1)}
     ${field('hotel','住宿 / 晚合计',300,50000)}${field('food','每人每天餐费',80,10000)}
     ${field('meal','每餐预留分钟',30,180)}${field('extra','门票及其他合计',0,999999)}${field('alert','关注票价上限 ¥',500,100000)}
    </div><label><input type="checkbox" name="hotelReturn">按天往返起点酒店（估算接驳）</label><small>点选地点右侧数字可设置停留分钟数。每日排程按出行时长分配，住宿按天数减一计算。</small>
   </details>
   <button class="primary" id="planTrip">计算路线</button>
  </form>
  <p role="status" id="tripStatus"></p>
  <div id="tripResults"></div>
  <details class="tripExplore"><summary>时间与预算可达圈 · 随机目的地</summary>
   <select aria-label="可达圈交通方式">${['walk','bike','metro','train','air'].map(id=>'<option value="'+id+'">'+modes[id][0]+'</option>').join('')}</select>
   <div class="tripGrid">${field('minutes','单程分钟',60,1440,1)}${field('limit','单人交通费 ¥',100,100000)}</div>
   <div class="tripTools"><button data-circle>估算可达范围</button><button data-random>随机目的地</button></div>
   <p id="rangeNote"></p><small>按平均速度和费用模型画出半径示意，实际可达范围受路网和班次影响。</small>
  </details>
  <details class="tripExplore"><summary>票价日历与低价提醒</summary><div id="quoteList">计算后显示本次行程相关的公开价格快照。</div>
   <p>${link('https://kyfw.12306.cn/otn/leftTicketPrice/init','12306 查票')}　${link('https://www.google.com/travel/flights','查航班')}</p>
   <small>采集样本不代表余票。每次规划时检查目标价，提醒仅在本页显示。</small>
  </details>
  <details><summary>估算依据与覆盖范围</summary><p>推荐在已选方式和可用样本中比较。按每段独立估价，未核对余票、实际发车等待或全程衔接。综合评分为分钟 + 0.7 × 总费用 + 10 × 换乘数。低碳按交通方式的假设排放系数排序。</p>
  <p>地铁按 OpenStreetMap 有序站点寻路，接驳上限 1.6 km，按约 33 km/h、停站 0.65 分、换乘 6 分估计。地铁统一按 ¥3 起步估算，海外也用人民币模型。高铁采用有样本的站对，车站用邻近站点坐标；飞机用邻近机场及航距估算，需核实直飞与否。接驳按每公里 1.35 元和 2.2 分钟计算。</p>
  <p>虚线为地点间示意。道路采用 OSRM 驾车结果或直线距离 × 1.24，步行、骑行及公交线路需另行核对。未接入实时路况。自驾和打车每 4 人按一辆计，其余按人数计。</p>
  <small>${link('https://ourairports.com/data/','OurAirports')} · ${link('https://project-osrm.org/','OSRM')} · ${link('https://www.openstreetmap.org/copyright','OpenStreetMap')}</small></details>`
}

export function planner(root,view,selected,saved,nearby,message,signal){
 root.innerHTML=html()
 const find=s=>root.querySelector(s)
 const form=find('form')
 const results=find('#tripResults')
 const status=find('#tripStatus')
 let start=null,end=null,via=[],role=0,dragging,plans,settings,goal='mix',legs=[],playing=false
 let calculation,roadRequest
 const points=()=>[start,...via,end].filter(Boolean)
 function target(index){
  role=index
  root.querySelectorAll('[data-role]').forEach(button=>button.setAttribute('aria-pressed',Number(button.dataset.role)===role))
  find('#pickHint').textContent='在地图点选或搜索添加'+['起点','途经点','终点'][role]+'。拖动可调整途经顺序。'
 }
 function stop(){
  view.stopTrip()
  playing=false
  const button=find('[data-play]')
  if(button)button.textContent='播放行程'
 }
 function invalidate(){
  stop()
  calculation?.abort()
  roadRequest?.abort()
  plans=null
  legs=[]
  results.replaceChildren()
  find('#quoteList').textContent='计算后显示本次行程相关的公开价格快照。'
  find('#planTrip').disabled=false
  status.textContent=''
  find('#rangeNote').textContent=''
  view.paintTrip(points(),[],false)
 }
 function refresh(fit=false){
  invalidate()
  target(role)
  const container=find('#tripStops')
  container.replaceChildren()
  for(const [i,point] of [start,...via,end].entries()){
   const middle=i>0&&i<=via.length
   const type=i===0?'起':middle?i:'终'
   const row=document.createElement('div')
   row.className='tripRow'
   row.innerHTML=`<b>${type}</b><button class="tripName">${point?esc(point.name):'选择'+(i?'终点':'起点')}</button>`
   row.querySelector('button').onclick=()=>point?view.dive(point):target(i?2:0)
   if(point){
    const stay=document.createElement('input')
    stay.type='number'
    stay.value=point.stay
    stay.min=0
    stay.max=1440
    stay.title='停留分钟'
    stay.setAttribute('aria-label',point.name+'停留分钟')
    stay.onchange=()=>{
     point.stay=Math.max(0,Math.min(1440,Math.round(Number(stay.value)||0)))
     stay.value=point.stay
     invalidate()
    }
    row.append(stay)
    if(i){
     const hours=document.createElement('button')
     hours.textContent=point.opening||point.closing?'已设':'时段'
     hours.title='设置开放和关闭时间'
     hours.onclick=()=>{
      const block=document.createElement('div')
      block.className='tripGrid'
      block.innerHTML='<label>开放<input type="time"></label><label>关闭<input type="time"></label>'
      const inputs=block.querySelectorAll('input')
      for(const [index,key] of ['opening','closing'].entries()){
       if(point[key]!=null)inputs[index].value=clock(point[key])
       inputs[index].onchange=()=>{
        point[key]=inputs[index].value?inputs[index].valueAsNumber/60000:null
        invalidate()
        hours.textContent=point.opening!=null||point.closing!=null?'已设':'时段'
       }
      }
      if(row.nextElementSibling?.classList.contains('tripGrid'))row.nextElementSibling.remove()
      else row.after(block)
     }
     row.append(hours)
    }
    if(middle){
     row.draggable=true
     row.ondragstart=e=>{dragging=i-1;e.dataTransfer.setData('text/plain',String(i))}
     row.ondragend=()=>dragging=undefined
     row.ondragover=e=>e.preventDefault()
     row.ondrop=e=>{
      e.preventDefault()
      if(dragging===undefined)return
      via.splice(i-1,0,via.splice(dragging,1)[0])
      dragging=undefined
      refresh()
     }
     if(via.length>1){
      const move=document.createElement('button')
      move.textContent=i===1?'↓':'↑'
      move.setAttribute('aria-label',i===1?'下移':'上移')
      move.onclick=()=>{
       const other=i===1?1:i-2
       ;[via[i-1],via[other]]=[via[other],via[i-1]]
       refresh()
      }
      row.append(move)
     }
    }
    const remove=document.createElement('button')
    remove.textContent='×'
    remove.setAttribute('aria-label','删除'+point.name)
    remove.onclick=()=>{
     if(!i){start=null;role=0}
     else if(middle){via.splice(i-1,1);role=1}
     else{end=null;role=2}
     refresh()
    }
    row.append(remove)
   }
   container.append(row)
  }
  if(fit)view.paintTrip(points(),[],true)
 }
 function add(point,fit=false){
  if(role===1&&via.length>=10)return message('最多支持 10 个途经点')
  const item=compact(point)
  if(role===0)start=item
  else if(role===2)end=item
  else via.push(item)
  role=!start?0:!end?2:1
  refresh(fit)
 }
 function renderQuotes(plan){
  const box=find('#quoteList')
  const quotes=new Map()
  for(const leg of plan.legs)for(const option of leg.options){
   if(option.history)quotes.set(option.key,option.history)
  }
  const threshold=settings.alert
  let found=false
  box.innerHTML=''
  for(const [name,history] of quotes){
   const rows=history.map(row=>({date:row.date,price:Math.min(...row.trains.map(t=>t[4]))})).sort((a,b)=>a.date.localeCompare(b.date))
   const lowest=Math.min(...rows.map(r=>r.price))
   box.insertAdjacentHTML('beforeend','<h3>'+esc(name)+'</h3><small>二等座最低样本 · 每人</small>')
   for(const row of rows){
    const hit=row.price<=threshold&&row.date>=localDay(Date.now())
    found||=hit
    box.insertAdjacentHTML('beforeend','<p>'+esc(row.date)+'　'+money(row.price)+(hit?' · 达到目标价':'')+(lowest===row.price?' · 样本最低':'')+'</p>')
   }
  }
  if(!quotes.size)box.textContent='本次路线暂无高铁票价样本。'
  if(found)results.insertAdjacentHTML('afterbegin','<p class="tripDeal">有二等座样本低于或等于目标价 '+money(threshold)+'，可展开票价日历核对。</p>')
  box.insertAdjacentHTML('beforeend','<p>'+link(promoUrl,'香港快运公开单程样本')+' · 未含税费，2026-12-31 采集</p>'+promos.map(p=>'<small>'+p[0]+' → '+p[1]+'　'+p[2]+'　¥'+p[3]+' 起</small>').join('<br>'))
 }
 function renderPlan(){
  stop()
  roadRequest?.abort()
  const plan=plans[goal]
  const stops=points()
  legs=plan.legs.map(({from,to,edge})=>({
   from,name:modes[edge.mode][0],color:modes[edge.mode][1],dashed:!edge.sections,
   path:[stops[from],...(edge.path||[]),stops[to]]
  }))
  view.paintTrip(stops,legs,true)
  const schedule=dailyPlans(plan,stops,settings.start*60,settings.end*60,settings.days,settings.meal)
  let hotelTransfers=0
  if(settings.hotelReturn){
   for(const day of schedule.result){
    const last=day.at(-1)
    if(last.index===0)continue
    const road=km(start,stops[last.index])*1.24
    if(road>100){
     last.hotel='距离酒店过远，请另选住宿'
     schedule.overflow=true
     continue
    }
    const ride=Math.ceil(road*2+6)
    const fare=Math.max(14,road*2.9)*Math.ceil(settings.people/4)
    const onward=day===schedule.result.at(-1)?1:2
    hotelTransfers+=fare*onward
    last.hotel='回酒店约 '+duration(ride)+' · '+money(fare)+(onward===2?'，次日原路接回':'')
    if(last.arrival+last.stay+ride>settings.end*60)schedule.overflow=true
   }
  }
  const total=hotelTransfers+plan.cost+settings.food*settings.people*settings.days+settings.hotel*(settings.days-1)+settings.extra
  const order=[start,...plan.legs.map(leg=>stops[leg.to])]
  results.innerHTML=`<div class="tripGoals">${Object.entries(goals).map(([id,title])=>'<button data-goal="'+id+'" aria-pressed="'+(goal===id)+'">'+title+'<strong>'+money(plans[id].cost)+'</strong><small>'+duration(plans[id].time)+' · '+distance(plans[id].distance)+'</small></button>').join('')}</div>
   <div class="tripSummary"><strong>${goals[goal]} · 全程估算</strong>
   <p>${order.map(p=>esc(p.name)).join(' → ')}</p>
   <b>${money(plan.cost)} · ${duration(plan.time)}</b>
   <p>交通费共 ${settings.people} 人，${distance(plan.distance)} · 碳排估算 ${(plan.carbon/1000).toFixed(1)} kg</p>
   <small>按行程时长比较。车次和航班仅作参考，未校验实际发车等待、余票或跨段衔接。</small></div>
   <div class="tripTools"><button data-play>播放行程</button><button data-apply>应用顺序</button></div>
   <div id="legRows"></div>
   <div class="tripSummary"><strong>旅行预算 · ${settings.days} 天</strong>
   <p>交通 ${money(plan.cost)} · 酒店接驳 ${money(hotelTransfers)} · 住宿 ${money(settings.hotel*(settings.days-1))} · 餐饮 ${money(settings.food*settings.people*settings.days)} · 其他 ${money(settings.extra)}</p>
   <b>合计约 ${money(total)} · 人均 ${money(total/settings.people)}</b>
   <p>${total<=settings.budget?'剩余':'超出预算'} ${money(Math.abs(settings.budget-total))}</p></div>`
  for(const [index,{edge,from,to,options}] of plan.legs.entries()){
   const row=document.createElement('section')
   row.className='legRow'
   row.innerHTML='<strong>'+ (index+1)+' · '+esc(stops[from].name)+' → '+esc(stops[to].name)+'</strong>'+
    '<p class="chosenRide">'+showOption(edge)+'（估算）</p>'+legDetail(edge)+
   (options.length>1?'<details><summary>比较本段其他方案 · '+(options.length-1)+'</summary>'+
    options.filter(o=>o!==edge).map(o=>'<div class="otherRide"><strong>'+showOption(o)+'（估算）</strong>'+legDetail(o)+'</div>').join('')+'</details>':'')
   find('#legRows').append(row)
  }
  const itinerary=document.createElement('details')
  itinerary.className='dayList'
  itinerary.innerHTML='<summary>多日行程 · 按路程和停留时间排程</summary><p>按同一时区连续估算，按设定的开放时段和用餐缓冲安排，未核验实际营业时间。</p>'
  schedule.result.forEach((day,i)=>{
   const date=new Date(settings.date+'T12:00:00')
   date.setDate(date.getDate()+i)
   itinerary.insertAdjacentHTML('beforeend','<h3>'+localDay(date)+'</h3>'+day.map(item=>'<p>'+clock(item.arrival)+'　'+modes[item.mode][0]+' → '+esc(item.name)+' · 停留 '+item.stay+' 分'+(item.over?' · 超出当日时段':'')+(item.hotel?'<br>'+item.hotel:'')+'</p>').join(''))
  })
  results.append(itinerary)
  const weather=document.createElement('button')
  weather.textContent='查询目的地天气与行程提示'
  weather.title='将目的地约 0.1 度的坐标发送给 Open-Meteo'
  const advice=document.createElement('p')
  weather.onclick=async()=>{
   weather.disabled=true
   advice.textContent='正在查询 Open-Meteo…'
   try{
    const url='https://api.open-meteo.com/v1/forecast?latitude='+end.lat.toFixed(1)+'&longitude='+end.lon.toFixed(1)+'&daily=precipitation_probability_max,temperature_2m_max&timezone=auto&forecast_days=16'
    const data=await (await fetch(url,{signal:AbortSignal.timeout(7000)})).json()
    const tips=[]
    for(let i=0;i<settings.days;i++){
     const day=new Date(settings.date+'T12:00:00')
     day.setDate(day.getDate()+i)
     const index=data.daily.time.indexOf(localDay(day))
     if(index<0)continue
     const rain=data.daily.precipitation_probability_max[index]
     const temp=data.daily.temperature_2m_max[index]
     if(temp==null||rain==null)continue
     tips.push(localDay(day)+' · 最高 '+temp+'°C · 降水 '+rain+'%'+(rain>=60?'，建议改为室内活动':''))
    }
    advice.textContent=tips.join('\n')||'选择日期超出预报范围。'
   }catch{advice.textContent='天气服务暂不可用。'}
   finally{weather.disabled=false}
  }
  itinerary.append(weather,advice)
  if(schedule.overflow)results.insertAdjacentHTML('beforeend','<p>行程超过计划天数或每日时段，请增加天数或调整停留时间。</p>')
  renderQuotes(plan)
  for(const button of root.querySelectorAll('[data-goal]'))button.onclick=()=>{goal=button.dataset.goal;renderPlan()}
  find('[data-play]').onclick=()=>{
   if(innerWidth<=850)document.querySelector('.atSky').scrollIntoView({block:'center'})
   if(playing)return stop()
   playing=true
   find('[data-play]').textContent='停止播放'
   view.playTrip(legs,stop)
  }
  find('[data-apply]').onclick=()=>{
   via=order.slice(1,settings.loop?-2:-1)
   refresh(true)
   form.requestSubmit()
  }
  if(settings.roads&&plan.legs.every(leg=>['taxi','car'].includes(leg.edge.mode))){
   const active=roadRequest=new AbortController()
   roadPath(order,active.signal).then(path=>{
    if(active.signal.aborted)return
    const sequence=plan.legs.map(leg=>leg.from)
    legs=[{path,name:'驾车',color:modes.car[1],sequence}]
    view.paintTrip(stops,legs,false)
   }).catch(()=>{if(!active.signal.aborted)status.textContent='道路形状暂不可用，虚线为路线示意。'})
  }
 }
 form.oninput=invalidate
 form.onsubmit=async e=>{
  e.preventDefault()
  invalidate()
  if(!start||!end){status.textContent='请先设置起点和终点。';return}
  const config=new FormData(form)
  const enabled=new Set(config.getAll('mode'))
  if(!enabled.size){status.textContent='至少选择一种交通方式。';return}
  const stops=points()
  if(stops.some((p,i)=>i&&km(p,stops[i-1])<.01)){
   status.textContent='连续两个位置过近，请重选或删除重复地点。'
   return
  }
  const task=calculation=new AbortController()
  settings={enabled,smart:config.has('smart'),loop:config.has('loop'),hotelReturn:config.has('hotelReturn'),date:config.get('tripDate')}
  for(const name of ['start','end','people','days','hotel','food','meal','extra','budget','alert'])settings[name]=Number(config.get(name))
  if(settings.end<=settings.start){status.textContent='每天结束时间须晚于出发时间。';return}
  find('#planTrip').disabled=true
  status.textContent='正在比较各段交通方式和途经顺序…'
  try{
   const [data,roads]=await Promise.all([resources(enabled),config.has('online')?roadMatrix(stops,task.signal).catch(()=>null):null])
   if(task.signal.aborted)return
   settings.roads=roads
   const matrix=matrixFor(stops,{...settings,...data})
   plans=Object.fromEntries(Object.keys(goals).map(g=>[g,optimize(matrix,g,settings.smart,settings.loop)]))
   if(!plans[goal]){
    status.textContent='所选交通方式无法连接全部地点。请确认车站覆盖或增加交通方式。'
    return
   }
   status.textContent=(settings.smart?'已优化途经顺序':'已按固定顺序')+' · '+(roads?'已查询驾车路网':config.has('online')?'路网未返回，改用估算':'离线距离模型')+' · 样本仅供参考'
   renderPlan()
   if(innerWidth>850){
    const panel=root.closest('aside')
    panel.scrollTop+=results.getBoundingClientRect().top-panel.getBoundingClientRect().top-18
   }else results.scrollIntoView({block:'start',behavior:quietGlass()?'instant':'smooth'})
  }catch(error){
   if(!task.signal.aborted){console.error(error);status.textContent='计算失败，请调整地点或重试。'}
  }finally{if(!task.signal.aborted)find('#planTrip').disabled=false}
 }
 for(const button of root.querySelectorAll('[data-role]'))button.onclick=()=>target(Number(button.dataset.role))
 find('[data-clear]').onclick=()=>{start=end=null;via=[];role=0;refresh()}
 find('[data-reverse]').onclick=()=>{[start,end]=[end,start];via.reverse();role=!start?0:!end?2:1;refresh()}
 find('[data-current]').onclick=()=>add(selected(),true)
 find('[data-saved]').onclick=()=>{
  const list=find('#pickSaved')
  list.hidden=!list.hidden
  list.replaceChildren()
  for(const point of saved()){
   const button=document.createElement('button')
   button.textContent=point.name
   button.onclick=()=>{list.hidden=true;add(point,true)}
   list.append(button)
  }
  if(!list.childElementCount)list.textContent='暂无足迹或心愿地点。'
 }
 function radius(){
  if(!start){message('请先设置起点');return 0}
  const minutes=find('[name=minutes]'),limit=find('[name=limit]')
  if(!minutes.reportValidity()||!limit.reportValidity())return 0
  const r=rangeKm(find('.tripExplore select').value,+minutes.value,+limit.value)
  find('#rangeNote').textContent=r>0?'单程示意半径约 '+distance(r):'时间或预算不足。'
  return r
 }
 find('[data-circle]').onclick=async()=>{
  const r=radius()
  if(!r)return
  stop()
  view.paintTrip(points(),legs,true,r)
  if(find('.tripExplore select').value==='metro'){
   const origin=start
   const {graph}=await resources(new Set(['metro']))
   if(origin!==start||signal.aborted||root.hidden)return
   const reached=graph?.reach(start,+find('[name=minutes]').value,+find('[name=limit]').value)||[]
   find('#rangeNote').textContent='按地铁站序与估算票价可达 '+reached.length+' 站。点选绿色站点设为终点。'
   view.reachable(reached,point=>{role=2;add(point,true)})
  }
 }
 find('[data-random]').onclick=()=>{
  const r=radius()
  if(!r)return
  const destination=randomDestination(start,nearby(),r)
  if(!destination)return message('范围内没有收录的城市，请尝试增大范围。')
  role=2
  add(destination,true)
 }
 signal.addEventListener('abort',()=>{calculation?.abort();roadRequest?.abort()})
 target(0)
 return {add,enter:()=>refresh(true),leave:invalidate}
}
