const fs=require('fs'),vm=require('vm'),path=require('path')
module.exports=groups=>{
 const ctx=vm.createContext({}),root=path.resolve(__dirname,'..')
 vm.runInContext('const lessons=[]',ctx)
 for (const f of ['data','answers','lessons/1','lessons/2','lessons/3','lessons/4','lessons/5','problems','fills','syntax-1','syntax-2',...groups])
  vm.runInContext(fs.readFileSync(path.join(root,f+'.js'),'utf8'),ctx,{filename:f})
 return expr=>vm.runInContext(expr,ctx)
}
