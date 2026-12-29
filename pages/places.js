// 坐标代表城市中心，企业关联用于检索相关报道，不推断具体事件地点。
export const cities=[
 ['北京','Beijing',116.407,39.904,'百度|字节跳动|智谱|小米|月之暗面','Temple of Heaven'],
 ['上海','Shanghai',121.474,31.23,'商汤|稀宇|MiniMax|中芯国际','The Bund'],
 ['深圳','Shenzhen',114.058,22.543,'华为|腾讯|大疆|比亚迪','Ping An Finance Centre'],
 ['杭州','Hangzhou',120.155,30.274,'阿里巴巴|DeepSeek|宇树|千问','West Lake'],
 ['南京','Nanjing',118.797,32.06,'南京大学|东南大学','Sun Yat-sen Mausoleum'],
 ['武汉','Wuhan',114.305,30.593,'长江存储|武汉大学','Yellow Crane Tower'],
 ['西安','Xi’an',108.94,34.34,'西安交通大学|西北工业大学','Giant Wild Goose Pagoda'],
 ['广州','Guangzhou',113.26,23.13,'小鹏|广汽','Canton Tower'],
 ['成都','Chengdu',104.07,30.57,'电子科技大学|成都高新区','Anshun Bridge'],
 ['重庆','Chongqing',106.55,29.56,'长安汽车|赛力斯','Hongya Cave'],
 ['合肥','Hefei',117.23,31.82,'科大讯飞|中国科学技术大学','Lord Bao Park'],
 ['香港','Hong Kong',114.17,22.32,'香港科技大学|香港中文大学','Victoria Harbour'],
 ['新竹','Hsinchu',120.97,24.81,'台积电|联发科|TSMC','Hsinchu'],
 ['东京','Tokyo',139.69,35.69,'索尼|软银|东京大学','Tokyo Tower'],
 ['首尔','Seoul',126.98,37.57,'LG电子|首尔大学','N Seoul Tower'],
 ['新加坡','Singapore',103.82,1.35,'Grab|新加坡国立大学','Marina Bay Sands'],
 ['班加罗尔','Bengaluru',77.59,12.97,'Infosys|印度科学研究院','Bangalore Palace'],
 ['迪拜','Dubai',55.27,25.2,'迪拜未来基金会','Burj Khalifa'],
 ['慕尼黑','Munich',11.58,48.14,'宝马|西门子','Marienplatz'],
 ['伦敦','London',-.128,51.51,'DeepMind|帝国理工','Tower Bridge'],
 ['巴黎','Paris',2.35,48.86,'Mistral|Hugging Face','Eiffel Tower'],
 ['阿姆斯特丹','Amsterdam',4.9,52.37,'阿姆斯特丹大学|Adyen','Rijksmuseum'],
 ['旧金山','San Francisco',-122.42,37.77,'OpenAI|Anthropic|ChatGPT|Claude','Golden Gate Bridge'],
 ['山景城','Mountain View',-122.08,37.39,'谷歌|Google|Gemini','Googleplex'],
 ['圣克拉拉','Santa Clara',-121.96,37.35,'英伟达|NVIDIA|AMD|英特尔','Santa Clara, California'],
 ['雷德蒙德','Redmond',-122.12,47.67,'微软|Microsoft','Microsoft Redmond campus'],
 ['西雅图','Seattle',-122.33,47.61,'亚马逊|Amazon','Space Needle'],
 ['纽约','New York',-74,40.71,'纽约大学|IBM Research','Statue of Liberty'],
 ['波士顿','Boston',-71.06,42.36,'波士顿大学|Boston Dynamics','Boston'],
 ['多伦多','Toronto',-79.38,43.65,'多伦多大学|Vector Institute','CN Tower'],
 ['圣保罗','São Paulo',-46.63,-23.55,'圣保罗大学|Nubank','Paulista Avenue'],
 ['悉尼','Sydney',151.21,-33.87,'Canva|悉尼大学','Sydney Opera House'],
 ['开普敦','Cape Town',18.42,-33.92,'开普敦大学','Table Mountain'],
 ['内罗毕','Nairobi',36.82,-1.29,'Safaricom|内罗毕大学','Nairobi'],
 ['霍桑','Hawthorne',-118.35,33.92,'SpaceX|猎鹰火箭','Hawthorne, California'],
 ['休斯敦','Houston',-95.37,29.76,'约翰逊航天中心|NASA','Space Center Houston'],
 ['宁德','Ningde',119.55,26.67,'宁德时代|CATL','Ningde'],
 ['沃尔夫斯堡','Wolfsburg',10.79,52.42,'大众汽车|Volkswagen','Autostadt']
].map(([name,english,lon,lat,org,landmark])=>({name,english,lon,lat,org,landmark}))

export const industries={
 '人工智能':'北京 上海 杭州 深圳 旧金山 巴黎 伦敦 山景城 多伦多 班加罗尔 合肥',
 '半导体':'上海 深圳 新竹 圣克拉拉 武汉 西安',
 '机器人':'杭州 深圳 东京 波士顿 慕尼黑',
 '航空航天':'休斯敦 霍桑 北京 上海',
 '互联网':'杭州 北京 深圳 雷德蒙德 西雅图 山景城 圣保罗 悉尼 内罗毕 新加坡',
 '汽车科技':'广州 深圳 慕尼黑 重庆 沃尔夫斯堡 上海',
 '科研教育':'南京 西安 武汉 合肥 香港 纽约 东京 伦敦 开普敦 多伦多 成都 新加坡',
 '能源科技':'宁德 深圳 上海 合肥'
}

export async function findPlaces(text){
 const local=cities.filter(city=>[city.name,city.english,city.org,city.landmark].join(' ').toLowerCase().includes(text.toLowerCase()))
 if(local.length)return local
 const result=await fetch('https://geocoding-api.open-meteo.com/v1/search?count=10&language=zh&name='+encodeURIComponent(text),{signal:AbortSignal.timeout(8000)})
 if(!result.ok)throw Error('城市搜索暂不可用')
 const {results=[]}=await result.json()
 return results.map(place=>({name:place.name,english:[place.country,place.admin1].filter(Boolean).join(' · '),lon:place.longitude,lat:place.latitude}))
}

export async function landmarkFor(place){
 const city=cities.find(c=>(place.name===c.name||place.name===c.name+'市')&&Math.abs(c.lat-place.lat)<1&&Math.abs(c.lon-place.lon)<1)
  ||cities.find(c=>Math.hypot(c.lat-place.lat,c.lon-place.lon)<.28)
 const terms=city?[['en',city.landmark],['en',city.english]]:[[/[\u4e00-\u9fff]/.test(place.name)?'zh':'en',place.name]]
 for(const [lang,term] of terms){
  try{
   const response=await fetch('https://'+lang+'.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(term),{signal:AbortSignal.timeout(5000)})
   if(!response.ok)continue
   const data=await response.json()
   if(data.type==='disambiguation'||!/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(data.thumbnail?.source))continue
   if(!city&&(!data.coordinates||Math.abs(data.coordinates.lat-place.lat)>1||Math.abs(data.coordinates.lon-place.lon)>1))continue
   const file=decodeURIComponent(new URL(data.thumbnail.source).pathname.split('/').at(-2))
   if(!/\.(jpg|jpeg|png|webp)$/i.test(file))continue
   return {image:data.thumbnail.source,credit:'https://'+lang+'.wikipedia.org/wiki/File:'+encodeURIComponent(file),title:data.title}
  }catch{}
 }
 return null
}
