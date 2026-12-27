const fills = [
{"type":"结果填空","key":"F1","url":"#fill-1","name":"操场扩建","day":1,"level":1,"answer":"24","text":"长为12、宽为8的长方形，只把宽增加2，面积增加多少？","tip":"多出来的是一条长12、宽2的窄带。"},
{"type":"结果填空","key":"F2","url":"#fill-2","name":"拼接陷阱","day":2,"level":1,"answer":"46","text":"Python表达式int(\"2\"+\"3\")*2的结果是多少？","tip":"先拼成23，再转整数乘2。"},
{"type":"结果填空","key":"F3","url":"#fill-3","name":"平均分","day":3,"level":1,"answer":"83","text":"读入3个成绩70、80、99，平均数是多少？","tip":"总分249，除以3。"},
{"type":"结果填空","key":"F4","url":"#fill-4","name":"闰年点名","day":4,"level":1,"answer":"3","text":"1900、2000、2024、2100、2400中共有几个闰年？","tip":"世纪年中只有2000和2400能整除400，再加2024。"},
{"type":"结果填空","key":"F5","url":"#fill-5","name":"漏掉终点","day":5,"level":1,"answer":"70","text":"sum(range(1,20,3))等于多少？","tip":"实际取1、4、7、10、13、16、19，共7项，平均10。"},
{"type":"结果填空","key":"F6","url":"#fill-6","name":"折纸","day":6,"level":1,"answer":"7","text":"从100起，每轮整除2直到为0，共几轮？","tip":"依次变为50、25、12、6、3、1、0。"},
{"type":"结果填空","key":"F7","url":"#fill-7","name":"三角星号","day":7,"level":1,"answer":"210","text":"第i行打印i个星号，从第1到第20行共打印多少个？","tip":"首尾配成10组，每组21。"},
{"type":"结果填空","key":"F8","url":"#fill-8","name":"从尾数起","day":8,"level":1,"answer":"13","text":"列表[7,11,13,17,19]中下标-3的值是多少？","tip":"最后一项是-1，往前数两格。"},
{"type":"结果填空","key":"F9","url":"#fill-9","name":"切片长度","day":9,"level":1,"answer":"4","text":"len(\"abcdefghij\"[1:9:2])的值是多少？","tip":"下标依次为1、3、5、7。"},
{"type":"结果填空","key":"F10","url":"#fill-10","name":"回文计数","day":10,"level":2,"answer":"90","text":"100到999之间共有多少个十进制回文数？","tip":"首位9种，中间10种，末位跟首位相同。"},
{"type":"结果填空","key":"F11","url":"#fill-11","name":"抽字母","day":11,"level":1,"answer":"1","text":"单词mississippi中只出现一次的字母有几个？","tip":"只有m，i和s均4次，p两次。"},
{"type":"结果填空","key":"F12","url":"#fill-12","name":"同时签到","day":12,"level":1,"answer":"26","text":"参加甲课的有18人、乙课有15人，两课都上的有7人，共有多少不同学生？","tip":"两班相加时重复算了7人。"},
{"type":"结果填空","key":"F13","url":"#fill-13","name":"对角线","day":13,"level":2,"answer":"117","text":"5×5方阵按行从1填到25，两条对角线上不同格子的数字总和是多少？","tip":"每条对角线和为65，中心13只计一次。"},
{"type":"结果填空","key":"F14","url":"#fill-14","name":"旋转定位","day":14,"level":2,"answer":"3","text":"3行5列的图顺时针旋转90度，原来的第1行第4列到了新图第几列？","tip":"新列号为原行数加一减原行号。"},
{"type":"结果填空","key":"F15","url":"#fill-15","name":"不剪余料","day":17,"level":1,"answer":"42","text":"84厘米和126厘米两根线剪成同样长的整段且不剩料，每段最长多少厘米？","tip":"取最大公约数。"},
{"type":"结果填空","key":"F16","url":"#fill-16","name":"双人搭档","day":18,"level":2,"answer":"66","text":"12位同学任选两人组队，不分先后，共有多少队？","tip":"12乘11以后除以2。"},
{"type":"结果填空","key":"F17","url":"#fill-17","name":"比较次数","day":21,"level":2,"answer":"5050","text":"对长度为101的数组，枚举所有i小于j的位置对，共几对？","tip":"用101乘100再除以2。"},
{"type":"结果填空","key":"F18","url":"#fill-18","name":"数字二","day":23,"level":2,"answer":"20","text":"从1写到100，数字2总共出现多少次？","tip":"个位10次，十位10次，22贡献两次。"},
{"type":"结果填空","key":"F19","url":"#fill-19","name":"六十四","day":26,"level":2,"answer":"7","text":"64有多少个正因数？","tip":"2的指数可以从0取到6。"},
{"type":"结果填空","key":"F20","url":"#fill-20","name":"一百天后","day":28,"level":2,"answer":"0410","text":"2024年1月1日再过100天是几月几日？用四位数字MMDD填写。","tip":"当年第101天，前三个月共91天。"},
{"type":"结果填空","key":"F21","url":"#fill-21","name":"跨夜","day":29,"level":1,"answer":"155","text":"22:45出发，次日01:20到达，共多少分钟？","tip":"到零点75分钟，再加80分钟。"},
{"type":"结果填空","key":"F22","url":"#fill-22","name":"两位质数","day":32,"level":2,"answer":"77","text":"小于20的质数之和是多少？","tip":"把2、3、5、7、11、13、17、19相加。"},
{"type":"结果填空","key":"F23","url":"#fill-23","name":"二进制亮位","day":34,"level":2,"answer":"8","text":"2025的二进制表示中有几个1？","tip":"它等于1024+512+256+128+64+32+8+1。"},
{"type":"结果填空","key":"F24","url":"#fill-24","name":"尾数","day":36,"level":2,"answer":"7","text":"7的2025次方的个位数字是多少？","tip":"个位按7、9、3、1循环，2025除以4余1。"},
{"type":"结果填空","key":"F25","url":"#fill-25","name":"字母重排","day":40,"level":2,"answer":"60","text":"将BANANA全部字母重排，可得到多少个不同单词？","tip":"六个位置全排列，除去三个A和两个N内部重复。"},
{"type":"结果填空","key":"F26","url":"#fill-26","name":"零和","day":42,"level":2,"answer":"9","text":"[1,-1,1,-1,1,-1]中有多少个和为0的非空连续段？","tip":"长度2、4、6分别贡献5、3、1。"},
{"type":"结果填空","key":"F27","url":"#fill-27","name":"长方形数","day":44,"level":3,"answer":"60","text":"3行4列单位方格中能找到多少个沿网格线的长方形（含正方形）？","tip":"四条横线选二，五条竖线选二。"},
{"type":"结果填空","key":"F28","url":"#fill-28","name":"区间加分","day":46,"level":2,"answer":"12","text":"10个人初始0分，第2到第7人各加3，第5到第10人各减1，含两端。总分是多少？","tip":"两次各影响6人，总分增加18再减少6。"},
{"type":"结果填空","key":"F29","url":"#fill-29","name":"二分次数","day":48,"level":2,"answer":"5","text":"有序表含31个互异元素。闭区间二分每轮检查一个中点，成功时最多检查几次？","tip":"最坏候选数依次为31、15、7、3、1。"},
{"type":"结果填空","key":"F30","url":"#fill-30","name":"绳子","day":52,"level":3,"answer":"5","text":"15、17、23三根绳子不能拼接，至少剪出8段相同整数长度，段长最大是多少？","tip":"长度5时共10段，长度6时只有7段。"},
{"type":"结果填空","key":"F31","url":"#fill-31","name":"滚动和","day":57,"level":2,"answer":"132","text":"把1到10依次排列，求所有连续三项之和，再把这些和相加，结果是多少？","tip":"八个窗口和为6、9直到27，平均16.5。"},
{"type":"结果填空","key":"F32","url":"#fill-32","name":"等餐","day":62,"level":2,"answer":"8","text":"三人点餐耗时分别为7、2、4分钟，单窗口，最小总等待时间为多少分钟？不含本人服务。","tip":"先做2再4最后7，分别等待0、2、6分钟。"},
{"type":"结果填空","key":"F33","url":"#fill-33","name":"括号组合","day":66,"level":3,"answer":"5","text":"恰有三对圆括号且完全配对的不同括号串有多少个？","tip":"按首个左括号内部有0、1、2对分组，分别为2、1、2种。"},
{"type":"结果填空","key":"F34","url":"#fill-34","name":"非空子集","day":71,"level":2,"answer":"1023","text":"10件不同物品，至少选一件，共多少种选法？","tip":"先算2的10次方，再扣掉空集。"},
{"type":"结果填空","key":"F35","url":"#fill-35","name":"格点路线","day":76,"level":3,"answer":"35","text":"从(0,0)到(4,3)，每步只向右或向上一个单位，共多少条路线？","tip":"七步中任选三步向上。"},
{"type":"结果填空","key":"F36","url":"#fill-36","name":"八皇后","day":82,"level":4,"answer":"92","text":"标准八皇后共有多少种放法？旋转和镜像后不同的布局分开算。","tip":"在第82天把n改成8，按列和两类对角线回溯计数。"},
{"type":"结果填空","key":"F37","url":"#fill-37","name":"登阶","day":83,"level":2,"answer":"89","text":"每次走1或2级，恰好到第10级有多少种走法？","tip":"从1、1开始，每格加前两格。"},
{"type":"结果填空","key":"F38","url":"#fill-38","name":"背包取舍","day":88,"level":3,"answer":"13","text":"容量7，物品的重量和价值为(2,4)、(3,5)、(4,8)、(5,9)，每件限一次，最高价值是多少？","tip":"重2加5或重3加4均可达13。"},
{"type":"结果填空","key":"F39","url":"#fill-39","name":"换零钱","day":91,"level":3,"answer":"10","text":"用1、2、5元凑出10元，不计顺序，共几种？","tip":"按5元使用0、1、2枚分组，有6、3、1种。"},
{"type":"结果填空","key":"F40","url":"#fill-40","name":"连接小岛","day":93,"level":2,"answer":"11","text":"一张无向图有12个互不连通的连通分量，最少加几条边才能全部连通？","tip":"每一条边最多让分量数减一，串成一条链即可。"}
]
function fill(i){
 if(activeRun)stopPython('已停止')
 const item=fills[i]
 const day=sourceDay(item.day)
 const next=fills.slice(i+1).find(question=>sourceDay(question.day)===day)
 $('dialog section').innerHTML=`<small>${item.key} · 结果填空　${levelTag(item.level)}</small>
 <h2 id="lessonTitle">${item.name}</h2><p class="prose">${item.text}</p>
 <form id="fillForm"><label>填写答案<input id="response" type="text" inputmode="numeric" autocomplete="off" required placeholder="只填写结果"></label>
 <button class="primary" type="submit">检查答案</button></form>
 <p id="feedback" class="guide" aria-live="polite">${state[item.key]?'之前已答对，再来一次？':'先自己算一遍，准备好后再提交。'}</p>
 <details><summary>看解题过程</summary><article>${item.tip} 答案为 ${item.answer}。</article></details>
 <div class="actions problem-footer"><a href="#day-${day}">返回第 ${day} 天课程</a>${next?`<a class="primary" href="${next.url}">本课下一题 →</a>`:`<a class="primary" href="#practice-${day}">查看本课练习 →</a>`}</div>`
 $('#fillForm').onsubmit=e=>{
   e.preventDefault()
   const correct=$('#response').value.trim()===item.answer
   $('#feedback').textContent=correct?'✓ 答对了！'+item.tip:'还差一点。检查有没有漏算边界，或展开解题过程对照。'
  if(correct)state[item.key]=true
  record(day,'fill'+(i+1),correct,'填空 · '+item.name)
  if(correct)render()
 }
 modal.setAttribute('aria-labelledby','lessonTitle')
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
