const {chromium} = require('playwright-core')
const assert = require('node:assert/strict')

async function test(){
 const browser=await chromium.launch({channel:process.env.PLAYWRIGHT_CHANNEL||'msedge'})
 try{
  const page=await browser.newPage({viewport:{width:1366,height:880}})
  const site=process.argv[2]||'http://127.0.0.1:8376/'
  const errors=[]
  page.setDefaultTimeout(7000)
  page.on('pageerror',err=>errors.push(err.message))
  page.on('response',res=>{if(res.status()>=400)errors.push(res.url())})
  async function go(route){
   await page.goto(site+'#'+route)
   await page.waitForFunction(name=>document.body.dataset.page===name,route.split('-')[0])
  }
  await go('home')
  const dimensions=await page.evaluate(async()=>{
   const image=new Image()
   image.src='assets/alpine.webp'
   await image.decode()
   return [image.naturalWidth,image.naturalHeight]
  })
  assert(dimensions[0]>=1200 && dimensions[1]>=700)
  await page.locator('#settingsToggle svg').click()
  await page.focus('#opaque')
  await page.keyboard.press('End')
  await page.check('#still')
  await page.uncheck('#chime')
  await page.keyboard.press('Escape')
  await page.reload()
  assert(await page.evaluate(()=>document.documentElement.matches('.opaque.still')&&!document.querySelector('#chime').checked))
  await page.click('#settingsToggle')
  await page.focus('#opaque')
  await page.keyboard.press('Home')
  await page.uncheck('#still')
  await page.check('#chime')
  await page.keyboard.press('Escape')
  const center=async selector=>{
   const rect=await page.locator(selector).boundingBox()
   return [rect.x+rect.width/2,rect.y+rect.height/2]
  }
  await page.mouse.move(...await center('nav a[href="#home"]'))
  await page.mouse.down()
  await page.mouse.move(...await center('nav a[href="#bank"]'),{steps:16})
  await page.mouse.up()
  await page.waitForSelector('.bank-tabs')
  await page.click('[data-type="编程评测"]')
  await page.fill('#search','L207')
  assert.equal(await page.locator('.problemRow').count(),1)
  await page.locator('.glass-search button').click()
  assert.equal(await page.inputValue('#search'),'')
  await page.selectOption('#order','从难到易')
  assert.equal(await page.locator('.problemRow .difficulty').first().textContent(),'挑战')
  await go('syntax-3')
  await page.fill('.ref input','input')
  await page.click('.ref .glass-search button')
  assert(page.url().endsWith('#syntax-3'))
  await go('lab-10')
  await page.click('#execute')
  await page.waitForFunction(()=>!document.querySelector('#timeline').disabled,null,{timeout:90000})
  await page.focus('#timeline')
  await page.keyboard.press('End')
  assert.equal(await page.evaluate(()=>timeline.value),await page.evaluate(()=>timeline.max))
  await page.click('#step3')
  assert.equal(await page.locator('#timeline').inputValue(),'0')
  await page.setViewportSize({width:360,height:800})
  await page.click('#menuToggle svg')
  await page.click('#sections a[href="#report"]')
  assert.equal(await page.locator('nav [aria-current="page"]').getAttribute('href'),'#report')
  assert.equal(await page.isVisible('nav'),false)
  await page.click('#theme')
  assert(await page.evaluate(()=>document.body.classList.contains('dark')))
  await page.emulateMedia({reducedMotion:'reduce'})
  for(const route of ['home','road','knowledge','lab-56','practice-2','review','contest','report','syntax-10','day-20','bank','problem-207']){
   await go(route)
   const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
   assert(overflow<=0,route+' 发生横向溢出')
  }
  assert.deepEqual(errors,[])
  console.log('壁纸加载、显示偏好、导航拖动、搜索清空、筛选、执行进度条与手机深色布局通过')
 }finally{await browser.close()}
}
test().catch(error=>{console.error(error);process.exitCode=1})
