// 仅从 Cloudflare 入口读取来源 IP 和网络位置。站长密钥仅保存摘要。
const day=86400000
const routePattern=/^(home|road|day|bank|practice|quiz|problem|fill|lab|knowledge|concept|book|legacy|syntax|contest|exam|review|report|achievements|news|atlas|variation|other)(-\d{1,6}){0,2}$/
const viewId=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/

async function isOwner(request,env){
 const token=request.headers.get('Authorization')?.match(/^Bearer ([a-f0-9]{64})$/)?.[1]
 if(!token||!/^[a-f0-9]{64}$/.test(env.OWNER_DIGEST||''))return false
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))
 const expected=Uint8Array.from(env.OWNER_DIGEST.match(/../g),pair=>parseInt(pair,16))
 return crypto.subtle.timingSafeEqual(digest,expected)
}

function validPoint(lat,lon){
 return Number.isFinite(lat)&&Math.abs(lat)<=90&&Number.isFinite(lon)&&Math.abs(lon)<=180
}

async function collect(request,env,now){
 const ip=request.headers.get('CF-Connecting-IP')
 if(!ip||!/^[a-f0-9:.]{2,45}$/i.test(ip))return 400
 if(!request.headers.get('content-type')?.startsWith('application/json'))return 415
 if(Number(request.headers.get('content-length'))>1024)return 413
 const raw=await request.text()
 if(raw.length>1024)return 413
 let item
 try{item=JSON.parse(raw)}catch{return 400}
 if(!item||item.consent!==true||typeof item.id!=='string'||typeof item.route!=='string'||!viewId.test(item.id)||!routePattern.test(item.route)||
    !Number.isInteger(item.seconds)||item.seconds<0||item.seconds>86400)return 400
 const cf=request.cf||{}
 const place=[cf.country,cf.region,cf.city].filter(Boolean).join(' · ').slice(0,120)
 let lat=cf.latitude?Number(cf.latitude):null
 let lon=cf.longitude?Number(cf.longitude):null
 let accuracy=null
 if(!validPoint(lat,lon))lat=lon=null
 if(item.location){
  const p=item.location
  if(p.shared!==true||!validPoint(p.latitude,p.longitude)||!Number.isFinite(p.accuracy)||p.accuracy<0)return 400
  lat=p.latitude
  lon=p.longitude
  accuracy=p.accuracy
 }
 // 同一页面仅累加可见时间。延迟或重发的请求不会覆盖更新的时长。
 await env.DB.prepare(
  'INSERT INTO visits(id,started,updated,route,ip,place,latitude,longitude,accuracy,seconds) '+
  'VALUES(?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET '+
  'updated=MAX(updated,excluded.updated), seconds=MAX(seconds,excluded.seconds), '+
  'latitude=CASE WHEN excluded.accuracy IS NOT NULL THEN excluded.latitude ELSE latitude END, '+
  'longitude=CASE WHEN excluded.accuracy IS NOT NULL THEN excluded.longitude ELSE longitude END, '+
  'accuracy=COALESCE(excluded.accuracy,accuracy) '+
  'WHERE visits.ip=excluded.ip AND visits.route=excluded.route'
 ).bind(item.id,now-Math.min(item.seconds,60)*1000,now,item.route,ip,place,lat,lon,accuracy,item.seconds).run()
 return 204
}

export default {
 async fetch(request,env){
  const url=new URL(request.url)
  const headers={
   'Cache-Control':'private, no-store','Vary':'Origin',
   'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',
   'Access-Control-Allow-Methods':'GET,POST,OPTIONS',
   'Access-Control-Allow-Headers':'Authorization,Content-Type',
   'Access-Control-Max-Age':'600'
  }
  const respond=(status,data)=>data?Response.json(data,{status,headers}):new Response(null,{status,headers})
  if(request.headers.get('Origin')!==env.SITE_ORIGIN)return respond(403)
  headers['Access-Control-Allow-Origin']=env.SITE_ORIGIN
  if(request.method==='OPTIONS')return respond(204)
  const now=Date.now()
  try{
   if(url.pathname==='/visit'&&request.method==='POST')return respond(await collect(request,env,now))
   if(url.pathname!=='/visits'||request.method!=='GET')return respond(404)
   if(!await isOwner(request,env))return respond(401)
   const days=Number(url.searchParams.get('days')||7)
   if(![1,7,30].includes(days))return respond(400)
   const cursor=url.searchParams.get('before')
   const parts=cursor?.split('_')
   if(cursor&&(!/^\d{13}$/.test(parts[0])||!viewId.test(parts[1])||parts.length!==2))return respond(400)
   const until=cursor?Number(parts[0]):now+1
   const result=await env.DB.prepare(
    'SELECT id,started,updated,route,ip,place,latitude,longitude,accuracy,seconds FROM visits '+
    'WHERE started>=? AND (started,id)<(?,?) ORDER BY started DESC,id DESC LIMIT 201'
   ).bind(now-days*day,until,parts?.[1]||'').all()
   const rows=result.results.slice(0,200)
   const last=rows.at(-1)
   const next=result.results.length>200?last.started+'_'+last.id:null
   return respond(200,{rows,next})
  }catch{return respond(503)}
 },
 async scheduled(event,env){
  await env.DB.prepare('DELETE FROM visits WHERE started < ?').bind(Date.now()-30*day).run()
 }
}
