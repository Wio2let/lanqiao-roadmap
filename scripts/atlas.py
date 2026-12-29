"""将 ROR、GeoNames、深交所及维基数据公开快照整理成城市目录。"""
import csv
import io
import json
import math
import re
import sys
import zipfile
from collections import defaultdict
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree

# 输入文件放在命令行指定的临时目录中，站点仅发布抽取后的名录。
# atlas-ror.zip  https://zenodo.org/records/25205091
# atlas-cn.xlsx  https://www.szse.cn/api/report/ShowReport?SHOWTYPE=xlsx&CATALOGID=1110&tab1=tab1
# atlas-geo.zip  https://download.geonames.org/export/dump/cities15000.zip
# atlas-hq.json  https://query.wikidata.org/sparql 以 JSON 导出以下查询
# SELECT ?co ?coord ?site ?industry WHERE {
#   ?co p:P159 ?st . ?st pq:P625 ?coord . FILTER NOT EXISTS { ?st pq:P582 ?end }
#   ?co wdt:P452 ?industry; wdt:P856 ?site . FILTER NOT EXISTS { ?co wdt:P576 ?closed }
# } LIMIT 30000
folder = Path(sys.argv[1])
cities = {}
chinese = defaultdict(set)
coordinates = defaultdict(set)
regions = {}
for line in zipfile.ZipFile(folder/'atlas-geo.zip').open('cities15000.txt'):
    fields = line.decode().split('\t')
    code, name, _, aliases, lat, lon = fields[:6]
    country = fields[8]
    if country == 'CN' and fields[7] in ('PPLC', 'PPLA', 'PPLA2', 'PPLA3'):
        for alias in aliases.split(','):
            if re.fullmatch(r'[\u4e00-\u9fff]{2,10}市', alias):
                chinese[alias].add(code)
    regions[code] = (name, country, round(float(lon), 5), round(float(lat), 5))

for row in json.loads((folder/'atlas-hq.json').read_text('utf8'))['results']['bindings']:
    point = re.fullmatch(r'Point\(([-.0-9]+) ([-.0-9]+)\)', row['coord']['value'])
    if point:
        coordinates[row['co']['value'].split('/')[-1]].add(tuple(round(float(v), 6) for v in point.groups()))


def city(key, values):
    if key not in cities:
        cities[key] = dict(zip(['english', 'country', 'lon', 'lat'], values), geo=key, entries=[])
    return cities[key]


def domain(url):
    host = urlsplit(url if '://' in url else 'https://'+url).hostname or ''
    if re.fullmatch(r'[a-z0-9.-]+\.[a-z]{2,}', host):
        return host
    return ''


sheet = zipfile.ZipFile(folder/'atlas-cn.xlsx').read('xl/worksheets/sheet1.xml')
for row in ElementTree.fromstring(sheet).find('{*}sheetData')[1:]:
    values = {c.get('r')[0]: ''.join(c.itertext()).strip() for c in row}
    label = values.get('Q', '')
    if not values.get('E') or len(chinese[label]) != 1:
        continue
    code = next(iter(chinese[label]))
    if label not in values['D']:
        continue
    place = city(code, regions[code])
    place['name'] = label[:-1]
    place['province'] = values.get('P', '')
    place['entries'].append([values['F'], values['B'], 'sz'+values['E'], domain(values.get('S', '')), 0])

archive = zipfile.ZipFile(folder/'atlas-ror.zip')
reader = csv.DictReader(io.TextIOWrapper(archive.open(next(n for n in archive.namelist() if n.endswith('.csv'))), encoding='utf8'))
for row in reader:
    category = row['types'].split(';')[0]
    if row['status'] != 'active' or category not in ('company', 'education'):
        continue
    key = row['locations.geonames_id']
    if not key.isdigit():
        continue
    name = row['names.types.ror_display']
    if category == 'education' and not re.search('universit|institute of technology|polytechnic', name, re.I):
        continue
    def get(field):
        return row['locations.geonames_details.'+field]
    try:
        point = (get('name'), get('country_code'), float(get('lng')), float(get('lat')))
    except ValueError:
        continue
    if not point[0] or not point[1] or abs(point[2])>180 or abs(point[3])>90:
        continue
    place = city(key, point)
    if point[1] == 'CN' and not place.get('province'):
        place['province'] = get('country_subdivision_name')
    zh = re.search(r'(?:^|; )zh: ([^;]+)', row['names.types.label'])
    local = zh[1] if zh else ''
    if local and any(local in entry[:2] for entry in place['entries']):
        continue
    years = row['established']
    year = int(years) if years.isdigit() and 0<int(years)<=2026 else 0
    entry = [local or name, name if local else '', row['id'].split('/')[-1], domain(row['links.type.website'].split(';')[0]), year]
    if category == 'education':
        entry[2] = 'edu:'+entry[2]
    qid = row['external_ids.type.wikidata.preferred'] or row['external_ids.type.wikidata.all']
    if len(coordinates[qid]) == 1:
        lon, lat = next(iter(coordinates[qid]))
        distance = math.hypot(lon-place['lon'], lat-place['lat'])
        if .0001 < distance < .28:
            entry.extend([qid, lon, lat])
    place['entries'].append(entry)

records = sorted(cities.values(), key=lambda c: -len(c['entries']))
entries = [entry for c in records for entry in c['entries']]
assert len(entries) == len({entry[2] for entry in entries})
print('城市、国家地区、全部记录、深交所、高校、独立总部坐标', len(records), len({c['country'] for c in records}), len(entries),
      sum(e[2].startswith('sz') for e in entries), sum(e[2].startswith('edu:') for e in entries), sum(len(e)>5 for e in entries))
print([(c['english'],len(c['entries'])) for c in records[:16]])
Path('data/atlas.json').write_text('[\n'+',\n'.join(json.dumps(c, ensure_ascii=False, separators=(',', ':')) for c in records)+'\n]\n', encoding='utf8')
