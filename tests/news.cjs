const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
async function check(){
 const browser=await chromium.launch({channel:'msedge'})
 try{
  const page=await browser.newPage({viewport:{width:390,height:840}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  const base=process.argv[2]||'http://127.0.0.1:8376/'
  await page.goto(base+'#news')
  await page.waitForFunction(()=>!fetchingNews)
  const count=await page.locator('#feedList a').count()
  assert(count>0)
  console.log(await page.locator('#feedStatus').innerText(), count)
  const first=await page.locator('#feedList a strong').first().textContent()
  await page.fill('#feedQuery',first.slice(0,10))
  assert(await page.locator('#feedList a').count()>0)
  await page.click('.glass-search button')
  assert.equal(await page.locator('#feedList a').count(),count)
  await page.route(/^https:\/\/(blog.google|hn.algolia.com|huggingface.co)\//,route=>route.abort())
  await page.click('#feedRefresh')
  await page.waitForFunction(()=>!fetchingNews)
  assert.match(await page.locator('#feedStatus').innerText(),/缓存/)
  assert.equal(await page.locator('#feedList a').count(),count)
  for(const w of [320,390,940,941,1024,1280]){
   await page.setViewportSize({width:w,height:800})
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),String(w))
  }
  await page.goto(base+'#problem-207')
  await page.waitForSelector('dialog[open]')
  await page.click('#close')
  await page.waitForSelector('#companion.walking',{timeout:5000})
  await page.click('#settingsToggle')
  await page.uncheck('#petMotion')
  assert.equal(await page.locator('#companion.walking').count(),0)
  await page.check('#petMotion')
  await page.waitForSelector('#companion.walking',{timeout:5000})
  assert.deepEqual(errors,[])
  console.log('新闻查询、刷新、断网缓存、关闭弹窗后自动恢复走动通过')
 }finally{await browser.close()}
}
check().catch(e=>{console.error(e);process.exitCode=1})
