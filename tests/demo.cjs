const read=require('./read-data.cjs')(['data/terms','data/intro','data/extension','data/core','data/advanced','data/curriculum','data/observed','components/lesson-content','components/lesson-template'])
const assert=require('node:assert/strict')
read("const num=x=>String(x).padStart(2,'0'),escapeText=s=>s.replaceAll('<','&lt;')")
for(let i=0;i<120;i++){
 const html=read("lessonSections(course["+i+"],'实验','练习','独立编程')")
 assert.equal(html.split('class="study-part"').length-1,12)
 assert.equal(html.split('class="choice"').length-1,8)
 const quiz=read('questionsFor(course['+i+'])')
 assert(quiz.every(q=>q.options[0]!==q.options[1]),i+1)
}
console.log('120 课均包含 12 个教学段与四种测验')
