"""抽取指定站对的公开二等座展示价及车次，按出发日期保留快照。"""
import html
import json
import re
import sys
import time
from datetime import datetime, timezone, timedelta
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.robotparser import RobotFileParser

base = 'https://trains.ctrip.com'
agent = 'LanqiaoAtlas/3.4 (+https://github.com/Wio2let/lanqiao-roadmap)'
stations = {
    '上海虹桥': 'shanghaihongqiao', '北京南': 'beijingnan', '杭州东': 'hangzhoudong',
    '南京南': 'nanjingnan', '广州南': 'guangzhounan', '深圳北': 'shenzhenbei',
    '苏州': 'suzhou', '天津': 'tianjin', '成都东': 'chengdudong', '重庆北': 'chongqingbei',
    '武汉': 'wuhan', '北京西': 'beijingxi', '西安北': 'xianbei', '合肥南': 'hefeinan',
    '济南西': 'jinanxi', '郑州东': 'zhengzhoudong'
}
pairs = ['上海虹桥 北京南','上海虹桥 杭州东','上海虹桥 南京南','广州南 深圳北','上海虹桥 苏州',
         '北京南 天津','成都东 重庆北','杭州东 南京南','北京西 西安北','武汉 广州南',
         '南京南 北京南','南京南 合肥南','上海虹桥 武汉','北京南 济南西','北京西 郑州东','武汉 郑州东',
         '上海虹桥 广州南','上海虹桥 深圳北','北京西 广州南','北京西 深圳北','上海虹桥 合肥南',
         '上海虹桥 郑州东','上海虹桥 济南西','上海虹桥 西安北','北京南 杭州东','南京南 武汉',
         '北京西 武汉','杭州东 深圳北','广州南 重庆北','上海虹桥 成都东']
target = Path('data/train-quotes.json')
now = datetime.now(timezone(timedelta(hours=8)))
records = json.loads(target.read_text('utf8')) if target.exists() else {}
rules = RobotFileParser()


def download(url):
    request = Request(url, headers={'User-Agent':agent})
    with urlopen(request,timeout=12) as response:
        return response.read(5000000).decode('utf8','replace')


def parse(page, start, end):
    content = re.sub(r'<(script|style)\b.*?</\1>', '', page, flags=re.S|re.I)
    text = ' '.join(html.unescape(re.sub('<[^>]*>', ' ', content)).split())
    date = re.search(r'单程\s*(\d{4}-\d\d-\d\d)', text)
    if not date:
        return None
    pattern = (r'(\d\d:\d\d)\s*'+start+r'\s*(\d+)时(\d+)分\s*([GD]\d{1,5})\s*(\d\d:\d\d)\s*'
               +end+r'\s*(?:登录可查看余票/票价\s*去登录\s*)?二等座\s+(\d+(?:\.\d+)?)\s+(?:预订|抢票|候补)')
    quotes = {}
    for depart,hours,minutes,code,arrive,fare in re.findall(pattern,text):
        duration = 60*int(hours)+int(minutes)
        if not (0 < duration < 1440 and 0 < float(fare) < 3000):
            continue
        if (datetime.strptime(depart,'%H:%M')+timedelta(minutes=duration)).strftime('%H:%M') != arrive:
            continue
        quotes[code] = [code,depart,arrive,duration,float(fare)]
    if not quotes:
        return None
    options = list(quotes.values())
    sample = [min(options,key=lambda x:x[k]) for k in (4,3,1)]
    return dict(date=date[1],checked=now.isoformat(timespec='seconds'),
                trains=list({x[0]:x for x in sample}.values()))


def update(a,b):
    key = a+'-'+b
    url = base+'/TrainBooking/'+stations[a]+'-'+stations[b]+'/gaotie/'
    if not rules.can_fetch(agent,url):
        return
    row = parse(download(url),a,b)
    if row:
        row['url'] = url
        previous = [q for q in records.get(key,[]) if q['date']!=row['date']]
        records[key] = sorted(previous+[row],key=lambda q:q['date'],reverse=True)[:30]
        print(key,row['date'],row['trains'][0])
    else:
        print(key,'无可核对报价')


if __name__=='__main__':
    rules.parse(download(base+'/robots.txt').splitlines())
    directions = [pair.split()[::sign] for pair in pairs for sign in (1,-1)]
    offset = int(sys.argv[1]) if len(sys.argv)>1 else int(now.timestamp()//1800)%len(directions)
    count = int(sys.argv[2]) if len(sys.argv)>2 else 1
    for start,end in directions[offset:offset+count]:
        try:
            update(start,end)
        except Exception as error:
            print(start,end,error)
            if getattr(error,'code',None)==429:
                break
        if count>1:
            time.sleep(2)
    if records:
        temp = target.with_suffix('.tmp')
        temp.write_text(json.dumps(records,ensure_ascii=False,indent=1)+'\n',encoding='utf8')
        temp.replace(target)
