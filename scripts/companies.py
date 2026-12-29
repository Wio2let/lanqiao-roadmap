"""从 ROR 2.17 和 Wikidata SPARQL JSON 补齐公司别名、组织关系及互联网企业。"""
import csv
import io
import json
import re
import sys
import zipfile
from pathlib import Path
from urllib.parse import urlsplit

folder = Path(sys.argv[1])
cities = json.loads(Path('data/atlas.json').read_text('utf8'))
codes = {city['geo'] for city in cities}
ids = {e[2] for c in cities for e in c['entries'] if not e[2].startswith('edu:')}
local_names = {(c['geo'], name.lower()) for c in cities for e in c['entries'] for name in e[:2] if name}
known, parents, aliases, wiki = set(), {}, {}, {}
archive = zipfile.ZipFile(folder/'atlas-ror.zip')
rows = csv.DictReader(io.TextIOWrapper(archive.open(next(n for n in archive.namelist() if n.endswith('.csv'))), encoding='utf8'))
for row in rows:
    key = row['id'].split('/')[-1]
    if key not in ids:
        continue
    known.update(re.findall(r'Q\d+', row['external_ids.type.wikidata.all']))
    parent = re.search(r'parent: https://ror.org/([a-z0-9]+)', row['relationships'])
    if parent and parent[1] in ids and parent[1] != key:
        parents[key] = parent[1]
    article = re.fullmatch(r'https?://(en|zh)\.wikipedia\.org/wiki/([^?#;]+)', row['links.type.wikipedia'])
    if article:
        wiki[key] = [article[1],article[2]]
    terms = re.findall(r'(?:^|; )(?:zh|en|no_lang_code): ([^;]+)', row['names.types.alias'])
    if terms:
        aliases[key] = [term.strip() for group in terms for term in group.split(', ') if 3 <= len(term) <= 80][:8]

# 仅保留能关联到城市、官网和企业类型的记录，跳过多城市冲突、已终止及已在 ROR 中收录的实体。
# SELECT ?org ?geo ?zh ?en ?site ?year ?type WHERE {
# VALUES ?type { ... } ?org wdt:P31 ?type; wdt:P159 ?hq; wdt:P856 ?site; rdfs:label ?en.
# FILTER(LANG(?en)="en") ?hq wdt:P1566 ?geo . FILTER NOT EXISTS {?org wdt:P576 ?ended}
# OPTIONAL {?org rdfs:label ?zh FILTER(LANG(?zh)="zh")} OPTIONAL {?org wdt:P571 ?year} }
# tech 用 P31，industry 用 P452，类型见下表。
types = {'Q210167':'游戏开发','Q1137109':'游戏发行','Q1058914':'软件','Q3800506':'互联网',
         'Q1641122':'互联网','Q484847':'电子商务','Q559856':'网络视频','Q75':'互联网',
         'Q941594':'电子游戏','Q80993':'软件工程'}
groups = {}
for filename in ('companies-tech.json', 'companies-industry.json'):
    data = json.loads((folder/filename).read_text('utf8'))
    for row in data['results']['bindings']:
        get = lambda field: row.get(field, {}).get('value', '')
        key = get('org').split('/')[-1]
        geo = get('geo')
        if key in known or geo not in codes or not re.fullmatch(r'Q\d+', key):
            continue
        host = urlsplit(get('site')).hostname or ''
        if not re.fullmatch(r'[a-z0-9.-]+\.[a-z]{2,}', host):
            continue
        if host.removeprefix('www.') in ('facebook.com','twitter.com','youtube.com','instagram.com','x.com','linkedin.com','github.com','wikipedia.org'):
            continue
        group = groups.setdefault(key, dict(cities=set(), hosts=set(), years=set(), tags=set(), name=get('zh') or get('en'), en=get('en')))
        group['cities'].add(geo)
        group['hosts'].add(host)
        group['tags'].add(types[get('type').split('/')[-1]])
        if re.match(r'^(18|19|20)\d\d-', get('year')):
            group['years'].add(int(get('year')[:4]))

extra = []
for key, g in groups.items():
    if len(g['cities']) != 1 or key in {'Q28686397','Q3077586','Q64426310','Q55332320','Q55707866','Q24838019','Q5191790','Q5299559','Q151135','Q7267707'}:
        continue
    city = next(iter(g['cities']))
    names = {(city, s.lower()) for s in [g['name'],g['en']]}
    if names & local_names:
        continue
    local_names.update(names)
    year = next(iter(g['years'])) if len(g['years']) == 1 else 0
    extra.append([city,key,g['en'] if '·' in g['name'] else g['name'],g['en'],min(g['hosts'],key=lambda v:(len(v),v)),year,sorted(g['tags'])])
print(len(extra),len(parents),len(aliases))
Path('data/companies.json').write_text(json.dumps(dict(extra=extra,parents=parents,aliases=aliases,wiki=wiki),ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf8')
