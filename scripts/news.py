"""生成可独立部署的新闻快照，单源失败时保留该源上一次结果。"""
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from html import unescape
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
import json
import re
import xml.etree.ElementTree as ET

people = {'Tibo': ('1953337039510003712', 'thsottiaux'), 'Andrej Karpathy': ('33836629', 'karpathy')}
feeds = {
    **{name: f'https://api.fxtwitter.com/2/profile/id:{uid}/statuses?count=100&with_replies=1'
       for name, (uid, _) in people.items()},
    'Simon Willison': 'https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed?actor=simonwillison.net&limit=30',
    'IT之家': 'https://www.ithome.com/rss/',
    '爱范儿': 'https://www.ifanr.com/feed',
    '36氪': 'https://www.36kr.com/feed',
    '量子位': 'https://www.qbitai.com/feed',
    'OpenAI': 'https://openai.com/news/rss.xml',
    'Google AI': 'https://blog.google/technology/ai/rss/',
    'Hugging Face': 'https://huggingface.co/api/daily_papers?limit=20',
    'Hacker News': 'https://hn.algolia.com/api/v1/search?tags=front_page&hitsPerPage=50',
}
pattern = re.compile(r'(?<![a-z])AI(?![a-z])|人工智能|大模型|智能体|具身智能|算力|机器学习|机器人|英伟达|深度学习|多模态|生成式|智谱|豆包|DeepSeek|Gemini|Claude|OpenAI|GPT|Anthropic|Kimi|Qwen|千问|Grok|大语言模型|LLM|通义|MiniMax|Codex', re.I)


def clean(text):
    return ' '.join(re.sub('<[^>]*>', ' ', unescape(text or '')).split())


def community(name, payload):
    batch = []
    if name == 'Hugging Face':
        for entry in payload:
            paper = entry['paper']
            batch.append(dict(source=name, title=paper['title'], date=paper['publishedAt'],
                              summary=clean(paper.get('summary'))[:160], votes=paper.get('upvotes'),
                              url='https://huggingface.co/papers/' + paper['id']))
    else:
        for entry in payload['hits']:
            title = entry.get('title') or ''
            if pattern.search(title) or re.search(r'Codex|machine learning|neural network|Copilot|Mistral|Hugging Face', title, re.I):
                batch.append(dict(source=name, title=title, date=entry['created_at'], summary='',
                                  votes=entry.get('points'), comments=entry.get('num_comments'),
                                  url='https://news.ycombinator.com/item?id=' + entry['objectID']))
    print(name, len(batch))
    return batch


def social(name, payload):
    batch = []
    if name in people:
        uid, handle = people[name]
        if payload.get('code') != 200 or payload.get('stale'):
            return []
        for post in payload['results']:
            author = post.get('author') or {}
            if str(author.get('id')) != uid or author.get('screen_name', '').lower() != handle or post.get('reposted_by'):
                continue
            if not post.get('text') or not str(post.get('id', '')).isdigit():
                continue
            batch.append(dict(source=name, title=clean(post['text'])[:260], summary='',
                              date=datetime.fromtimestamp(post['created_timestamp'], timezone.utc).isoformat(),
                              url=f"https://x.com/{handle}/status/{post['id']}"))
    else:
        for entry in payload['feed']:
            post = entry['post']
            if entry.get('reason') or post['author']['handle'] != 'simonwillison.net' or not post['record'].get('text'):
                continue
            batch.append(dict(source=name, title=clean(post['record']['text'])[:260], summary='',
                              date=post['record']['createdAt'],
                              url='https://bsky.app/profile/simonwillison.net/post/' + post['uri'].split('/')[-1]))
    print(name, len(batch))
    return batch


def collect(name):
    feed = feeds[name]
    request = Request(feed, headers={'User-Agent': 'LanqiaoNewsReader/1.0'})
    try:
        with urlopen(request, timeout=15) as response:
            raw = response.read(8_000_000)
            if name in people or name == 'Simon Willison':
                return social(name, json.loads(raw))
            if name in ('Hugging Face', 'Hacker News'):
                return community(name, json.loads(raw))
            root = ET.fromstring(raw)
    except Exception as error:
        print(name, error)
        if name == 'Tibo':
            return recent_tibo()
        return []
    batch = []
    for item in root.iter('item'):
        title = clean(item.findtext('title'))
        link = (item.findtext('link') or '').strip().replace('http://', 'https://', 1)
        link = re.split(r'\?(?:utm_|f=rss)', link)[0]
        if not title or (name not in ('OpenAI', 'Google AI') and not pattern.search(title)):
            continue
        try:
            host = urlsplit(link).hostname or ''
            if not link.startswith('https://') or host.removeprefix('www.') != urlsplit(feed).hostname.removeprefix('www.'):
                continue
            date = item.findtext('pubDate') or ''
            stamp = datetime.fromisoformat(re.sub(r'\s+([+-]\d{4})$', r'\1', date)) if date[:4].isdigit() else parsedate_to_datetime(date)
            if not stamp.tzinfo or stamp > datetime.now(timezone.utc):
                continue
        except (TypeError, ValueError, OverflowError):
            continue
        summary = re.split(r'#欢迎关注|本文来自|更多精彩|欢迎关注|本文为|本文由', clean(item.findtext('description')))[0].strip()
        summary = re.sub(r'^IT之家\s*\d+\s*月\s*\d+\s*日消息[，, ]*', '', summary)
        batch.append(dict(source=name, title=title[:300], url=link,
                          date=stamp.astimezone(timezone.utc).isoformat(),
                          summary=summary[:160] + ('…' if len(summary) > 160 else '')))
        if len(batch) == 20:
            break
    print(name, len(batch))
    return batch


def recent_tibo():
    """时间线暂不可用时，只接收公开监测记录里可回溯至本人账号的最近一条。"""
    url = 'https://raw.githubusercontent.com/SitaScy/codex-reset-signal-monitor/monitor-state/status.json'
    try:
        with urlopen(url, timeout=10) as response:
            data = json.load(response)
        post = data['latestObservedPost']
        if data['username'] != 'thsottiaux' or not re.fullmatch(r'https://x\.com/thsottiaux/status/\d+', post['url']):
            return []
        stamp = datetime.fromisoformat(post['postCreatedAt'])
        if not stamp.tzinfo or stamp > datetime.now(timezone.utc):
            return []
        print('Tibo 公开监测记录', stamp.isoformat())
        return [dict(source='Tibo', title=clean(post['text'])[:260], summary='',
                     date=stamp.isoformat(), url=post['url'])]
    except Exception as error:
        print('Tibo 备用来源', error)
        return []


target = Path('data/news.json')
previous = json.loads(target.read_text('utf8')) if target.exists() else []
with ThreadPoolExecutor(max_workers=5) as pool:
    fresh = [item for batch in pool.map(collect, feeds) for item in batch]
if not fresh:
    raise SystemExit('所有订阅均不可用，保留已有快照')
# 社区榜单取最近一次样本，避免历史高分条目长期占榜。
replaced = {item['source'] for item in fresh} & {'Hacker News', 'Hugging Face'}
previous = [item for item in previous if item['source'] not in replaced]
merged = {re.split(r'\?(?:utm_|f=rss)', item['url'])[0]: item for item in previous + fresh}
ordered = sorted(merged.values(), key=lambda item: item['date'], reverse=True)
articles = [item for name in feeds for item in [a for a in ordered if a['source'] == name][:20]]
temporary = target.with_suffix('.tmp')
temporary.write_text(json.dumps(articles, ensure_ascii=False, indent=1) + '\n', encoding='utf8')
temporary.replace(target)
