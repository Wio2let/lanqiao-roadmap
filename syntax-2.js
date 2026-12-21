syntaxChapters.push(
{
  "day": 11,
  "title": "字典与频率统计",
  "intro": "名单里第 3 位同学的分数可以用列表查。可要是只知道姓名呢？字典（dict）允许你用姓名这样的“键”查到对应的“值”。每个键最多对应一个当前值。",
  "sections": [
    {
      "title": "创建、查询与修改",
      "text": "用花括号创建字典，冒号左边放键，右边放值。给已有键赋值会替换原值，给新键赋值会新增一条记录。",
      "code": "scores = {\"小蓝\": 80}\nscores[\"小蓝\"] += 5\nscores[\"小桥\"] = 90\nprint(scores[\"小蓝\"], len(scores))",
      "output": "85 2",
      "tip": "姓名重复时会覆盖记录，想区分同名同学可以改用学号。",
      "keys": "dict 字典赋值 更新",
      "table": [["写法","作用"],
                ["d[k]","按键取值"],
                ["k in d","检查键是否存在"],
                ["del d[k]","删除键及对应值"],
                ["d.pop(k)","删除并返回原值"]]
    },
    {
      "title": "get() 和缺失的键",
      "text": "字典中没有某个键时，用方括号取值会触发 KeyError。get 可以在键缺失时返回指定的默认值，原字典不会多出新记录。",
      "code": "stock = {\"铅笔\": 3}\nprint(stock.get(\"橡皮\", 0))\nprint(\"橡皮\" in stock)",
      "output": "0\nFalse",
      "tip": "省略默认值时，get 在找不到键时返回 None。None 无法直接与整数相加。",
      "keys": "KeyError 缺省值"
    },
    {
      "title": "统计字符出现次数",
      "text": "用字符作键，用次数作值。第一次读到 a 时从 0 加到 1，下一次读到 a 就从已有的 1 接着加。每个字符只需读取一次。",
      "code": "count = {}\nfor ch in \"abaca\":\n    count[ch] = count.get(ch, 0) + 1\nprint(count[\"a\"], count[\"b\"])",
      "output": "3 1",
      "tip": "把空字典的创建放在循环外，否则每轮都会丢掉此前的记录。",
      "keys": "统计 频次 哈希表"
    },
    {
      "title": "items() 遍历键和值",
      "text": "直接遍历字典会依次拿到键。若还想同时拿到次数，可用 items() 把每条记录拆给两个变量。示例只打印至少出现两次的字母。",
      "code": "freq = {\"c\": 1, \"a\": 3, \"b\": 2}\nfor ch, times in freq.items():\n    if times >= 2:\n        print(ch, times)",
      "output": "a 3\nb 2",
      "tip": "若题目要求按字母序输出，可遍历 sorted(freq)，再用 freq[ch] 查次数。",
      "keys": "keys values 遍历",
      "table": [["方法","每次得到"],
                ["d.keys()","一个键"],
                ["d.values()","一个值"],
                ["d.items()","一对键和值"]]
    }
  ]
},
{
  "day": 12,
  "title": "集合、元组与去重",
  "intro": "集合（set）只保留不同的元素。元组（tuple）把几个有顺序的值放在一起。统计走过几个不同的位置时，可以用一个元组代表一个坐标，再将坐标放进集合。",
  "sections": [
    {
      "title": "set() 和 add()",
      "text": "从已有列表创建集合时，重复值只保留一份。add 每次加入一个元素，若该元素已存在，集合大小不变。",
      "code": "seen = set([3, 1, 3])\nseen.add(2)\nseen.add(1)\nprint(len(seen), sorted(seen))",
      "output": "3 [1, 2, 3]",
      "tip": "空集合写 set()。单独一对花括号 {} 创建的是空字典。",
      "keys": "去重 删除 remove discard",
      "table": [["写法","作用"],
                ["x in s","检查成员"],
                ["s.add(x)","加入一个元素"],
                ["s.discard(x)","元素不存在时不报错"],
                ["s.remove(x)","元素不存在时引发 KeyError"]]
    },
    {
      "title": "交集、并集与差集",
      "text": "把两个班的报名学号各放入一个集合。两班都报名的人属于交集，只在甲班报名的人属于甲减乙的差集。",
      "code": "a = {1, 2, 4}\nb = {2, 3, 4}\nprint(sorted(a & b))\nprint(sorted(a.union(b)))\nprint(sorted(a - b))",
      "output": "[2, 4]\n[1, 2, 3, 4]\n[1]",
      "tip": "集合不保证输出顺序。判题需要有序结果时，先用 sorted 排序。",
      "keys": "intersection union difference"
    },
    {
      "title": "坐标元组与拆包",
      "text": "逗号把多个值组成元组。把一个二元组赋给两个名字叫作拆包。元组中的位置不能重新赋值，整数元组可以作为集合元素或字典键。",
      "code": "point = (2, 3)\nr, c = point\nvisited = {point, (3, 2), (2, 3)}\nprint(r, c, len(visited))\nprint((2, 3) in visited)",
      "output": "2 3 2\nTrue",
      "tip": "只含一个元素的元组写 (2,)，末尾的逗号不能省。列表不能放进集合，会触发 TypeError。",
      "keys": "tuple unpack TypeError unhashable"
    },
    {
      "title": "去重并保留首次出现的顺序",
      "text": "需要按签到顺序报出每个不同的学号，可以让集合负责判断是否来过，列表负责记录先后。",
      "code": "seen = set()\norder = []\nfor x in [3, 1, 3, 2, 1]:\n    if x not in seen:\n        seen.add(x)\n        order.append(x)\nprint(*order)",
      "output": "3 1 2",
      "tip": "每次判断都要在加入集合之前完成。",
      "keys": "保序去重 not in"
    }
  ]
},
{
  "day": 13,
  "title": "二维列表与矩阵遍历",
  "intro": "用外层列表存放各行，用内层列表存放一行的数字。矩阵通常要求每行长度相同。以下示例按先行后列的顺序访问，行号和列号都从 0 开始。",
  "sections": [
    {
      "title": "行数、列数和下标",
      "text": "先取 a[1] 得到第二行，再从这一行中取下标 2 的数字。看见连续两个方括号时，可以把操作拆成这两步。",
      "code": "a = [[1, 2, 3], [4, 5, 6]]\nprint(len(a), len(a[0]))\nrow = a[1]\nprint(row[2], a[1][2])",
      "output": "2 3\n6 6",
      "tip": "空列表没有第一行，直接访问 a[0] 会引发 IndexError。",
      "keys": "下标越界 IndexError",
      "table": [["写法","含义"],
                ["len(a)","行数"],
                ["len(a[0])","第一行的列数"],
                ["a[r]","下标为 r 的整行"],
                ["a[r][c]","第 r 行第 c 列的元素（从 0 开始）"]]
    },
    {
      "title": "初始化全零矩阵",
      "text": "要创建 2 行 3 列的表，可以先用 [0] * 3 做一行，再用列表推导式重复创建两次。下划线表示不需要使用循环编号。",
      "code": "grid = [[0] * 3 for _ in range(2)]\ngrid[0][1] = 7\nprint(grid)",
      "output": "[[0, 7, 0], [0, 0, 0]]",
      "tip": "避免写 [[0] * 3] * 2。它让两行指向同一个列表，改第一行时第二行也会跟着变。",
      "keys": "浅拷贝 初始化 二维数组"
    },
    {
      "title": "按行读入，按列求和",
      "text": "首行给出行数 n 和列数 m，随后每行给 m 个整数。input() 每次读取一行，外层循环要读 n 次。求列和时固定列号，让行变化。",
      "code": "n, m = map(int, input().split())\na = [list(map(int, input().split())) for _ in range(n)]\nfor c in range(m):\n    print(sum(row[c] for row in a))",
      "output": "5\n7\n9",
      "tip": "若要改为行和，直接写 for row in a，并在循环内 print(sum(row))。",
      "keys": "矩阵输入 map split 生成器",
      "input": "2 3\n1 2 3\n4 5 6"
    }
  ]
},
{
  "day": 14,
  "title": "矩阵转置与旋转",
  "intro": "先看左上角的元素转到了哪儿，再决定如何改写行列下标。下面用同一张 2 行 3 列的表对照三种变换，结果都变成 3 行 2 列。",
  "sections": [
    {
      "title": "转置与 zip()",
      "text": "转置让第一列变成第一行，第二列变成第二行。星号把 a 拆成独立的行传给 zip，它每次从各行取出相同下标的元素，凑成一个元组。",
      "code": "a = [[1, 2, 3], [4, 5, 6]]\nb = [list(col) for col in zip(*a)]\nprint(b)",
      "output": "[[1, 4], [2, 5], [3, 6]]",
      "tip": "如果各行长短不一，zip 默认在最短行用完时停止。",
      "keys": "zip 解包 转置"
    },
    {
      "title": "顺时针旋转 90 度",
      "text": "把原矩阵的每一列从下往上读，就得到新的一行。先用 a[::-1] 将行的顺序翻过来，再转置。",
      "code": "a = [[1, 2, 3], [4, 5, 6]]\nb = [list(col) for col in zip(*a[::-1])]\nfor row in b:\n    print(*row)",
      "output": "4 1\n5 2\n6 3",
      "tip": "左下角的 4 应当到新矩阵左上角。可以先追踪这个数字来确认方向。",
      "keys": "顺时针 矩阵旋转"
    },
    {
      "title": "逆时针旋转与坐标公式",
      "text": "逆时针旋转时，先读取最右边的一列，列内的数字从上往下取。下表中 n 是原行数，m 是原列数，原坐标为 (r, c)。",
      "code": "a = [[1, 2, 3], [4, 5, 6]]\nb = [list(col) for col in zip(*a)][::-1]\nprint(b)",
      "output": "[[3, 6], [2, 5], [1, 4]]",
      "tip": "坐标公式按下标从 0 开始计算。",
      "keys": "逆时针 坐标变换",
      "table": [["变换","新行下标","新列下标"],
                ["转置","c","r"],
                ["顺时针 90°","c","n - 1 - r"],
                ["逆时针 90°","m - 1 - c","r"],
                ["旋转 180°","n - 1 - r","m - 1 - c"]]
    }
  ]
},
{
  "day": 15,
  "title": "定义和调用函数",
  "intro": "当某个计算需要反复使用时，用函数给它取个名字。调用方只需提供数据，函数执行完后用 return 把结果交给调用方。",
  "sections": [
    {
      "title": "def、参数与调用",
      "text": "def 后面依次写函数名、参数列表和英文冒号。缩进的代码是函数体。执行定义只会创建函数，遇到 area(3, 5) 才开始算面积。",
      "code": "def area(width, height):\n    return width * height\n\nprint(area(3, 5))\nprint(area(height=4, width=2))",
      "output": "15\n8",
      "tip": "按位置传参要遵循定义顺序。按参数名传参可以调换书写顺序。",
      "keys": "def 形参 实参 关键字参数"
    },
    {
      "title": "return 与 print()",
      "text": "print 把内容显示在屏幕上。return 结束当前调用，并把值交给外层代码继续运算。没有执行带值的 return 时，函数默认返回 None。",
      "code": "def show(n):\n    print(n * 2)\n\nx = show(4)\nprint(x)",
      "output": "8\nNone",
      "tip": "想把结果再加 1，可以将函数体换成 return n * 2，再在外面写 print(x + 1)。",
      "keys": "None 返回值"
    },
    {
      "title": "默认参数与多个返回值",
      "text": "给参数指定默认值，调用时可以省略它。这里默认每盒装 6 支笔。return 后跟两个逗号分开的值会返回一个元组，可以同时赋给两个变量。",
      "code": "def pack(total, size=6):\n    return total // size, total % size\n\nboxes, left = pack(20)\nprint(boxes, left)\nprint(pack(20, 8))",
      "output": "3 2\n(2, 4)",
      "tip": "每盒数量必须大于零，否则整除和取余会触发 ZeroDivisionError。",
      "keys": "默认参数 元组 拆包"
    }
  ]
},
{
  "day": 16,
  "title": "变量的作用域与函数测试",
  "intro": "作用域决定一个名字在什么地方能被找到。理解函数里的名字和外面的名字有什么关系，才能知道调用一次函数会不会改变原来的数据。",
  "sections": [
    {
      "title": "局部变量和全局变量",
      "text": "函数的参数是局部变量。即使参数与外层变量同名，给参数重新赋值也只改变这个局部名字所指的值。",
      "code": "score = 70\ndef bonus(score):\n    score += 5\n    return score\n\nprint(bonus(score))\nprint(score)",
      "output": "75\n70",
      "tip": "需要更新外面的成绩时，可明确写 score = bonus(score)，接住返回值。",
      "keys": "global local 作用域"
    },
    {
      "title": "列表参数和副本",
      "text": "把列表传给函数时，参数可以指向外面的同一张列表。append 会直接改动这张表。如果只想在副本上试算，可以先调用 copy。",
      "code": "def add_zero(a):\n    a.append(0)\n\nnums = [1, 2]\nadd_zero(nums.copy())\nprint(nums)\nadd_zero(nums)\nprint(nums)",
      "output": "[1, 2]\n[1, 2, 0]",
      "tip": "copy 只做浅拷贝。对于数字矩阵，可用 [row.copy() for row in grid] 复制各行。",
      "keys": "可变对象 引用 副本"
    },
    {
      "title": "用 assert 检查边界",
      "text": "断言会检查条件是否成立。以闰年为例，只测 2024 年发现不了世纪年的例外，还要测试能整除 100 但不能整除 400 的年份。",
      "code": "def leap(y):\n    return y % 400 == 0 or (y % 4 == 0 and y % 100 != 0)\n\nassert not leap(1900)\nassert leap(2000)\nassert leap(2024)\nassert not leap(2023)\nprint(\"测试通过\")",
      "output": "测试通过",
      "tip": "断言失败会引发 AssertionError。它适合自测，正式提交时不要打印额外的测试信息。",
      "keys": "AssertionError 闰年 布尔值"
    }
  ]
},
{
  "day": 17,
  "title": "数学函数与整数运算",
  "intro": "求平方根、约分和计算组合数都有现成的数学函数。先用 import math 导入模块，再用 math.函数名调用。只导入一个函数时，也可以写 from math import 函数名。",
  "sections": [
    {
      "title": "isqrt() 与完全平方数",
      "text": "isqrt(n) 给出平方不超过 n 的最大整数，适用于非负整数。要判断 n 是否恰好是某个整数的平方，再把这个整数乘回去比较即可。",
      "code": "from math import isqrt\nfor n in [0, 49, 50]:\n    r = isqrt(n)\n    print(n, r, r * r == n)",
      "output": "0 0 True\n49 7 True\n50 7 False",
      "tip": "当整数很大时，先求浮点平方根再转整数可能损失精度。",
      "keys": "sqrt 开方 平方根 math.isqrt"
    },
    {
      "title": "gcd()、约分与最小公倍数",
      "text": "两个正整数的最大公约数可以同时整除它们。把分子与分母都除以这个数，就得到最简分数。正整数的最小公倍数等于两数乘积除以最大公约数。",
      "code": "import math\na, b = 18, 24\ng = math.gcd(a, b)\nprint(g)\nprint(a // g, b // g)\nprint(a // g * b)",
      "output": "6\n3 4\n72",
      "tip": "要得到整数结果时用 //。普通除法 / 会返回浮点数。",
      "keys": "math.gcd lcm 约分"
    },
    {
      "title": "取整与向上整除",
      "text": "取整要看方向。向下取整选择不大于原数的最大整数，向上取整选择不小于原数的最小整数。int 直接去掉小数部分，负数时尤其要留意。",
      "code": "import math\nx = -2.3\nprint(math.floor(x), math.ceil(x), int(x))\nprint((17 + 5 - 1) // 5)",
      "output": "-3 -2 -2\n4",
      "tip": "17 人每桌最多 5 人，需要 4 桌。人数 n 非负且容量 k 为正时，可用 (n + k - 1) // k。",
      "keys": "floor ceil 向上取整",
      "table": [["写法","含义","示例结果"],
                ["math.floor(x)","向下取整","-3"],
                ["math.ceil(x)","向上取整","-2"],
                ["int(x)","向零截断","-2"]]
    },
    {
      "title": "阶乘和组合数",
      "text": "从四人中挑两人，若甲乙和乙甲算同一个方案，用组合数。若一个当队长，一个当副队长，调换就算新方案，用排列数。",
      "code": "import math\nprint(math.factorial(4))\nprint(math.comb(4, 2))\nprint(math.perm(4, 2))",
      "output": "24\n6\n12",
      "tip": "只求方案数时用公式计算，省去逐个生成方案的时间。",
      "keys": "数学库 排列组合",
      "table": [["函数","计算内容"],
                ["factorial(n)","从 1 乘到 n（0 的阶乘为 1）"],
                ["comb(n, k)","不计顺序选 k 个"],
                ["perm(n, k)","计入顺序选 k 个"]]
    }
  ]
},
{
  "day": 18,
  "title": "计数器与排列组合工具",
  "intro": "collections 中的 Counter 可以替你统计次数。itertools 中的工具可以依次生成候选方案。一个帮你回答“出现过几次”，另一个帮你列出“具体有哪些选法”。",
  "sections": [
    {
      "title": "Counter() 与 most_common()",
      "text": "将字符串或列表交给 Counter，就能按元素读取次数。查找未出现的元素会得到 0。most_common(k) 返回出现次数最多的前 k 个元素和对应次数。",
      "code": "from collections import Counter\nc = Counter(\"banana\")\nprint(c[\"a\"], c[\"z\"])\nprint(c.most_common(2))",
      "output": "3 0\n[('a', 3), ('n', 2)]",
      "tip": "次数相同时，most_common 按首次出现的顺序排列。题目要求按字母排序时还需要自己处理并列情况。",
      "keys": "collections.Counter 频率 众数"
    },
    {
      "title": "排列、组合与重复选择",
      "text": "从 A 和 B 中选择两个字符。排列允许交换位置，组合不区分 AB 与 BA。若同一位置允许反复选，使用 product 并用 repeat 指定选几次。",
      "code": "from itertools import permutations, combinations, product\nprint(list(permutations(\"AB\", 2)))\nprint(list(combinations(\"AB\", 2)))\nprint(list(product(\"AB\", repeat=2)))",
      "output": "[('A', 'B'), ('B', 'A')]\n[('A', 'B')]\n[('A', 'A'), ('A', 'B'), ('B', 'A'), ('B', 'B')]",
      "tip": "permutations 按位置区分元素。输入包含相同字母时，生成的排列可能重复。",
      "keys": "itertools 笛卡尔积 枚举",
      "table": [["方法","考虑顺序","允许重复选择同一位置"],
                ["permutations","是","否"],
                ["combinations","否","否"],
                ["product","是","是"],
                ["combinations_with_replacement","否","是"]]
    },
    {
      "title": "逐个筛选候选方案",
      "text": "从 1、2、3、4 里取两个不同的数，要求和为 5。只关心选中了谁，不计顺序，所以用 combinations。直接用循环消费结果，每次只处理一对。",
      "code": "from itertools import combinations\nfor x, y in combinations([1, 2, 3, 4], 2):\n    if x + y == 5:\n        print(x, y)",
      "output": "1 4\n2 3",
      "tip": "若只需要前几个结果，可以提前 break。生成全部排列的数量可能增长得非常快。",
      "keys": "迭代器 组合求和"
    }
  ]
},
{
  "day": 19,
  "title": "标准输入、格式化输出与排错",
  "intro": "程序里没有读取输入的语句，直接运行就好。遇到 input()，才需要在网页的标准输入框填数据。看题目给的输入格式，先确认要填几行，再确认每行有几个值。",
  "sections": [
    {
      "title": "input() 和 split() 读一行",
      "text": "要读两个空格分隔的整数，就在输入框同一行填 7 3，不用写引号。input() 读到的是文字，split 按空白切开，map 再逐个转成整数。",
      "code": "a, b = map(int, input().split())\nprint(a + b, a - b)",
      "output": "10 4",
      "tip": "如果把 7 和 3 分两行写，第一次只能读到 7，给两个名字赋值时数量不够。",
      "keys": "标准输入 input() ValueError",
      "table": [["写法","这一行填什么"],
                ["s = input()","一行文字"],
                ["n = int(input())","一个整数"],
                ["a = list(map(int, input().split()))","若干空格分隔的整数"]],
      "input": "7 3"
    },
    {
      "title": "第一行个数，第二行数据",
      "text": "题目先给 n，再给 n 个整数时，要读取两行。先用 len 检查实际读到的数量，确认第一行的 n 没被当成要求和的数据。",
      "code": "n = int(input())\na = list(map(int, input().split()))\nassert len(a) == n\nprint(sum(a))",
      "output": "23",
      "tip": "若题目改成“随后 n 行每行一个整数”，就用 [int(input()) for _ in range(n)]。",
      "keys": "列表输入 多行 EOFError",
      "input": "4\n2 4 8 9"
    },
    {
      "title": "f 字符串、sep 与 end",
      "text": "给字符串加前缀 f 后，花括号中的表达式会先算出结果。冒号后可以指定小数位数、显示宽度等。print 的 sep 控制各项之间的分隔，end 控制结尾。",
      "code": "print(f\"{5 / 3:.2f}\")\nprint(f\"{8:02d}:{5:02d}\")\nprint(1, 2, sep=\"-\", end=\" \")\nprint(3)",
      "output": "1.67\n08:05\n1-2 3",
      "tip": "题目要求两位小数时，直接输出 round 的结果未必保留末尾的 0。",
      "keys": "格式化 f-string 补零",
      "table": [["写法","含义"],
                [".2f","小数点后两位"],
                ["02d","十进制整数至少两位, 不足补零"],
                [".1%","乘以 100 并显示一位小数和百分号"]]
    },
    {
      "title": "如何读懂报错",
      "text": "先从报错末尾找到异常名称，再按 line 后的行号回到代码。下面的例子用一个数字演示如何检查类型。即使两行都显示 12，它们的类型也可能不同。",
      "code": "s = input()\nprint(type(s).__name__)\nn = int(s)\nprint(type(n).__name__, n + 1)",
      "output": "str\nint 13",
      "tip": "本地调试时可以打印中间结果。提交前要移除多余的调试输出。",
      "keys": "Traceback Debug 报错",
      "table": [["错误","优先检查"],
                ["SyntaxError","括号、引号和冒号"],
                ["IndentationError","缩进层级"],
                ["NameError","拼写和赋值顺序"],
                ["TypeError","操作的数据类型"],
                ["ValueError","类型转换或拆包数量"],
                ["IndexError","下标是否越界"],
                ["KeyError","字典中有没有这个键"],
                ["EOFError","是否缺少一行输入"],
                ["ZeroDivisionError","除数是否为零"]],
      "input": "12"
    }
  ]
},
{
  "day": 20,
  "title": "基础自测与综合查用",
  "intro": "做综合题时，先把题目里的动作拆开。下面从同一行分数出发，分别解决计数、去重和排序，再把它们放进一个可重复测试的函数。",
  "sections": [
    {
      "title": "数人数还是数种类",
      "text": "及格人数要逐个检查，两个 60 分代表两位同学。不同分数的个数则要先去重。把输入改成三个 60，就能清楚看到两问的差别。",
      "code": "a = list(map(int, input().split()))\npassed = sum(1 for x in a if x >= 60)\nprint(passed, len(set(a)))",
      "output": "3 1",
      "tip": "分数恰好为 60 时也要计入，用 >= 而非 >。",
      "keys": "及格线 统计 set sum",
      "input": "60 60 60"
    },
    {
      "title": "统计每个分数的人数",
      "text": "先用字典记录次数，再把分数从高到低排序。遍历排好序的键，每一行输出一个分数和获得该分数的人数。",
      "code": "from collections import Counter\ncounts = Counter(map(int, input().split()))\nfor score in sorted(counts, reverse=True):\n    print(score, counts[score])",
      "output": "90 1\n60 2\n59 1",
      "tip": "直接遍历 Counter 按首次插入顺序访问键，不保证分数从高到低。",
      "keys": "Counter sorted 降序",
      "input": "59 60 60 90"
    },
    {
      "title": "第二高分与边界测试",
      "text": "要找第二高的不同分数，先用集合去重，再按降序排好。若只有一档分数，约定返回 -1。用断言检查并列第一和只有一人的情况。",
      "code": "def second(scores):\n    values = sorted(set(scores), reverse=True)\n    if len(values) < 2:\n        return -1\n    return values[1]\n\nassert second([90, 90, 70]) == 70\nassert second([80]) == -1\nprint(second([66, 92, 88, 92]))",
      "output": "88",
      "tip": "把最后一行换成 print(second(list(map(int, input().split()))))，即可改为从标准输入读取一行成绩。",
      "keys": "综合练习 assert 边界情况"
    }
  ]
}
)

