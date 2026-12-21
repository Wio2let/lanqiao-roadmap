const get=require('./read-data.cjs')([])
const assert=require('node:assert/strict')
const {lessons,expected,problems,fills,qs,chapters}=get('({lessons,expected,problems,fills,qs,chapters})')
assert.equal(lessons.length,120)
for(const [i,x] of lessons.entries()){
 assert.equal(x.day,i+1)
 assert(x.body&&x.walk&&x.input!==undefined&&x.lines.every(([a,b])=>a&&b)&&x.quiz.length===2&&x.quiz.every(([q,a])=>q&&a)&&expected[i])
 assert(problems[i].day===i+1)
}
assert(problems.every(p=>p.tests.length&&p.solution&&p.text&&p.desc))
console.log({lessons:lessons.length,chapterCount:chapters.length,problems:problems.length,fills:fills.length,external:qs.length})
