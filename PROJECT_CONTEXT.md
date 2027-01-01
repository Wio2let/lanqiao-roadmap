# 蓝桥计划 V2.0 开发交接

新会话先读本文件，再按任务查相关模块。中文回复、注释和文档。面向零基础研究生的 120 天 Python 蓝桥杯自学网站。避免把未学过的语法塞进入门题。保留原课、题号、数据迁移和现有用户修改。

## 入口和架构

- GitHub 仓库 Wio2let/lanqiao-roadmap，线上 https://wio2let.github.io/lanqiao-roadmap/ 。当前目录即 Git 根目录。父目录的培训资料和视频不要发布。
- 纯 HTML/CSS/原生 JavaScript，无构建工具。index.html 顺序加载普通脚本，共享全局变量。app.js 提供 main、modal、$、icon 等。pages/router.js 最后执行，管理哈希、滚动恢复、弹窗和整组关闭。
- 样式按 index.html 引用顺序叠加。style.css、pages/v2.css 为基础，pages/*.css 和 syntax.css 分页，study-theme.css、glass.css 管理整体外观。components/glass.js 管浮层、偏好与拖动，optics.js 管折射。背景 assets/alpine-new.webp，修改时同步 index.html 预加载和 pages/glass.css 的 .horizon。
- #home 和 #road 在 pages/home.js。六阶段为启蒙、基础、算法入门、核心算法、竞赛进阶、冲刺。#day-N 在 pages/lesson.js。components/lesson-content.js、lesson-template.js、day-tasks.js 管示例、解释、四问、反馈和下一课。
- data/curriculum.js 将原课 lessons/1…5.js、data.js、answers.js 与 data/ 下 intro、core、advanced、extension、terms 组合为 course。正 src 为旧日号，负值为新增课。改内容后以 uv run --no-project tests/examples.py --build 重建 observed.js。调整课序后运行 node tests/mapping.cjs。
- #knowledge、#concept-N 在 pages/knowledge.js。#syntax、#syntax-章-节 在 syntax.js 和 syntax-1.js、syntax-2.js。#book、#legacy-N 保留早期手册和课堂。
- #lab-N 实验室由 pages/lab.js、engines/python-runtime.js、python-worker.js、engines/trace.js、visualizers/frames.js 组成。本地 runtime/pyodide/ 优先加载，CDN 备用。按真实 Python 事件回放、断点停靠、变量和调用栈可视化。
- #bank 在 bank.js，problems.js、fills.js、pages/practice.js 提供编程、填空、课堂自测、洛谷外链。#problem-题号-日号 在 judge.js，题号从 1 开始。按当课 primary 和 alt 跳题，末题返回本课。浏览器评测有超时，测试数据公开。#contest、#exam-N 在 pages/contest.js，官方真题外链和站内计时训练分开。
- #review、#report 在 pages/report.js。storage/progress.js 管 state、record、save、validateProgress。localStorage 的 lq-plan-v2 是主记录，lq-plan-v2-backup 是副本，另保留旧 v1 和导入前记录。支持 JSON 导入导出，同浏览器同站点保存。新增字段同时更新校验和恢复逻辑。阅读、示例、四项测验、独立题、变式全部达标才完成一天。看题解后通过也计入。

## 成就和陪伴功能

- #achievements 在 pages/achievements.js，pages/growth.css。根据现有通过记录计算 XP、等级、八枚像素徽章和成就分支图（pages/advancements.css）。技能树直接读取 course 的 pre 和 follow。热力图使用本地日期和 state.calendar，旧数据从可用 history 回填。一次提交关联的多个能力标记不重复计活动。旧记录无时间戳的部分只计经验。
- components/companion.js 管理天气选择与偏好。assets/winter-turtle.webp 为按用户提供的冬装海龟玩偶图制作的正反面伙伴图。设置中可关闭或预览天气，选城市后通过 Open-Meteo 获取天气。城市、特效及宠物偏好与学习存档分开。tests/growth.cjs 检查联动。成就和热力图使用浏览器学习记录，跨设备用报告页的 JSON 导出和导入。

- #news 在 pages/news.js 和 pages/news.css。新闻页可见时每五分钟检查中文 RSS2JSON、Google AI、Hugging Face、Hacker News 首页与两个快照。中文话题按近 48 小时报道媒体数排名，论文与社区按各自票数或得分排名。每日简报滚动选取近 24 小时原文摘录。收藏与订阅存在当前浏览器的 lq-news-stars 和 lq-news-interests。运行 node tests/news.cjs 检查各视图和缓存。
- 在仓库根目录运行 uv run --no-project python scripts/news.py 更新 data/news.json。首次发布 .github/workflows/news.yml 需要有工作流写权限，工作流需要 contents: write，按 UTC 每小时第 17、47 分钟向独立 news-snapshot 分支写入有变化的快照。首次运行后在来源详情验证定时快照状态。发布前、调度失败或无法访问 GitHub 时使用站内快照、实时订阅与本地缓存。

## 本地验证和发布

- 星迹出行 V3.4 使用 pages/journey.js、journey-engine.js、journey-data.js、itinerary-map.js 和 journey.css。地图直接取点，起终点固定，最多 10 个途经点。地铁有序站点由 scripts/metro.py 从 OSM 关系生成。按需开启 OSRM 驾车查询才发送选点坐标。里程、耗时与总费用均为规划估算。运行 node tests/journey.cjs 和 node tests/metro.cjs。
- data/train-quotes.json 为携程公开站对页面的带日期展示价。news.yml 调用 scripts/trains.py 轮询一组，历史在 news-snapshot 分支，每个方向最多留 30 个日期。data/airports.json 为 OurAirports 2026-12-31 定期服务的大中型机场快照，航班时刻与促销样本附来源，无法判断实时班期或余票。更改出行相关脚本时核对 atlas.js、place-search.js、atlas-view.js 和 journey-data.js 的模块版本。

- 地图搜索在 pages/place-search.js，保留企业与城市名录，按用户提交查询 Photon、维基百科地理条目及 Open-Meteo。pages/metro.js 按需加载站点，开启二维地铁图层时才解压轨道几何。数据来自 2026-12-30 的 OpenStreetMap route=subway 关系，ODbL 1.0，原始 Overpass 查询与生成步骤见 scripts/metro.py。更新时一起替换 data/metro-stations.gz、data/metro-tracks.gz，更新 metro.js 的快照版本和页面署名日期。node tests/metro.cjs 检查中外站点、开关和菜单布局。

- 访客中心入口 #visitors，pages/visitors.js 复用星迹地球。components/visits.js 的 visitService 为空时关闭采集。客户端在同意后统计可见时长，每次设备定位授权只作用于当前页面。服务端为 analytics/worker.mjs，D1 绑定 DB，schema.sql 建表。读取须通过 OWNER_DIGEST 验证，正式密钥和部署用摘要文件存放在仓库外，禁止发布。登录不持久化，五分钟无操作锁定。快照、访客记录和密钥不得写入 Git 或测试日志。使用 Playwright Core 和 Miniflare 运行 node tests/visitors.cjs，测试使用独立临时数据库及模拟定位。

- 企业检索扩展在 pages/companies.js、company-profiles.js、catalog.js。data/companies.json 来自 scripts/companies.py，关联 ROR 2.17 的 parent 关系、别名及维基数据公司条目。子公司、办公室、品牌地点与法律分公司分别标记，未核实独立坐标时共用城市点。改动后运行 node tests/companies.cjs 和 tests/atlas-v2.cjs。catalog.js 的版本参数须在 atlas.js 与 explore.js 同步。
- scripts/company_news.py 在 news.yml 中随原工作流轮换企业关键词组，每次查询一组，保留标题、时间、媒体及 Google 新闻链接。data/company-news.json 为初始快照，news-snapshot 分支用于更新。企业详情合并站内资讯并按名称或产品过滤。

- 星迹 V2.2 由 pages/atlas-view.js 连接正射地球与 Leaflet，缩放保持指针锚点，双击进入二维，缩小返回。pages/catalog.js、explore.js 管理名录和专题。云层为 three.js 示例 earth_clouds_1024.png 的动画示意，行政边界来自 Natural Earth 110m。运行 node tests/atlas-v2.cjs 与 node tests/atlas.cjs 做位置、交互和旧备份回归。修改模块时同步更新引入它的版本参数。
- 名录快照由 uv run --no-project python scripts/atlas.py 原始文件目录 生成，输入来源见脚本。ROR 2.17、深交所、GeoNames、Wikidata 的标识用于追溯。公司与高校按来源记录统计，独立坐标仅展示通过城市距离校验的总部候选，行业按名称匹配。热力图使用站内可见标题样本，时间轴排除未知年份。足迹仍使用原 IndexedDB，记录可选 album、travel、visit、track 字段，ZIP 支持合并旧存档。

- 星迹地图 #atlas 由 pages/router.js 按需载入 pages/atlas.js。earth.js 使用正射投影与昼夜混合，纹理来自 three-globe 2.45.0 的 example/img/earth-blue-marble.jpg 和 earth-night.jpg。places.js 管理城市、行业、Open-Meteo 检索及维基图片。journal.js 在浏览器 IndexedDB 的 lq-atlas 中存放足迹和本地照片，ZIP 合并导入按 ID 去重。runtime/atlas 内附 Leaflet 1.9.4、exifr 7.1.3、fflate 0.8.2 及对应许可。测试用 node tests/atlas.cjs。
- components/picker.js 与 pages/controls.css 为单选框提供顶层玻璃菜单。AI 人物动态经 FxEmbed 和 Bluesky 提取，Tibo 的备用来源为 SitaScy/codex-reset-signal-monitor 公开快照。社交来源会延迟或缺失，靠原帖链接、账号校验和缓存回退。新闻工作流也在 main 的脚本或工作流变动时触发。

宠物动作在 components/turtle.js 和 pages/turtle.css。assets/turtle-steps.webp 是基于用户玩偶图的 4×4 动作帧，逐帧按位移和时间播放，默认显示和走动，右键或设置面板切换固定位置。pages/frost.css 与 components/glass.js 控制降低透明度的滑块。视口四边自由走动，走动独立于网页减弱动效设置，全程不透明，支持二维拖动、眨眼、挥手、随机鼓励气泡。编程或填空评测通过时按 lq-progress 的 key 与 pass 在结果区显示庆祝。tests/turtle.cjs 检查动作、边界、庆祝和减少动效。

1. 先 git status -sb。运行 uv run --no-project python -m http.server 8376 --bind 127.0.0.1 预览。
2. node tests/audit.cjs、node tests/course.cjs、node tests/demo.cjs、uv run --no-project tests/examples.py 验证数据。
3. 浏览器测试用 Edge 和 playwright-core，本机 PowerShell 可设 $env:NODE_PATH=Join-Path $env:TEMP 'lq-web-check/node_modules'。运行 node tests/glass.cjs http://127.0.0.1:8376/ ，同样运行 v2-browser.cjs、day-flow.cjs、day-four.cjs。使用隔离测试浏览器。
4. 更新 index.html 内改动资源的版本参数以避开缓存。git diff --check，按文件暂存、提交。用户要求发布时 git push origin main。GitHub Pages 由 main 根目录自动部署。用 gh run list --workflow pages-build-deployment 查看完整 headSha，gh run watch 运行编号 --exit-status，成功后用线上根地址复测。
5. docs/ 有审查、映射、验收和液态玻璃设计。功能或部署方式变化时同步更新本文件，避免新会话重读全部历史。
