// 以固定种子绘制层叠山脊、积雪和松林
function landscape(){
let seed=86
const rand=()=> (seed=seed*16807%2147483647)/2147483647
let svg='<svg aria-hidden="true" class="scene" viewBox="0 0 760 300" preserveAspectRatio="none"><circle cx="452" cy="105" r="57" fill="#ffcb79"/>'
for(const [x,y] of [[270,85],[310,103],[335,74],[640,46]])svg+='<path d="M'+x+' '+y+'q7 -1 11 5q2 -7 10 -8" stroke="#497ba3" stroke-width="1.7" fill="none"/>'
function path(d,color){svg+='<path d="M'+d+'Z" fill="'+color+'"/>'}
function ridge(points,color,rough,trees=0){
let pts=[]
function split(x,y,X,Y,r){
 if(X-x<3){pts.push([x,y]);return}
 let m=(x+X)/2,n=(y+Y)/2+(rand()-.5)*r
 split(x,y,m,n,r*.63);split(m,n,X,Y,r*.63)
}
points.slice(1).forEach((p,i)=>split(...points[i],...p,rough))
path(pts.join(' ')+' 765,305 0,305',color)
if(trees) for(let [x,y] of pts){
 let h=trees*(.12+rand()*.88),w=h*.19
 path([[x,y-h],[x-w*.65,y-h*.45],[x-w*.32,y-h*.5],[x-w,y+3],[x+w,y+3],[x+w*.32,y-h*.5],[x+w*.65,y-h*.45]].join(' '),color)
}
}
ridge([[0,250],[180,170],[230,189],[355,114],[415,160],[575,120],[700,88],[765,126]],'#c1ddf6',32)
ridge([[0,270],[258,185],[327,145],[366,170],[445,133],[478,139],[553,73],[585,106],[608,110],[685,175],[765,132]],'#82b6e6',17)
path('553 73 529 118 501 135 516 112 472 157 453 144 474 138 493 123 513 112','#d6efff')
path('553 73 587 108 608 110 674 166 632 151 596 154 582 124 584 142 559 116 567 141 538 178 553 120 543 126','#5994d1')
path('553 73 585 106 562 94 570 110 553 94 541 114 545 96 514 110','#f4fbff')
svg+='<path d="M553 75V31" stroke="#284c77" stroke-width="3"/><path d="M554 31Q570 25 589 35L579 41 585 50Q569 40 554 47Z" fill="#fa693e"/>'
ridge([[0,286],[220,209],[300,217],[416,164],[484,181],[620,134],[690,165],[765,125]],'#538dcc',22)
ridge([[0,300],[282,238],[366,214],[420,226],[559,188],[670,181],[765,148]],'#326eb2',16,10)
ridge([[0,302],[195,287],[322,246],[462,267],[540,249],[676,210],[765,205]],'#204f90',12,26)
ridge([[0,310],[386,308],[560,274],[653,267],[765,226]],'#143969',9,49)
return svg+'</svg>'
}
