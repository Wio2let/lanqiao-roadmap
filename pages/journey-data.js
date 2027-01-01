import {loadPart} from './metro.js?v=34'
import {subway,km} from './journey-engine.js'

let graphPromise,airportsPromise,quoteCache,checked=0
async function json(url,timeout=10000){
 const r=await fetch(url,{signal:AbortSignal.timeout(timeout),referrerPolicy:'no-referrer'})
 if(!r.ok)throw Error('数据不可用')
 return r.json()
}
export async function resources(enabled){
 if(enabled.has('metro'))graphPromise??=loadPart('stations').then(subway).catch(()=>{graphPromise=null;return null})
 if(enabled.has('air'))airportsPromise??=json('data/airports.json').catch(()=>{airportsPromise=null;return []})
 if(!quoteCache||Date.now()-checked>1800000){
  const url='https://raw.githubusercontent.com/Wio2let/lanqiao-roadmap/news-snapshot/data/train-quotes.json'
  const [local,remote]=await Promise.all([
   json('data/train-quotes.json').catch(()=>({})),json(url,3200).catch(()=>({}))
  ])
  quoteCache={...local,...quoteCache,...remote}
  checked=Date.now()
 }
 return {graph:await graphPromise,airports:await airportsPromise||[],quotes:quoteCache}
}

const roadHost='https://router.project-osrm.org/'
let previous=0
async function request(type,points,params,signal){
 const interval=previous+1100-Date.now()
 if(interval>0)await new Promise(resolve=>setTimeout(resolve,interval))
 signal.throwIfAborted()
 previous=Date.now()
 const coords=points.map(p=>p.lon.toFixed(5)+','+p.lat.toFixed(5)).join(';')
 const r=await fetch(roadHost+type+'/v1/driving/'+coords+'?'+params,{
  signal:AbortSignal.any([signal,AbortSignal.timeout(9000)]),referrerPolicy:'no-referrer'
 })
 if(!r.ok)throw Error('道路服务不可用')
 const data=await r.json()
 if(data.code!=='Ok')throw Error('没有连通的道路')
 return data
}
export async function roadMatrix(points,signal){
 const data=await request('table',points,'annotations=distance,duration',signal)
 if(!data.distances||!data.durations||data.sources.some(s=>!s||s.distance>1500))throw Error('道路匹配偏差过大')
 return data
}
export async function roadPath(points,signal){
 const data=await request('route',points,'overview=simplified&geometries=geojson',signal)
 return data.routes[0].geometry.coordinates.map(([lon,lat])=>({lon,lat}))
}

export function rangeKm(mode,minutes,budget){
 const velocities={walk:4.6,bike:15,metro:30,train:215,air:720}
 const boarding={walk:0,bike:3,metro:8,train:65,air:170}
 const perKm={walk:0,bike:.33,metro:.22,train:.5,air:.58}
 const base={walk:0,bike:2,metro:3,train:30,air:220}
 const timeRadius=Math.max(0,minutes-boarding[mode])*velocities[mode]/60
 const priceRadius=budget<base[mode]?0:perKm[mode]?(budget-base[mode])/perKm[mode]:Infinity
 return Math.min(timeRadius,priceRadius)/(mode==='air'?1.06:1.22)
}
export function dailyPlans(route,points,start,end,days,meal){
 const result=[[]]
 let clock=start
 function arrival(leg){
  const time=clock+leg.edge.time
  const opening=points[leg.to].opening||0
  const adjusted=Math.max(time,opening)
  return adjusted+[720,1080].filter(m=>clock<m&&adjusted>=m).length*meal
 }
 for(const leg of route.legs){
  const p=points[leg.to]
  const stay=leg.to===0?0:p.stay
  const latest=Math.min(end,p.closing||1440)
  if(arrival(leg)+stay>latest&&result.at(-1).length){
   result.push([])
   clock=start
  }
  clock=arrival(leg)
  result.at(-1).push({name:p.name,index:leg.to,arrival:clock,stay,over:clock+stay>latest,mode:leg.edge.mode})
  clock+=stay
 }
 return {result,overflow:result.length>days||result.some(day=>day.some(item=>item.over))}
}

export function randomDestination(origin,list,radius){
 const places=list.filter(p=>{
  const d=km(origin,p)
  return d>.4&&d<=radius
 })
 return places[Math.floor(Math.random()*places.length)]
}
