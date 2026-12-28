"""从中文公开 RSS 收集 AI 新闻标题、短导读和原文链接。"""
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from html import unescape
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import urlopen
import json
import re

feeds = {'IT之家':'https://www.ithome.com/rss/', '爱范儿':'https://www.ifanr.com/feed', '36氪':'https://www.36kr.com/feed'}
pattern = re.compile(r'(?<![A-Za-z])AI(?![a-z])|人工智能|大模型|智能体|具身智能|算力|机器学习|机器人|英伟达|量子位|深度学习|多模态|生成式|智谱|豆包|DeepSeek|Gemini|Claude|OpenAI|GPT|Anthropic|Kimi|Qwen|千问|Grok|大语言模型|LLM|ChatGLM|通义|元宝|MiniMax',re.I)
def extract(block, name):
    field = re.search(r'<'+name+r'[^>]*>(.*?)</'+name+'>',block,re.S)
    if not field:
        return ''
    value = unescape(field[1].replace('<![CDATA[','').replace(']]>',''))
    return ' '.join(re.sub('<[^>]*>', ' ', value).split())

def items(name, feed):
    raw = urlopen(feed,timeout=18).read(5_000_000).decode('utf-8','replace')
    for block in re.findall(r'<item\b[^>]*>(.*?)</item>', raw, re.S):
        title = extract(block,'title')
        link = extract(block,'link').split('?')[0].replace('http://','https://')
        host = urlsplit(link).hostname or ''
        if not pattern.search(title) or host.removeprefix('www.') != urlsplit(feed).hostname.removeprefix('www.'):
            continue
        date = extract(block,'pubDate')
        try:
            timestamp = datetime.fromisoformat(date) if date[:4].isdigit() else parsedate_to_datetime(date)
        except ValueError:
            continue
        summary = re.split(r'#欢迎关注|本文来自|更多精彩|欢迎关注|本文为|本文由',extract(block,'description'))[0].strip()
        summary = re.sub(r'^IT之家\s*\d+\s*月\s*\d+\s*日消息[，, ]*','',summary)
        if len(summary)<12 or summary==title:
            continue
        yield dict(source=name,title=title[:160],url=link,date=timestamp.astimezone(timezone.utc).isoformat(),
                   summary=summary[:85]+('…' if len(summary)>85 else ''))

target = Path('data/news.json')
previous = json.loads(target.read_text('utf8')) if target.exists() else []
result = {item['url']:item for item in previous}
for name, feed in feeds.items():
    try:
        batch = list(items(name,feed))
        print(name,len(batch))
        result.update({item['url']:item for item in batch})
    except Exception as error:
        print(name,str(error))
if not result:
    raise SystemExit('无可用来源')
ordered = sorted(result.values(),key=lambda x:x['date'],reverse=True)
articles = [item for name in feeds for item in [a for a in ordered if a['source']==name][:20]]
target.write_text(json.dumps(articles,ensure_ascii=False,indent=1)+'\n',encoding='utf8')
