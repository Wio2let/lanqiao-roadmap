const assert=require('node:assert/strict')
const {chromium}=require('playwright-core')
async function verify(){
 const browser=await chromium.launch({channel:'msedge'})
 try{
  const p=await browser.newPage({viewport:{width:1340,height:840}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(9500)
  await p.goto((process.argv[2]||'http://127.0.0.1:8376/')+'#home')
  await p.click('#settingsToggle')
  await p.check('#still')
  await p.keyboard.press('Escape')
  await p.waitForSelector('#companion.walking')
  const start=await p.locator('#companion').boundingBox()
  await p.waitForFunction(pos=>{
   const box=document.querySelector('#companion').getBoundingClientRect()
   return Math.hypot(box.left-pos.x,box.top-pos.y)>24
  },start)
  assert.equal(await p.locator('.pet-body').evaluate(el=>getComputedStyle(el).opacity),'1')
  await p.click('#settingsToggle')
  await p.uncheck('#still')
  await p.keyboard.press('Escape')
  for(const key of ['news','home','report','lab','achievements']){
   await p.click('nav a[href="#'+key+'"]')
  }
  await p.waitForFunction(()=>{
   const a=document.querySelector('nav a.active').getBoundingClientRect()
   const lens=document.querySelector('nav .moving-lens').getBoundingClientRect()
   return Math.abs(a.left-lens.left)<1.2&&Math.abs(a.width-lens.width)<1.2
  })
  assert.equal(await p.locator('.medal').count(),8)
  assert.equal(await p.getByText('经验怎么计算？').count(),0)
  await p.click('[data-award="6"]')
  assert.match(await p.locator('.adv-detail').innerText(),/限时挑战/)
  await p.setViewportSize({width:360,height:780})
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  assert.deepEqual(errors,[])
  console.log('快速切页、桌宠独立运动、透明度、像素成就交互通过')
 }finally{await browser.close()}
}
verify().catch(e=>{console.error(e);process.exitCode=1})
