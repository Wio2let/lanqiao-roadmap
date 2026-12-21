// 只记录由课堂源文件实际触发的解释器事件。限制每个快照与回放总大小。
const traceSource = `
import sys, io, contextlib, traceback, json, itertools, collections, math
def run_trace(source, data):
    frames = []
    size = 0
    truncated = False
    line_count = 0
    class Output(io.StringIO):
        def write(self, text):
            if self.tell()+len(text)>20000:
                raise ValueError("打印的内容超过 20000 字符，请减少输出")
            return super().write(text)
    out = Output()
    def safe(x, depth=0):
        if x is None or type(x) is bool:
            return x
        if type(x) is int:
            return x if x.bit_length()<=52 else str(x)[:60]
        if type(x) is float:
            return x if math.isfinite(x) else str(x)
        if type(x) is str:
            return x[:140]
        if depth>2:
            return '…'
        if type(x) in (tuple,list,set,collections.deque):
            return [safe(v,depth+1) for v in itertools.islice(x,20)] + (['…'] if len(x)>20 else [])
        if type(x) is dict:
            return {(str(k)[:45] if type(k) in (int,str,bool,float,tuple) else '<'+type(k).__name__+'>'):safe(v,depth+1)
                    for k,v in itertools.islice(x.items(),20)}
        return '<'+type(x).__name__+'>'
    def monitor(f,event,arg):
        nonlocal size,truncated,line_count
        if f.f_code.co_filename!='课堂代码':
            return None
        if event=='line':
            line_count+=1
        if len(frames)>=800 or size>1500000:
            truncated=True
            return monitor
        if event not in ('line','call','return','exception'):
            return monitor
        cursor=f
        stack=[]
        while cursor and len(stack)<16 and cursor.f_code.co_filename=='课堂代码':
            values={k:safe(v) for k,v in itertools.islice(cursor.f_locals.items(),28)
                    if not k.startswith(('_','.')) and not callable(v) and type(v)!=type(sys)}
            stack.append(dict(name=cursor.f_code.co_name,line=cursor.f_lineno,vars=values))
            cursor=cursor.f_back
        info=dict(line=f.f_lineno,event=event,stack=stack[::-1],out=out.getvalue()[:400],
                  result=str(safe(arg)) if event=='return' else (arg[0].__name__ if event=='exception' else ''))
        size+=len(json.dumps(info,ensure_ascii=False))
        frames.append(info)
        return monitor
    old=sys.stdin
    sys.stdin=io.TextIOWrapper(io.BytesIO(data.encode()),encoding='utf-8')
    failed=False
    message=''
    try:
        with contextlib.redirect_stdout(out),contextlib.redirect_stderr(out):
            compiled=compile(source,'课堂代码','exec')
            sys.settrace(monitor)
            try:
                exec(compiled,{'__name__':'__main__'})
            finally:
                sys.settrace(None)
    except BaseException as e:
        failed=True
        trace=e.__traceback__
        message=''.join(traceback.format_exception(type(e),e,trace.tb_next if trace else None))
    finally:
        sys.stdin=old
    return json.dumps(dict(result=out.getvalue().rstrip()+message,failed=failed,frames=frames,truncated=truncated,lineCount=line_count),ensure_ascii=False)
run_trace(source,data)
`
