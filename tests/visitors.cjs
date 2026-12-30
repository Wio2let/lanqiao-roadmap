const {Miniflare,convertV4MiniflareOptions}=require('miniflare')
const {chromium}=require('playwright-core')
const {readFileSync}=require('node:fs')
const {createHash,randomBytes}=require('node:crypto')
const assert=require('node:assert/strict')

async function test(){
 const key=randomBytes(32).toString('hex')
 const origin='http://127.0.0.1:8376'
 const worker=new Miniflare(convertV4MiniflareOptions({
  workers:[{name:'visitors',modules:true,scriptPath:'analytics/worker.mjs',compatibilityDate:'2025-01-01',
  bindings:{SITE_ORIGIN:origin,OWNER_DIGEST:createHash('sha256').update(key).digest('hex')},
  d1Databases:['DB']}],
  cf:{country:'CN',region:'Shanghai',city:'Shanghai',latitude:'31.23',longitude:'121.47'},
 }))
 const browser=await chromium.launch({channel:'msedge'})
 try{
  const db=await worker.getD1Database('DB')
  await db.exec(readFileSync('analytics/schema.sql','utf8').replace(/\s+/g,' ').replace('; CREATE',';\nCREATE'))
  const endpoint=(await worker.ready).origin
  const query=async(token,site=origin)=>fetch(endpoint+'/visits',{headers:{Origin:site,Authorization:'Bearer '+token}})
  assert.equal((await query('')).status,401)
  assert.equal((await query('f'.repeat(64))).status,401)
  assert.equal((await query(key,'https://example.org')).status,403)
  const write=body=>fetch(endpoint+'/visit',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(body)})
  const visit={id:crypto.randomUUID(),route:'home',seconds:0,consent:true}
  assert.equal((await write({...visit,consent:false})).status,400)
  assert.equal((await write({...visit,location:{latitude:20,longitude:20,accuracy:50}})).status,400)
  assert.equal((await write({...visit,route:'home?private=1'})).status,400)
  const rows=async()=>(await (await query(key)).json()).rows
  const context=await browser.newContext({permissions:['geolocation'],geolocation:{latitude:31.23456,longitude:121.45678,accuracy:12}})
  const page=await context.newPage()
  page.setDefaultTimeout(9000)
  const errors=[]
  page.on('pageerror',error=>errors.push(error.message))
  await page.route('**/components/visits.js*',route=>route.fulfill({contentType:'application/javascript',body:readFileSync('components/visits.js','utf8').replace(/const visitService='[^']*'/,"const visitService='"+endpoint+"'")}))
  await page.goto(origin+'/#home')
  assert.equal((await rows()).length,0)
  await page.click('[data-no]')
  await page.goto(origin+'/#road')
  assert.equal((await rows()).length,0)
  await page.click('#visitChoice')
  const sent=()=>page.waitForResponse(r=>r.url()===endpoint+'/visit'&&r.request().method()==='POST'&&r.ok())
  await Promise.all([sent(),page.click('[data-yes]')])
  const recent=(await rows())[0]
  assert.equal(recent.route,'road')
  assert.equal(recent.accuracy,null)
  assert.equal(recent.latitude,31.23)
  assert.equal(recent.longitude,121.47)
  assert(recent.ip)
  await page.click('#visitChoice')
  await Promise.all([sent(),page.click('[data-share]')])
  await page.waitForTimeout(1250)
  await page.goto(origin+'/#home')
  await page.waitForTimeout(500)
  const records=await rows()
  assert.equal(records.length,2)
  assert.equal(records[0].accuracy,null)
  assert.equal(records[1].latitude,31.23456)
  assert.equal(records[1].accuracy,12)
  assert(records[1].seconds>=1)
  await page.goto(origin+'/#visitors')
  await page.fill('.visitorLock input[type=password]',key)
  await page.click('.visitorLock button')
  await page.waitForSelector('#visitRows tr')
  await page.check('.visitFilters input[type=checkbox]')
  assert.equal(await page.locator('#visitRows tr').count(),1)
  assert.match(await page.innerText('#visitDetail'),/31.234560/)
  await page.waitForFunction(()=>document.querySelector('.visitEarth canvas')?.width>300)
  await page.setViewportSize({width:390,height:844})
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await page.click('#visitLock')
  assert.equal(await page.locator('#visitRows').count(),0)
  await page.setInputFiles('.ownerFile input',{name:'test.key',mimeType:'text/plain',buffer:Buffer.from(key)})
  await page.waitForSelector('#visitRows tr')
  await page.goto(origin+'/#home')
  assert.equal(await page.locator('#visitRows').count(),0)
  assert(!await page.evaluate(()=>JSON.stringify(localStorage).includes('31.23456')))
  assert.deepEqual(errors,[])
  console.log('访客授权、页面停留、设备坐标、站主鉴权、星迹地图、移动端与锁定通过')
 }finally{await browser.close();await worker.dispose()}
}
test().catch(e=>{console.error(e);process.exitCode=1})
