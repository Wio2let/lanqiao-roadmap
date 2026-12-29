"""从 Google 新闻 RSS 收集企业报道标题。保留来源、日期和跳转链接。"""
from datetime import datetime, timezone, timedelta
from email.utils import parsedate_to_datetime
from pathlib import Path
from urllib.parse import quote
from urllib.request import urlopen
import json
import sys
from urllib.error import HTTPError
import xml.etree.ElementTree as ET

groups = [
    '米哈游',
    '鹰角网络 莉莉丝游戏 库洛游戏 叠纸游戏 心动公司',
    '哔哩哔哩 小红书 字节跳动 快手 知乎',
    '腾讯 网易 百度 美团 携程 滴滴出行',
    '阿里巴巴 拼多多 京东 蚂蚁集团',
    '谷歌 微软 英伟达 华为 苹果公司',
    '任天堂 育碧 暴雪娱乐 拳头游戏',
    'OpenAI Anthropic DeepSeek 月之暗面 智谱',
]
now = datetime.now(timezone.utc)
target = Path('data/company-news.json')
old = json.loads(target.read_text('utf8')) if target.exists() else []
stories = {item['url']:item for item in old}
# 每轮处理一组，配合半小时工作流轮换；单次失败继续沿用旧条目。
index = (now.hour*2 + now.minute//30) % len(groups)
for group in [groups[int(sys.argv[1]) if len(sys.argv)>1 else index]]:
    query = ' OR '.join(group.split())
    endpoint = 'https://news.google.com/rss/search?q='+quote(query)+'&hl=zh-CN&gl=CN&ceid=CN:zh-Hans'
    try:
        with urlopen(endpoint, timeout=10) as response:
            channel = ET.fromstring(response.read(3_000_000))
    except HTTPError as error:
        print(group, error.code)
        break
    except Exception as error:
        print(group, error)
        continue
    for item in channel.iter('item'):
        source = (item.findtext('source') or '').strip()
        title = (item.findtext('title') or '').removesuffix(' - '+source).strip()
        link = item.findtext('link') or ''
        if not source or not title or not link.startswith('https://news.google.com/rss/articles/'):
            continue
        try:
            date = parsedate_to_datetime(item.findtext('pubDate')).astimezone(timezone.utc)
        except (ValueError, TypeError, OverflowError):
            continue
        if now-timedelta(days=180) <= date <= now:
            stories[link] = dict(source=source, title=title, url=link, date=date.isoformat())

# 每个关键词单独保留近期条目，避免单一大公司占满列表。
latest = sorted(stories.values(),key=lambda story:story['date'], reverse=True)
selected = {}
for term in ' '.join(groups).split():
    matches = [item for item in latest if term.lower() in item['title'].lower()]
    for item in matches[:10]:
        selected[item['url']] = item
print('公司新闻', len(selected))
if selected:
    temp = target.with_suffix('.tmp')
    temp.write_text(json.dumps(list(selected.values()), ensure_ascii=False, indent=1)+'\n', encoding='utf8')
    temp.replace(target)
