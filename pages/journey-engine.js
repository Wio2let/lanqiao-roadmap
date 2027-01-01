// 距离使用公里，耗时使用分钟，价格使用人民币。端点均按 WGS84 保存。
export function km(a,b){
 const rad=Math.PI/180
 const h=Math.sin((b.lat-a.lat)*rad/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin((b.lon-a.lon)*rad/2)**2
 return 12742*Math.asin(Math.min(1,Math.sqrt(h)))
}
export const modes={
 walk:['步行','#00856f',0],bike:['骑行','#168144',0],bus:['公交','#8a57c1',58],metro:['地铁','#156de1',35],
 taxi:['打车','#c46b03',165],car:['自驾','#055ca6',165],train:['高铁 / 动车','#6c48cb',30],air:['飞机','#087ba0',230],
 normal:['普铁','#86532d',40],ferry:['轮船','#31848a',115]
}
export const goals={mix:'综合推荐',distance:'距离最短',cost:'费用最低',time:'时间最短',easy:'少换乘',green:'低碳'}
function score(edge,goal){
 switch(goal){
  case 'distance':return edge.distance
  case 'cost':return edge.cost
  case 'time':return edge.time
  case 'easy':return edge.changes*1000000+edge.walk*20+edge.time
  case 'green':return edge.carbon
  default:return edge.time+edge.cost*.7+edge.changes*10
 }
}
function best(options,goal){
 return options.slice().sort((a,b)=>score(a,goal)-score(b,goal)||a.time-b.time||a.cost-b.cost)[0]
}

// 固定首尾，按子集动态规划求途经点顺序。每个目标独立选交通方式和顺序。
export function optimize(matrix,goal,smart=true,loop=false){
 const n=matrix.length
 if(n<2||n>12)return null
 const end=n-1
 const memo=new Map()
 const edges=matrix.map(row=>row.map(options=>best(options,goal)))
 function solve(from,left){
  const key=from*4096+left
  if(memo.has(key))return memo.get(key)
  let result=null
  for(let to=1;to<n;to++){
   if(left?!(left&(1<<to)):to!==end)continue
   const edge=edges[from][to]
   if(edge){
    const rest=left?solve(to,left^(1<<to)):{value:0,legs:[]}
    if(rest){
     const value=score(edge,goal)+rest.value
     if(!result||value<result.value)result={value,legs:[{from,to,edge,options:matrix[from][to]},...rest.legs]}
    }
   }
   if(!smart)break
  }
  memo.set(key,result)
  return result
 }
 const result=solve(0,(1<<end)-2)
 if(!result)return null
 if(loop){
  if(!edges[end][0])return null
  result.legs.push({from:end,to:0,edge:edges[end][0],options:matrix[end][0]})
 }
 const totals={time:0,distance:0,cost:0,carbon:0}
 for(const leg of result.legs)for(const field of Object.keys(totals))totals[field]+=leg.edge[field]
 return {...totals,legs:result.legs,goal}
}

export function subway(data){
 const stations=data.stations.map(([x,y,name])=>({name,lon:x/1e5,lat:y/1e5,edges:[]}))
 for(const [line,...ids] of data.patterns){
  const direction=stations[ids.at(-1)].name
  for(let i=1;i<ids.length;i++){
   const from=stations[ids[i-1]],to=ids[i]
   const length=km(from,stations[to])
   if(length>25||from.edges.some(e=>e.to===to&&e.line===line))continue
   from.edges.push({to,length,line,direction})
  }
 }
 function nearby(point){
  const found=[]
  for(const [id,s] of stations.entries()){
   if(Math.abs(s.lat-point.lat)>.025)continue
   const distance=km(point,s)
   if(distance<=1.6)found.push({id,distance})
  }
  found.sort((a,b)=>a.distance-b.distance)
  return found.filter(item=>found[0].distance>.04||item.distance<.04).slice(0,4)
 }
 // 把所在车站和上车线路共同作为状态，换线才产生换乘惩罚。
 function tree(starts,penalty){
  const queue=[],seen=new Map(),arrivals=new Map()
  function add(node){
   const key=node.stop+':'+node.line
   if(seen.has(key)&&seen.get(key).value<=node.value)return
   seen.set(key,node)
   let lo=0,hi=queue.length
   while(lo<hi){
    const mid=(lo+hi)>>1
    if(queue[mid].value>node.value)lo=mid+1
    else hi=mid
   }
   queue.splice(lo,0,node)
  }
  for(const entry of starts)add({stop:entry.id,line:-1,value:entry.distance*16,access:entry.distance})
  while(queue.length){
   const prev=queue.pop()
   if(seen.get(prev.stop+':'+prev.line)!==prev)continue
   if(prev.line!==-1&&!arrivals.has(prev.stop))arrivals.set(prev.stop,prev)
   for(const edge of stations[prev.stop].edges){
    const change=prev.line!==-1&&prev.line!==edge.line
    add({stop:edge.to,line:edge.line,prev,edge,value:prev.value+edge.length*1.8+.65+(change?penalty:0)})
   }
  }
  return arrivals
 }
 function route(arrivals,ends){
  let chosen
  for(const end of ends){
   const node=arrivals.get(end.id)
   if(!node)continue
   const value=node.value+end.distance*16
   if(!chosen||value<chosen.value)chosen={node,value,end}
  }
  if(!chosen)return
  let node=chosen.node
  const steps=[]
  while(node.prev){steps.unshift(node);node=node.prev}
  if(node.stop===chosen.end.id)return
  const walk=1.22*(node.access+chosen.end.distance)
  let distance=0
  const sections=[],path=[stations[node.stop]]
  for(const step of steps){
   const s=stations[step.stop]
   if(sections.at(-1)?.id!==step.line){
    const [network,ref,colour,name]=data.lines[step.line]
    const label=network+' '+(/^\d+$/.test(ref)&&/地铁|轨道交通/.test(network)?ref+'号线':ref||name)
    sections.push({id:step.line,label,color:colour?'#'+colour:'#156de1',direction:step.edge.direction,stops:[path.at(-1).name]})
   }
   sections.at(-1).stops.push(s.name)
   path.push(s)
   distance+=step.edge.length*1.08
  }
  const changes=sections.length-1
  const time=5+changes*6+distance*1.8+steps.length*.65+walk*13
  const fare=3+Math.ceil(Math.max(0,distance-6)/10)
  return {mode:'metro',time,distance:distance+walk,cost:fare,walk,changes,path,sections,
   detail:'步行约 '+Math.round(node.access*1220)+' m 至'+stations[node.stop].name+'，乘坐 '+steps.length+' 站，换乘 '+changes+' 次，从'+stations[chosen.end.id].name+'步行约 '+Math.round(chosen.end.distance*1220)+' m · 通用票价估算'}
 }
 function reach(origin,minutes,limit){
  const arrivals=tree(nearby(origin),6)
  const options=[]
  for(const [id,node] of arrivals){
   if(node.value+5>minutes)continue
   const ride=route(arrivals,[{id,distance:0}])
   if(!ride||ride.cost>limit||ride.time>minutes)continue
   const {lat,lon,name}=stations[id]
   options.push({lat,lon,name,minutes:Math.ceil(ride.time),fare:ride.cost})
  }
  return options
 }
 return {nearby,tree,route,reach}
}

const hubs={
 上海虹桥:[31.19622,121.31322],北京南:[39.86353,116.3729],南京南:[31.97156,118.79214],
 杭州东:[30.29337,120.20829],广州南:[22.99178,113.26448],深圳北:[22.61317,114.0253],
 苏州:[31.33307,120.60635],天津:[39.13718,117.20362],成都东:[30.63161,104.13755],
 重庆北:[29.60969,106.54619],武汉:[30.60956,114.41918],北京西:[39.89354,116.31528],
 西安北:[34.37755,108.9339],合肥南:[31.80065,117.2845],济南西:[36.669,116.88853],郑州东:[34.7601,113.77079]
}
const stations=Object.entries(hubs).map(([name,[lat,lon]])=>({name,lat,lon}))
const flights=[
 ['SHA','PEK','HU7604','10:50','13:05',135,'sha-bjs'],
 ['PEK','SHA','HU7601','07:25','09:35',130,'bjs-sha'],
 ['SHA','CAN','FM9301','07:30','10:05',155,'sha-can'],
 ['CAN','SHA','FM9318','19:30','22:00',150,'sha-can'],
 ['SHA','SZX','ZH9530','09:05','11:30',145,'sha-szx'],
 ['SHA','TFU','ZH5041','09:55','13:20',205,'sha-ctu']
]
export const promos=[
 ['PKX','HKG','2027-09-14',100],['YIW','HKG','2027-04-22',128],['WUX','HKG','2027-01-10',130]
]
export const promoUrl='https://www.hkexpress.com/sc-cn/flights'
function nearby(list,point,limit){
 return list.map(place=>({place,km:km(point,place)})).filter(row=>row.km<=limit).sort((a,b)=>a.km-b.km)
}
function transfer(a,b){
 const distance=(a.km+b.km)*1.25
 return {distance,time:distance*2.2+(distance>1?10:0),cost:Math.round(distance*1.35),
  label:a.place.name+' → '+b.place.name+' · 去程接驳约 '+Math.round(a.km*1.25)+' km / 出站接驳约 '+Math.round(b.km*1.25)+' km，合计约 '+Math.ceil(distance*2.2+(distance>1?10:0))+' 分'}
}

function intercity(options,from,to,quotes,date,enabled,d){
 if(enabled.has('train')){
  for(const a of from.trains)for(const b of to.trains){
   const key=a.place.name+'-'+b.place.name
   const history=quotes[key]
   if(!history?.length||a.km+b.km>d*.85)continue
   const row=history.find(q=>q.date===date)||history[0]
   const link=transfer(a,b)
   for(const [code,depart,arrive,minutes,fare] of row.trains){
    options.push({mode:'train',distance:km(a.place,b.place)*1.15+link.distance,
     cost:fare+link.cost,time:minutes+link.time+35,changes:2,path:[a.place,b.place],
     detail:link.label+' · 预留候车 35 分 · 接驳约 ¥'+link.cost,
     sample:code+' '+depart+'–'+arrive+' · 二等座 ¥'+fare+' · '+row.date+(row.date===date?' 所选日展示价':' 其他日期参考价'),
     source:row.url,history,key,checked:row.checked})
   }
  }
 }
 if(enabled.has('air')&&d>=250){
  const matches=[]
  for(const a of from.ports)for(const b of to.ports){
   if(a.km+b.km>d*.65||a.place.name===b.place.name)continue
   const sample=flights.find(f=>f[0]===a.place.code&&f[1]===b.place.code)
   const promo=promos.find(f=>f[0]===a.place.code&&f[1]===b.place.code)
   matches.push({a,b,sample,promo})
  }
  const flight=matches.find(f=>f.sample||f.promo)||matches[0]
  if(flight){
   const {a,b,sample,promo}=flight
   const link=transfer(a,b)
   const sky=km(a.place,b.place)*1.06
   const ticket=Math.round(180+sky*.58)
   options.push({mode:'air',distance:sky+link.distance,cost:ticket+link.cost,
    time:(sample?sample[5]:sky/12+35)+link.time+125,changes:2,path:[a.place,b.place],
    detail:link.label+' · 候机及离场 125 分 · 机票估算 ¥'+ticket+' · 接驳约 ¥'+link.cost,
    sample:sample?sample[2]+' '+sample[3]+'–'+sample[4]+' · 公开时刻样本，未确认当日班期':
     promo?promo[2]+' 香港快运单程 ¥'+promo[3]+' 起，未含税费，未计入排序':'机场间假设直飞，航线待核实',
    source:sample?'https://flights.ctrip.com/international/schedule/'+sample[6]+'.html':promo?promoUrl:'https://www.google.com/travel/flights',
    checked:sample||promo?'2026-12-31':''})
  }
 }
}

export function matrixFor(points,{enabled,quotes,airports,graph,date,roads,people}){
 const ports=airports.map(([code,label,lat,lon])=>({name:code+' '+label,code,lat,lon}))
 const nodes=points.map(p=>({
  ports:nearby(ports,p,115).slice(0,5),trains:nearby(stations,p,55),
  stops:enabled.has('metro')&&graph?graph.nearby(p):[]
 }))
 return points.map((a,i)=>{
  const from=nodes[i]
  let trees
  return points.map((b,j)=>{
   const options=[]
   if(i===j)return options
   const d=km(a,b),to=nodes[j]
   const meters=roads?.distances[i][j]
   const road=meters>0?Math.max(d,meters/1000):d*1.24
   const driveTime=roads?.durations[i][j]/60||road/(d>65?75:30)*60
   function add(mode,time,cost,limit,note,shared=false){
    if(!enabled.has(mode)||d>limit||meters===null)return
    options.push({mode,time,distance:road,cost,walk:mode==='walk'?road:0,changes:0,shared,
     detail:note+(meters>0?' · OSRM 驾车路网参考':' · 按直线距离 × 1.24 估算')})
   }
   add('walk',road/4.6*60,0,5,'步行约 4.6 km/h')
   add('bike',road*4+3,Math.ceil(road/6)*2,25,'骑行约 15 km/h')
   add('bus',road*3.6+12,Math.max(2,Math.ceil(road/10)*2),35,'市内公交情景估算，未核实班线')
   add('car',driveTime+5,road*.82,1500,'按单车每公里 ¥0.82，未含停车',true)
   add('taxi',driveTime+6,Math.max(14,road*2.9),120,'按单车每公里 ¥2.90 估算',true)
   if(d>=50&&d<1200&&enabled.has('normal')&&meters!==null)
    options.push({mode:'normal',time:d*.8+80,cost:d*.18+18,distance:d*1.25,changes:2,detail:'普铁情景估算，未核实车次'})
   if(enabled.has('ferry')&&d>1&&d<250)
    options.push({mode:'ferry',time:d*2.4+45,cost:d*1.1+20,distance:d*1.15,changes:2,detail:'手选轮渡情景，需自行确认港口和航线'})
   if(d<150&&from.stops.length&&to.stops.length){
    trees??=[graph.tree(from.stops,6),graph.tree(from.stops,10000)]
    for(const tree of trees){
     const metro=graph.route(tree,to.stops)
     if(metro&&!options.some(o=>o.mode==='metro'&&o.time===metro.time))options.push(metro)
    }
   }
   intercity(options,from,to,quotes,date,enabled,d)
   for(const o of options){
    o.walk??=0
    o.time=Math.max(1,Math.ceil(o.time))
    o.cost=Math.round(o.cost*(o.shared?Math.ceil(people/4):people)*100)/100
    o.carbon=o.distance*modes[o.mode][2]*(o.shared?Math.ceil(people/4):people)
   }
   return options
  })
 })
}
