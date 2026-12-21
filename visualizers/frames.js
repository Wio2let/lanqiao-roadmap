// 只读取当前帧及上一帧，代码中的数字和文字一律按文本展示。
function frameView(frame, previous) {
  const stack = frame?.stack || []
  const top = stack.at(-1)
  if (!top) return '<p class="fv">暂无变量记录。</p>'
  const esc = value => escapeText(String(value))
  const text = value => esc(JSON.stringify(value))
  const names = {line:'即将执行',call:'进入调用',return:'返回',exception:'发生异常'}
  const label = name => name === '<module>' ? '主程序' : esc(name)
  const prevStack = previous?.stack || []
  const changed = (now, before) => previous && JSON.stringify(now) !== JSON.stringify(before) ? 'fv-change' : ''
  const signature = ({name,vars}) => {
    const args = Object.entries(vars || {}).filter(([,v])=>['number','string','boolean'].includes(typeof v))
    return label(name) + (name !== '<module>' && args.length ? ' · '+args.slice(0,2).map(([k,v])=>esc(k)+'='+text(v)).join(', ') : '')
  }
  const calls = stack.map((s,i)=>`<li ${i===stack.length-1?'aria-current="step"':''}><b>${signature(s)}</b><small>第 ${esc(s.line)} 行</small></li>`).join('')
  const scope = Object.assign(Object.create(null), stack[0].vars, top.vars)
  const {g, seen, dist, q, u} = scope
  function graph() {
    if (!Array.isArray(g) || !g.length || g.length > 16 ||
        !g.every(row=>Array.isArray(row) && row.every(v=>Number.isInteger(v)&&v>=0&&v<g.length))) return ''
    if (!Array.isArray(seen) && (!dist || Array.isArray(dist) || typeof dist !== 'object')) return ''
    const points=g.map((_,i)=>{
      const angle=2*Math.PI*i/g.length-Math.PI/2
      return [115+86*Math.cos(angle),110+86*Math.sin(angle)]
    })
    const paths=g.map((row,i)=>row.map(j=>{
      const [x,y]=points[i], [a,b]=points[j]
      if (i===j) return `<path d="M${x-10} ${y-8} a11 11 0 1 1 20 0"/>`
      const d=Math.hypot(a-x,b-y)
      return `<line x1="${x+16*(a-x)/d}" y1="${y+16*(b-y)/d}" x2="${a-19*(a-x)/d}" y2="${b-19*(b-y)/d}"/>`
    }).join('')).join('')
    const dots=points.map(([x,y],i)=>{
      const visited=Array.isArray(seen)?seen.includes(i):Object.hasOwn(dist,i)
      return `<g transform="translate(${x},${y})" class="${visited?'fv-found':''}">
        ${u===i?'<circle r="19" class="fv-current"/>':''}
        <circle r="14"/><text y="5">${i}</text>
      </g>`
    }).join('')
    return `<div class="fv-graph"><b>访问状态 · g</b>
      <svg viewBox="0 0 230 220" role="img" aria-label="按邻接表绘制的访问状态">
        <defs><marker id="fv-tip" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path fill="var(--sub)" d="M0 0L5 2.5L0 5Z"/></marker></defs>
        <g fill="none" stroke="var(--sub)" stroke-width="1.4" marker-end="url(#fv-tip)">${paths}</g>${dots}
      </svg>
      <small>蓝色表示${Array.isArray(seen)?'已在 seen 中':'已有距离记录'}。橙圈表示变量 u 的值。</small>
    </div>`
  }
  function valueView(key, value, old) {
    if (Array.isArray(value) && value.length) {
      const matrix=value.every(Array.isArray)
      const rows=matrix?value:[value]
      const width=Math.max(...rows.map(r=>r.length))
      const indices=Array.from({length:width},(_,i)=>'<th>'+i+'</th>').join('')
      const body=rows.map((row,i)=>'<tr>'+(matrix?'<th>'+i+'</th>':'')+row.map((v,j)=>
        '<td class="'+changed(v,matrix?old?.[i]?.[j]:old?.[j])+'">'+text(v)+'</td>'
      ).join('')+(row.length?'':'<td>[]</td>')+'</tr>').join('')
      return `<div class="fv-grid"><table><thead><tr>${matrix?'<th></th>':''}${indices}</tr></thead><tbody>${body}</tbody></table></div>`
    }
    return '<code class="'+changed(value,old)+'">'+text(value)+'</code>'
  }
  function variables(f,i) {
    const before=prevStack[i]?.name===f.name?prevStack[i].vars:{}
    return Object.entries(f.vars||{}).map(([key,v])=>{
      const hint=key==='q'&&Array.isArray(q)?' · 队列':key==='dp'?' · 状态表':''
      return `<div class="fv-var"><b>${esc(key)}${hint}</b>${valueView(key,v,before?.[key])}</div>`
    }).join('') || '<small>当前还没有记录到变量。</small>'
  }
  return `<div class="fv">
    <b>${names[frame.event]||'执行记录'} · 第 ${esc(frame.line)} 行</b>
    <ol aria-label="函数调用栈，从主程序到当前调用">${calls}</ol>
    ${frame.result!=null&&frame.result!==''?'<p>'+(frame.event==='exception'?'异常':'返回值')+' · '+esc(frame.result)+'</p>':''}
    ${graph()}
    <b>变量监视器</b>
    <small>高亮表示与上一步相比新增或变化的值。</small>
    ${variables(top,stack.length-1)}
    ${stack.length>1?'<b>主程序的变量</b>'+variables(stack[0],0):''}
    <b>当前输出</b><pre>${esc(frame.out||'（无输出）')}</pre>
  </div>`
}
