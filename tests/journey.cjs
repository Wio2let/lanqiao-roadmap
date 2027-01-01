const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
const base=process.argv[2]||'http://127.0.0.1:8376/'
async function check(){
 const browser=await chromium.launch({channel:'msedge'})
 try{
  const page=await browser.newPage({viewport:{width:1360,height:920}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.setDefaultTimeout(25000)
  await page.addInitScript(()=>localStorage.setItem('lq-analytics-choice','no'))
  await page.goto(base+'#atlas',{waitUntil:'domcontentloaded',timeout:60000})
  const optimum=await page.evaluate(async()=>{
   const {optimize}=await import('./pages/journey-engine.js')
   const coords=[0,9,2,10]
   const matrix=coords.map(x=>coords.map(y=>{
    const distance=Math.abs(x-y)
    return [{distance,time:distance,cost:distance,carbon:0}]
   }))
   const smart=optimize(matrix,'distance')
   return [optimize(matrix,'distance',false).distance,smart.distance,smart.legs.map(leg=>leg.to),optimize(matrix,'distance',true,true).distance]
  })
  assert.deepEqual(optimum,[24,10,[2,1,3],20])
  await page.click('#planMode')
  await page.waitForSelector('#street.shown')
  const map=page.locator('#street')
  for(const x of [180,590,470,290]){
   await map.click({position:{x,y:250}})
   await page.waitForTimeout(380)
  }
  assert.equal(await page.locator('.tripRow input').count(),4)
  await page.click('#planTrip')
  await page.waitForSelector('[data-goal="distance"]')
  await page.click('[data-goal="distance"]')
  assert.equal(await page.locator('.legRow').count(),3)
  const total=await page.locator('.tripGoals button').count()
  assert.equal(total,6)
  await page.click('[data-play]')
  await page.waitForSelector('.tripPlayhead')
  await page.click('[data-play]')
  await page.click('[data-clear]')
  await page.click('#metroButton')
  await page.waitForSelector('.lineBadge')
  assert((await page.locator('.lineBadge').allTextContents()).some(s=>s.includes('号线')))
  await page.locator('.lineBadge span').first().click()
  await page.waitForSelector('.lineInfo select')
  await page.click('.lineInfo button')
  async function search(q){
   await page.fill('.atSearch input',q)
   await page.click('.atSearch button')
  }
  await page.selectOption('.atSearch select','metro')
  for(const q of ['上海人民广场站','上海陆家嘴站']){
   await search(q)
   await page.locator('#atResults button').first().click()
  }
  await page.click('#planTrip')
  await page.click('[data-goal="distance"]')
  assert.match(await page.innerText('.legRow'),/2号线/)
  await page.locator('.tripExplore summary').first().click()
  await page.selectOption('.tripExplore select','metro')
  await page.click('[data-circle]')
  await page.waitForFunction(()=>/可达 [1-9]/.test(document.querySelector('#rangeNote').textContent))
  await page.click('[data-clear]')
  await page.click('#metroButton')
  await page.selectOption('.atSearch select','all')
  await search('上海')
  await page.waitForSelector('.tripName:has-text("上海")')
  await search('北京')
  await page.waitForSelector('.tripName:has-text("北京")')
  await page.click('#planTrip')
  await page.waitForSelector('[data-goal="cost"]')
  const text=await page.textContent('#tripResults')
  assert.match(text,/二等座/)
  assert.match(text,/HU7604/)
  assert.match(text,/机票估算/)
  await page.click('[data-goal="time"]')
  console.log('京沪比较',await page.locator('.tripGoals').innerText())
  await page.click('.dayList summary')
  await page.waitForSelector('.dayList h3')
  await page.click('[data-clear]')
  for(const width of [320,390,820,941,1360]){
   await page.setViewportSize({width,height:820})
   await page.waitForTimeout(200)
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'宽度 '+width)
  }
  assert.deepEqual(errors,[])
  console.log('地图选点、地铁高亮、换乘、智能排序、可达圈、票价、日程、回放和多屏宽通过')
 }finally{await browser.close()}
}
check().catch(e=>{console.error(e);process.exitCode=1})
