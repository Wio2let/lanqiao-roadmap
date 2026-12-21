const observations = [
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    1,
    "return",
    {},
    "欢迎入场\n"
   ]
  ],
  "mini": "好",
  "plus": "实验室开放",
  "fix": "你好",
  "bad": "NameError: name 'Print' is not defined",
  "errorType": "NameError",
  "effects": [
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {},
    "取餐号 08\n"
   ],
   [
    3,
    "return",
    {},
    "取餐号 08\n窗口 2\n"
   ]
  ],
  "mini": "先",
  "plus": "先\n后",
  "fix": "第一步\n第二步",
  "bad": "第二步\n第一步",
  "errorType": "逻辑错误",
  "effects": [
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "跳过这行后，输出变为 窗口 2",
   "跳过这行后，输出变为 取餐号 08"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    "007\n"
   ],
   [
    3,
    "line",
    {},
    "007\n\n"
   ],
   [
    3,
    "return",
    {},
    "007\n\n请取出\"书\"\n"
   ]
  ],
  "mini": "01",
  "plus": "编号 \"01\"",
  "fix": "007",
  "bad": "SyntaxError: unterminated string literal (detected at line 1) (示例, line 1)",
  "errorType": "SyntaxError",
  "effects": [
   "跳过这行后，输出变为 \n请取出\"书\"",
   "跳过这行后，输出变为 007\n请取出\"书\"",
   "跳过这行后，输出变为 007"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    1,
    "return",
    {},
    "小蓝 07\n"
   ]
  ],
  "mini": "小蓝",
  "plus": "编号\n009",
  "fix": "小蓝",
  "bad": "小蓝\ninput()",
  "errorType": "逻辑错误",
  "effects": [
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    "准备\n"
   ],
   [
    2,
    "return",
    {},
    "准备\n完成\n"
   ]
  ],
  "mini": "检查",
  "plus": "检查\n通过",
  "fix": "准备\n完成",
  "bad": "NameError: name 'Print' is not defined",
  "errorType": "NameError",
  "effects": [
   "跳过这行后，输出变为 完成",
   "跳过这行后，输出变为 准备"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "length": "10"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "length": "10",
     "width": "5"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "length": "10",
     "width": "5"
    },
    "50\n"
   ],
   [
    4,
    "return",
    {
     "length": "10",
     "width": "5"
    },
    "50\n30\n"
   ]
  ],
  "mini": "6",
  "plus": "12",
  "fix": "6",
  "bad": "NameError: name 'Price' is not defined",
  "errorType": "NameError",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'length' is not defined",
   "跳过此行后，示例报告 NameError: name 'width' is not defined",
   "跳过这行后，输出变为 30",
   "跳过这行后，输出变为 50"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    "15\n"
   ],
   [
    3,
    "line",
    {},
    "15\n123\n"
   ],
   [
    4,
    "line",
    {},
    "15\n123\n3.5\n"
   ],
   [
    4,
    "return",
    {},
    "15\n123\n3.5\n3 1\n"
   ]
  ],
  "mini": "7",
  "plus": "034 7",
  "fix": "7",
  "bad": "TypeError: can only concatenate str (not \"int\") to str",
  "errorType": "TypeError",
  "effects": [
   "跳过这行后，输出变为 123\n3.5\n3 1",
   "跳过这行后，输出变为 15\n3.5\n3 1",
   "跳过这行后，输出变为 15\n123\n3 1",
   "跳过这行后，输出变为 15\n123\n3.5"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "text": "'12'"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "text": "'12'",
     "books": "12"
    },
    ""
   ],
   [
    3,
    "return",
    {
     "text": "'12'",
     "books": "12"
    },
    "15\n"
   ]
  ],
  "mini": "12",
  "plus": "15",
  "fix": "15",
  "bad": "TypeError: can only concatenate str (not \"int\") to str",
  "errorType": "TypeError",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'text' is not defined",
   "跳过此行后，示例报告 NameError: name 'books' is not defined",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "n": "-3"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "-3"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "n": "-3"
    },
    ""
   ],
   [
    7,
    "return",
    {
     "n": "-3"
    },
    "奇数\n"
   ]
  ],
  "mini": "True",
  "plus": "零",
  "fix": "零",
  "bad": "SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='? (示例, line 2)",
  "errorType": "SyntaxError",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'n' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "total": "0"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "total": "0",
     "i": "1"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "total": "1",
     "i": "1"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "total": "1",
     "i": "2"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "total": "3",
     "i": "2"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "total": "3",
     "i": "3"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "total": "6",
     "i": "3"
    },
    ""
   ]
  ],
  "mini": "[1, 2, 3]",
  "plus": "6",
  "fix": "6",
  "bad": "3",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'total' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 0",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "n": "0"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "n": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "1"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "n": "1"
    },
    ""
   ],
   [
    8,
    "line",
    {
     "n": "1"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "n": "1"
    },
    "1\n"
   ],
   [
    3,
    "line",
    {
     "n": "1"
    },
    "1\n"
   ]
  ],
  "mini": "50",
  "plus": "508\n50\n5",
  "fix": "0",
  "bad": "2",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'n' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 1\n2\n3\n4\n5",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 1\n3\n5\n7\n9",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "i": "1"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "i": "1",
     "j": "1"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "i": "1",
     "j": "1"
    },
    "1 "
   ],
   [
    4,
    "line",
    {
     "i": "1",
     "j": "1"
    },
    "1 "
   ],
   [
    1,
    "line",
    {
     "i": "1",
     "j": "1"
    },
    "1 \n"
   ],
   [
    2,
    "line",
    {
     "i": "2",
     "j": "1"
    },
    "1 \n"
   ],
   [
    3,
    "line",
    {
     "i": "2",
     "j": "1"
    },
    "1 \n"
   ]
  ],
  "mini": "***",
  "plus": "*\n**\n***",
  "fix": "**\n**",
  "bad": "*\n*\n*\n*",
  "errorType": "逻辑错误",
  "effects": [
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。",
   "跳过这行后，输出变为 1 2 4 3 6 9"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[8, 3, 6]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[8, 3, 6, 9]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[8, 5, 6, 9]"
    },
    ""
   ],
   [
    4,
    "return",
    {
     "a": "[8, 5, 6, 9]"
    },
    "4 8 9\n"
   ]
  ],
  "mini": "4",
  "plus": "[7, 4]",
  "fix": "7",
  "bad": "IndexError: list index out of range",
  "errorType": "IndexError",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过这行后，输出变为 3 8 6",
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[4, 1, 7, 2]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[4, 1, 7, 2]",
     "b": "[1, 2, 4, 7]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[4, 1, 7, 2]",
     "b": "[1, 2, 4, 7]"
    },
    "[1, 2]\n"
   ],
   [
    4,
    "return",
    {
     "a": "[4, 1, 7, 2]",
     "b": "[1, 2, 4, 7]"
    },
    "[1, 2]\n[2, 7, 1, 4]\n"
   ]
  ],
  "mini": "[3, 1]",
  "plus": "[1, 2] [3, 1, 2]",
  "fix": "[1, 2, 3]",
  "bad": "None",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'b' is not defined",
   "跳过这行后，输出变为 [2, 7, 1, 4]",
   "跳过这行后，输出变为 [1, 2]"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "s": "'A b a'"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "s": "'A b a'",
     "t": "'aba'"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "s": "'A b a'",
     "t": "'aba'"
    },
    "aba\n"
   ],
   [
    4,
    "return",
    {
     "s": "'A b a'",
     "t": "'aba'"
    },
    "aba\nTrue\n"
   ]
  ],
  "mini": "ab",
  "plus": "True",
  "fix": "aba",
  "bad": "AbA",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 's' is not defined",
   "跳过此行后，示例报告 NameError: name 't' is not defined",
   "跳过这行后，输出变为 True",
   "跳过这行后，输出变为 aba"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "point": "(3, 8)"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "point": "(3, 8)",
     "x": "3",
     "y": "8"
    },
    ""
   ],
   [
    3,
    "return",
    {
     "point": "(3, 8)",
     "x": "3",
     "y": "8"
    },
    "3 8\n"
   ]
  ],
  "mini": "(3, 8)",
  "plus": "8 3",
  "fix": "3 8 9",
  "bad": "ValueError: too many values to unpack (expected 2, got 3)",
  "errorType": "ValueError",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'point' is not defined",
   "跳过此行后，示例报告 NameError: name 'x' is not defined",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "line": "'3 5'"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "line": "'3 5'",
     "parts": "['3', '5']"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "line": "'3 5'",
     "parts": "['3', '5']",
     "a": "3"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "line": "'3 5'",
     "parts": "['3', '5']",
     "a": "3",
     "b": "5"
    },
    ""
   ],
   [
    5,
    "return",
    {
     "line": "'3 5'",
     "parts": "['3', '5']",
     "a": "3",
     "b": "5"
    },
    "8\n"
   ]
  ],
  "mini": "['2', '5']",
  "plus": "7",
  "fix": "7",
  "bad": "ValueError: invalid literal for int() with base 10: '2 5'",
  "errorType": "ValueError",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'line' is not defined",
   "跳过此行后，示例报告 NameError: name 'parts' is not defined",
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'b' is not defined",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "cnt": "{}"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "cnt": "{}",
     "ch": "'b'"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "cnt": "{'b': 1}",
     "ch": "'b'"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "cnt": "{'b': 1}",
     "ch": "'a'"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "cnt": "{'b': 1, 'a': 1}",
     "ch": "'a'"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "cnt": "{'b': 1, 'a': 1}",
     "ch": "'n'"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "cnt": "{'b': 1, 'a': 1, 'n': 1}",
     "ch": "'n'"
    },
    ""
   ]
  ],
  "mini": "2",
  "plus": "{'a': 2, 'b': 1}",
  "fix": "0",
  "bad": "KeyError: 'x'",
  "errorType": "KeyError",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'cnt' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 {}",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "p": "(1, 2)"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "p": "(1, 2)"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "p": "(2, 1)"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "p": "(2, 1)"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "p": "(1, 2)"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "p": "(1, 2)"
    },
    ""
   ]
  ],
  "mini": "2",
  "plus": "2",
  "fix": "1",
  "bad": "TypeError: cannot use 'list' as a set element (unhashable type: 'list')",
  "errorType": "TypeError",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'seen' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 0 False",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[[1, 2, 3], [4, 5, 6]]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[[1, 2, 3], [4, 5, 6]]",
     "r": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[[1, 2, 3], [4, 5, 6]]",
     "r": "0",
     "s": "0"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[[1, 2, 3], [4, 5, 6]]",
     "r": "0",
     "s": "0",
     "c": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[[1, 2, 3], [4, 5, 6]]",
     "r": "0",
     "s": "1",
     "c": "0"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[[1, 2, 3], [4, 5, 6]]",
     "r": "0",
     "s": "1",
     "c": "1"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[[1, 2, 3], [4, 5, 6]]",
     "r": "0",
     "s": "3",
     "c": "1"
    },
    ""
   ]
  ],
  "mini": "4",
  "plus": "6\n15",
  "fix": "6",
  "bad": "IndexError: list index out of range",
  "errorType": "IndexError",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 's' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 0\n0",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[[1, 2, 3], [4, 5, 6]]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[[1, 2, 3], [4, 5, 6]]",
     "b": "[]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[[1, 2, 3], [4, 5, 6]]",
     "b": "[]",
     "c": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "r": "[4, 5, 6]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "r": "[1, 2, 3]"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[[1, 2, 3], [4, 5, 6]]",
     "b": "[]",
     "c": "0",
     "row": "[4, 1]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[[1, 2, 3], [4, 5, 6]]",
     "b": "[[4, 1]]",
     "c": "0",
     "row": "[4, 1]"
    },
    ""
   ]
  ],
  "mini": "[3, 2, 1]",
  "plus": "[3, 1]",
  "fix": "[3, 1]",
  "bad": "[1, 3]",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'b' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'row' is not defined",
   "跳过这行后，输出变为 []",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "w": "3",
     "h": "5"
    },
    ""
   ],
   [
    2,
    "return",
    {
     "w": "3",
     "h": "5"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "x": "15"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "w": "2",
     "h": "4"
    },
    ""
   ],
   [
    2,
    "return",
    {
     "w": "2",
     "h": "4"
    },
    ""
   ],
   [
    4,
    "return",
    {
     "x": "15"
    },
    "23\n"
   ]
  ],
  "mini": "6",
  "plus": "18",
  "fix": "3",
  "bad": "TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'",
  "errorType": "TypeError",
  "effects": [
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 TypeError: unsupported operand type(s) for +: 'NoneType' and 'NoneType'",
   "跳过此行后，示例报告 NameError: name 'x' is not defined",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {},
    ""
   ],
   [
    4,
    "line",
    {
     "y": "2023"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "y": "2023",
     "year": "1900"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "y": "1900"
    },
    ""
   ],
   [
    2,
    "return",
    {
     "y": "1900"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "y": "2023",
     "year": "1900"
    },
    "1900 False\n"
   ],
   [
    5,
    "line",
    {
     "y": "2023",
     "year": "2000"
    },
    "1900 False\n"
   ]
  ],
  "mini": "2\n5",
  "plus": "9",
  "fix": "3",
  "bad": "2",
  "errorType": "逻辑错误",
  "effects": [
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 1900 None\n2000 None\n2024 None\n2023",
   "跳过此行后，示例报告 NameError: name 'y' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 2023",
   "跳过这行后，输出变为 1900 False\n2000 True\n2024 True"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "n": "50"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "50",
     "r": "7"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "n": "50",
     "r": "7"
    },
    "7 False\n"
   ],
   [
    5,
    "return",
    {
     "n": "50",
     "r": "7"
    },
    "7 False\n6\n"
   ]
  ],
  "mini": "4",
  "plus": "True\nTrue\nFalse",
  "fix": "True",
  "bad": "False",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'math' is not defined",
   "跳过此行后，示例报告 NameError: name 'n' is not defined",
   "跳过此行后，示例报告 NameError: name 'r' is not defined",
   "跳过这行后，输出变为 6",
   "跳过这行后，输出变为 7 False"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {},
    ""
   ],
   [
    4,
    "line",
    {},
    "2\n"
   ],
   [
    5,
    "line",
    {},
    "2\n[('A', 'B'), ('A', 'C'), ('B', 'A'), ('B', 'C'), ('C', 'A'), ('C', 'B')]\n"
   ],
   [
    5,
    "return",
    {},
    "2\n[('A', 'B'), ('A', 'C'), ('B', 'A'), ('B', 'C'), ('C', 'A'), ('C', 'B')]\n[('A', 'B'), ('A', 'C'), "
   ]
  ],
  "mini": "[('A', 'B')]",
  "plus": "[('A', 'B'), ('A', 'C'), ('B', 'A'), ('B', 'C'), ('C', 'A'), ('C', 'B')]",
  "fix": "6",
  "bad": "3",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'Counter' is not defined",
   "跳过此行后，示例报告 NameError: name 'permutations' is not defined",
   "跳过这行后，输出变为 [('A', 'B'), ('A', 'C'), ('B', 'A'), ('B', 'C'), ('C', 'A'), ('C', 'B')]\n[(…",
   "跳过这行后，输出变为 2\n[('A', 'B'), ('A', 'C'), ('B', 'C')]",
   "跳过这行后，输出变为 2\n[('A', 'B'), ('A', 'C'), ('B', 'A'), ('B', 'C'), ('C', 'A'), ('C', 'B')]"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    5,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "n": "4"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "4"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "n": "3"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "3"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "n": "2"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "2"
    },
    ""
   ]
  ],
  "mini": "6",
  "plus": "6",
  "fix": "6",
  "bad": "0",
  "errorType": "逻辑错误",
  "effects": [
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 RecursionError: maximum recursion depth exceeded",
   "跳过这行后，输出变为 None",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "raw": "'ten'"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "raw": "'ten'"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "raw": "'ten'"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "raw": "'ten'"
    },
    ""
   ],
   [
    5,
    "return",
    {
     "raw": "'ten'"
    },
    "INVALID\n"
   ]
  ],
  "mini": "8",
  "plus": "INVALID",
  "fix": "INVALID",
  "bad": "ValueError: invalid literal for int() with base 10: '八'",
  "errorType": "ValueError",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'raw' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'n' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这次跳过它，样例输出未变。请用其他输入检查。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "n": "3"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "n": "3",
     "a": "[1, 2, 2]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "3",
     "a": "[1, 2, 2]"
    },
    ""
   ],
   [
    4,
    "return",
    {
     "n": "3",
     "a": "[1, 2, 2]"
    },
    "1.67\n"
   ]
  ],
  "mini": "3.00",
  "plus": "3.33",
  "fix": "10",
  "bad": "AssertionError: ",
  "errorType": "AssertionError",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'n' is not defined",
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "score": "60"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "score": "60"
    },
    ""
   ],
   [
    3,
    "return",
    {
     "score": "60"
    },
    "PASS\n"
   ]
  ],
  "mini": "True",
  "plus": "59 False\n60 True\n61 True",
  "fix": "True",
  "bad": "False",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'score' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这次跳过它，样例输出未变。请用其他输入检查。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "scores": "[59, 60, 60, 90]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "scores": "[59, 60, 60, 90]",
     "passed": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "scores": "[59, 60, 60, 90]",
     "passed": "0",
     "x": "59"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "scores": "[59, 60, 60, 90]",
     "passed": "0",
     "x": "59"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "scores": "[59, 60, 60, 90]",
     "passed": "0",
     "x": "60"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "scores": "[59, 60, 60, 90]",
     "passed": "0",
     "x": "60"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "scores": "[59, 60, 60, 90]",
     "passed": "1",
     "x": "60"
    },
    ""
   ]
  ],
  "mini": "3",
  "plus": "2 2",
  "fix": "2",
  "bad": "1",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'scores' is not defined",
   "跳过此行后，示例报告 NameError: name 'passed' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 0 3",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "n": "5"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "i": "1"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "i": "2"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "i": "3"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "i": "4"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "i": "5"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "n": "5",
     "squares": "[1, 4, 9, 16, 25]"
    },
    ""
   ]
  ],
  "mini": "6",
  "plus": "14",
  "fix": "14",
  "bad": "36",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'n' is not defined",
   "跳过此行后，示例报告 NameError: name 'squares' is not defined",
   "跳过此行后，示例报告 NameError: name 's' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 55 0",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "n": "5"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "n": "5",
     "count": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "5",
     "count": "0",
     "i": "0"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "n": "5",
     "count": "0",
     "i": "0",
     "j": "1"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "5",
     "count": "1",
     "i": "0",
     "j": "1"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "n": "5",
     "count": "1",
     "i": "0",
     "j": "2"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "5",
     "count": "2",
     "i": "0",
     "j": "2"
    },
    ""
   ]
  ],
  "mini": "6",
  "plus": "4 6\n8 28\n16 120",
  "fix": "6",
  "bad": "16",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'n' is not defined",
   "跳过此行后，示例报告 NameError: name 'count' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 0",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "n": "100"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "n": "100",
     "a": "1"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "100",
     "a": "1",
     "b": "0"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "n": "100",
     "a": "1",
     "b": "0",
     "c": "0"
    },
    ""
   ],
   [
    1,
    "line",
    {
     "n": "100",
     "a": "1",
     "b": "0",
     "c": "0"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "n": "101",
     "a": "1",
     "b": "0",
     "c": "0"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "n": "101",
     "a": "1",
     "b": "0",
     "c": "0"
    },
    ""
   ]
  ],
  "mini": "3",
  "plus": "1 5 3",
  "fix": "5",
  "bad": "15",
  "errorType": "逻辑错误",
  "effects": [
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'b' is not defined",
   "跳过此行后，示例报告 NameError: name 'c' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[1, 3, 3, 5]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[1, 3, 3, 5]",
     "i": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[1, 3, 3, 5]",
     "i": "0",
     "j": "1"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[1, 3, 3, 5]",
     "i": "0",
     "j": "1"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[1, 3, 3, 5]",
     "i": "0",
     "j": "2"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[1, 3, 3, 5]",
     "i": "0",
     "j": "2"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[1, 3, 3, 5]",
     "i": "0",
     "j": "3"
    },
    ""
   ]
  ],
  "mini": "[1, 2]",
  "plus": "0 1\n0 2\n1 2",
  "fix": "[(0, 1)]",
  "bad": "[(0, 0), (0, 1), (1, 1)]",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[1, -1, 2]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[1, -1, 2]",
     "l": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[1, -1, 2]",
     "l": "0",
     "s": "0"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[1, -1, 2]",
     "l": "0",
     "s": "0",
     "r": "0"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "a": "[1, -1, 2]",
     "l": "0",
     "s": "1",
     "r": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[1, -1, 2]",
     "l": "0",
     "s": "1",
     "r": "0"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[1, -1, 2]",
     "l": "0",
     "s": "1",
     "r": "1"
    },
    ""
   ]
  ],
  "mini": "7",
  "plus": "2\n5\n9",
  "fix": "7",
  "bad": "3",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 's' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "k": "6"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "k": "6",
     "x": "2"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "k": "6",
     "x": "2"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "k": "6",
     "x": "2"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "k": "6",
     "x": "3"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "k": "6",
     "x": "3"
    },
    ""
   ]
  ],
  "mini": "True",
  "plus": "False\nTrue",
  "fix": "False",
  "bad": "True",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'seen' is not defined",
   "跳过此行后，示例报告 NameError: name 'k' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。",
   "跳过这行后，输出变为 3 3\n2 4",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "minutes": "1525"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "minutes": "1525",
     "days": "1",
     "rest": "85"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "minutes": "1525",
     "days": "1",
     "rest": "85",
     "h": "1",
     "m": "25"
    },
    ""
   ],
   [
    4,
    "return",
    {
     "minutes": "1525",
     "days": "1",
     "rest": "85",
     "h": "1",
     "m": "25"
    },
    "1 01:25\n"
   ]
  ],
  "mini": "(1, 25)",
  "plus": "1 (1, 5)",
  "fix": "(0, 10)",
  "bad": "(24, 10)",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'minutes' is not defined",
   "跳过此行后，示例报告 NameError: name 'rest' is not defined",
   "跳过此行后，示例报告 NameError: name 'h' is not defined",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "delta": "{'U': (0, 1), 'D': (0, -1), 'L': (-1, 0), 'R': (1, 0)}"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "delta": "{'U': (0, 1), 'D': (0, -1), 'L': (-1, 0), 'R': (1, 0)}",
     "x": "0",
     "y": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "delta": "{'U': (0, 1), 'D': (0, -1), 'L': (-1, 0), 'R': (1, 0)}",
     "x": "0",
     "y": "0",
     "ch": "'U'"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "delta": "{'U': (0, 1), 'D': (0, -1), 'L': (-1, 0), 'R': (1, 0)}",
     "x": "0",
     "y": "0",
     "ch": "'U'",
     "dx": "0",
     "dy": "1"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "delta": "{'U': (0, 1), 'D': (0, -1), 'L': (-1, 0), 'R': (1, 0)}",
     "x": "0",
     "y": "1",
     "ch": "'U'",
     "dx": "0",
     "dy": "1"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "delta": "{'U': (0, 1), 'D': (0, -1), 'L': (-1, 0), 'R': (1, 0)}",
     "x": "0",
     "y": "1",
     "ch": "'U'",
     "dx": "0",
     "dy": "1"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "delta": "{'U': (0, 1), 'D': (0, -1), 'L': (-1, 0), 'R': (1, 0)}",
     "x": "0",
     "y": "1",
     "ch": "'U'",
     "dx": "0",
     "dy": "1"
    },
    ""
   ]
  ],
  "mini": "(1, 0)",
  "plus": "1",
  "fix": "1",
  "bad": "-1",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'delta' is not defined",
   "跳过此行后，示例报告 NameError: name 'x' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'dx' is not defined",
   "跳过这行后，输出变为 0 0",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[('C', 80), ('B', 90), ('A', 90)]"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[('C', 80), ('B', 90), ('A', 90)]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "item": "('C', 80)"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "item": "('C', 80)",
     "name": "'C'",
     "score": "80"
    },
    ""
   ],
   [
    4,
    "return",
    {
     "item": "('C', 80)",
     "name": "'C'",
     "score": "80"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "item": "('B', 90)"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "item": "('B', 90)",
     "name": "'B'",
     "score": "90"
    },
    ""
   ]
  ],
  "mini": "[1, -2, 4]",
  "plus": "[('A', 9), ('B', 9), ('C', 7)]",
  "fix": "[(9, 'A'), (9, 'B')]",
  "bad": "[(9, 'B'), (9, 'A')]",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'score' is not defined",
   "跳过此行后，示例报告 TypeError: '<' not supported between instances of 'NoneType' and 'NoneType'",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[2, 4, 1, 5, 3]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[2, 4, 1, 5, 3]",
     "p": "[0]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[2, 4, 1, 5, 3]",
     "p": "[0]",
     "x": "2"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[2, 4, 1, 5, 3]",
     "p": "[0, 2]",
     "x": "2"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[2, 4, 1, 5, 3]",
     "p": "[0, 2]",
     "x": "4"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[2, 4, 1, 5, 3]",
     "p": "[0, 2, 6]",
     "x": "4"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[2, 4, 1, 5, 3]",
     "p": "[0, 2, 6]",
     "x": "1"
    },
    ""
   ]
  ],
  "mini": "7",
  "plus": "[0, 2, 6, 7]",
  "fix": "0",
  "bad": "2",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'p' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 [0]",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[2, 4, 1, 5, 3]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[2, 4, 1, 5, 3]",
     "p": "[0, 2, 6, 7, 12, 15]"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[2, 4, 1, 5, 3]",
     "p": "[0, 2, 6, 7, 12, 15]",
     "l": "2",
     "r": "4"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[2, 4, 1, 5, 3]",
     "p": "[0, 2, 6, 7, 12, 15]",
     "l": "2",
     "r": "4"
    },
    "10\n"
   ],
   [
    5,
    "line",
    {
     "a": "[2, 4, 1, 5, 3]",
     "p": "[0, 2, 6, 7, 12, 15]",
     "l": "1",
     "r": "1"
    },
    "10\n"
   ],
   [
    4,
    "line",
    {
     "a": "[2, 4, 1, 5, 3]",
     "p": "[0, 2, 6, 7, 12, 15]",
     "l": "1",
     "r": "1"
    },
    "10\n2\n"
   ]
  ],
  "mini": "10",
  "plus": "10",
  "fix": "5",
  "bad": "1",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'accumulate' is not defined",
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'p' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[3, 5, 2, 2]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[3, 5, 2, 2]",
     "prev": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[3, 5, 2, 2]",
     "prev": "0",
     "diff": "[]"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[3, 5, 2, 2]",
     "prev": "0",
     "diff": "[]",
     "x": "3"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "a": "[3, 5, 2, 2]",
     "prev": "0",
     "diff": "[3]",
     "x": "3"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[3, 5, 2, 2]",
     "prev": "3",
     "diff": "[3]",
     "x": "3"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[3, 5, 2, 2]",
     "prev": "3",
     "diff": "[3]",
     "x": "5"
    },
    ""
   ]
  ],
  "mini": "-3",
  "plus": "[3, 5, 2]",
  "fix": "[3, 2]",
  "bad": "[-2, 2]",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'prev' is not defined",
   "跳过此行后，示例报告 NameError: name 'diff' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 []",
   "跳过这行后，输出变为 [3, 5, 2, 2]",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "n": "5"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "n": "5",
     "d": "[0, 0, 0, 0, 0, 0, 0]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "5",
     "d": "[0, 0, 0, 0, 0, 0, 0]",
     "l": "2",
     "r": "4",
     "v": "3"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "n": "5",
     "d": "[0, 0, 3, 0, 0, 0, 0]",
     "l": "2",
     "r": "4",
     "v": "3"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "n": "5",
     "d": "[0, 0, 3, 0, 0, -3, 0]",
     "l": "2",
     "r": "4",
     "v": "3"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "5",
     "d": "[0, 0, 3, 0, 0, -3, 0]",
     "l": "3",
     "r": "5",
     "v": "-1"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "n": "5",
     "d": "[0, 0, 3, -1, 0, -3, 0]",
     "l": "3",
     "r": "5",
     "v": "-1"
    },
    ""
   ]
  ],
  "mini": "2",
  "plus": "[0, 3, 3, 0]",
  "fix": "[0, 3, 3, 0]",
  "bad": "[0, 3, 0, 0]",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'n' is not defined",
   "跳过此行后，示例报告 NameError: name 'd' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 [0, 0, 0, 0, -3]",
   "跳过这行后，输出变为 [0, 3, 2, 2, 2]",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 [0, 3, -1, 0, -3]",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[1, 2, 4, 7, 11]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[1, 2, 4, 7, 11]",
     "l": "0",
     "r": "4"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[1, 2, 4, 7, 11]",
     "l": "0",
     "r": "4"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[1, 2, 4, 7, 11]",
     "l": "0",
     "r": "4",
     "s": "12"
    },
    ""
   ],
   [
    8,
    "line",
    {
     "a": "[1, 2, 4, 7, 11]",
     "l": "0",
     "r": "4",
     "s": "12"
    },
    ""
   ],
   [
    11,
    "line",
    {
     "a": "[1, 2, 4, 7, 11]",
     "l": "0",
     "r": "4",
     "s": "12"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[1, 2, 4, 7, 11]",
     "l": "0",
     "r": "3",
     "s": "12"
    },
    ""
   ]
  ],
  "mini": "10",
  "plus": "10 11",
  "fix": "False",
  "bad": "True",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'l' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 's' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。",
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[1, 4, 7]",
     "b": "[2, 4, 9]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[1, 4, 7]",
     "b": "[2, 4, 9]",
     "i": "0",
     "j": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[1, 4, 7]",
     "b": "[2, 4, 9]",
     "i": "0",
     "j": "0",
     "out": "[]"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[1, 4, 7]",
     "b": "[2, 4, 9]",
     "i": "0",
     "j": "0",
     "out": "[]"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "a": "[1, 4, 7]",
     "b": "[2, 4, 9]",
     "i": "0",
     "j": "0",
     "out": "[]"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "a": "[1, 4, 7]",
     "b": "[2, 4, 9]",
     "i": "0",
     "j": "0",
     "out": "[1]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[1, 4, 7]",
     "b": "[2, 4, 9]",
     "i": "1",
     "j": "0",
     "out": "[1]"
    },
    ""
   ]
  ],
  "mini": "2",
  "plus": "[2, 3, 4, 5]",
  "fix": "[2, 3, 4, 5]",
  "bad": "[2, 5, 3, 4]",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'i' is not defined",
   "跳过此行后，示例报告 NameError: name 'out' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 [2, 4, 9]",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 [1, 4, 7, 9]",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[2, 1, 5, 1, 3, 2]",
     "k": "3"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[2, 1, 5, 1, 3, 2]",
     "k": "3",
     "s": "8"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[2, 1, 5, 1, 3, 2]",
     "k": "3",
     "s": "8",
     "best": "8"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[2, 1, 5, 1, 3, 2]",
     "k": "3",
     "s": "8",
     "best": "8",
     "r": "3"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "a": "[2, 1, 5, 1, 3, 2]",
     "k": "3",
     "s": "7",
     "best": "8",
     "r": "3"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[2, 1, 5, 1, 3, 2]",
     "k": "3",
     "s": "7",
     "best": "8",
     "r": "3"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[2, 1, 5, 1, 3, 2]",
     "k": "3",
     "s": "7",
     "best": "8",
     "r": "4"
    },
    ""
   ]
  ],
  "mini": "8",
  "plus": "7",
  "fix": "-5",
  "bad": "0",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 's' is not defined",
   "跳过此行后，示例报告 NameError: name 'best' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 8",
   "跳过这行后，输出变为 8",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[2, 3, 1, 2, 4, 3]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[2, 3, 1, 2, 4, 3]",
     "left": "0",
     "s": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[2, 3, 1, 2, 4, 3]",
     "left": "0",
     "s": "0",
     "best": "7"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[2, 3, 1, 2, 4, 3]",
     "left": "0",
     "s": "0",
     "best": "7",
     "r": "0",
     "x": "2"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "a": "[2, 3, 1, 2, 4, 3]",
     "left": "0",
     "s": "2",
     "best": "7",
     "r": "0",
     "x": "2"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[2, 3, 1, 2, 4, 3]",
     "left": "0",
     "s": "2",
     "best": "7",
     "r": "0",
     "x": "2"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[2, 3, 1, 2, 4, 3]",
     "left": "0",
     "s": "2",
     "best": "7",
     "r": "1",
     "x": "3"
    },
    ""
   ]
  ],
  "mini": "True",
  "plus": "3\n2\n1",
  "fix": "1",
  "bad": "2",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 's' is not defined",
   "跳过此行后，示例报告 NameError: name 'best' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 0",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 0",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。",
   "跳过这行后，输出变为 4",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[2, 4, 7, 9, 12]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[2, 4, 7, 9, 12]",
     "l": "0",
     "r": "4"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[2, 4, 7, 9, 12]",
     "l": "0",
     "r": "4"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[2, 4, 7, 9, 12]",
     "l": "0",
     "r": "4",
     "m": "2"
    },
    ""
   ],
   [
    8,
    "line",
    {
     "a": "[2, 4, 7, 9, 12]",
     "l": "0",
     "r": "4",
     "m": "2"
    },
    ""
   ],
   [
    9,
    "line",
    {
     "a": "[2, 4, 7, 9, 12]",
     "l": "0",
     "r": "4",
     "m": "2"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[2, 4, 7, 9, 12]",
     "l": "3",
     "r": "4",
     "m": "2"
    },
    ""
   ]
  ],
  "mini": "2",
  "plus": "7 [9, 12]",
  "fix": "3 3",
  "bad": "2 3",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'l' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'm' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。",
   "跳过这行后，输出变为 3\n-1",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这次跳过它，样例输出未变。请用其他输入检查。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[1, 3, 3, 3, 8]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[1, 3, 3, 3, 8]",
     "l": "1"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[1, 3, 3, 3, 8]",
     "l": "1",
     "r": "4"
    },
    ""
   ],
   [
    5,
    "return",
    {
     "a": "[1, 3, 3, 3, 8]",
     "l": "1",
     "r": "4"
    },
    "1 4 3\n"
   ]
  ],
  "mini": "1",
  "plus": "2",
  "fix": "3",
  "bad": "IndexError: list index out of range",
  "errorType": "IndexError",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'bisect_left' is not defined",
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'l' is not defined",
   "跳过此行后，示例报告 NameError: name 'r' is not defined",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "l": "1",
     "r": "10"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "l": "1",
     "r": "10"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "l": "1",
     "r": "10",
     "m": "5"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "l": "1",
     "r": "10",
     "m": "5"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "l": "1",
     "r": "5",
     "m": "5"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "l": "1",
     "r": "5",
     "m": "5"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "l": "1",
     "r": "5",
     "m": "3"
    },
    ""
   ]
  ],
  "mini": "5",
  "plus": "4",
  "fix": "4",
  "bad": "3",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'l' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'm' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    7,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "n": "3"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "3"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "n": "3"
    },
    "进入 3\n"
   ],
   [
    2,
    "line",
    {
     "n": "2"
    },
    "进入 3\n"
   ],
   [
    4,
    "line",
    {
     "n": "2"
    },
    "进入 3\n"
   ],
   [
    5,
    "line",
    {
     "n": "2"
    },
    "进入 3\n进入 2\n"
   ]
  ],
  "mini": "3",
  "plus": "2\n1\n1\n2",
  "fix": "0",
  "bad": "None",
  "errorType": "逻辑错误",
  "effects": [
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 RecursionError: maximum recursion depth exceeded",
   "跳过这行后，输出变为 离开 1\n离开 2\n离开 3",
   "跳过这行后，输出变为 进入 3\n离开 3",
   "跳过这行后，输出变为 进入 3\n进入 2\n进入 1",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    7,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "path": "''",
     "rest": "'ABC'"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "path": "''",
     "rest": "'ABC'"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "path": "''",
     "rest": "'ABC'",
     "i": "0",
     "ch": "'A'"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "path": "'A'",
     "rest": "'BC'"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "path": "'A'",
     "rest": "'BC'"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "path": "'A'",
     "rest": "'BC'",
     "i": "0",
     "ch": "'B'"
    },
    ""
   ]
  ],
  "mini": "AC",
  "plus": "['AB', 'BA']",
  "fix": "3",
  "bad": "6",
  "errorType": "逻辑错误",
  "effects": [
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。",
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    10,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "s": "'([])'"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "s": "'([])'",
     "stack": "[]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "s": "'([])'",
     "stack": "[]",
     "pair": "{')': '(', ']': '['}"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "s": "'([])'",
     "stack": "[]",
     "pair": "{')': '(', ']': '['}",
     "c": "'('"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "s": "'([])'",
     "stack": "[]",
     "pair": "{')': '(', ']': '['}",
     "c": "'('"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "s": "'([])'",
     "stack": "['(']",
     "pair": "{')': '(', ']': '['}",
     "c": "'('"
    },
    ""
   ]
  ],
  "mini": "[",
  "plus": "True",
  "fix": "False",
  "bad": "IndexError: pop from empty list",
  "errorType": "IndexError",
  "effects": [
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'stack' is not defined",
   "跳过此行后，示例报告 NameError: name 'pair' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 False False",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 True True",
   "跳过这行后，输出变为 None False",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {},
    ""
   ],
   [
    4,
    "line",
    {},
    ""
   ],
   [
    5,
    "line",
    {
     "name": "'甲'"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "name": "'甲'"
    },
    "甲\n"
   ],
   [
    7,
    "line",
    {
     "name": "'甲'"
    },
    "甲\n"
   ],
   [
    3,
    "line",
    {
     "name": "'甲'"
    },
    "甲\n"
   ]
  ],
  "mini": "1",
  "plus": "2 [3, 4]",
  "fix": "甲",
  "bad": "乙",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'deque' is not defined",
   "跳过此行后，示例报告 NameError: name 'q' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'name' is not defined",
   "跳过这行后，程序没有输出。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 甲\n乙\n丙"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "n": "4"
    },
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "n": "4",
     "g": "[[], [], [], []]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "4",
     "g": "[[], [], [], []]",
     "u": "0",
     "v": "1"
    },
    ""
   ]
  ],
  "mini": "[0]",
  "plus": "[[2], [], [0]]",
  "fix": "[[1], [], []]",
  "bad": "[[1], [1], [1]]",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'n' is not defined",
   "跳过此行后，示例报告 NameError: name 'g' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 [[], [0], [0], [2]]\n3",
   "跳过这行后，输出变为 [[1, 2], [], [3], []]\n3",
   "跳过这行后，输出变为 6",
   "跳过这行后，输出变为 [[1, 2], [0], [0, 3], [2]]"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "g": "[[1, 2], [0, 3], [0], [1]]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "g": "[[1, 2], [0, 3], [0], [1]]"
    },
    ""
   ],
   [
    9,
    "line",
    {
     "g": "[[1, 2], [0, 3], [0], [1]]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "u": "0"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "u": "0"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "u": "0"
    },
    "0\n"
   ],
   [
    7,
    "line",
    {
     "u": "0",
     "v": "1"
    },
    "0\n"
   ]
  ],
  "mini": "[1]",
  "plus": "[]",
  "fix": "1",
  "bad": "2",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'g' is not defined",
   "跳过此行后，示例报告 NameError: name 'seen' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 RecursionError: maximum recursion depth exceeded",
   "跳过这行后，程序没有输出。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 0",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[[1, 0, 1], [1, 0, 0], [0, 1, 1]]"
    },
    ""
   ],
   [
    8,
    "line",
    {
     "a": "[[1, 0, 1], [1, 0, 0], [0, 1, 1]]"
    },
    ""
   ],
   [
    9,
    "line",
    {
     "a": "[[1, 0, 1], [1, 0, 0], [0, 1, 1]]",
     "count": "0"
    },
    ""
   ],
   [
    10,
    "line",
    {
     "a": "[[1, 0, 1], [1, 0, 0], [0, 1, 1]]",
     "count": "0",
     "i": "0"
    },
    ""
   ],
   [
    11,
    "line",
    {
     "a": "[[1, 0, 1], [1, 0, 0], [0, 1, 1]]",
     "count": "0",
     "i": "0",
     "j": "0"
    },
    ""
   ],
   [
    12,
    "line",
    {
     "a": "[[1, 0, 1], [1, 0, 0], [0, 1, 1]]",
     "count": "0",
     "i": "0",
     "j": "0"
    },
    ""
   ],
   [
    13,
    "line",
    {
     "a": "[[1, 0, 1], [1, 0, 0], [0, 1, 1]]",
     "count": "1",
     "i": "0",
     "j": "0"
    },
    ""
   ]
  ],
  "mini": "True",
  "plus": "2",
  "fix": "False",
  "bad": "True",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 IndexError: list index out of range",
   "跳过此行后，示例报告 RecursionError: maximum recursion depth exceeded",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 5",
   "跳过此行后，示例报告 NameError: name 'count' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 0",
   "跳过这行后，输出变为 5",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[2, 5, 7]"
    },
    ""
   ],
   [
    8,
    "line",
    {
     "a": "[2, 5, 7]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "i": "0",
     "path": "[]"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "i": "0",
     "path": "[]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "i": "1",
     "path": "[]"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "i": "1",
     "path": "[]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "i": "2",
     "path": "[]"
    },
    ""
   ]
  ],
  "mini": "8",
  "plus": "[(1, 2), (1, 3), (2, 3)]",
  "fix": "7",
  "bad": "8",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。",
   "跳过此行后，示例报告 RecursionError: maximum recursion depth exceeded",
   "跳过这行后，输出变为 [2, 5, 7]",
   "跳过这行后，输出变为 []",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "'ABC'"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "'ABC'",
     "used": "[False, False, False]"
    },
    ""
   ],
   [
    12,
    "line",
    {
     "a": "'ABC'",
     "used": "[False, False, False]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "s": "''"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "s": "''"
    },
    ""
   ],
   [
    8,
    "line",
    {
     "s": "''",
     "i": "0",
     "ch": "'A'"
    },
    ""
   ],
   [
    9,
    "line",
    {
     "s": "''",
     "i": "0",
     "ch": "'A'"
    },
    ""
   ]
  ],
  "mini": "['A', 'B']",
  "plus": "[('A', 'B'), ('B', 'A')]",
  "fix": "[False, False]",
  "bad": "[True, False]",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'used' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。",
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 AAA\nAAB\nAAC\nABA\nABB\nABC\nACA\nACB\nACC\nBAA\nBAB\nBAC\nBBA\nBBB\nBBC\nBCA\nBCB\nBCC\nCAA…",
   "跳过这行后，程序没有输出。",
   "跳过这行后，输出变为 ABC",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "g": "[[1, 2], [0], [3], []]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "g": "[[1, 2], [0], [3], []]"
    },
    ""
   ],
   [
    13,
    "line",
    {
     "g": "[[1, 2], [0], [3], []]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "u": "0"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "u": "0"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "u": "0"
    },
    ""
   ],
   [
    8,
    "line",
    {
     "u": "0",
     "v": "1"
    },
    ""
   ]
  ],
  "mini": "[0, 2, 3]",
  "plus": "[0, 2, 3]",
  "fix": "[]",
  "bad": "[0]",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'g' is not defined",
   "跳过此行后，示例报告 NameError: name 'seen' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 []",
   "跳过此行后，示例报告 RecursionError: maximum recursion depth exceeded",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'tail' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 []",
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "g": "[[1, 2], [2, 3], [1, 3], []]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "g": "[[1, 2], [2, 3], [1, 3], []]"
    },
    ""
   ],
   [
    13,
    "line",
    {
     "g": "[[1, 2], [2, 3], [1, 3], []]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "u": "0"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "u": "0"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "u": "0"
    },
    ""
   ],
   [
    8,
    "line",
    {
     "u": "0",
     "ans": "0"
    },
    ""
   ]
  ],
  "mini": "True",
  "plus": "True",
  "fix": "True",
  "bad": "False",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'g' is not defined",
   "跳过此行后，示例报告 NameError: name 'on' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 0",
   "跳过此行后，示例报告 RecursionError: maximum recursion depth exceeded",
   "跳过此行后，示例报告 UnboundLocalError: cannot access local variable 'ans' where it is not associated with a value",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 0",
   "跳过这行后，输出变为 2",
   "跳过此行后，示例报告 TypeError: unsupported operand type(s) for +=: 'int' and 'NoneType'",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "g": "[[1, 2], [3], [3], []]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "g": "[[1, 2], [3], [3], []]"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "g": "[[1, 2], [3], [3], []]",
     "dist": "{0: 0}"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "g": "[[1, 2], [3], [3], []]",
     "dist": "{0: 0}"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "g": "[[1, 2], [3], [3], []]",
     "dist": "{0: 0}",
     "u": "0"
    },
    ""
   ],
   [
    8,
    "line",
    {
     "g": "[[1, 2], [3], [3], []]",
     "dist": "{0: 0}",
     "u": "0",
     "v": "1"
    },
    ""
   ]
  ],
  "mini": "1",
  "plus": "[1, 2]",
  "fix": "1",
  "bad": "2",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'deque' is not defined",
   "跳过此行后，示例报告 NameError: name 'g' is not defined",
   "跳过此行后，示例报告 NameError: name 'q' is not defined",
   "跳过此行后，示例报告 NameError: name 'dist' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'u' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 {0: 0}",
   "跳过这行后，输出变为 {0: 0, 1: 1, 2: 1}",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "a": "['...', '.#.', '...']"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "['...', '.#.', '...']"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "['...', '.#.', '...']",
     "d": "{(0, 0): 0}"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "a": "['...', '.#.', '...']",
     "d": "{(0, 0): 0}"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "a": "['...', '.#.', '...']",
     "d": "{(0, 0): 0}",
     "r": "0",
     "c": "0"
    },
    ""
   ],
   [
    8,
    "line",
    {
     "a": "['...', '.#.', '...']",
     "d": "{(0, 0): 0}",
     "r": "0",
     "c": "0",
     "x": "1",
     "y": "0"
    },
    ""
   ]
  ],
  "mini": "1",
  "plus": "[(1, 0)]",
  "fix": "-1",
  "bad": "0",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'deque' is not defined",
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'q' is not defined",
   "跳过此行后，示例报告 NameError: name 'd' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'r' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。",
   "跳过这行后，输出变为 -1",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "g": "[[1, 2], [3], [3], []]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "g": "[[1, 2], [3], [3], []]",
     "prev": "{0: None}"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "g": "[[1, 2], [3], [3], []]",
     "prev": "{0: None}"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "g": "[[1, 2], [3], [3], []]",
     "prev": "{0: None}"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "g": "[[1, 2], [3], [3], []]",
     "prev": "{0: None}",
     "u": "0"
    },
    ""
   ],
   [
    8,
    "line",
    {
     "g": "[[1, 2], [3], [3], []]",
     "prev": "{0: None}",
     "u": "0",
     "v": "1"
    },
    ""
   ]
  ],
  "mini": "[0, 1, 3]",
  "plus": "0",
  "fix": "True",
  "bad": "False",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'deque' is not defined",
   "跳过此行后，示例报告 NameError: name 'g' is not defined",
   "跳过此行后，示例报告 NameError: name 'prev' is not defined",
   "跳过此行后，示例报告 NameError: name 'q' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'u' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 []",
   "跳过这行后，输出变为 []",
   "跳过此行后，示例报告 NameError: name 'path' is not defined",
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 []",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "path": "[]",
     "ans": "[]"
    },
    ""
   ],
   [
    10,
    "line",
    {
     "path": "[]",
     "ans": "[]"
    },
    ""
   ],
   [
    3,
    "line",
    {},
    ""
   ],
   [
    6,
    "line",
    {},
    ""
   ],
   [
    7,
    "line",
    {
     "bit": "0"
    },
    ""
   ],
   [
    8,
    "line",
    {
     "bit": "0"
    },
    ""
   ],
   [
    3,
    "line",
    {},
    ""
   ]
  ],
  "mini": "[1, 2]",
  "plus": "[1] [1, 2]",
  "fix": "[[1]]",
  "bad": "[[]]",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'path' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 []",
   "跳过此行后，示例报告 RecursionError: maximum recursion depth exceeded",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 RecursionError: maximum recursion depth exceeded",
   "跳过这行后，输出变为 []",
   "跳过此行后，示例报告 RecursionError: maximum recursion depth exceeded",
   "跳过这行后，输出变为 []",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    10,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "start": "1",
     "path": "[]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "start": "1",
     "path": "[]",
     "need": "3"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "start": "1",
     "path": "[]",
     "need": "3"
    },
    ""
   ],
   [
    8,
    "line",
    {
     "start": "1",
     "path": "[]",
     "need": "3"
    },
    ""
   ],
   [
    9,
    "line",
    {
     "start": "1",
     "path": "[]",
     "need": "3",
     "x": "1"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "start": "2",
     "path": "[1]"
    },
    ""
   ]
  ],
  "mini": "2",
  "plus": "[1, 2, 3]",
  "fix": "True",
  "bad": "False",
  "errorType": "逻辑错误",
  "effects": [
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'need' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。",
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[(0, 6), (1, 3), (3, 5), (5, 7)]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[(0, 6), (1, 3), (3, 5), (5, 7)]",
     "end": "0"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "t": "(0, 6)"
    },
    ""
   ],
   [
    3,
    "return",
    {
     "t": "(0, 6)"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "t": "(1, 3)"
    },
    ""
   ],
   [
    3,
    "return",
    {
     "t": "(1, 3)"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "t": "(3, 5)"
    },
    ""
   ]
  ],
  "mini": "True",
  "plus": "[(1, 2), (2, 4), (0, 8)]",
  "fix": "True",
  "bad": "False",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'end' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。",
   "跳过这行后，输出变为 1 3\n3 5\n0 6\n5 7"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[(0, 2), (0, 3), (2, 6), (3, 5), (5, 8)]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[(0, 2), (0, 3), (2, 6), (3, 5), (5, 8)]",
     "i": "0",
     "end": "0",
     "count": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[(0, 2), (0, 3), (2, 6), (3, 5), (5, 8)]",
     "i": "0",
     "end": "0",
     "count": "0"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[(0, 2), (0, 3), (2, 6), (3, 5), (5, 8)]",
     "i": "0",
     "end": "0",
     "count": "0",
     "far": "0"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "a": "[(0, 2), (0, 3), (2, 6), (3, 5), (5, 8)]",
     "i": "0",
     "end": "0",
     "count": "0",
     "far": "0"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "a": "[(0, 2), (0, 3), (2, 6), (3, 5), (5, 8)]",
     "i": "0",
     "end": "0",
     "count": "0",
     "far": "2"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[(0, 2), (0, 3), (2, 6), (3, 5), (5, 8)]",
     "i": "1",
     "end": "0",
     "count": "0",
     "far": "2"
    },
    ""
   ]
  ],
  "mini": "5",
  "plus": "5",
  "fix": "3",
  "bad": "9",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'end' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'far' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 -1",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "跳过这行后，输出变为 -1",
   "跳过这行后，输出变为 0",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "jobs": "[5, 1, 3]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "jobs": "[5, 1, 3]",
     "elapsed": "0",
     "total": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "jobs": "[5, 1, 3]",
     "elapsed": "0",
     "total": "0",
     "t": "1"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "jobs": "[5, 1, 3]",
     "elapsed": "0",
     "total": "0",
     "t": "1"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "jobs": "[5, 1, 3]",
     "elapsed": "1",
     "total": "0",
     "t": "1"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "jobs": "[5, 1, 3]",
     "elapsed": "1",
     "total": "0",
     "t": "3"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "jobs": "[5, 1, 3]",
     "elapsed": "1",
     "total": "1",
     "t": "3"
    },
    ""
   ]
  ],
  "mini": "7",
  "plus": "[0, 1, 4]",
  "fix": "5",
  "bad": "14",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'jobs' is not defined",
   "跳过此行后，示例报告 NameError: name 'total' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 0",
   "跳过这行后，输出变为 0",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "money": "6"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "money": "6",
     "used": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "money": "6",
     "used": "0",
     "coin": "4"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "money": "2",
     "used": "0",
     "coin": "4",
     "q": "1"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "money": "2",
     "used": "1",
     "coin": "4",
     "q": "1"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "money": "2",
     "used": "1",
     "coin": "3",
     "q": "1"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "money": "2",
     "used": "1",
     "coin": "3",
     "q": "0"
    },
    ""
   ]
  ],
  "mini": "(1, 2)",
  "plus": "6 6",
  "fix": "2",
  "bad": "3",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'money' is not defined",
   "跳过此行后，示例报告 NameError: name 'used' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'q' is not defined",
   "跳过这行后，输出变为 0",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "n": "5"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "n": "5",
     "sticks": "4"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "5",
     "sticks": "4",
     "i": "2"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "n": "5",
     "sticks": "7",
     "i": "2"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "5",
     "sticks": "7",
     "i": "3"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "n": "5",
     "sticks": "10",
     "i": "3"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "5",
     "sticks": "10",
     "i": "4"
    },
    ""
   ]
  ],
  "mini": "7",
  "plus": "13",
  "fix": "10",
  "bad": "13",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'n' is not defined",
   "跳过此行后，示例报告 NameError: name 'sticks' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 4",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "n": "5"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "n": "5",
     "dp": "[0, 0, 0, 0, 0, 0, 0]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "5",
     "dp": "[1, 1, 0, 0, 0, 0, 0]"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "n": "5",
     "dp": "[1, 1, 0, 0, 0, 0, 0]",
     "i": "2"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "5",
     "dp": "[1, 1, 2, 0, 0, 0, 0]",
     "i": "2"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "n": "5",
     "dp": "[1, 1, 2, 0, 0, 0, 0]",
     "i": "3"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "5",
     "dp": "[1, 1, 2, 3, 0, 0, 0]",
     "i": "3"
    },
    ""
   ]
  ],
  "mini": "2",
  "plus": "[1, 1, 2, 3, 5]",
  "fix": "2",
  "bad": "1",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'n' is not defined",
   "跳过此行后，示例报告 NameError: name 'dp' is not defined",
   "跳过这行后，输出变为 0",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 0",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[[5], [8, 1], [2, 3, 9]]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[[5], [8, 1], [2, 3, 9]]",
     "dp": "[2, 3, 9]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[[5], [8, 1], [2, 3, 9]]",
     "dp": "[2, 3, 9]",
     "row": "[8, 1]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "j": "0",
     "x": "8"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "j": "1",
     "x": "1"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[[5], [8, 1], [2, 3, 9]]",
     "dp": "[11, 10]",
     "row": "[8, 1]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[[5], [8, 1], [2, 3, 9]]",
     "dp": "[11, 10]",
     "row": "[8, 1]"
    },
    "[11, 10]\n"
   ]
  ],
  "mini": "11",
  "plus": "[11, 10]",
  "fix": "16",
  "bad": "22",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'dp' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 [2, 3, 9]\n[2, 3, 9]\n2",
   "跳过这行后，输出变为 16",
   "跳过这行后，输出变为 [11, 10]\n[16]"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[-2, 3, -1, 4, -5]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[-2, 3, -1, 4, -5]",
     "end": "-2",
     "best": "-2"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[-2, 3, -1, 4, -5]",
     "end": "-2",
     "best": "-2",
     "x": "3"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[-2, 3, -1, 4, -5]",
     "end": "3",
     "best": "-2",
     "x": "3"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[-2, 3, -1, 4, -5]",
     "end": "3",
     "best": "3",
     "x": "3"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[-2, 3, -1, 4, -5]",
     "end": "3",
     "best": "3",
     "x": "-1"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[-2, 3, -1, 4, -5]",
     "end": "2",
     "best": "3",
     "x": "-1"
    },
    ""
   ]
  ],
  "mini": "3",
  "plus": "-5\n5",
  "fix": "-2",
  "bad": "0",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'end' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 -2",
   "跳过这行后，输出变为 -2",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[3, 1, 2, 2, 5, 4]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[3, 1, 2, 2, 5, 4]",
     "dp": "[1, 1, 1, 1, 1, 1]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[3, 1, 2, 2, 5, 4]",
     "dp": "[1, 1, 1, 1, 1, 1]",
     "i": "0"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[3, 1, 2, 2, 5, 4]",
     "dp": "[1, 1, 1, 1, 1, 1]",
     "i": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[3, 1, 2, 2, 5, 4]",
     "dp": "[1, 1, 1, 1, 1, 1]",
     "i": "1"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[3, 1, 2, 2, 5, 4]",
     "dp": "[1, 1, 1, 1, 1, 1]",
     "i": "1",
     "j": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[3, 1, 2, 2, 5, 4]",
     "dp": "[1, 1, 1, 1, 1, 1]",
     "i": "1",
     "j": "0"
    },
    ""
   ]
  ],
  "mini": "False",
  "plus": "[1, 2]",
  "fix": "1",
  "bad": "2",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'dp' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 1",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {},
    ""
   ],
   [
    7,
    "line",
    {},
    ""
   ],
   [
    4,
    "line",
    {
     "n": "6"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "n": "6"
    },
    ""
   ]
  ],
  "mini": "3",
  "plus": "16 16 1",
  "fix": "6",
  "bad": "5",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'lru_cache' is not defined",
   "移除缓存后，相同参数会重复计算。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 RecursionError: Stack overflow (used 1953 kB)",
   "跳过这行后，输出变为 None\n1",
   "跳过这行后，输出变为 0",
   "跳过这行后，输出变为 13"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "cap": "5"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "cap": "5",
     "dp": "[0, 0, 0, 0, 0, 0]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "cap": "5",
     "dp": "[0, 0, 0, 0, 0, 0]",
     "w": "2",
     "v": "3"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "cap": "5",
     "dp": "[0, 0, 0, 0, 0, 0]",
     "w": "2",
     "v": "3",
     "c": "5"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "cap": "5",
     "dp": "[0, 0, 0, 0, 0, 3]",
     "w": "2",
     "v": "3",
     "c": "5"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "cap": "5",
     "dp": "[0, 0, 0, 0, 0, 3]",
     "w": "2",
     "v": "3",
     "c": "4"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "cap": "5",
     "dp": "[0, 0, 0, 0, 3, 3]",
     "w": "2",
     "v": "3",
     "c": "4"
    },
    ""
   ]
  ],
  "mini": "3",
  "plus": "[0, 0, 3, 0, 3]",
  "fix": "3",
  "bad": "6",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'cap' is not defined",
   "跳过此行后，示例报告 NameError: name 'dp' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 [0, 0, 0, 0, 0, 0]\n[0, 0, 0, 0, 0, 0]\n[0, 0, 0, 0, 0, 0]\n0",
   "跳过这行后，输出变为 8",
   "跳过这行后，输出变为 [0, 0, 3, 3, 3, 3]\n[0, 0, 3, 5, 5, 8]\n[0, 0, 3, 5, 6, 8]"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "cap": "6"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "cap": "6",
     "dp": "[0, 0, 0, 0, 0, 0, 0]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "cap": "6",
     "dp": "[0, 0, 0, 0, 0, 0, 0]",
     "w": "2",
     "v": "3"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "cap": "6",
     "dp": "[0, 0, 0, 0, 0, 0, 0]",
     "w": "2",
     "v": "3",
     "c": "2"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "cap": "6",
     "dp": "[0, 0, 3, 0, 0, 0, 0]",
     "w": "2",
     "v": "3",
     "c": "2"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "cap": "6",
     "dp": "[0, 0, 3, 0, 0, 0, 0]",
     "w": "2",
     "v": "3",
     "c": "3"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "cap": "6",
     "dp": "[0, 0, 3, 3, 0, 0, 0]",
     "w": "2",
     "v": "3",
     "c": "3"
    },
    ""
   ]
  ],
  "mini": "9",
  "plus": "[0, 0, 3, 3, 6, 6, 9]",
  "fix": "6",
  "bad": "3",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'cap' is not defined",
   "跳过此行后，示例报告 NameError: name 'dp' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 [0, 0, 0, 0, 0, 0, 0]",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    6,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "dp": "[0, 0, 0, 0, 0]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "dp": "[0, 0, 0, 0, 0]",
     "c": "4"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "dp": "[0, 0, 0, 0, 3]",
     "c": "4"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "dp": "[0, 0, 0, 0, 3]",
     "c": "3"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "dp": "[0, 0, 0, 3, 3]",
     "c": "3"
    },
    ""
   ]
  ],
  "mini": "[4, 3, 2]",
  "plus": "[0, None, 3]",
  "fix": "-1",
  "bad": "0",
  "errorType": "逻辑错误",
  "effects": [
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'dp' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 [0, 0, 0, 0, 0]\n[0, 0, 0, 0, 0]",
   "跳过这行后，输出变为 None\nNone",
   "跳过这行后，输出变为 [0, 0, 3, 3, 6]",
   "跳过这行后，输出变为 [0, 0, 3, 3, 3]"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "target": "5"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "target": "5",
     "ways": "[1, 0, 0, 0, 0, 0]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "target": "5",
     "ways": "[1, 0, 0, 0, 0, 0]",
     "coin": "1"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "target": "5",
     "ways": "[1, 0, 0, 0, 0, 0]",
     "coin": "1",
     "s": "1"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "target": "5",
     "ways": "[1, 1, 0, 0, 0, 0]",
     "coin": "1",
     "s": "1"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "target": "5",
     "ways": "[1, 1, 0, 0, 0, 0]",
     "coin": "1",
     "s": "2"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "target": "5",
     "ways": "[1, 1, 1, 0, 0, 0]",
     "coin": "1",
     "s": "2"
    },
    ""
   ]
  ],
  "mini": "2",
  "plus": "[1, 1, 2, 2]",
  "fix": "1",
  "bad": "0",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'target' is not defined",
   "跳过此行后，示例报告 NameError: name 'ways' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 0",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[3, 2, 4]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[3, 2, 4]",
     "n": "3"
    },
    ""
   ],
   [
    3,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {},
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[3, 2, 4]",
     "n": "3",
     "d": "[[0, 0, 0], [0, 0, 0], [0, 0, 0]]"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[3, 2, 4]",
     "n": "3",
     "d": "[[0, 0, 0], [0, 0, 0], [0, 0, 0]]",
     "length": "2"
    },
    ""
   ]
  ],
  "mini": "5",
  "plus": "14",
  "fix": "14",
  "bad": "9",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'n' is not defined",
   "跳过此行后，示例报告 NameError: name 'd' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'r' is not defined",
   "跳过此行后，示例报告 NameError: name 'weight' is not defined",
   "跳过这行后，输出变为 0",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "p": "[0, 1, 2, 3, 4]"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "p": "[0, 1, 2, 3, 4]"
    },
    ""
   ],
   [
    8,
    "line",
    {
     "p": "[0, 1, 2, 3, 4]",
     "u": "0",
     "v": "1"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "x": "1"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "x": "1"
    },
    ""
   ],
   [
    6,
    "return",
    {
     "x": "1"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "x": "0"
    },
    ""
   ]
  ],
  "mini": "True",
  "plus": "2",
  "fix": "True",
  "bad": "False",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'p' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。",
   "跳过此行后，示例报告 TypeError: list indices must be integers or slices, not NoneType",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 False False",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "g": "[[(1, 5), (2, 1)], [], [(1, 2)]]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "g": "[[(1, 5), (2, 1)], [], [(1, 2)]]",
     "d": "[0, inf, inf]"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "g": "[[(1, 5), (2, 1)], [], [(1, 2)]]",
     "d": "[0, inf, inf]",
     "heap": "[(0, 0)]"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "g": "[[(1, 5), (2, 1)], [], [(1, 2)]]",
     "d": "[0, inf, inf]",
     "heap": "[(0, 0)]"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "g": "[[(1, 5), (2, 1)], [], [(1, 2)]]",
     "d": "[0, inf, inf]",
     "heap": "[]",
     "cost": "0",
     "u": "0"
    },
    ""
   ],
   [
    9,
    "line",
    {
     "g": "[[(1, 5), (2, 1)], [], [(1, 2)]]",
     "d": "[0, inf, inf]",
     "heap": "[]",
     "cost": "0",
     "u": "0"
    },
    ""
   ]
  ],
  "mini": "3",
  "plus": "(1, 2)",
  "fix": "3",
  "bad": "2",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'heappop' is not defined",
   "跳过此行后，示例报告 NameError: name 'g' is not defined",
   "跳过此行后，示例报告 NameError: name 'd' is not defined",
   "跳过此行后，示例报告 NameError: name 'heap' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'cost' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 [0, inf, inf]",
   "跳过这行后，输出变为 [0, 5, 1]",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "g": "[[2], [2], []]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "g": "[[2], [2], []]",
     "degree": "[0, 0, 0]"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "g": "[[2], [2], []]",
     "degree": "[0, 0, 0]",
     "row": "[2]"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "g": "[[2], [2], []]",
     "degree": "[0, 0, 0]",
     "row": "[2]",
     "v": "2"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "g": "[[2], [2], []]",
     "degree": "[0, 0, 1]",
     "row": "[2]",
     "v": "2"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "g": "[[2], [2], []]",
     "degree": "[0, 0, 1]",
     "row": "[2]",
     "v": "2"
    },
    ""
   ]
  ],
  "mini": "2",
  "plus": "False",
  "fix": "False",
  "bad": "True",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'deque' is not defined",
   "跳过此行后，示例报告 NameError: name 'g' is not defined",
   "跳过此行后，示例报告 NameError: name 'degree' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "跳过此行后，示例报告 NameError: name 'q' is not defined",
   "跳过此行后，示例报告 NameError: name 'order' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'u' is not defined",
   "跳过这行后，输出变为 有环",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 有环",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 有环",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {},
    ""
   ],
   [
    4,
    "line",
    {
     "d": "[-1, -1, -1, -1, -1, -1, -1]"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "d": "[0, -1, -1, -1, -1, 0, -1]"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "d": "[0, -1, -1, -1, -1, 0, -1]"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "d": "[0, -1, -1, -1, -1, 0, -1]",
     "u": "0"
    },
    ""
   ],
   [
    8,
    "line",
    {
     "d": "[0, -1, -1, -1, -1, 0, -1]",
     "u": "0",
     "v": "-1"
    },
    ""
   ]
  ],
  "mini": "2",
  "plus": "[0, 1, 2, 1, 0]",
  "fix": "1",
  "bad": "3",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'deque' is not defined",
   "跳过此行后，示例报告 NameError: name 'q' is not defined",
   "跳过此行后，示例报告 NameError: name 'd' is not defined",
   "跳过这行后，输出变为 [1, 0, 1, 1, 0, 1, 0]",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'u' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。",
   "跳过这行后，输出变为 [0, 1, -1, -1, 1, 0, 1]",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "g": "[[1, 2], [3], [3], [4], []]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "g": "[[1, 2], [3], [3], [4], []]",
     "d": "{0: 0}"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "g": "[[1, 2], [3], [3], [4], []]",
     "d": "{0: 0}",
     "ways": "[1, 0, 0, 0, 0]"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "g": "[[1, 2], [3], [3], [4], []]",
     "d": "{0: 0}",
     "ways": "[1, 0, 0, 0, 0]"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "g": "[[1, 2], [3], [3], [4], []]",
     "d": "{0: 0}",
     "ways": "[1, 0, 0, 0, 0]"
    },
    ""
   ],
   [
    8,
    "line",
    {
     "g": "[[1, 2], [3], [3], [4], []]",
     "d": "{0: 0}",
     "ways": "[1, 0, 0, 0, 0]",
     "u": "0"
    },
    ""
   ]
  ],
  "mini": "2",
  "plus": "[1, 2]",
  "fix": "5",
  "bad": "3",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'deque' is not defined",
   "跳过此行后，示例报告 NameError: name 'g' is not defined",
   "跳过此行后，示例报告 NameError: name 'd' is not defined",
   "跳过此行后，示例报告 NameError: name 'ways' is not defined",
   "跳过此行后，示例报告 NameError: name 'q' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'u' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 KeyError: 1",
   "跳过此行后，示例报告 KeyError: 4",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 3 0",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "n": "4"
    },
    ""
   ],
   [
    11,
    "line",
    {
     "n": "4"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "r": "0"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "r": "0"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "r": "0",
     "ans": "0"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "r": "0",
     "ans": "0",
     "c": "0"
    },
    ""
   ],
   [
    9,
    "line",
    {
     "r": "0",
     "ans": "0",
     "c": "0"
    },
    ""
   ]
  ],
  "mini": "True",
  "plus": "[(-2, 2), (0, 2)]",
  "fix": "True",
  "bad": "False",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'n' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 0",
   "跳过此行后，示例报告 UnboundLocalError: cannot access local variable 'ans' where it is not associated with a value",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 256",
   "跳过这行后，输出变为 0",
   "跳过此行后，示例报告 TypeError: unsupported operand type(s) for +=: 'int' and 'NoneType'",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "n": "36"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "36",
     "ans": "[]"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "n": "36",
     "ans": "[]",
     "i": "1"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "n": "36",
     "ans": "[]",
     "i": "1"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "n": "36",
     "ans": "[1]",
     "i": "1"
    },
    ""
   ],
   [
    8,
    "line",
    {
     "n": "36",
     "ans": "[1]",
     "i": "1"
    },
    ""
   ]
  ],
  "mini": "9",
  "plus": "[(1, 36), (2, 18), (3, 12), (4, 9), (6, 6)]",
  "fix": "[6]",
  "bad": "[6, 6]",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'isqrt' is not defined",
   "跳过此行后，示例报告 NameError: name 'n' is not defined",
   "跳过此行后，示例报告 NameError: name 'ans' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 [9, 12, 18, 36]",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 [1, 2, 3, 4, 6]",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    9,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "n": "49"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "n": "49"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "n": "49",
     "i": "2"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "n": "49",
     "i": "2"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "n": "49",
     "i": "3"
    },
    ""
   ]
  ],
  "mini": "0",
  "plus": "True",
  "fix": "False",
  "bad": "True",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'isqrt' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 True True",
   "跳过这行后，输出变为 False None",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "48",
     "b": "18"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "48",
     "b": "18"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "a": "18",
     "b": "12"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "18",
     "b": "12"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "a": "12",
     "b": "6"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "12",
     "b": "6"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "a": "6",
     "b": "0"
    },
    ""
   ]
  ],
  "mini": "(1, 6)",
  "plus": "6",
  "fix": "6",
  "bad": "12",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'b' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "n": "13"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "n": "13",
     "digits": "''"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "13",
     "digits": "''"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "n": "6",
     "digits": "''",
     "bit": "1"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "n": "6",
     "digits": "'1'",
     "bit": "1"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "6",
     "digits": "'1'",
     "bit": "1"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "n": "3",
     "digits": "'1'",
     "bit": "0"
    },
    ""
   ]
  ],
  "mini": "(6, 1)",
  "plus": "110",
  "fix": "110",
  "bad": "011",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'n' is not defined",
   "跳过此行后，示例报告 NameError: name 'digits' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'bit' is not defined",
   "跳过这行后，输出变为 0",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "n": "60"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "n": "60",
     "ok": "[True, True, True, True, True, True, True, True, True, True,"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "60",
     "ok": "[True, True, True, True, True, True, True, True, True, True,",
     "p": "2"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "n": "60",
     "ok": "[True, True, True, True, True, True, True, True, True, True,",
     "p": "2"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "n": "60",
     "ok": "[True, True, True, True, True, True, True, True, True, True,",
     "p": "2",
     "j": "4"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "n": "60",
     "ok": "[True, True, True, True, False, True, True, True, True, True",
     "p": "2",
     "j": "4"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "n": "60",
     "ok": "[True, True, True, True, False, True, True, True, True, True",
     "p": "2",
     "j": "6"
    },
    ""
   ]
  ],
  "mini": "[2, 3, 5, 7, 9]",
  "plus": "2\n2\n2\n3",
  "fix": "3",
  "bad": "6",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'n' is not defined",
   "跳过此行后，示例报告 NameError: name 'ok' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "3",
     "e": "13",
     "m": "100"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "3",
     "e": "13",
     "m": "100",
     "ans": "1"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "3",
     "e": "13",
     "m": "100",
     "ans": "1"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "3",
     "e": "13",
     "m": "100",
     "ans": "1"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "a": "3",
     "e": "13",
     "m": "100",
     "ans": "3"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "a": "9",
     "e": "13",
     "m": "100",
     "ans": "3"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "9",
     "e": "6",
     "m": "100",
     "ans": "3"
    },
    ""
   ]
  ],
  "mini": "81",
  "plus": "1",
  "fix": "1",
  "bad": "2",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'e' is not defined",
   "跳过此行后，示例报告 NameError: name 'ans' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 1",
   "跳过这行后，输出变为 27",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "lights": "5"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "lights": "5",
     "mask": "2"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "lights": "5",
     "mask": "2"
    },
    "False\n"
   ],
   [
    5,
    "line",
    {
     "lights": "7",
     "mask": "2"
    },
    "False\n"
   ],
   [
    6,
    "line",
    {
     "lights": "7",
     "mask": "2"
    },
    "False\n0b111\n"
   ],
   [
    7,
    "line",
    {
     "lights": "5",
     "mask": "2"
    },
    "False\n0b111\n"
   ],
   [
    7,
    "return",
    {
     "lights": "5",
     "mask": "2"
    },
    "False\n0b111\n0b101\n"
   ]
  ],
  "mini": "0b101",
  "plus": "0b111",
  "fix": "8",
  "bad": "1",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'lights' is not defined",
   "跳过此行后，示例报告 NameError: name 'mask' is not defined",
   "跳过这行后，输出变为 0b111\n0b101",
   "跳过这行后，输出变为 False\n0b101\n0b111",
   "跳过这行后，输出变为 False\n0b101",
   "跳过这行后，输出变为 False\n0b111\n0b111",
   "跳过这行后，输出变为 False\n0b111"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[[1, 2, 3], [4, 5, 6]]"
    },
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[[1, 2, 3], [4, 5, 6]]",
     "p": "[[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[[1, 2, 3], [4, 5, 6]]",
     "p": "[[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]",
     "i": "1"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[[1, 2, 3], [4, 5, 6]]",
     "p": "[[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]",
     "i": "1",
     "j": "1"
    },
    ""
   ]
  ],
  "mini": "10",
  "plus": "10",
  "fix": "10",
  "bad": "11",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'p' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "p": "[[0, 0, 0, 0], [0, 1, 3, 6], [0, 5, 12, 21]]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "p": "[[0, 0, 0, 0], [0, 1, 3, 6], [0, 5, 12, 21]]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "t": "2",
     "l": "2",
     "b": "2",
     "r": "3"
    },
    ""
   ],
   [
    3,
    "return",
    {
     "t": "2",
     "l": "2",
     "b": "2",
     "r": "3"
    },
    ""
   ],
   [
    4,
    "return",
    {
     "p": "[[0, 0, 0, 0], [0, 1, 3, 6], [0, 5, 12, 21]]"
    },
    "11\n"
   ]
  ],
  "mini": "11",
  "plus": "4",
  "fix": "4",
  "bad": "3",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'p' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 None",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "ropes": "[8, 5, 9]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "ropes": "[8, 5, 9]",
     "l": "0",
     "r": "9"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "ropes": "[8, 5, 9]",
     "l": "0",
     "r": "9"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "ropes": "[8, 5, 9]",
     "l": "0",
     "r": "9",
     "m": "5"
    },
    ""
   ],
   [
    5,
    "line",
    {},
    ""
   ],
   [
    5,
    "return",
    {
     "x": "8"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "x": "8"
    },
    ""
   ]
  ],
  "mini": "2",
  "plus": "5",
  "fix": "0",
  "bad": "1",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'ropes' is not defined",
   "跳过此行后，示例报告 NameError: name 'l' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'm' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "last": "{}"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "last": "{}",
     "left": "0",
     "best": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "last": "{}",
     "left": "0",
     "best": "0",
     "r": "0",
     "ch": "'a'"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "last": "{}",
     "left": "0",
     "best": "0",
     "r": "0",
     "ch": "'a'"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "last": "{'a': 0}",
     "left": "0",
     "best": "0",
     "r": "0",
     "ch": "'a'"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "last": "{'a': 0}",
     "left": "0",
     "best": "1",
     "r": "0",
     "ch": "'a'"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "last": "{'a': 0}",
     "left": "0",
     "best": "1",
     "r": "1",
     "ch": "'b'"
    },
    ""
   ]
  ],
  "mini": "ba",
  "plus": "2",
  "fix": "ba",
  "bad": "bba",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'last' is not defined",
   "跳过此行后，示例报告 NameError: name 'left' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 4",
   "跳过这行后，输出变为 4",
   "跳过这行后，输出变为 0",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {},
    ""
   ],
   [
    4,
    "line",
    {
     "p": "[0, 2, 2, 5, 9]"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "p": "[0, 2, 2, 5, 9]",
     "budget": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "p": "[0, 2, 2, 5, 9]",
     "budget": "0"
    },
    "0\n"
   ],
   [
    5,
    "line",
    {
     "p": "[0, 2, 2, 5, 9]",
     "budget": "2"
    },
    "0\n"
   ],
   [
    4,
    "line",
    {
     "p": "[0, 2, 2, 5, 9]",
     "budget": "2"
    },
    "0\n2\n"
   ]
  ],
  "mini": "2",
  "plus": "[0, 2, 2, 5]",
  "fix": "2",
  "bad": "0",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'accumulate' is not defined",
   "跳过此行后，示例报告 NameError: name 'bisect_right' is not defined",
   "跳过此行后，示例报告 NameError: name 'p' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "g": "[[1], [0, 2, 3], [1], [1]]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "g": "[[1], [0, 2, 3], [1], [1]]"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "g": "[[1], [0, 2, 3], [1], [1]]",
     "d": "{0: 0}"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "g": "[[1], [0, 2, 3], [1], [1]]",
     "d": "{0: 0}"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "g": "[[1], [0, 2, 3], [1], [1]]",
     "d": "{0: 0}",
     "u": "0"
    },
    ""
   ],
   [
    8,
    "line",
    {
     "g": "[[1], [0, 2, 3], [1], [1]]",
     "d": "{0: 0}",
     "u": "0",
     "v": "1"
    },
    ""
   ]
  ],
  "mini": "2",
  "plus": "{2}",
  "fix": "-1",
  "bad": "1",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'deque' is not defined",
   "跳过此行后，示例报告 NameError: name 'g' is not defined",
   "跳过此行后，示例报告 NameError: name 'q' is not defined",
   "跳过此行后，示例报告 NameError: name 'd' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'u' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。",
   "跳过这行后，输出变为 -1",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[70, 90, 70, 90, 80]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[70, 90, 70, 90, 80]"
    },
    ""
   ],
   [
    4,
    "return",
    {
     "a": "[70, 90, 70, 90, 80]"
    },
    "3 2\n"
   ]
  ],
  "mini": "90",
  "plus": "2 1",
  "fix": "1",
  "bad": "2",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'Counter' is not defined",
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'freq' is not defined",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "hits": "0",
     "total": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "hits": "0",
     "total": "0",
     "n": "1"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "hits": "0",
     "total": "0",
     "n": "1",
     "k": "1"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "hits": "1",
     "total": "0",
     "n": "1",
     "k": "1"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "hits": "1",
     "total": "1",
     "n": "1",
     "k": "1"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "hits": "1",
     "total": "1",
     "n": "2",
     "k": "1"
    },
    ""
   ]
  ],
  "mini": "2",
  "plus": "4",
  "fix": "3",
  "bad": "2",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'numbers' is not defined",
   "跳过此行后，示例报告 NameError: name 'hits' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'k' is not defined",
   "跳过这行后，输出变为 0 6",
   "跳过这行后，输出变为 5 0",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "n": "6"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "n": "6",
     "ans": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "6",
     "ans": "0",
     "x": "1"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "n": "6",
     "ans": "4",
     "x": "1"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "6",
     "ans": "4",
     "x": "2"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "n": "6",
     "ans": "7",
     "x": "2"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "n": "6",
     "ans": "7",
     "x": "3"
    },
    ""
   ]
  ],
  "mini": "3",
  "plus": "[4, 3, 2, 1]",
  "fix": "3",
  "bad": "4",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'n' is not defined",
   "跳过此行后，示例报告 NameError: name 'ans' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 0",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[1, 2, 3]"
    },
    ""
   ],
   [
    8,
    "line",
    {
     "a": "[1, 2, 3]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "i": "0",
     "left": "3"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "i": "0",
     "left": "3"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "i": "0",
     "left": "3"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "i": "1",
     "left": "3"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "i": "1",
     "left": "3"
    },
    ""
   ]
  ],
  "mini": "0",
  "plus": "[(1, 2)]",
  "fix": "2",
  "bad": "1",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 0",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 RecursionError: maximum recursion depth exceeded",
   "跳过这行后，输出变为 None",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[4, 2, 7]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[4, 2, 7]",
     "l": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[4, 2, 7]",
     "l": "0",
     "r": "0"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[4, 2, 7]",
     "l": "0",
     "r": "0",
     "wrong": "0"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "a": "[4, 2, 7]",
     "l": "0",
     "r": "0",
     "wrong": "0",
     "right": "4"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "a": "[4, 2, 7]",
     "l": "0",
     "r": "0",
     "wrong": "0",
     "right": "4"
    },
    ""
   ],
   [
    8,
    "line",
    {
     "a": "[4, 2, 7]",
     "l": "0",
     "r": "0",
     "wrong": "0",
     "right": "4"
    },
    "0 0 0 4\n"
   ]
  ],
  "mini": "[4]",
  "plus": "8 3",
  "fix": "4",
  "bad": "0",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'wrong' is not defined",
   "跳过此行后，示例报告 NameError: name 'right' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。",
   "跳过这行后，输出变为 0 0 0 4\n0 1 4 6\n0 2 6 13\n1 1 0 2\n1 2 2 9\n2 2 0 7"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[88, 100, 100, 90]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[88, 100, 100, 90]",
     "values": "[100, 90, 88]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[88, 100, 100, 90]",
     "values": "[100, 90, 88]"
    },
    ""
   ],
   [
    4,
    "return",
    {
     "a": "[88, 100, 100, 90]",
     "values": "[100, 90, 88]"
    },
    "90\n"
   ]
  ],
  "mini": "[5, 2]",
  "plus": "2",
  "fix": "7",
  "bad": "9",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'values' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这次跳过它，样例输出未变。请用其他输入检查。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    5,
    "line",
    {},
    ""
   ],
   [
    6,
    "line",
    {
     "t": "30"
    },
    ""
   ],
   [
    2,
    "line",
    {
     "t": "30"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "t": "30",
     "extra": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "t": "30",
     "extra": "0",
     "hours": "0"
    },
    ""
   ],
   [
    4,
    "return",
    {
     "t": "30",
     "extra": "0",
     "hours": "0"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "t": "30"
    },
    "30 0\n"
   ]
  ],
  "mini": "0",
  "plus": "[0, 1, 1, 2]",
  "fix": "8",
  "bad": "4",
  "errorType": "逻辑错误",
  "effects": [
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'extra' is not defined",
   "跳过此行后，示例报告 NameError: name 'hours' is not defined",
   "跳过这行后，输出变为 30 None\n31 None\n90 None\n91 None\n400 None",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[1, -1, 1, 2]",
     "k": "1"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[1, -1, 1, 2]",
     "k": "1",
     "freq": "{0: 1}"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[1, -1, 1, 2]",
     "k": "1",
     "freq": "{0: 1}",
     "s": "0",
     "ans": "0"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[1, -1, 1, 2]",
     "k": "1",
     "freq": "{0: 1}",
     "s": "0",
     "ans": "0",
     "x": "1"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "a": "[1, -1, 1, 2]",
     "k": "1",
     "freq": "{0: 1}",
     "s": "1",
     "ans": "0",
     "x": "1"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "a": "[1, -1, 1, 2]",
     "k": "1",
     "freq": "{0: 1}",
     "s": "1",
     "ans": "1",
     "x": "1"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[1, -1, 1, 2]",
     "k": "1",
     "freq": "{0: 1, 1: 1}",
     "s": "1",
     "ans": "1",
     "x": "1"
    },
    ""
   ]
  ],
  "mini": "5",
  "plus": "[0, 1, 0, 1]",
  "fix": "1",
  "bad": "2",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'freq' is not defined",
   "跳过此行后，示例报告 NameError: name 's' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 0",
   "跳过这行后，输出变为 0",
   "跳过这行后，输出变为 2",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "a": "(0, 0, 0)"
    },
    ""
   ],
   [
    3,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "i": "0"
    },
    ""
   ],
   [
    3,
    "return",
    {
     "i": "1",
     "j": "0"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "i": "1",
     "j": "0"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "i": "1",
     "j": "0"
    },
    ""
   ]
  ],
  "mini": "3",
  "plus": "[(0, 0), (0, 1), (1, 0), (1, 1)]",
  "fix": "3",
  "bad": "2",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'product' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'slow' is not defined",
   "跳过此行后，示例报告 NameError: name 'fast' is not defined",
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "logs": "[('A', 8, 10), ('B', 35, 20), ('C', 25, 30)]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "logs": "[('A', 8, 10), ('B', 35, 20), ('C', 25, 30)]",
     "extra": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "logs": "[('A', 8, 10), ('B', 35, 20), ('C', 25, 30)]",
     "extra": "0",
     "name": "'A'",
     "used": "8",
     "plan": "10"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "logs": "[('A', 8, 10), ('B', 35, 20), ('C', 25, 30)]",
     "extra": "0",
     "name": "'A'",
     "used": "8",
     "plan": "10"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "logs": "[('A', 8, 10), ('B', 35, 20), ('C', 25, 30)]",
     "extra": "0",
     "name": "'B'",
     "used": "35",
     "plan": "20"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "logs": "[('A', 8, 10), ('B', 35, 20), ('C', 25, 30)]",
     "extra": "0",
     "name": "'B'",
     "used": "35",
     "plan": "20"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "logs": "[('A', 8, 10), ('B', 35, 20), ('C', 25, 30)]",
     "extra": "0",
     "name": "'B'",
     "used": "35",
     "plan": "20"
    },
    "B 15\n"
   ]
  ],
  "mini": "0",
  "plus": "5",
  "fix": "5",
  "bad": "3",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'logs' is not defined",
   "跳过此行后，示例报告 NameError: name 'extra' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 15",
   "跳过这行后，输出变为 B 15\n0",
   "跳过这行后，输出变为 B 15"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[2, 1, 2, 2, 1]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[2, 1, 2, 2, 1]",
     "seen": "{}"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[2, 1, 2, 2, 1]",
     "seen": "{}",
     "ans": "0"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[2, 1, 2, 2, 1]",
     "seen": "{}",
     "ans": "0",
     "x": "2"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "a": "[2, 1, 2, 2, 1]",
     "seen": "{}",
     "ans": "0",
     "x": "2",
     "old": "0"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "a": "[2, 1, 2, 2, 1]",
     "seen": "{}",
     "ans": "0",
     "x": "2",
     "old": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[2, 1, 2, 2, 1]",
     "seen": "{2: 1}",
     "ans": "0",
     "x": "2",
     "old": "0"
    },
    ""
   ]
  ],
  "mini": "2",
  "plus": "[0, 0, 1, 2]",
  "fix": "1",
  "bad": "3",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'seen' is not defined",
   "跳过此行后，示例报告 NameError: name 'ans' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'old' is not defined",
   "跳过这行后，输出变为 0",
   "跳过这行后，输出变为 0",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[60, 60, 75, 90, 90]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "a": "[60, 60, 75, 90, 90]",
     "lo": "60",
     "hi": "90"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "a": "[60, 60, 75, 90, 90]",
     "lo": "60",
     "hi": "90",
     "l": "0"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "a": "[60, 60, 75, 90, 90]",
     "lo": "60",
     "hi": "90",
     "l": "0",
     "r": "5"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "a": "[60, 60, 75, 90, 90]",
     "lo": "60",
     "hi": "90",
     "l": "0",
     "r": "5"
    },
    "5\n"
   ],
   [
    4,
    "line",
    {
     "a": "[60, 60, 75, 90, 90]",
     "lo": "60",
     "hi": "60",
     "l": "0",
     "r": "5"
    },
    "5\n"
   ]
  ],
  "mini": "0",
  "plus": "2",
  "fix": "2",
  "bad": "0",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'bisect_left' is not defined",
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'l' is not defined",
   "跳过此行后，示例报告 NameError: name 'r' is not defined",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "a": "[3, 2, 4, 1]"
    },
    ""
   ],
   [
    10,
    "line",
    {
     "a": "[3, 2, 4, 1]"
    },
    ""
   ],
   [
    11,
    "line",
    {
     "a": "[3, 2, 4, 1]",
     "l": "4",
     "r": "10"
    },
    ""
   ],
   [
    12,
    "line",
    {
     "a": "[3, 2, 4, 1]",
     "l": "4",
     "r": "10"
    },
    ""
   ],
   [
    13,
    "line",
    {
     "a": "[3, 2, 4, 1]",
     "l": "4",
     "r": "10",
     "m": "7"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "limit": "7"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "limit": "7",
     "d": "1",
     "s": "0"
    },
    ""
   ]
  ],
  "mini": "4",
  "plus": "True True",
  "fix": "8",
  "bad": "6",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 UnboundLocalError: cannot access local variable 's' where it is not associated with a value",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 4",
   "跳过这行后，输出变为 9",
   "跳过这行后，输出变为 4",
   "跳过此行后，示例报告 TypeError: '<=' not supported between instances of 'NoneType' and 'int'",
   "跳过此行后，示例报告 NameError: name 'l' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过此行后，示例报告 NameError: name 'm' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "试跑未在 6000 步内结束，检查循环更新或递归终点。",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "grid": "['...', '.#.', '...']"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "grid": "['...', '.#.', '...']",
     "dp": "[1, 0, 0]"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "grid": "['...', '.#.', '...']",
     "dp": "[1, 0, 0]",
     "row": "'...'"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "grid": "['...', '.#.', '...']",
     "dp": "[1, 0, 0]",
     "row": "'...'",
     "j": "0",
     "ch": "'.'"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "grid": "['...', '.#.', '...']",
     "dp": "[1, 0, 0]",
     "row": "'...'",
     "j": "0",
     "ch": "'.'"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "grid": "['...', '.#.', '...']",
     "dp": "[1, 0, 0]",
     "row": "'...'",
     "j": "0",
     "ch": "'.'"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "grid": "['...', '.#.', '...']",
     "dp": "[1, 0, 0]",
     "row": "'...'",
     "j": "1",
     "ch": "'.'"
    },
    ""
   ]
  ],
  "mini": "2",
  "plus": "[1, 0, 1]",
  "fix": "0",
  "bad": "2",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'grid' is not defined",
   "跳过此行后，示例报告 NameError: name 'dp' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 4",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 0",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {
     "s": "'aabcbde'"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "s": "'aabcbde'"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "s": "'aabcbde'",
     "ch": "'a'"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "s": "'aabcbde'",
     "ch": "'a'"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "s": "'aabcbde'",
     "ch": "'a'"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "s": "'aabcbde'",
     "ch": "'a'"
    },
    ""
   ]
  ],
  "mini": "2",
  "plus": "['b', 'c']",
  "fix": "z",
  "bad": "a",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'Counter' is not defined",
   "跳过此行后，示例报告 NameError: name 's' is not defined",
   "跳过此行后，示例报告 NameError: name 'counts' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。",
   "跳过这行后，输出变为 c\nd\ne\n-1",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这次跳过它，样例输出未变。请用其他输入检查。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {},
    ""
   ],
   [
    4,
    "line",
    {},
    ""
   ],
   [
    5,
    "line",
    {},
    "['B', 'E']\n"
   ],
   [
    6,
    "line",
    {},
    "['B', 'E']\n['D']\n"
   ],
   [
    6,
    "return",
    {},
    "['B', 'E']\n['D']\n2 4\n"
   ]
  ],
  "mini": "['B']",
  "plus": "['A1']",
  "fix": "1",
  "bad": "2",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'all_ids' is not defined",
   "跳过此行后，示例报告 NameError: name 'first' is not defined",
   "跳过此行后，示例报告 NameError: name 'after' is not defined",
   "跳过这行后，输出变为 ['D']\n2 4",
   "跳过这行后，输出变为 ['B', 'E']\n2 4",
   "跳过这行后，输出变为 ['B', 'E']\n['D']"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "sessions": "[(10, 30), (45, 60), (75, 90)]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "sessions": "[(10, 30), (45, 60), (75, 90)]",
     "end": "0",
     "best": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "sessions": "[(10, 30), (45, 60), (75, 90)]",
     "end": "0",
     "best": "0",
     "l": "10",
     "r": "30"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "sessions": "[(10, 30), (45, 60), (75, 90)]",
     "end": "0",
     "best": "10",
     "l": "10",
     "r": "30"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "sessions": "[(10, 30), (45, 60), (75, 90)]",
     "end": "30",
     "best": "10",
     "l": "10",
     "r": "30"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "sessions": "[(10, 30), (45, 60), (75, 90)]",
     "end": "30",
     "best": "10",
     "l": "45",
     "r": "60"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "sessions": "[(10, 30), (45, 60), (75, 90)]",
     "end": "30",
     "best": "15",
     "l": "45",
     "r": "60"
    },
    ""
   ]
  ],
  "mini": "15",
  "plus": "60",
  "fix": "30",
  "bad": "15",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'sessions' is not defined",
   "跳过此行后，示例报告 NameError: name 'best' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这次跳过它，样例输出未变。请用其他输入检查。",
   "跳过这行后，输出变为 120",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {},
    ""
   ],
   [
    3,
    "line",
    {},
    ""
   ],
   [
    4,
    "line",
    {},
    ""
   ],
   [
    5,
    "line",
    {
     "k": "'读题'"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "k": "'读题'"
    },
    "读题 -1\n"
   ],
   [
    5,
    "line",
    {
     "k": "'超时'"
    },
    "读题 -1\n"
   ],
   [
    4,
    "line",
    {
     "k": "'超时'"
    },
    "读题 -1\n超时 1\n"
   ]
  ],
  "mini": "0",
  "plus": "['超时', '输入', '边界']",
  "fix": "-1",
  "bad": "0",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'Counter' is not defined",
   "跳过此行后，示例报告 NameError: name 'a' is not defined",
   "跳过此行后，示例报告 NameError: name 'b' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "coins": "[1, 3, 4]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "coins": "[1, 3, 4]",
     "n": "6"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "coins": "[1, 3, 4]",
     "n": "6",
     "dp": "[0, 7, 7, 7, 7, 7, 7]"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "coins": "[1, 3, 4]",
     "n": "6",
     "dp": "[0, 7, 7, 7, 7, 7, 7]",
     "s": "1"
    },
    ""
   ],
   [
    6,
    "line",
    {
     "coins": "[1, 3, 4]",
     "n": "6",
     "dp": "[0, 7, 7, 7, 7, 7, 7]",
     "s": "1",
     "c": "1"
    },
    ""
   ],
   [
    7,
    "line",
    {
     "coins": "[1, 3, 4]",
     "n": "6",
     "dp": "[0, 7, 7, 7, 7, 7, 7]",
     "s": "1",
     "c": "1"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "coins": "[1, 3, 4]",
     "n": "6",
     "dp": "[0, 1, 7, 7, 7, 7, 7]",
     "s": "1",
     "c": "1"
    },
    ""
   ]
  ],
  "mini": "2",
  "plus": "2",
  "fix": "-1",
  "bad": "0",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'coins' is not defined",
   "跳过此行后，示例报告 NameError: name 'n' is not defined",
   "跳过此行后，示例报告 NameError: name 'dp' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 -1",
   "跳过这行后，程序没有输出。"
  ]
 },
 {
  "frames": [
   [
    1,
    "line",
    {},
    ""
   ],
   [
    2,
    "line",
    {
     "days": "[1, 1, 0, 1, 1, 1, 0]"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "days": "[1, 1, 0, 1, 1, 1, 0]",
     "run": "0",
     "best": "0"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "days": "[1, 1, 0, 1, 1, 1, 0]",
     "run": "0",
     "best": "0",
     "x": "1"
    },
    ""
   ],
   [
    5,
    "line",
    {
     "days": "[1, 1, 0, 1, 1, 1, 0]",
     "run": "0",
     "best": "0",
     "x": "1"
    },
    ""
   ],
   [
    8,
    "line",
    {
     "days": "[1, 1, 0, 1, 1, 1, 0]",
     "run": "1",
     "best": "0",
     "x": "1"
    },
    ""
   ],
   [
    3,
    "line",
    {
     "days": "[1, 1, 0, 1, 1, 1, 0]",
     "run": "1",
     "best": "1",
     "x": "1"
    },
    ""
   ],
   [
    4,
    "line",
    {
     "days": "[1, 1, 0, 1, 1, 1, 0]",
     "run": "1",
     "best": "1",
     "x": "1"
    },
    ""
   ]
  ],
  "mini": "3",
  "plus": "3",
  "fix": "3",
  "bad": "0",
  "errorType": "逻辑错误",
  "effects": [
   "跳过此行后，示例报告 NameError: name 'days' is not defined",
   "跳过此行后，示例报告 NameError: name 'run' is not defined",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 0",
   "这行控制下方的缩进块。保留缩进块时不能单独删掉它。",
   "跳过这行后，输出变为 5",
   "跳过这行后，输出变为 0",
   "跳过这行后，程序没有输出。"
  ]
 }
]
