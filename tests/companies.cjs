const assert=require('node:assert/strict')
const {chromium}=require('playwright-core')

async function check(){
 const browser=await chromium.launch({channel:'msedge'})
 try{
  const page=await browser.newPage({viewport:{width:1280,height:850}})
  const errors=[]
  page.on('pageerror',error=>errors.push(error.message))
  page.setDefaultTimeout(30000)
  await page.goto((process.argv[2]||'http://127.0.0.1:8376/')+'#atlas',{waitUntil:'domcontentloaded',timeout:60000})
  await page.waitForSelector('#atCompanies .orgList button',{timeout:60000})
  const data=await page.evaluate(async()=>{
   const {searchDirectory,directory}=await import('./pages/catalog.js?v=3')
   const result={}
   for(const term of ['米哈游','miHoYo','原神','HoYoverse','字节跳动','抖音','小红书','B站','拼多多','华为','Google','英伟达','腾讯云','库洛游戏']){
    result[term]=searchDirectory(term)[0]?.entry?.key
   }
   const all=directory.flatMap(city=>city.entries||[])
   return {result,entries:all.length,unique:new Set(all.map(item=>item.key)).size,children:all.filter(item=>item.parent).length}
  })
  console.log(data)
  assert.equal(data.entries,data.unique)
  assert(data.children>3800)
  for(const key of ['米哈游','miHoYo','原神','HoYoverse'])assert.equal(data.result[key],'mihoyo')
  for(const key of Object.values(data.result))assert(key)
  const search=async text=>{
   await page.fill('.atSearch input',text)
   await page.click('.atSearch button')
  }
  await search('米哈游')
  await page.waitForSelector('#street.shown')
  assert.equal(await page.locator('.companySites button').count(),8)
  assert.equal(await page.locator('#street .leaflet-interactive').count(),7)
  await page.waitForSelector('.companyNews a')
  const titles=await page.locator('.companyNews a').allTextContents()
  assert(titles.some(title=>title.includes('米哈游')))
  assert(titles.every(title=>/米哈游|米哈遊|miHoYo|HoYoverse|原神|崩坏|绝区零|星穹铁道|崩铁|星布谷地|未定事件簿|Genshin Impact/i.test(title)))
  await page.click('.companySites button:has-text("广州")')
  await page.waitForSelector('#atCard h2:has-text("苍刚")')
  await page.click('#atCard button:has-text("全部地点")')
  await search('B站')
  await page.waitForSelector('#atCard h2:has-text("哔哩哔哩")')
  assert.equal(await page.locator('.companyNews a:has-text("米哈游")').count(),0)
  await page.setViewportSize({width:390,height:840})
  await search('原神')
  await page.waitForSelector('#atCard h2:has-text("米哈游")')
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  assert.deepEqual(errors,[])
  console.log('中英文及产品别名、机构去重、分支定位、公司新闻与移动布局通过')
 }finally{await browser.close()}
}
check().catch(error=>{console.error(error);process.exitCode=1})
