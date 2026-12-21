// 只在用户按下运行时启动独立线程，避免长循环阻塞页面。
let python
const wrapper = `
import io, contextlib, traceback, sys
class LimitedOutput(io.StringIO):
    def write(self, text):
        if self.tell() + len(text) > 20000:
            raise ValueError("输出超过 20000 字符，请减少打印次数")
        return super().write(text)

def execute(source, data):
    output = LimitedOutput()
    previous = sys.stdin
    sys.stdin = io.TextIOWrapper(io.BytesIO(data.encode("utf-8")), encoding="utf-8")
    def read(prompt=""):
        print(prompt, end="")
        line = sys.stdin.readline()
        if not line:
            raise EOFError("标准输入行数不够，请在输入区补充数据")
        return line.rstrip(chr(10))
    with contextlib.redirect_stdout(output), contextlib.redirect_stderr(output):
        try:
            exec(compile(source, "课堂代码", "exec"), {"__name__":"__main__", "input":read})
        except BaseException as e:
            tips = {"SyntaxError":"检查英文符号、冒号和括号。", "IndentationError":"检查缩进，通常每层四个空格。", "ValueError":"检查数据类型和每行输入的数量。", "IndexError":"下标可能超出列表范围。", "NameError":"检查拼写，确保变量已先赋值。", "TypeError":"检查运算两边的数据类型。", "ZeroDivisionError":"除数不能为零。"}
            message = "".join(traceback.format_exception(type(e), e, e.__traceback__.tb_next))
            return chr(0) + output.getvalue() + message + tips.get(type(e).__name__,"")
        finally:
            sys.stdin = previous
    return output.getvalue().rstrip()
execute(source, data)
`
async function init(){
  const localURL=new URL('runtime/pyodide/',self.location.href).href
  for(const indexURL of [localURL,'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/','https://unpkg.com/pyodide@0.27.7/']){
    try{
      importScripts(indexURL+'pyodide.js')
      return await loadPyodide({indexURL})
    }catch{}
  }
  throw Error('无法下载运行环境')
}
onmessage=async({data})=>{
  try{
    python ||= await init()
    postMessage({ready:true})
    python.globals.set('source',data.code)
    python.globals.set('data',data.input)
    if(data.trace){
      if(typeof traceSource==='undefined')importScripts('engines/trace.js')
      postMessage(JSON.parse(python.runPython(traceSource)))
      return
    }
    const output=python.runPython(wrapper)
    const failed=output.startsWith('\0')
    postMessage({failed,result:failed?output.slice(1):output})
  }catch{postMessage({error:true})}
}
