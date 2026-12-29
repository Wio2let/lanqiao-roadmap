// 人工核对的品牌、产品和办公城市。地点类型依公开来源保留，城市坐标仅供区域定位。
const xuhui='https://www.shanghai.gov.cn/nw15343/20261218/8aa53a4f96a74b0fba69247b29641380.html'
const hoyo='https://www.hoyoverse.com/en-us/about-us'
const seed='https://seed.bytedance.com/en/blog/seed-alignment-preparedness-team-looking-for-global-talents'
const games='游戏与互动娱乐'
const web='互联网'

// 新增公司使用固定键，现有名录沿用原始机构编号，兼容旧心愿和打卡记录。
export const additions=[
 ['mihoyo','1796236','米哈游','上海米哈游网络科技股份有限公司','www.mihoyo.com',2011,'https://www.mihoyo.com/'],
 ['bilibili','1796236','哔哩哔哩','Bilibili','www.bilibili.com',2009,'https://www.bilibili.com/blackboard/aboutUs.html'],
 ['pdd','1796236','拼多多','上海寻梦信息技术有限公司','www.pinduoduo.com',0,'https://fw.scjgj.sh.gov.cn/shaic/consult%21viewDetail.action?cid=2c984b5f9f1cf154019f1ddbe43c0002'],
 ['lilith','1796236','莉莉丝游戏','Lilith Games','www.lilith.com',0,'https://www.shanghai.gov.cn/nw15343/20261221/fbd8dee4e6044f96a08d110ded7be102.html'],
 ['hypergryph','1796236','鹰角网络','Hypergryph','www.hypergryph.com',0,'https://www.xuhui.gov.cn/xwzx_bmlf/20251216/567183.html'],
 ['papergames','1796236','叠纸游戏','上海叠纸科技有限公司','www.papegames.com',0,'https://www.papegames.com/contactUs'],
 ['kuro','1809858','库洛游戏','广州库洛科技有限公司','www.kurogames.com',0,'https://www.nppa.gov.cn/bsfw/jggs/cxjg/202310/t20231026_776513.html'],
 ['trip','1796236','携程集团','Trip.com Group','www.ctrip.com',0,'https://www.shanghai.gov.cn/nw31406/20251231/74be2b1a93e34c95b9fad629ad8fa749.html'],
 ['zhihu','1816670','知乎','北京智者天下科技有限公司','www.zhihu.com',0,'https://www.cppcc.gov.cn/zxww/2025/07/28/ARTI1753670455370323.shtml'],
 ['xd','1796236','心动公司','XD Inc.','www.xd.com',0,'https://www.wikidata.org/wiki/Q55332320'],
 ['eleme','1796236','饿了么','Ele.me','www.ele.me',0,'https://www.wikidata.org/wiki/Q24838019'],
 ['douban','1816670','豆瓣','Douban','www.douban.com',0,'https://www.wikidata.org/wiki/Q5299559'],
 ['youku','1816670','优酷','Youku','www.youku.com',0,'https://www.wikidata.org/wiki/Q151135'],
 ['qihoo','1816670','奇虎360','Qihoo 360','www.360.cn',0,'https://www.wikidata.org/wiki/Q7267707']
]
export const profiles={
 mihoyo:['米哈游','miHoYo|米哈遊|HoYoverse|米哈游网络|原神|Genshin Impact|崩坏3|崩坏：星穹铁道|星穹铁道|崩铁|绝区零|未定事件簿|星布谷地','上海游戏研发企业，围绕原创世界观制作跨平台游戏，技术方向包括卡通渲染、云游戏与人工智能。旗下作品由不同主体在各地发行。',games],
 bilibili:['哔哩哔哩','B站|哔站|Bilibili|哔哩哔哩弹幕网','视频社区，业务包括创作者内容、直播、动画与游戏。',web],
 pdd:['拼多多','Pinduoduo|拼多多商城|上海寻梦','电商平台，这里标注的是境内平台运营主体所在城市。',web],
 lilith:['莉莉丝游戏','Lilith Games|万国觉醒|剑与远征|众神派对','研发并发行策略和角色扮演游戏，面向多个海外市场。',games],
 hypergryph:['鹰角网络','Hypergryph|明日方舟|终末地|来自星尘','游戏研发与发行团队，围绕明日方舟系列开展多平台内容开发。',games],
 papergames:['叠纸游戏','Papergames|Infold Games|恋与深空|无限暖暖|闪耀暖暖|恋与制作人','专注于换装、恋爱互动与跨平台游戏开发。',games],
 kuro:['库洛游戏','Kuro Games|库洛科技|鸣潮|战双帕弥什','以动作游戏和开放世界游戏研发、运营为主。',games],
 trip:['携程集团','携程|Ctrip|Trip.com|去哪儿|Skyscanner','在线旅行服务，覆盖住宿、交通票务和旅游预订。',web],
 zhihu:['知乎','Zhihu|智者天下|知乎直答','中文问答与内容社区，提供知识分享、搜索和付费内容。',web],
 xd:['心动公司','心动网络|TapTap|心动小镇','游戏研发、发行和游戏社区平台。',games],
 eleme:['饿了么','Ele.me|饿了么外卖','本地生活服务和即时配送。',web],
 douban:['豆瓣','Douban|豆瓣电影|豆瓣读书','围绕影视、书籍和音乐的兴趣社区。',web],
 youku:['优酷','Youku|优酷视频','在线视频与影视内容平台。',web],
 qihoo:['奇虎360','Qihoo|360安全卫士|360浏览器|三六零','互联网安全软件、浏览器和搜索服务。','软件'],
 '04m8av638':['字节跳动','ByteDance|抖音|TikTok|今日头条|飞书|豆包|剪映|CapCut|火山引擎','提供内容推荐、短视频、协作软件及人工智能服务。',web],
 '02apw2076':['小红书','小红书|Xiaohongshu|REDnote|行吟信息科技','以图文笔记和短视频为核心的生活方式社区。',web],
 '00hhjss72':['腾讯','Tencent|微信|WeChat|腾讯游戏|腾讯云|腾讯混元|腾讯元宝|王者荣耀','业务涵盖社交通信、游戏、数字内容、支付和企业云服务。',web],
 '00fp6fj05':['网易','NetEase|网易游戏|网易云音乐|有道|梦幻西游|第五人格|逆水寒','涵盖游戏、音乐、教育科技和互联网内容服务。',web],
 '00k642b80':['阿里巴巴','Alibaba|阿里云|淘宝|天猫|通义千问|Qwen|阿里国际','覆盖电子商务、云计算和数字技术服务。',web],
 '03vs3wt56':['百度','Baidu|百度搜索|百度网盘|文心一言|萝卜快跑','主要业务包括搜索、人工智能、云服务和自动驾驶。',web],
 '0258as409':['快手','Kuaishou|Kwai|可灵AI|Kling AI','短视频、直播电商和视频生成技术。',web],
 '01dkjkq64':['京东','京东集团|JD.com|京东物流|京东商城','以零售、物流和供应链技术为核心。',web],
 '02ksqcf75':['滴滴出行','滴滴|DiDi Chuxing|小桔科技','提供网约车、共享出行与交通技术服务。',web],
 '0272kpg92':['美团','Meituan|美团外卖|大众点评|美团闪购','提供本地生活、即时配送、到店和旅行服务。',web],
 '029f7bn57':['小米','Xiaomi|小米集团|Redmi|小米汽车|澎湃OS','智能手机、消费电子、物联网与智能电动汽车。','硬件'],
 '00cmhce21':['华为','Huawei|华为云|HarmonyOS|鸿蒙|昇腾','信息通信基础设施、智能终端、云计算和数字能源。','通信'],
 '04fmkfb67':['大疆','DJI|大疆创新|Osmo|Mavic','民用无人机、航拍系统及手持影像设备。','机器人'],
 '00g5w7n47':['蚂蚁集团','Ant Group|支付宝|Alipay','数字支付与金融科技服务。','金融科技'],
 '03jdj4y14':['英伟达','Nvidia|GeForce|CUDA|Blackwell','图形处理器、加速计算和人工智能基础设施。','半导体'],
 '00d0nc645':['微软','Microsoft|Windows|Azure|Xbox|Copilot','操作系统、生产力软件、云计算和游戏。','软件'],
 '00njsd438':['谷歌','Google|Android|Gemini|Google Cloud|YouTube','搜索、广告、移动平台、云计算和人工智能。',web],
 '059hsda18':['苹果公司','Apple|iPhone|MacBook|iPad|苹果公司','消费电子、操作系统及数字服务。','硬件'],
 '05wx9n238':['OpenAI','ChatGPT|Codex|OpenAI','开发通用人工智能模型、应用和开发者平台。','人工智能'],
 '056y0v115':['Anthropic','Claude|Claude Code|Anthropic','人工智能模型研究与应用开发。','人工智能'],
 '05wa54d95':['深度求索','DeepSeek|深度求索','研究大语言模型、推理与开源模型技术。','人工智能'],
 '01zbnvs85':['Meta','Facebook|Instagram|WhatsApp|脸书|Meta Platforms','社交平台、通信应用及扩展现实设备。',web],
 '04mv4n011':['亚马逊','Amazon|AWS|Kindle','电子商务、物流、云计算和数字内容服务。',web],
 '0197qw696':['奈飞','Netflix|网飞','在线影视流媒体和原创内容制作。',web],
 '00pscny09':['任天堂','Nintendo|Nintendo Switch|任天堂','家用游戏机、游戏软件和娱乐内容。',games],
 '01s40r185':['育碧','Ubisoft|刺客信条|彩虹六号','游戏研发、发行与跨地区工作室协作。',games],
 'wd:Q1060165':['拳头游戏','Riot Games|英雄联盟|无畏契约|Valorant','多人竞技游戏开发和电子竞技运营。',games],
 '05v15sz79':['58同城','58.com|五八同城','本地分类信息和生活服务。',web]
}
export const offices={
 mihoyo:[
  ['1809858','广州米哈游苍刚科技有限公司','全资子公司','https://ep.ycwb.com/epaper/xkb/html/2026-07/21/content_1506_759814.htm'],
  ['1796236','上海米哈游无定谷科技有限公司','研发企业','https://www.xuhui.gov.cn/xwzx_bmlf/20250717/560406.html'],
  ...['1880252','6077243','5368361','1850147','1835848'].map(code=>[code,'HoYoverse','海外发行品牌办公室',hoyo])
 ],
 '04m8av638':[['1796236','字节跳动 Seed','研发团队',seed],['5392171','字节跳动 Seed','研发团队',seed]],
 '00hhjss72':[
  ['1795565','腾讯云计算（北京）有限责任公司深圳市分公司','腾讯云分公司','https://szfb.sz.gov.cn/gkmlpt/content/12/12310/post_12310377.html'],
  ['1809858','腾讯广州总部','区域总部','https://www.haizhu.gov.cn/hzdt/bmyw/pzgwh/content/mpost_10450553.html'],
  ['1816670','腾讯北京总部','区域总部','https://www.bjmtg.gov.cn/bjmtg/c102695/202603/e3ed36907d234e88bf06192e61cff8a1.shtml'],
  ['1796236','腾讯上海','区域总部',xuhui],
  ['1819729','腾讯香港','办公室','https://static.www.tencent.com/uploads/2026/04/09/62d786fcf3d3c8cb7e54791ee95439ac.pdf#page=282']
 ],
 '00k642b80':[['1815456','阿里巴巴（中国）网络技术有限公司常州分公司','分公司 · 历史公示','https://zg.changzhou.gov.cn/html/czzg/2019/CIBLKPQE_0519/46600.html']],
 '00fp6fj05':[['1796236','网易上海','区域总部',xuhui],['1808926','网易杭州','关联地点','https://www.wikidata.org/wiki/Q196259'],['1809858','网易广州','办公园区','https://ghzyj.gz.gov.cn/ywpd/cxgh/ghxkgsgb/phgbnew/gbt/content/mpost_7597356.html']],
 '03vs3wt56':[['1796236','北京百度网讯科技有限公司上海分公司','分公司 · 历史公示','https://www.jiading.gov.cn/Upload/main/InfoPublicity/PublicInformation/File/202109261046581400.pdf#page=11']],
 '01s40r185':[['1796236','育碧上海','工作室',xuhui]],
 '05wx9n238':[['2964574','OpenAI Ireland Ltd','关联企业','https://openai.com/policies/model-withdrawal-form.pdf']],
 papergames:[['1886760','叠纸游戏','名录关联地','https://www.wikidata.org/wiki/Q55707866']]
}
