const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
async function verify(){
 const b=await chromium.launch({channel:'msedge'})
 try{
  const p=await b.newPage({viewport:{width:1366,height:940}})
  const site=process.argv[2]||'http://127.0.0.1:8376/'
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(8000)
  await p.goto(site+'#home')
  await p.click('.pet-body')
  await p.click('.pet-play')
  await p.click('.pet-flip')
  assert(await p.isVisible('.turned .pet-back'))
  await p.click('.pet-flip')
  await p.click('.pet-hide')
  await p.click('#settingsToggle')
  await p.check('#showPet')
  await p.click('#weatherSettings')
  for(const kind of ['rain','snow','sun','off']){
   await p.selectOption('#weatherMode',kind)
   assert.equal(await p.locator('.weather-layer').getAttribute('data-kind'),kind)
  }
  await p.keyboard.press('Escape')
  await p.click('nav [href="#achievements"]')
  await p.waitForSelector('.heatmap')
  assert.equal(await p.locator('.medal').count(),8)
  await p.evaluate(()=>{
   record(1,'example',true)
   record(1,'example',true)
   record(1,'q0',true)
   record(1,'q0',true)
  })
  await p.reload()
  await p.waitForSelector('#activityInfo')
  assert.equal(await p.evaluate(()=>growthStats().xp),7)
  assert.equal(await p.locator('.earned').count(),1)
  assert.match(await p.locator('#activityInfo').textContent(),/实验 × 2/)
  await p.click('[data-branch="3"]')
  await p.click('#nodes [data-node="72"]')
  await p.click('#relations [data-node="71"]')
  assert.equal(await p.locator('#nodes [aria-pressed=true]').getAttribute('data-node'),'71')
  for(const width of [320,390,768,950,1050,1200]){
   await p.setViewportSize({width,height:800})
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),width+'px')
  }
  await p.evaluate(()=>{
   const old=JSON.parse(localStorage.getItem('lq-plan-v2'))
   delete old.calendar
   localStorage.setItem('lq-plan-v2',JSON.stringify(old))
  })
  await p.reload()
  await p.waitForSelector('#activityInfo')
  assert.match(await p.locator('#activityInfo').textContent(),/测验 × 2/)
  assert.deepEqual(errors,[])
  console.log('成就、经验去重、历史回填、技能树、天气预览、宠物与多端布局通过')
 }finally{await b.close()}
}
verify().catch(e=>{console.error(e);process.exitCode=1})
