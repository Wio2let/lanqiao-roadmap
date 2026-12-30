const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
async function check(){
 const browser=await chromium.launch({channel:'msedge'})
 try{
  const page=await browser.newPage({viewport:{width:1280,height:840}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>localStorage.setItem('lq-analytics-choice','no'))
  page.setDefaultTimeout(20000)
  await page.goto((process.argv[2]||'http://127.0.0.1:8376/')+'#atlas',{waitUntil:'domcontentloaded',timeout:60000})
  await page.waitForSelector('#viewSettings',{timeout:45000})
  await page.click('#viewSettings')
  await page.click('#atStyle button[data-theme="行政地图"]')
  await page.check('#atMetro')
  await page.waitForSelector('#street.shown',{timeout:45000})
  await page.click('#viewSettings')
  const layer=page.locator('.leaflet-atlasTransit-pane canvas')
  await layer.waitFor({timeout:45000})
  await page.click('#metroButton')
  assert.equal(await layer.count(),0)
  await page.click('#metroButton')
  await layer.waitFor()
  async function search(term,scope){
   await page.selectOption('.atSearch select',scope)
   await page.fill('.atSearch input',term)
   await page.click('.atSearch button')
  }
  for(const [term,network] of [['上海人民广场站','上海地铁'],['天安门东','北京地铁'],['Waterloo','London Underground'],['東京','東京メトロ']]){
   await search(term,'metro')
   await page.locator('#atResults button').filter({hasText:network}).first().click()
   await page.locator('#atCard .stationRoutes a').first().waitFor()
   const labels=await page.locator('#atCard .stationRoutes a').allTextContents()
   assert(labels.some(l=>l.includes(network)))
   if(network==='上海地铁')for(const line of [1,2,8])assert(labels.some(l=>l.includes(line+'号线')))
   assert.match(await page.innerText('#metroStatus'),/条线路/)
   console.log(term,labels.slice(0,4))
  }
  await page.click('#metroButton')
  await search('31.2304,121.4737','all')
  await page.waitForSelector('#atCard:has-text("121.4737")')
  await page.waitForSelector('.atDropPin')
  for(const width of [320,390,768,1280]){
   await page.setViewportSize({width,height:840})
   await page.click('#viewSettings')
   await page.waitForTimeout(450)
   const valid=await page.evaluate(()=>{
    const panel=document.querySelector('#atStyle').getBoundingClientRect()
    const sky=document.querySelector('.atSky').getBoundingClientRect()
    return document.documentElement.scrollWidth<=innerWidth&&panel.left>=sky.left&&panel.right<=sky.right&&panel.bottom<=sky.bottom
   })
   assert(valid,String(width))
   await page.keyboard.press('Escape')
  }
  assert.deepEqual(errors,[])
  console.log('全球地铁、图层开关、视图面板、坐标定位和多屏宽验证通过')
 }finally{await browser.close()}
}
check().catch(error=>{console.error(error);process.exitCode=1})
