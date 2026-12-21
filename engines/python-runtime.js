// 请求只在当前实验页面有效，切页或超时即中断工作线程。
function runExperiment(code,input,update){
 if(activeRun){stopPython('已停止运行');return}
 const fail=()=>stopPython('Python 加载失败。请检查网络并重试，课程中的实际输出仍可查阅。')
 update({waiting:'正在准备 Python 运行环境…'})
 activeRun=message=>{activeRun=null;clearTimeout(timer);update({error:message})}
 try{
  runtime ||= new Worker('python-worker.js')
  timer=setTimeout(fail,90000)
  runtime.onerror=fail
  runtime.onmessage=({data})=>{
   if(data.error)return fail()
   clearTimeout(timer)
   if(data.ready){
    update({waiting:'正在执行代码…'})
    timer=setTimeout(()=>stopPython('执行超过 8 秒，已停止。检查循环是否推进、递归是否有终点。'),8000)
    return
   }
   activeRun=null
   update(data)
  }
  runtime.postMessage({code,input,trace:true})
 }catch{fail()}
}
function explainFailure(text){
 const hints={SyntaxError:'检查这一行以及上一行的引号、括号和英文冒号。',IndentationError:'检查行首空格。属于同一个代码块的语句要对齐。',NameError:'检查变量或函数名的大小写，确保已在使用前定义。',ValueError:'检查要转换的文字是否符合数字格式，以及拆出的数量是否正确。',IndexError:'检查列表是否为空。长度为 n 的列表最后一个下标是 n−1。',TypeError:'检查参与运算的类型，例如先用 int() 把数字文本转成整数。',ZeroDivisionError:'先检查分母。除数为零时应按题意单独处理。',EOFError:'程序还要读一行。请核对输入区里的行数和循环次数。',RecursionError:'检查递归参数是否越来越接近停止条件。',KeyError:'字典里没有这个键，可以先用 in 检查。',MemoryError:'中间数据过大。减少数组长度或改成逐行处理。'}
 const name=Object.keys(hints).find(k=>text.includes(k+':'))
 return hints[name]||'从最后一行找到错误名，再根据 line 后的行号检查源代码。'
}
