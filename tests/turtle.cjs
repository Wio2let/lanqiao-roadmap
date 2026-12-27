const { chromium }=require('playwright-core')
const assert=require('node:assert/strict')
async function check(){
 const browser=await chromium.launch({channel:'msedge'})
 try{
  const page=await browser.newPage({viewport:{width:390,height:844}})
  const site=process.argv[2]||'http://127.0.0.1:8376/'
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(site+'#day-1')
  const pet=page.locator('.pet-body')
  await pet.waitFor()
  await page.evaluate(()=>scrollTo(0,1700))
  await page.waitForFunction(()=>scrollY>1500)
  assert.equal(await page.locator('.pet-card').count(),0)
  assert.equal(await page.locator('#companion').evaluate(el=>getComputedStyle(el).position),'fixed')
  await page.waitForSelector('#companion.walking')
  const start=await page.locator('#companion').boundingBox()
  await page.waitForFunction(start=>{
   const box=document.querySelector('#companion').getBoundingClientRect()
   return Math.hypot(start.x-box.x,start.y-box.y)>10
  },start)
  const frames=await page.evaluate(async()=>{
   const sprite=document.querySelector('.pet-sprite')
   const seen=new Set()
   for(let i=0;i<40;i++){
    seen.add(sprite.dataset.frame)
    await new Promise(r=>setTimeout(r,45))
   }
   return seen.size
  })
  assert(frames>=3)
  await page.waitForSelector('#companion [data-action="wave"],#companion [data-action="blink"]',{timeout:10000})
  await page.goto(site+'#home')
  await page.evaluate(()=>scrollTo(0,0))
  const rect=await pet.boundingBox()
  await page.mouse.move(rect.x+rect.width/2,rect.y+rect.height/2)
  await page.mouse.down()
  await page.mouse.move(155,214,{steps:10})
  await page.mouse.up()
  const dropped=await page.locator('#companion').boundingBox()
  assert(Math.abs(dropped.x+dropped.width/2-155)<6&&Math.abs(dropped.y+dropped.height/2-214)<6)
  await page.waitForFunction(()=>{
   const r=document.querySelector('#companion').getBoundingClientRect()
   return Math.min(r.x,r.y,innerWidth-r.right,innerHeight-r.bottom)<2
  },null,{timeout:6000})
  await pet.press('Enter')
  await page.waitForSelector('.pet-speech')
  await page.goto(site+'#problem-207')
  await page.fill('#source','print("wrong")')
  await page.click('#judge')
  await page.waitForFunction(()=>document.querySelector('#out').textContent.includes('输出不一致'),null,{timeout:90000})
  assert.equal(await page.locator('.pet-cheer').count(),0)
  await page.fill('#source','print(input())')
  await page.click('#judge')
  await page.waitForSelector('#out .pet-cheer')
  assert.equal(await page.locator('#out .pet-cheer').count(),1)
  await page.goto(site+'#fill-1')
  await page.fill('#response','24')
  await page.click('#fillForm button')
  await page.waitForSelector('#feedback .pet-cheer')
  await page.goto(site+'#lab-1')
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.waitForSelector('#companion [data-action=idle]')
  assert.deepEqual(errors,[])
  console.log('走动、边界、挥手、眨眼、编程和填空庆祝、减少动效均通过')
 }finally{await browser.close()}
}
check().catch(e=>{console.error(e);process.exitCode=1})
