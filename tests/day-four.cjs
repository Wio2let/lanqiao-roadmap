const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')

async function verify(){
 const browser=await chromium.launch({channel:'msedge'})
 try{
  const page=await browser.newPage()
  const base=process.argv[2]||'http://127.0.0.1:8374/'
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(base+'#day-4')
  await page.evaluate(()=>{
   const previous={version:2,days:{4:{read:true,example:true,q0:true,q1:true,q2:true,q3:true}},errors:{},history:[],exams:[],hint207:true,hint208:true,L207:true,L208:true}
   localStorage.setItem('lq-plan-v2',JSON.stringify(previous))
  })
  await page.reload()
  await page.waitForSelector('.task-heading')
  assert.match(await page.locator('.task-heading').textContent(),/5 \/ 5/)
  await page.evaluate(()=>localStorage.removeItem('lq-plan-v2'))
  await page.reload()
  for(const id of [207,208]){
   await page.goto(base+'#problem-'+id+'-4')
   await page.locator('#solution summary').click()
   await page.fill('#source',id===207?'print(input())':'print("已收到")\nprint(input())')
   await page.click('#judge')
   await page.waitForFunction(()=>document.querySelector('#out').textContent.includes('全部通过'),null,{timeout:65000})
  }
  await page.goto(base+'#day-4')
  await page.reload()
  await page.waitForSelector('.task-heading')
  assert.match(await page.locator('.task-heading').textContent(),/2 \/ 5/)
  assert.deepEqual(await page.locator('.task-step small').allTextContents().then(items=>items.slice(-2)),['已完成','已完成'])
  assert.deepEqual(errors,[])
  console.log('第4天旧通过记录、查看解法后提交两题、刷新清单验证通过')
 }finally{await browser.close()}
}
verify().catch(error=>{console.error(error);process.exitCode=1})
