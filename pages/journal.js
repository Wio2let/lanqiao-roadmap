import '../runtime/atlas/fflate.js'
import '../runtime/atlas/exifr.js'

const database=new Promise((resolve,reject)=>{
 const request=indexedDB.open('lq-atlas',1)
 request.onupgradeneeded=()=>request.result.createObjectStore('places',{keyPath:'id'})
 request.onsuccess=()=>resolve(request.result)
 request.onerror=()=>reject(request.error)
})

export async function journal(action,records=[]){
 const db=await database
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('places',action==='read'?'readonly':'readwrite')
  const store=tx.objectStore('places')
  for(const record of records){
   if(action==='delete')store.delete(record.id)
   else if(action==='import')store.add(record)
   else store.put(record)
  }
  const read=store.getAll()
  tx.oncomplete=()=>resolve(read.result.sort((a,b)=>a.date.localeCompare(b.date)||a.created-b.created))
  tx.onabort=()=>reject(tx.error)
 })
}

export async function photograph(file){
 if(!file||!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>30000000)throw Error('请选择 30 MB 内的 JPG、PNG 或 WebP 照片')
 const metadata=await exifr.parse(file,{gps:true,exif:true}).catch(()=>null)
 const bitmap=await createImageBitmap(file)
 const canvas=document.createElement('canvas')
 const scale=Math.min(1,1920/Math.max(bitmap.width,bitmap.height))
 canvas.width=Math.max(1,Math.round(bitmap.width*scale))
 canvas.height=Math.max(1,Math.round(bitmap.height*scale))
 canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height)
 bitmap.close()
 const photo=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',.9))
 if(!photo)throw Error('照片处理失败')
 return {photo,metadata}
}

export async function backup(records){
 const files={}
 const rows=[]
 for(const {photo,...item} of records){
  const filename=photo?item.id+'.jpg':null
  if(photo)files[filename]=new Uint8Array(await photo.arrayBuffer())
  rows.push({...item,filename})
 }
 files['atlas.json']=fflate.strToU8(JSON.stringify({version:1,rows},null,2))
 const url=URL.createObjectURL(new Blob([fflate.zipSync(files,{level:0})],{type:'application/zip'}))
 const link=document.createElement('a')
 link.href=url
 link.download='星迹地图-'+localDay(Date.now())+'.zip'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(url),30000)
}

export async function restore(file,records){
 if(file.size>250000000)throw Error('备份超过 250 MB')
 let total=0
 const files=fflate.unzipSync(new Uint8Array(await file.arrayBuffer()),{filter:entry=>{
  total+=entry.originalSize
  if(total>250000000)throw Error('解压后超过 250 MB')
  return /^(atlas\.json|[a-f0-9-]+\.jpg)$/.test(entry.name)
 }})
 const {version,rows}=JSON.parse(fflate.strFromU8(files['atlas.json']))
 if(version!==1||!Array.isArray(rows))throw Error('备份版本无效')
 const known=new Set(records.map(item=>item.id))
 const additions=[]
 for(const row of rows){
  const {id,name,lat,lon,date,created,notes,filename}=row
  if(!/^[a-f0-9-]{36}$/.test(id)||typeof name!=='string'||!name.trim()||name.length>100||
    !Number.isFinite(lat)||Math.abs(lat)>90||!Number.isFinite(lon)||Math.abs(lon)>180||
    !Number.isFinite(created)||!/^\d{4}-\d\d-\d\d$/.test(date)||!Number.isFinite(Date.parse(date))||
    typeof notes!=='string'||notes.length>3000)throw Error('备份中的地点无效')
  if(known.has(id))continue
  known.add(id)
  let photo=null
  if(filename){
   if(filename!==id+'.jpg'||!files[filename])throw Error('备份中缺少照片')
   photo=new Blob([files[filename]],{type:'image/jpeg'})
   const check=await createImageBitmap(photo)
   check.close()
  }
  additions.push({id,name,lat,lon,date,created,notes,photo})
 }
 return journal('import',additions)
}
