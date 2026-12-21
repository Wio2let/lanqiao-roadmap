"""构建教学输出。仅运行仓库内经过审查的课程内容，不接收学习者提交。"""
import contextlib, io, json, sys, subprocess
from pathlib import Path

root = Path(__file__).resolve().parents[1]
bundle = json.loads(subprocess.check_output(['node', str(root/'tests/course.cjs'), '--json']))
counts = {}
def execute(code, data='', cap=2000000, frames=None):
    stdout = io.StringIO()
    def tick(frame, event, arg):
        nonlocal cap
        if event == 'line' and frame.f_code.co_filename == '示例':
            cap -= 1
            if cap <= 0:
                raise TimeoutError('超过演示步数')
        if frames is not None and frame.f_code.co_filename=='示例' and event in ('line','return') and len(frames)<8:
            values = {k:repr(v)[:60] for k,v in frame.f_locals.items() if not k.startswith('_') and type(v) in (int,str,bool,float,dict,list,tuple)}
            frames.append([frame.f_lineno, event,values,stdout.getvalue()[:100]])
        return tick
    try:
        stream = iter(data.splitlines())
        with contextlib.redirect_stdout(stdout):
            sys.settrace(tick)
            try:
                exec(compile(code,'示例','exec'),{'input':lambda:next(stream)})
            finally:
                sys.settrace(None)
        return stdout.getvalue().rstrip(), ''
    except Exception as e:
        return '', type(e).__name__+': '+str(e)

def check(code, data, expected, kind):
    out, err = execute(code,data)
    assert not err and out == expected.rstrip(), (kind, code, err, out, expected)
    counts[kind] = counts.get(kind,0)+1

def omit(code, actual):
    rows = code.splitlines()
    effects = []
    for i,line in enumerate(rows):
        if line.rstrip().endswith(':') or line.startswith('@'):
            effects.append('这行控制下方的缩进块。保留缩进块时不能单独删掉它。' if not line.startswith('@') else '移除缓存后，相同参数会重复计算。')
            continue
        changed=rows.copy()
        changed[i]=' '*(len(line)-len(line.lstrip()))+'pass'
        value,error=execute('\n'.join(changed), lesson['input'], 6000)
        if error.startswith('TimeoutError'):
            msg='试跑未在 6000 步内结束，检查循环更新或递归终点。'
        elif error:
            msg='跳过此行后，示例报告 '+error[:110]
        elif value==actual:
            msg='这次跳过它，样例输出未变。请用其他输入检查。'
        else:
            msg='跳过这行后，'+('输出变为 '+value[:75]+('…' if len(value)>75 else '') if value else '程序没有输出。')
        effects.append(msg)
    return effects

examples=[]
for lesson in bundle['course']:
    record={'frames':[]}
    execute(lesson['code'],lesson['input'],frames=record['frames'])
    check(lesson['code'],lesson['input'],lesson['output'],'主课')
    for label in ('mini','plus','fix','bad'):
        out,err=execute(lesson[label])
        if label!='bad':
            assert not err,(lesson['day'],label,err,lesson[label])
        record[label]=err or out or '（无输出）'
        if label=='bad': record['errorType']=err.split(':')[0] if err else '逻辑错误'
    record['effects']=omit(lesson['code'],lesson['output'].rstrip())
    examples.append(record)
    for k in ['task','variant']:
        if k in lesson:
            p=lesson[k]
            for data,ans in p['tests']: check(p['solution'],data,ans,k)
for chapter in bundle['syntaxChapters']:
    for s in chapter['sections']:check(s['code'],s.get('input',''),s['output'],'手册')
for i,x in enumerate(bundle['lessons']):
    check('\n'.join(l[0] for l in x['lines']),x['input'],bundle['expected'][i],'原版')
for p in bundle['problems']:
    for data,ans in p['tests']:check(p['solution'],data,ans,'题库')
path=root/'data'/'observed.js'
payload='const observations = '+json.dumps(examples,ensure_ascii=False,indent=1)+'\n'
if '--build' in sys.argv:
    path.write_text(payload,encoding='utf8')
else:
    assert path.read_text(encoding='utf8')==payload,'请核对示例输出变动'
print(counts)
