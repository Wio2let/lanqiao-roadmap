const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{const b=await chromium.launch({channel:'msedge'});try{
const p=await b.newPage({viewport:{width:390,height:840}}),u=process.argv[2]||'http://127.0.0.1:8374/'
const errors=[];p.on('pageerror',e=>errors.push(e.message))
await p.addInitScript(()=>{
 const start=OscillatorNode.prototype.start
 window.chimeNotes=0
 OscillatorNode.prototype.start=function(...args){window.chimeNotes++;return start.apply(this,args)}
})
await p.goto(u+'#home');assert.equal(await p.locator('.day-tasks li').count(),5)
await p.getByText('前往随堂测验',{exact:false}).click()
await p.waitForURL('**/#day-1-9')
await p.waitForFunction(()=>document.getElementById('part-9').getBoundingClientRect().top<100)
await p.evaluate(()=>{for(const key of ['example','primary','alt','q0','q1','q2','q3'])record(1,key,true)})
assert.equal(await p.evaluate(()=>progressFor(1).completed),false)
await p.locator('#readLesson').click()
await p.locator('.task-celebration').getByText('第 1 天完成！').waitFor()
assert.ok(await p.evaluate(()=>window.chimeNotes>=3))
await p.locator('.task-celebration a').click()
await p.waitForURL('**/#day-2')
await p.goto(u+'#bank');await p.locator('#search').fill('L001')
await p.locator('a[href="#problem-1"]').click()
await p.locator('dialog a[href="#problem-2"]').click()
await p.locator('dialog a[href="#problem-3"]').click()
await p.locator('#close').click();await p.waitForURL('**/#bank')
await p.locator('dialog').waitFor({state:'hidden'})
await p.goto(u+'#problem-1');await p.reload()
await p.locator('dialog a[href="#problem-2"]').click()
await p.locator('#close').click();await p.waitForURL('**/#bank')
assert.deepEqual(errors,[]);console.log('任务、下一天、庆祝与关闭整组题目通过')
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
