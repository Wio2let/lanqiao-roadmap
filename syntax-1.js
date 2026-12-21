const syntaxChapters = [
  {
    "day": 1,
    "title": "变量与赋值",
    "intro": "变量是程序中用来指代一个值的名字。给长和宽分别取名后，计算面积和周长就能共用这两个值。第一段程序里已经写好了数字，直接运行即可。",
    "sections": [
      {
        "title": "赋值与输出 print()",
        "text": "执行 length = 10 时，Python 先计算等号右边的值，再把这个值交给左边的名字。后面出现 length 时，就能用到 10。print() 会把括号内的结果显示在输出区。井号后是给人看的注释。",
        "code": "length = 10\nwidth = 5\nprint(length * width)  # 面积\nprint(2 * (length + width))  # 周长",
        "output": "50\n30",
        "tip": "改动第一行后，下面两次计算都会使用新长度。这里没有 input()，不用在代码框下方填写数据。",
        "keys": "变量 定义 赋值符号 = 注释 # 打印 输出 无需输入"
      },
      {
        "title": "变量名怎么写",
        "text": "名字可以含字母、数字和下划线，开头不能是数字。Python 区分大小写。用小写单词和下划线表达含义，例如 total_score。",
        "code": "score = 80\nScore = 95\nprint(score, Score)",
        "output": "80 95",
        "tip": "如果看到 NameError，先检查使用前是否赋过值，再核对大小写。",
        "keys": "命名规则 标识符 关键字 NameError",
        "table": [
          [
            "写法",
            "可用吗",
            "原因"
          ],
          [
            "total_score",
            "可以",
            "单词用下划线连接"
          ],
          [
            "score2",
            "可以",
            "数字没有放在开头"
          ],
          [
            "2score",
            "不可以",
            "数字开头"
          ],
          [
            "class",
            "不可以",
            "Python 关键字"
          ],
          [
            "print",
            "不建议",
            "会遮住内置函数"
          ]
        ]
      },
      {
        "title": "重新赋值与比较",
        "text": "在 count = count + 1 中，右边的 count 先取旧值。计算完成后，左边的 count 才指向新值。想检查两个值是否相等，要写两个等号。",
        "code": "count = 2\ncount = count + 1\ncount += 1\nprint(count, count == 4)",
        "output": "4 True",
        "tip": "整数的 count += 1 表示加一后存回去。Python 里不能用 count++ 代替。",
        "keys": "+= == 自增 更新"
      },
      {
        "title": "多重赋值与交换",
        "text": "同一行可以给多个名字赋值。交换数据时，先取得右侧两个旧值，再分别赋给左侧的名字，因此不需要临时变量。",
        "code": "a, b = 3, 8\na, b = b, a\nprint(a, b)",
        "output": "8 3",
        "tip": "若分两行先写 a = b 再写 b = a，原来的 3 已经丢失，最后会得到两个 8。",
        "keys": "交换 解包"
      }
    ]
  },
  {
    "day": 2,
    "title": "数据类型与运算",
    "intro": "同样写一个加号，两个整数会相加，两段文字会拼接。先看值的类型，再判断表达式会得到什么。",
    "sections": [
      {
        "title": "基本类型与 type()",
        "text": "引号里的 12 是字符串，可以保留前导零。没有引号的 12 是整数，可以做算术。用 type() 检查表达式产生的值属于什么类型。",
        "code": "print(type(12))\nprint(type(\"12\"))\nprint(12 + 3, \"12\" + \"3\")",
        "output": "<class 'int'>\n<class 'str'>\n15 123",
        "tip": "TypeError 常表示两边类型不匹配。例如 \"12\" + 3，需要先决定是想求和还是拼接。",
        "keys": "int float str bool None type() 类型 TypeError",
        "table": [
          [
            "类型",
            "例子",
            "用途"
          ],
          [
            "int",
            "42、-7",
            "整数计数"
          ],
          [
            "float",
            "3.5、1e3",
            "近似表示小数"
          ],
          [
            "str",
            "\"003\"",
            "文字或编号"
          ],
          [
            "bool",
            "True、False",
            "条件真假"
          ],
          [
            "NoneType",
            "None",
            "没有值"
          ]
        ]
      },
      {
        "title": "算术运算与优先级",
        "text": "圆括号可以明确先算哪一部分。先算乘方，再做乘除、整除、取余，最后做加减。除法 / 得到浮点数，整除 // 向下取整。",
        "code": "print(7 / 2, 7 // 2, 7 % 2)\nprint(-7 // 2, -7 % 2)\nprint(2 ** 3, (2 + 3) * 4)",
        "output": "3.5 3 1\n-4 1\n8 20",
        "tip": "负数向下取整时，−3.5 会变成 −4。除数为零会出现 ZeroDivisionError。",
        "keys": "// % ** 乘方 幂 余数 取模 整除 divmod",
        "table": [
          [
            "符号",
            "写法",
            "结果"
          ],
          [
            "+ 和 -",
            "7 + 2、7 - 2",
            "9、5"
          ],
          [
            "* 和 /",
            "7 * 2、7 / 2",
            "14、3.5"
          ],
          [
            "// 和 %",
            "7 // 2、7 % 2",
            "3、1"
          ],
          [
            "**",
            "7 ** 2",
            "49"
          ],
          [
            "divmod",
            "divmod(7, 2)",
            "(3, 1)"
          ]
        ]
      },
      {
        "title": "类型转换 int()、float()、str()、bool()",
        "text": "转换函数会返回新值，原来的变量不会自动改变。把文字转成数字前，先看文字里是整数还是小数。",
        "code": "s = \"007\"\nprint(s, int(s) + 1)\nprint(float(\"2.5\") * 2)\nprint(str(7) + \"号\")\nprint(bool(\"0\"), bool(0))",
        "output": "007 8\n5.0\n7号\nTrue False",
        "tip": "int(\"2.5\") 会报 ValueError。int(2.5) 会向零截断。非空字符串 \"0\" 转成布尔值是真。",
        "keys": "强制转换 真值"
      },
      {
        "title": "不同进制的整数",
        "text": "数字前缀用来标明书写进制。不同写法可以表示同一个整数。已有一段文本时，把进制作为第二个参数传给 int()。",
        "code": "print(0b1010, 0o12, 10, 0xA)\nprint(int(\"1010\", 2))\nprint(bin(10), oct(10), hex(10))",
        "output": "10 10 10 10\n10\n0b1010 0o12 0xa",
        "tip": "bin()、oct()、hex() 返回带进制前缀的字符串。",
        "keys": "二进制 八进制 十进制 十六进制"
      }
    ]
  },
  {
    "day": 3,
    "title": "标准输入与输出",
    "intro": "先数一数程序会执行几次 input()。每执行一次就从标准输入区读一行。请把数据填在输入区，把 Python 语句写在代码区。示例会分开显示这两部分。",
    "sections": [
      {
        "title": "input() 读取一行",
        "text": "input() 读到的是一整行字符串，末尾换行会被去掉。要做整数运算，用 int() 包住读取结果。下面的输入区只需写 8，不用加引号。",
        "code": "n = int(input())\nprint(n + 1)",
        "output": "9",
        "tip": "若要保留编号开头的零，直接使用 input()。",
        "keys": "标准输入 读入一个数 input() EOFError",
        "input": "8"
      },
      {
        "title": "一行输入两个数",
        "text": "题目写“一行两个整数”时，输入区写 3 5，中间留空格。split() 把文字拆成列表。parts[0] 是第一段，parts[1] 是第二段。分别用 int() 转成整数。",
        "code": "parts = input().split()\na = int(parts[0])\nb = int(parts[1])\nprint(a + b)",
        "output": "8",
        "tip": "写成 3,5 时，默认的 split() 不会按逗号切开。若题目指定逗号分隔，使用 split(\",\")。",
        "keys": "map() split() 多个整数 一行两个数 A+B ValueError",
        "input": "3 5"
      },
      {
        "title": "两行各输入一个数",
        "text": "这里一共执行两次 input()。第一行填 3，按回车换行，第二行填 5。得到的和与前例相同，读取方式要与题目格式相符。",
        "code": "a = int(input())\nb = int(input())\nprint(a + b)",
        "output": "8",
        "tip": "若只填一行，第二次读取时就没有数据了。看到 EOFError 可以先检查输入行数。",
        "keys": "多行输入 两个数 换行",
        "input": "3\n5"
      },
      {
        "title": "一行输入一组数",
        "text": "当数字个数不固定时，用 list 保存所有转换结果。len 返回元素个数，sum 返回总和。第一行单独写数量的题，要先读走第一行。",
        "code": "n = int(input())\nnums = list(map(int, input().split()))\nprint(len(nums) == n)\nprint(sum(nums))",
        "output": "True\n14",
        "tip": "map 的结果只能依次取用一次。后面要反复访问时，转成列表更方便。",
        "keys": "数组输入 列表输入 list() sum() len()",
        "input": "4\n2 3 4 5"
      },
      {
        "title": "print() 的 sep 和 end",
        "text": "print 默认在多个参数之间加空格，末尾换行。sep 改中间的分隔符，end 改这一行结尾。星号放在列表前可以把各项作为单独参数传入。",
        "code": "print(3, 5, sep=\",\")\nprint(\"A\", end=\"\")\nprint(\"B\")\nprint(*[7, 8, 9])",
        "output": "3,5\nAB\n7 8 9",
        "tip": "比赛时通常只输出题目要求的内容，多打“答案是”可能导致评测失败。",
        "keys": "print() 输出格式 不换行 解包"
      }
    ]
  },
  {
    "day": 4,
    "title": "条件判断与布尔逻辑",
    "intro": "比较表达式通常得到 True 或 False。用条件把程序分成几条执行路径，缩进决定哪些语句归同一条路径。",
    "sections": [
      {
        "title": "if、elif、else",
        "text": "程序按顺序检查条件。一旦某个条件成立，执行对应代码块，跳过余下分支。else 负责前面都不满足的情况。",
        "code": "score = 75\nif score >= 90:\n    print(\"优秀\")\nelif score >= 60:\n    print(\"及格\")\nelse:\n    print(\"未及格\")",
        "output": "及格",
        "tip": "先判断范围较小的高分条件。若先判断大于等于 60，95 也会停在及格分支。",
        "keys": "if elif else 分支 冒号 缩进"
      },
      {
        "title": "比较与逻辑运算",
        "text": "比较可以连写。and 要求前后都成立，or 只要有一个成立，not 会反转真假。先判断除数是否为零，能避免执行无意义的除法。",
        "code": "age = 20\nprint(18 <= age < 30)\nx = 0\nprint(x != 0 and 12 / x > 2)\nprint(not (age < 18 or age > 60))",
        "output": "True\nFalse\nTrue",
        "tip": "and 左侧为假就不算右侧，or 左侧为真也不会计算右侧，这叫短路求值。",
        "keys": "and or not >= <= != 比较运算符 短路",
        "table": [
          [
            "写法",
            "含义"
          ],
          [
            "a == b",
            "值相等"
          ],
          [
            "a != b",
            "值不同"
          ],
          [
            "a < b、a > b",
            "严格小于、大于"
          ],
          [
            "a <= b、a >= b",
            "允许相等"
          ],
          [
            "x in a",
            "包含该元素"
          ],
          [
            "x is None",
            "检查是否为 None"
          ]
        ]
      },
      {
        "title": "条件表达式",
        "text": "当两个分支都只负责生成一个值，可以写成“条件成立的值 if 条件 else 条件不成立的值”。先读中间的条件。",
        "code": "n = 7\nlabel = \"偶数\" if n % 2 == 0 else \"奇数\"\nprint(label)",
        "output": "奇数",
        "tip": "分支里有多条操作时，分行写 if 和 else 更清楚。",
        "keys": "三元表达式 奇偶"
      }
    ]
  },
  {
    "day": 5,
    "title": "for 循环与 range",
    "intro": "循环让相同的步骤依次作用在多个值上。for 后的名字每轮接收一个元素，冒号后缩进的代码会跟着执行。",
    "sections": [
      {
        "title": "range 的起点、终点和步长",
        "text": "一个参数只给终点，起点默认为 0。两个参数指定起点和终点。第三个参数控制每次增加多少，负数表示倒着走。终点都不包含在内。",
        "code": "print(list(range(4)))\nprint(list(range(2, 8, 2)))\nprint(list(range(5, 0, -1)))",
        "output": "[0, 1, 2, 3]\n[2, 4, 6]\n[5, 4, 3, 2, 1]",
        "tip": "步长不能为零。range(5, 0) 默认向上走，所以没有任何元素。",
        "keys": "range() 倒序 倒数 for"
      },
      {
        "title": "计数与求和",
        "text": "先在循环外设置初值。循环内根据条件决定要不要更新。计数每次加 1，求和每次加当前值。",
        "code": "count = total = 0\nfor x in [2, 5, 8]:\n    if x % 2 == 0:\n        count += 1\n        total += x\nprint(count, total)",
        "output": "2 10",
        "tip": "把初始化放到循环里，会在每轮开始时丢掉之前的结果。",
        "keys": "for in 累加 计数器"
      },
      {
        "title": "enumerate 同时取位置和值",
        "text": "只用元素时直接遍历列表。需要知道当前位置时，enumerate 会把编号和元素一起给出，第二个参数指定起始编号。",
        "code": "for rank, name in enumerate([\"甲\", \"乙\"], 1):\n    print(rank, name)",
        "output": "1 甲\n2 乙",
        "tip": "编号从 1 开始不代表列表下标也从 1 开始。",
        "keys": "enumerate() 序号 索引"
      }
    ]
  },
  {
    "day": 6,
    "title": "while、break 和 continue",
    "intro": "循环次数取决于运行中的数据时，可以用 while。写循环时先确定什么情况下继续，再检查每轮是否向结束条件靠近。",
    "sections": [
      {
        "title": "while 按条件重复",
        "text": "判断条件为真时执行循环体，执行完再回到条件处。下面每轮去掉一个十进制数字，直到只剩 0。",
        "code": "n = 5080\nwhile n > 0:\n    print(n)\n    n //= 10",
        "output": "5080\n508\n50\n5",
        "tip": "若去掉最后一行，n 始终大于零。出现死循环时点击停止运行。",
        "keys": "while 死循环 无限循环"
      },
      {
        "title": "break 提前结束循环",
        "text": "找到第一个符合要求的候选就能结束搜索时，用 break 退出最近一层循环。循环后面的语句仍然会执行。",
        "code": "for x in [7, 4, 6]:\n    if x % 2 == 0:\n        print(x)\n        break\nprint(\"结束\")",
        "output": "4\n结束",
        "tip": "循环后可接 else。循环自然结束时执行 else，执行 break 时跳过 else。",
        "keys": "break 退出 中断"
      },
      {
        "title": "continue 跳过本轮",
        "text": "continue 会跳过本轮剩余的代码，开始下一轮判断。这里排除偶数，只把奇数加入总和。",
        "code": "s = 0\nfor x in range(1, 6):\n    if x % 2 == 0:\n        continue\n    s += x\nprint(s)",
        "output": "9",
        "tip": "用在 while 中时，要确保跳转前已经更新控制条件的变量。",
        "keys": "continue 跳过"
      }
    ]
  },
  {
    "day": 7,
    "title": "缩进与嵌套循环",
    "intro": "Python 用缩进表示语句属于哪一段代码。同一层的语句左侧对齐。循环中再写一个循环，就能按行、列等多层顺序处理数据。",
    "sections": [
      {
        "title": "缩进决定执行次数",
        "text": "外层每执行一次，内层都从头开始。内层体比外层体多缩进一级。回到最左侧时两层循环都已结束。",
        "code": "for i in range(2):\n    for j in range(2):\n        print(i, j)\nprint(\"完成\")",
        "output": "0 0\n0 1\n1 0\n1 1\n完成",
        "tip": "通常每级使用四个空格。遇到 IndentationError，先核对冒号、首行缩进和同行对齐。",
        "keys": "嵌套 缩进 IndentationError TabError"
      },
      {
        "title": "按行打印乘法表",
        "text": "外层控制行号，内层根据行号决定这一行有几个数。行末用 join 把文字用空格连接，一次输出一整行。",
        "code": "for i in range(1, 4):\n    row = []\n    for j in range(1, i + 1):\n        row.append(str(i * j))\n    print(\" \".join(row))",
        "output": "1\n2 4\n3 6 9",
        "tip": "row 放在外层循环体开头，每行开始时都会得到新的空列表。",
        "keys": "乘法表 三角形 换行"
      },
      {
        "title": "避免重复配对",
        "text": "若位置对不区分先后，只枚举后一个位置大于前一个位置的情况，就不会把同一对算两次，也不会选中自己。",
        "code": "names = \"ABC\"\nfor i in range(len(names)):\n    for j in range(i + 1, len(names)):\n        print(names[i] + names[j])",
        "output": "AB\nAC\nBC",
        "tip": "n 个位置有 n × (n − 1) ÷ 2 个这样的下标对。",
        "keys": "双重循环 枚举 数对"
      }
    ]
  },
  {
    "day": 8,
    "title": "列表 list 与下标",
    "intro": "列表按顺序保存一组元素。可以读取、替换、添加和删除元素，适合存放一组成绩或依次读入的整数。",
    "sections": [
      {
        "title": "创建列表与访问元素",
        "text": "用方括号创建列表，用下标选取一个元素。正下标从左向右从 0 开始，负下标从右向左从 −1 开始。",
        "code": "a = [8, 5, 3]\nprint(len(a), a[0], a[-1])\na[1] = 9\nprint(a)",
        "output": "3 8 3\n[8, 9, 3]",
        "tip": "长度为 3 的列表没有下标 3。看到 IndexError，先检查列表是否为空，再核对循环的右端点。",
        "keys": "list() len() 索引 下标 越界 IndexError"
      },
      {
        "title": "添加和删除元素",
        "text": "append 将一个值放到末尾。extend 把一组元素分别追加到末尾。pop 删除并返回指定位置的元素，不写下标时取最后一个。",
        "code": "a = [2]\na.append(4)\na.extend([6, 8])\nlast = a.pop()\nprint(last, a)",
        "output": "8 [2, 4, 6]",
        "tip": "append 会修改原列表，返回 None。不要写 a = a.append(x)。",
        "keys": "append() extend() pop() insert() remove() clear()",
        "table": [
          [
            "操作",
            "作用"
          ],
          [
            "a.append(x)",
            "末尾增加一项"
          ],
          [
            "a.extend(b)",
            "追加 b 的所有元素"
          ],
          [
            "a.insert(i, x)",
            "在下标 i 前插入"
          ],
          [
            "a.pop(i)",
            "取出并删除下标 i 的元素"
          ],
          [
            "a.remove(x)",
            "删除第一个值为 x 的元素"
          ],
          [
            "a.clear()",
            "清空列表"
          ]
        ]
      },
      {
        "title": "统计、查找与复制",
        "text": "in 判断是否存在，count 统计出现次数，index 返回首次出现的下标。若需要独立修改一份简单的数字列表，可以调用 copy。",
        "code": "a = [3, 1, 3]\nb = a.copy()\nb[0] = 9\nprint(3 in a, a.count(3), a.index(3))\nprint(sum(a), min(a), max(a))\nprint(a, b)",
        "output": "True 2 0\n7 1 3\n[3, 1, 3] [9, 1, 3]",
        "tip": "直接写 b = a 会让两个名字指向同一个列表。copy 是浅拷贝，内部的嵌套列表仍会共享。",
        "keys": "in count() index() copy() sum() min() max() 浅拷贝"
      }
    ]
  },
  {
    "day": 9,
    "title": "切片、排序与列表推导式",
    "intro": "切片取出一段元素，排序改变排列顺序，推导式可以逐项生成新数据。先判断是否需要保留原列表，再选择写法。",
    "sections": [
      {
        "title": "切片 [start:stop:step]",
        "text": "开始下标包含在内，结束下标排除在外。省略的边界由步长方向决定。步长为负时从右往左取。",
        "code": "a = [10, 20, 30, 40, 50]\nprint(a[1:4])\nprint(a[::2])\nprint(a[::-1])",
        "output": "[20, 30, 40]\n[10, 30, 50]\n[50, 40, 30, 20, 10]",
        "tip": "切片超出末尾会截到边界。读取单个越界下标则会报错。",
        "keys": "切片 [::-1] 步长 倒序 反转",
        "table": [
          [
            "写法",
            "含义"
          ],
          [
            "a[:3]",
            "前三项"
          ],
          [
            "a[-2:]",
            "末两项"
          ],
          [
            "a[1:-1]",
            "去掉首尾"
          ],
          [
            "a[:]",
            "浅拷贝整个列表"
          ]
        ]
      },
      {
        "title": "sorted() 与 list.sort()",
        "text": "sorted 会创建新列表。sort 直接修改原列表。两个接口都能用 reverse=True 降序排序，也能用 key 指定比较依据。",
        "code": "a = [3, -1, 2]\nprint(sorted(a, key=abs))\nprint(a)\na.sort(reverse=True)\nprint(a)",
        "output": "[-1, 2, 3]\n[3, -1, 2]\n[3, 2, -1]",
        "tip": "key=abs 表示按绝对值排序。把函数名交给 key 即可，不要提前加括号调用。",
        "keys": "sort() sorted() reverse key abs() 升序 降序"
      },
      {
        "title": "列表推导式",
        "text": "先读 for 后面的遍历范围，再读 if 后面的筛选条件，最后看最左端怎样生成新元素。下面只保留偶数并把它们平方。",
        "code": "a = [1, 2, 3, 4]\nb = [x ** 2 for x in a if x % 2 == 0]\nprint(b)",
        "output": "[4, 16]",
        "tip": "如果需要在每一轮做多次判断或输出中间结果，改写成 for 循环更容易检查。",
        "keys": "列表推导式 列表生成式 过滤"
      }
    ]
  },
  {
    "day": 10,
    "title": "字符串 str 与文本处理",
    "intro": "字符串用单引号或双引号包围。可以按下标读取单个字符，也可以用切片取出一段文字。字符串方法会返回处理后的值。",
    "sections": [
      {
        "title": "清理空白、大小写和替换",
        "text": "strip 去掉两端的空白，lower 和 upper 转换大小写。要删掉中间的普通空格，可以用 replace 把空格替换成空串。",
        "code": "s = \"  A b A  \"\nt = s.strip().lower()\nprint(t)\nprint(t.replace(\" \", \"\"))",
        "output": "a b a\naba",
        "tip": "原字符串 s 没有被修改。若后面要用结果，需要保存返回值。",
        "keys": "strip() lower() upper() replace() 空格 空白"
      },
      {
        "title": "拆分 split() 与拼接 join()",
        "text": "split 把一段文本拆成列表。join 将多段文本按指定分隔符拼成一段。可以把用于拆分和拼接的分隔符设成不同的字符。",
        "code": "parts = \"red,blue,green\".split(\",\")\nprint(parts)\nprint(\" / \".join(parts))",
        "output": "['red', 'blue', 'green']\nred / blue / green",
        "tip": "join 需要字符串元素。如果是整数列表，先用 map(str, nums) 转换。",
        "keys": "split() join() 分割 拼接"
      },
      {
        "title": "查找子串与回文",
        "text": "in 可以判断文字是否出现，find 返回首次出现的位置，找不到时返回 −1。把原串和反向切片比较，就能判断回文。",
        "code": "s = \"ababa\"\nprint(\"ba\" in s, s.find(\"ba\"))\nprint(s.find(\"x\"), s.count(\"aba\"))\nprint(s == s[::-1])",
        "output": "True 1\n-1 1\nTrue",
        "tip": "count 统计互不重叠的出现次数。这里的两个 aba 共用了中间的 a，因此只计一次。",
        "keys": "find() count() in 回文 反转"
      },
      {
        "title": "字符编码 ord() 与 chr()",
        "text": "ord 把单个字符转成整数编码，chr 反向转换。对连续的小写英文字母，减去 a 的编码可以得到从 0 开始的序号。",
        "code": "print(ord(\"c\") - ord(\"a\"))\nprint(chr(ord(\"A\") + 1))",
        "output": "2\nB",
        "tip": "ord 只接受一个字符。要处理整段文字，可以先用 for 逐字符遍历。",
        "keys": "ord() chr() ASCII Unicode"
      }
    ]
  }
]
