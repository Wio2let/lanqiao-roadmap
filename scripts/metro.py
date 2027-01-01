"""从一份 Overpass JSON 生成可按需加载的地铁站索引和线路。

查询 https://overpass-api.de/api/interpreter
[out:json][timeout:115];rel[route=subway][type=route]->.r;.r out body;
way(r.r)[railway~"^(subway|rail|light_rail|monorail|narrow_gauge|tram)$"];out geom;
node(r.r)[name];out body;
数据 © OpenStreetMap contributors，按 ODbL 1.0 发布。
"""
from collections import defaultdict
from pathlib import Path
import gzip
import json
import math
import re
import sys

source = json.loads(Path(sys.argv[1]).read_text('utf8'))
if source.get('remark'):
    raise ValueError(source['remark'])
groups = defaultdict(dict)
for obj in source['elements']:
    groups[obj['type']][obj['id']] = obj
lines, line_index, stations, segments = [], {}, [], []
patterns = set()
nearby = defaultdict(list)
used = set()
scale = 100000


def simplify(points):
    """道路线形简化，保留端点及约 4 米以上的偏折。"""
    if len(points) < 3:
        return points
    x, y = points[0]
    dx, dy = points[-1][0]-x, points[-1][1]-y
    norm = max(1, dx*dx+dy*dy)
    maximum, split = 16, 0
    for i, (a, b) in enumerate(points[1:-1], 1):
        t = min(1, max(0, ((a-x)*dx+(b-y)*dy)/norm))
        distance = (a-x-t*dx)**2 + (b-y-t*dy)**2
        if distance > maximum:
            maximum, split = distance, i
    if split:
        return simplify(points[:split+1])[:-1] + simplify(points[split:])
    return [points[0],points[-1]]


def station(node, line):
    tags = node['tags']
    name = tags.get('name:zh') or tags['name']
    x, y = round(node['lon']*scale), round(node['lat']*scale)
    for index in nearby[name]:
        old = stations[index]
        if math.hypot((old[0]-x)*math.cos(math.radians(node['lat'])), old[1]-y) < 350:
            if line not in old[4]:
                old[4].append(line)
            return index
    aliases = dict.fromkeys([tags.get('name:en'),tags['name'],tags.get('alt_name')])
    nearby[name].append(len(stations))
    stations.append([x,y,name,' / '.join(s for s in aliases if s and s != name),[line]])
    return len(stations)-1


for oid, route in groups['relation'].items():
    tags = route['tags']
    if tags.get('state') in ('proposed','construction','disused') or tags.get('disused')=='yes':
        continue
    # 跳过只有站点或规划信息、没有可绘制轨道的关系。
    if not any(m['type']=='way' and m['role'] in ('','forward','backward','route')
               and m['ref'] in groups['way'] for m in route['members']):
        continue
    name = tags.get('name:zh') or tags.get('name') or tags.get('ref','')
    network = tags.get('network:zh') or tags.get('network') or tags.get('operator','')
    ref = tags.get('ref') or re.split('[:：→]',name)[0]
    colour = tags.get('colour', '')
    if not re.fullmatch('#?[0-9a-fA-F]{6}',colour):
        colour = ''
    key = (network,ref,colour) if network and ref else (oid,)
    if key not in line_index:
        line_index[key] = len(lines)
        lines.append([network,ref,colour.lstrip('#'),name,tags.get('network:en',''),oid])
    line = line_index[key]
    stops = []
    for member in route['members']:
        role, idx = member['role'], member['ref']
        if member['type']=='node' and (role.startswith('stop') or role in ('','platform')):
            node = groups['node'].get(idx)
            if node and node['tags'].get('railway') not in ('construction','proposed'):
                index = station(node,line)
                if not stops or stops[-1] != index:
                    stops.append(index)
        if member['type']!='way' or role not in ('','forward','backward','route') or (line,idx) in used:
            continue
        way = groups['way'].get(idx)
        if not way or len(way.get('geometry',[]))<2:
            continue
        used.add((line,idx))
        points = simplify([(round(p['lon']*scale),round(p['lat']*scale)) for p in way['geometry']])
        coords = [line,*points[0]]
        for (x,y),(a,b) in zip(points,points[1:]):
            coords.extend([a-x,b-y])
        segments.append(coords)
    if len(stops)>1:
        patterns.add((line,*stops))

if len(segments)<10000 or len(stations)<10000:
    raise ValueError('地铁数据不完整')
date = source['osm3s']['timestamp_osm_base']
for name, data in [('stations',dict(lines=lines,stations=stations,patterns=sorted(patterns))),('tracks',dict(segments=segments))]:
    raw = json.dumps(dict(date=date,**data),ensure_ascii=False,separators=(',',':')).encode()
    Path('data/metro-'+name+'.gz').write_bytes(gzip.compress(raw,mtime=0))
print(date,len(lines),len(stations),len(segments))
