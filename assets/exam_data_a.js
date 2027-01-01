window.EXAM_DATA_A = [
  {
    "id": "Q001",
    "part": "part1",
    "topic": "数制转换与 8421 BCD 码辨析",
    "type": "choice",
    "difficulty": "basic",
    "isTrap": false,
    "questionHtml": "将十进制数 $(39.75)_{10}$ 分别转换为<strong>二进制数</strong>和<strong>8421 BCD 码</strong>，下列结果完全正确的是（ ）。",
    "options": [
      "A. 二进制 $(100111.11)_2$；8421 BCD 码 $(0011\\,1001.0111\\,0101)_{8421BCD}$",
      "B. 二进制 $(100111.11)_2$；8421 BCD 码 $(0011\\,1001.1100)_{8421BCD}$",
      "C. 二进制 $(100111.101)_2$；8421 BCD 码 $(0011\\,1001.0111\\,0101)_{8421BCD}$",
      "D. 二进制 $(101111.11)_2$；8421 BCD 码 $(0011\\,1001.0111\\,0101)_{8421BCD}$"
    ],
    "hint": "数制转换看整除/乘2取整；8421 BCD 码是十进制每一位独立用 4 位二进制编码，小数部分同样按位编码！",
    "answer": "A",
    "analysisHtml": "<p><strong>第一步：十进制转二进制（数值转换）。</strong></p><ul><li>整数部分 $39 = 32 + 4 + 2 + 1 = (100111)_2$。</li><li>小数部分 $0.75 \\times 2 = 1.5$（取 $1$），$0.5 \\times 2 = 1.0$（取 $1$），故 $(0.75)_{10} = (0.11)_2$。</li><li>合并得 $(39.75)_{10} = (100111.11)_2$。</li></ul><p><strong>第二步：十进制转 8421 BCD 码（按位编码）。</strong></p><ul><li>每一位十进制数字独立写成 4 位二进制：$3 \\to 0011$，$9 \\to 1001$，$7 \\to 0111$，$5 \\to 0101$。</li><li>合并得 $(0011\\,1001.0111\\,0101)_{8421BCD}$。</li></ul><p><strong>防阴点：</strong>切勿把小数部分 $0.75$ 当成二进制小数 $0.11$ 再补零成 $1100$（选项 B 的陷阱）。</p>"
  },
  {
    "id": "Q002",
    "part": "part1",
    "topic": "补码表示与边界值 -128 陷阱",
    "type": "fill",
    "difficulty": "basic",
    "isTrap": true,
    "questionHtml": "在 8 位带符号二进制数（最高位为符号位）中：<br/>(1) 十进制数 $-53$ 的原码为 <code>________</code>，补码为 <code>________</code>；<br/>(2) 十进制数 $-128$ 的 8 位补码为 <code>________</code>，能表示的最大正数为 <code>________</code>。",
    "hint": "负数原码转补码口诀：符号位不变，其余各位取反加 1；注意 8 位补码范围为 -128 ~ +127。",
    "answer": "(1) 10110101, 11001011；(2) 10000000, +127 (01111111)",
    "analysisHtml": "<p><strong>第一步：求 $-53$ 的 8 位原码与补码。</strong></p><ul><li>先写绝对值 $53 = 32 + 16 + 4 + 1 = (0110101)_2$。</li><li>符号位取 $1$，得 8 位原码：<code>10110101</code>。</li><li>符号位不变，数值位按位取反得反码：<code>11001010</code>；末位加 $1$ 得补码：<code>11001011</code>。</li></ul><p><strong>第二步：防阴边界 $-128$。</strong></p><ul><li>8 位原码/反码的表示范围都是 $-127 \\sim +127$（存在 $+0$ 和 $-0$ 两种零），因此 <strong>$-128$ 没有 8 位原码和反码</strong>！</li><li>8 位补码消除了 $-0$，将 <code>10000000</code> 规定为 $-128$（模 $2^8=256$ 下，$256 - 128 = 128 = (10000000)_2$）。</li><li>最大正数为 $+127$（补码 <code>01111111</code>）。</li></ul>"
  },
  {
    "id": "Q003",
    "part": "part1",
    "topic": "补码加减法与溢出判别",
    "type": "choice",
    "difficulty": "medium",
    "isTrap": true,
    "questionHtml": "设机器字长为 8 位（含 1 位符号位），已知 $[X]_补 = 1011\\,0101$，$[Y]_补 = 1011\\,1100$。采用<strong>双符号位法（变形补码）</strong>计算 $[X+Y]_补$，其结果与溢出判断正确的是（ ）。",
    "options": [
      "A. 双符号位结果为 10 0111 0001，发生负溢出（结果无效）",
      "B. 双符号位结果为 11 0111 0001，未溢出，真值为 -143",
      "C. 双符号位结果为 01 0111 0001，发生正溢出（结果无效）",
      "D. 双符号位结果为 10 0111 0001，未溢出，真值为 -15"
    ],
    "hint": "双符号位 00 表示正、11 表示负；01 表示正溢出，10 表示负溢出（丢弃最高进位）。",
    "answer": "A",
    "analysisHtml": "<p><strong>第一步：还原真值。</strong></p><ul><li>$[X]_补 = 1011\\,0101 \\Rightarrow X = -75$。</li><li>$[Y]_补 = 1011\\,1100 \\Rightarrow Y = -68$。</li><li>两者相加真实值为 $-75 + (-68) = -143 \\lt -128$，超出 8 位补码表示范围 $[-128, +127]$，必然发生<strong>负溢出</strong>。</li></ul><p><strong>第二步：双符号位验证。</strong></p><ul><li>$[X]_{变补} = 11\\,011\\,0101$，$[Y]_{变补} = 11\\,011\\,1100$。</li><li>相加：$11\\,0110101 + 11\\,0111100 = (1)10\\,0111\\,0001$（最高位自然进位丢弃）。</li><li>双符号位为 <code>10</code>（两符号位不相同），明确判别为<strong>负溢出</strong>，运算结果无效。</li></ul><p><strong>防阴点：</strong>单符号位相加时若不判溢出，直接看结果 <code>01110001</code>（$+113$）会误以为两个负数相加得到了正数。</p>"
  },
  {
    "id": "Q004",
    "part": "part1",
    "topic": "格雷码构造与双向转换",
    "type": "choice",
    "difficulty": "basic",
    "isTrap": false,
    "questionHtml": "将 4 位自然二进制码 $(1011)_2$ 转换为格雷码，以及将 4 位格雷码 $(1010)_{Gray}$ 转换回自然二进制码，结果分别是（ ）。",
    "options": [
      "A. 格雷码 1110；自然二进制 1100",
      "B. 格雷码 1101；自然二进制 1100",
      "C. 格雷码 1110；自然二进制 1110",
      "D. 格雷码 0110；自然二进制 1001"
    ],
    "hint": "二进制转格雷码：最高位不变，其余各位等于相邻高位与本位异或；格雷码转二进制：最高位不变，其余各位等于前一位二进制与当前格雷码异或。",
    "answer": "A",
    "analysisHtml": "<p><strong>第一步：自然二进制 $(B_3 B_2 B_1 B_0) = 1011$ 转格雷码 $(G_3 G_2 G_1 G_0)$。</strong></p><ul><li>$G_3 = B_3 = 1$</li><li>$G_2 = B_3 \\oplus B_2 = 1 \\oplus 0 = 1$</li><li>$G_1 = B_2 \\oplus B_1 = 0 \\oplus 1 = 1$</li><li>$G_0 = B_1 \\oplus B_0 = 1 \\oplus 1 = 0$</li><li>得格雷码：<code>1110</code>。</li></ul><p><strong>第二步：格雷码 $(G_3 G_2 G_1 G_0) = 1010$ 转自然二进制 $(B_3 B_2 B_1 B_0)$。</strong></p><ul><li>$B_3 = G_3 = 1$</li><li>$B_2 = B_3 \\oplus G_2 = 1 \\oplus 0 = 1$</li><li>$B_1 = B_2 \\oplus G_1 = 1 \\oplus 1 = 0$</li><li>$B_0 = B_1 \\oplus G_0 = 0 \\oplus 0 = 0$</li><li>得自然二进制：<code>1100</code>。</li></ul>"
  },
  {
    "id": "Q005",
    "part": "part1",
    "topic": "多种 BCD 码（8421/5421/2421/余3码）辨析",
    "type": "short",
    "difficulty": "medium",
    "isTrap": true,
    "questionHtml": "已知一个 4 位二进制代码为 <code>1011</code>，请分别判断它在 <strong>8421 码</strong>、<strong>5421 码</strong>、<strong>2421 码</strong> 和 <strong>余 3 码</strong> 中所代表的十进制数字（若为非法码则注明“非法”）。",
    "hint": "8421 码仅使用 0000~1001；5421 码按权相加 5+0+2+1；2421 码按 2+0+2+1 且教材约定 5~9 高位为 1；余 3 码等于 8421 码加 3。",
    "answer": "8421 码：非法；5421 码：8；2421 码：5；余 3 码：8",
    "analysisHtml": "<p><strong>逐一对照课程第 2 讲码表（lec02）：</strong></p><ul><li><strong>8421 码：</strong>权重 $8,4,2,1$，合法范围仅为 $0000 \\sim 1001$（$0 \\sim 9$）。<code>1011</code> 对应数值 $11$，属于<strong>非法（伪码）</strong>。</li><li><strong>5421 码：</strong>权重 $5,4,2,1$，$1\\times 5 + 0\\times 4 + 1\\times 2 + 1\\times 1 = 8$，合法，表示 <strong>8</strong>。</li><li><strong>2421 码：</strong>权重 $2,4,2,1$，教材规定 $0\\sim 4$ 用 $0000\\sim 0100$，$5\\sim 9$ 用 $1011\\sim 1111$（满足自反性/9 的补码对称）。<code>1011</code> 对应 $1\\times 2 + 0\\times 4 + 1\\times 2 + 1\\times 1 = 5$，表示 <strong>5</strong>。</li><li><strong>余 3 码：</strong>由 8421 码加 $0011(3)$ 得到，$1011 - 0011 = 1000$，对应十进制 <strong>8</strong>。</li></ul><p><strong>防阴点：</strong>2421 码中数值 $5$ 既可以凑成 $0101$ 也可以凑成 $1011$，但标准 2421 码为了保持对 $9$ 的自反性（按位取反即得 $9-N$），规定 $5\\sim 9$ 必须高位为 $1$，故 $5$ 为 <code>1011</code>。</p>"
  },
  {
    "id": "Q006",
    "part": "part1",
    "topic": "8421 BCD 码加法加 6 修正陷阱",
    "type": "fill",
    "difficulty": "medium",
    "isTrap": true,
    "questionHtml": "用 8421 BCD 码计算 $79 + 88$：<br/>(1) 个位相加 $1001 + 1000 = 1\\,0001$，低 4 位虽为 <code>0001</code>（小于 9），但因为产生了 <code>________</code>，所以个位 <code>________</code>（填“需要”或“不需要”）加 <code>0110</code> 修正；<br/>(2) 最终两位十进制数的 8421 BCD 码结果为 <code>________</code>（含百位）。",
    "hint": "8421 BCD 加法修正的充要条件：本位和大于 9（1010~1111） OR 产生向高位的进位（C=1）。",
    "answer": "(1) 进位（向十位的进位 C=1）, 需要；(2) 0001 0110 0111",
    "analysisHtml": "<p><strong>第一步：个位运算（经典防阴点！）。</strong></p><ul><li>$9 + 8 = 1001 + 1000 = (1\\,0001)_2$。</li><li>很多同学只记“大于 9 才加 6”，看到低 4 位 <code>0001</code> 小于 9 就忘了修正！实际上 1 位进位权重是 $16$ 而不是 $10$，多走了 6 个状态，因此<strong>只要产生进位 $C=1$，就必须加 6（<code>0110</code>）修正</strong>：$0001 + 0110 = 0111$（7），同时向十位进 $1$。</li></ul><p><strong>第二步：十位运算。</strong></p><ul><li>十位为 $7 + 8 + 1(\\text{进位}) = 0111 + 1000 + 0001 = (1\\,0000)_2$。</li><li>同样产生了进位 $C=1$，故低 4 位需加 <code>0110</code> 修正：$0000 + 0110 = 0110$（6），向百位进 $1$。</li></ul><p><strong>第三步：结果核对。</strong></p><ul><li>$79 + 88 = 167$，对应 8421 BCD 码为 <code>0001 0110 0111</code>。</li></ul>"
  },
  {
    "id": "Q007",
    "part": "part1",
    "topic": "最小项与最大项基本性质",
    "type": "choice",
    "difficulty": "basic",
    "isTrap": false,
    "questionHtml": "对于 4 变量逻辑函数 $F(A,B,C,D)$，已知其最小项表达式为 $F = \\sum m(0, 2, 5, 7, 10, 14)$，则其等价的<strong>标准或与式（最大项之积）</strong>为（ ）。",
    "options": [
      "A. $\\prod M(1, 3, 4, 6, 8, 9, 11, 12, 13, 15)$",
      "B. $\\prod M(0, 2, 5, 7, 10, 14)$",
      "C. $\\prod M(1, 3, 4, 6, 8, 9, 10, 11, 12, 13, 15)$",
      "D. $\\sum M(1, 3, 4, 6, 8, 9, 11, 12, 13, 15)$"
    ],
    "hint": "最小项与最大项编号互补：F 中未出现的最小项编号，恰好是 F 的最大项编号。",
    "answer": "A",
    "analysisHtml": "<p><strong>原理解析：</strong></p><ul><li>4 变量共有 $2^4 = 16$ 个最小项（$m_0 \\sim m_{15}$）。</li><li>反函数 $\\overline{F}$ 包含剩余的 10 个最小项：$\\overline{F} = \\sum m(1, 3, 4, 6, 8, 9, 11, 12, 13, 15)$。</li><li>根据摩根定律和最小项与最大项的互补关系 $\\overline{m_i} = M_i$，对 $\\overline{F}$ 两边取反得：$$F = \\prod M(1, 3, 4, 6, 8, 9, 11, 12, 13, 15)$$</li></ul>"
  },
  {
    "id": "Q008",
    "part": "part1",
    "topic": "卡诺图高低位顺序反转陷阱",
    "type": "choice",
    "difficulty": "medium",
    "isTrap": true,
    "questionHtml": "已知逻辑函数 $F(D, C, B, A) = \\sum m(0, 1, 4, 5, 12, 13)$（<strong>注意自变量排列顺序为 $D$ 在最高位，$A$ 在最低位</strong>），则 $F$ 的最简与或式为（ ）。",
    "options": [
      "A. $\\overline{D}\\,\\overline{B} + C\\overline{B}$",
      "B. $\\overline{A}\\,\\overline{C} + B\\overline{C}$",
      "C. $\\overline{D}\\,\\overline{C} + B\\overline{A}$",
      "D. $\\overline{A}\\,\\overline{B} + C\\overline{D}$"
    ],
    "hint": "最小项编号永远按题干括号中变量顺序（左边高位、右边低位）对应 DCBA！先写出每个最小项对应的 DCBA 二进制，再填图。",
    "answer": "A",
    "analysisHtml": "<p><strong>防阴核心：</strong>题干给出 $F(D,C,B,A)$，因此 $D$ 是 $2^3=8$ 位，$C$ 是 $2^2=4$ 位，$B$ 是 $2^1=2$ 位，$A$ 是 $2^0=1$ 位！切忌习惯性套用 $ABCD$ 顺序。</p><p><strong>第一步：列出最小项对应的 $(D,C,B,A)$ 取值：</strong></p><ul><li>$m_0 = 0000$，$m_1 = 0001$</li><li>$m_4 = 0100$，$m_5 = 0101$</li><li>$m_{12} = 1100$，$m_{13} = 1101$</li></ul><p><strong>第二步：按 $DC$ 为行、$BA$ 为列画卡诺图（格雷码顺序 00, 01, 11, 10）：</strong></p><svg viewBox=\"0 0 320 200\" style=\"max-width:320px;display:block;margin:8px auto;\"><rect x=\"60\" y=\"30\" width=\"200\" height=\"140\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><line x1=\"60\" y1=\"65\" x2=\"260\" y2=\"65\" stroke=\"currentColor\"/><line x1=\"60\" y1=\"100\" x2=\"260\" y2=\"100\" stroke=\"currentColor\"/><line x1=\"60\" y1=\"135\" x2=\"260\" y2=\"135\" stroke=\"currentColor\"/><line x1=\"110\" y1=\"30\" x2=\"110\" y2=\"170\" stroke=\"currentColor\"/><line x1=\"160\" y1=\"30\" x2=\"160\" y2=\"170\" stroke=\"currentColor\"/><line x1=\"210\" y1=\"30\" x2=\"210\" y2=\"170\" stroke=\"currentColor\"/><line x1=\"20\" y1=\"10\" x2=\"60\" y2=\"30\" stroke=\"currentColor\"/><text x=\"18\" y=\"28\" font-size=\"12\" fill=\"currentColor\">DC</text><text x=\"42\" y=\"18\" font-size=\"12\" fill=\"currentColor\">BA</text><text x=\"80\" y=\"22\" font-size=\"12\" fill=\"currentColor\">00</text><text x=\"130\" y=\"22\" font-size=\"12\" fill=\"currentColor\">01</text><text x=\"180\" y=\"22\" font-size=\"12\" fill=\"currentColor\">11</text><text x=\"230\" y=\"22\" font-size=\"12\" fill=\"currentColor\">10</text><text x=\"32\" y=\"52\" font-size=\"12\" fill=\"currentColor\">00</text><text x=\"32\" y=\"87\" font-size=\"12\" fill=\"currentColor\">01</text><text x=\"32\" y=\"122\" font-size=\"12\" fill=\"currentColor\">11</text><text x=\"32\" y=\"157\" font-size=\"12\" fill=\"currentColor\">10</text><text x=\"82\" y=\"53\" font-size=\"14\" font-weight=\"bold\" fill=\"#2563eb\">1</text><text x=\"132\" y=\"53\" font-size=\"14\" font-weight=\"bold\" fill=\"#2563eb\">1</text><text x=\"182\" y=\"53\" font-size=\"14\" fill=\"currentColor\">0</text><text x=\"232\" y=\"53\" font-size=\"14\" fill=\"currentColor\">0</text><text x=\"82\" y=\"88\" font-size=\"14\" font-weight=\"bold\" fill=\"#2563eb\">1</text><text x=\"132\" y=\"88\" font-size=\"14\" font-weight=\"bold\" fill=\"#2563eb\">1</text><text x=\"182\" y=\"88\" font-size=\"14\" fill=\"currentColor\">0</text><text x=\"232\" y=\"88\" font-size=\"14\" fill=\"currentColor\">0</text><text x=\"82\" y=\"123\" font-size=\"14\" font-weight=\"bold\" fill=\"#dc2626\">1</text><text x=\"132\" y=\"123\" font-size=\"14\" font-weight=\"bold\" fill=\"#dc2626\">1</text><text x=\"182\" y=\"123\" font-size=\"14\" fill=\"currentColor\">0</text><text x=\"232\" y=\"123\" font-size=\"14\" fill=\"currentColor\">0</text><text x=\"82\" y=\"158\" font-size=\"14\" fill=\"currentColor\">0</text><text x=\"132\" y=\"158\" font-size=\"14\" fill=\"currentColor\">0</text><text x=\"182\" y=\"158\" font-size=\"14\" fill=\"currentColor\">0</text><text x=\"232\" y=\"158\" font-size=\"14\" fill=\"currentColor\">0</text><rect x=\"65\" y=\"34\" width=\"90\" height=\"62\" rx=\"8\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><rect x=\"68\" y=\"69\" width=\"84\" height=\"62\" rx=\"8\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/></svg><p><strong>第三步：画圈化简：</strong></p><ul><li>蓝圈（$DC=00,01$ 且 $BA=00,01$）：消去 $C,A$，得 $\\overline{D}\\,\\overline{B}$。</li><li>红圈（$DC=01,11$ 且 $BA=00,01$）：消去 $D,A$，得 $C\\overline{B}$。</li><li>最简与或式：$F = \\overline{D}\\,\\overline{B} + C\\overline{B}$（若错按 $ABCD$ 顺序填图，会误选 B）。</li></ul>"
  },
  {
    "id": "Q009",
    "part": "part1",
    "topic": "含约束项的卡诺图化简（8421 BCD 质数判别）",
    "type": "design",
    "difficulty": "medium",
    "isTrap": true,
    "questionHtml": "设输入 $A,B,C,D$（$A$ 为最高位）为一位 8421 BCD 码，设计一个逻辑电路：当输入的十进制数为<strong>质数</strong>（$2, 3, 5, 7$）时，输出 $F=1$，其余有效输入时 $F=0$。请写出约束条件，并用卡诺图求出最简与或式。",
    "hint": "注意：1 不是质数！0 也不是质数！10~15 为 8421 BCD 非法码，作为无关项 × 处理。",
    "answer": "约束条件：AB + AC = 0（即 m10~m15 为无关项）；最简与或式：F = \\overline{B}C + BD",
    "analysisHtml": "<p><strong>第一步：确定最小项与约束项（防阴点：质数不含 1！）。</strong></p><ul><li>0~9 中的质数为 $2, 3, 5, 7$，对应最小项 $m_2, m_3, m_5, m_7$。</li><li>10~15 为 8421 BCD 伪码，不会出现，故无关项为 $\\sum d(10,11,12,13,14,15)$，对应约束方程 $AB + AC = 0$。</li></ul><p><strong>第二步：填入 $AB/CD$ 卡诺图并圈组化简：</strong></p><ul><li>$m_2(0010), m_3(0011)$ 与 $m_{10}(1010), m_{11}(1011)$ 是两组 `×` 相邻！合并成 4 格圈，消去 $A, D$，得 $\\overline{B}C$？等等！仔细检查 $m_{10}, m_{11}$ 是否能圈！</li><li>核对：$m_2=0010, m_3=0011, m_{10}=1010, m_{11}=1011$ 确实是同一列 $CD=10,11$ 的上下行 $AB=00, 10$！因此 4 格圈得 <strong>$\\overline{B}C$</strong>（比 $\\overline{A}\\,\\overline{B}C$ 更简！）。</li><li>再看 $m_5(0101), m_7(0111)$ 与 $m_{13}(1101), m_{15}(1111)$：位于 $AB=01, 11$ 且 $CD=01, 11$，合并成 4 格圈，消去 $A, C$，得 <strong>$BD$</strong>！</li><li>等等！检查 $F = \\overline{B}C + BD$ 在 $0\\sim 9$ 时的取值：$m_0(0), m_1(0), m_2(1), m_3(1), m_4(0), m_5(1), m_6(0), m_7(1), m_8(0), m_9(0)$！完全正确！</li></ul><p><strong>防阴点：</strong>若忘记利用无关项 $m_{10}, m_{11}, m_{13}, m_{15}$，就会得出 3 变量的 $\\overline{A}\\,\\overline{B}C + \\overline{A}BD$，多用了两个输入端，扣分！利用无关项后最简为 $F = \\overline{B}C + BD$。</p>"
  },
  {
    "id": "Q010",
    "part": "part1",
    "topic": "卡诺图四角相邻与最简或与式求解",
    "type": "design",
    "difficulty": "hard",
    "isTrap": true,
    "questionHtml": "已知 4 变量逻辑函数 $F(A,B,C,D) = \\sum m(0, 2, 5, 7, 8, 10, 13, 15)$：<br/>(1) 用卡诺图求 $F$ 的<strong>最简与或式</strong>；<br/>(2) 用卡诺图求 $F$ 的<strong>最简或与式</strong>。",
    "hint": "四角 m0, m2, m8, m10 逻辑相邻可圈成 4 格；求最简或与式可先对卡诺图中的 0 格画圈求出反函数最简与或式，再用摩根定律取反。",
    "answer": "(1) F = \\overline{B}\\,\\overline{D} + BD；(2) F = (\\overline{B}+D)(B+\\overline{D})",
    "analysisHtml": "<p><strong>第一步：画卡诺图找 1 格，求最简与或式。</strong></p><ul><li>$m_0(0000), m_2(0010), m_8(1000), m_{10}(1010)$ 位于卡诺图的四个角，彼此逻辑相邻，圈成 4 格，得 $\\overline{B}\\,\\overline{D}$。</li><li>$m_5(0101), m_7(0111), m_{13}(1101), m_{15}(1111)$ 位于中间 4 格，圈成 4 格，得 $BD$。</li><li>最简与或式：$F = \\overline{B}\\,\\overline{D} + BD$（即同或 $B \\odot D$）。</li></ul><p><strong>第二步：圈 0 格求 $\\overline{F}$，再反演得最简或与式。</strong></p><ul><li>卡诺图中其余 8 个 0 格可分为两组 4 格圈：</li><li>$m_1, m_3, m_9, m_{11}$ 圈得 $\\overline{B}D$；$m_4, m_6, m_{12}, m_{14}$ 圈得 $B\\overline{D}$。</li><li>故 $\\overline{F} = \\overline{B}D + B\\overline{D}$。</li><li>两边取反并用摩根定律：$$F = (B + \\overline{D})(\\overline{B} + D)$$</li></ul>"
  },
  {
    "id": "Q011",
    "part": "part1",
    "topic": "五变量卡诺图对称相邻判别",
    "type": "choice",
    "difficulty": "hard",
    "isTrap": true,
    "questionHtml": "在 5 变量逻辑函数 $F(A,B,C,D,E)$ 的卡诺图中（分为 $A=0$ 和 $A=1$ 两张 4 变量子图），与最小项 $m_5$（对应 $ABCDE = 00101$）<strong>逻辑相邻</strong>的最小项共有 5 个，它们是（ ）。",
    "options": [
      "A. $m_1, m_4, m_7, m_{13}, m_{21}$",
      "B. $m_1, m_4, m_6, m_{13}, m_{21}$",
      "C. $m_1, m_3, m_4, m_{13}, m_{29}$",
      "D. $m_0, m_4, m_7, m_{13}, m_{21}$"
    ],
    "hint": "两个最小项逻辑相邻 ⇔ 二进制编码有且仅有 1 位不同。依次翻转 00101 的第 4, 3, 2, 1, 0 位即可！",
    "answer": "A",
    "analysisHtml": "<p><strong>原理解析（高维卡诺图绝对不会错的代数法则）：</strong></p><ul><li>$m_5$ 的 5 位二进制编码为 <code>00101</code>（$A=0, B=0, C=1, D=0, E=1$）。</li><li>分别将 5 位中的每一位取反：</li><li>翻转 $A$：<code>10101</code> $= m_{21}$（跨子图重叠位置相邻）</li><li>翻转 $B$：<code>01101</code> $= m_{13}$（同子图列/行相邻）</li><li>翻转 $C$：<code>00001</code> $= m_1$</li><li>翻转 $D$：<code>00111</code> $= m_7$</li><li>翻转 $E$：<code>00100</code> $= m_4$</li></ul><p>因此相邻最小项为 $m_1, m_4, m_7, m_{13}, m_{21}$。</p>"
  },
  {
    "id": "Q012",
    "part": "part1",
    "topic": "含无关项的多解等价性与全与非门变换",
    "type": "short",
    "difficulty": "medium",
    "isTrap": false,
    "questionHtml": "某 4 变量函数 $F(A,B,C,D) = \\sum m(1, 3, 4, 6, 9, 11) + \\sum d(12, 13, 14, 15)$。甲同学化简得 $F_1 = \\overline{B}D + B\\overline{D}$，乙同学化简得 $F_2 = \\overline{B}D + A\\overline{D}$？请用卡诺图判断 $F_1$ 与 $F_2$ 是否都正确，并将正确的最简与或式转换为<strong>全与非门</strong>表达式。",
    "hint": "在有效输入域（非无关项）上，m4(0100) 和 m6(0110) 的 A=0，必须被覆盖！",
    "answer": "F1 正确，F2 错误（漏覆盖 m4, m6）；全与非门表达式：F = \\overline{\\overline{\\overline{B}D} \\cdot \\overline{B\\overline{D}}}",
    "analysisHtml": "<p><strong>第一步：检验覆盖性。</strong></p><ul><li>$m_4 = 0100, m_6 = 0110$ 中 $A=0, B=1, D=0$。</li><li>$F_1 = \\overline{B}D + B\\overline{D}$：覆盖 $m_1, m_3, m_9, m_{11}$（$\\overline{B}D$）以及 $m_4, m_6$（与无关项 $m_{12}, m_{14}$ 合并为 $B\\overline{D}$），全部覆盖且无多余 0 格！</li><li>$F_2 = \\overline{B}D + A\\overline{D}$：$A\\overline{D}$ 覆盖的是 $m_8, m_{10}$（均为 0 格！）且漏掉了 $m_4, m_6$，完全错误。</li></ul><p><strong>第二步：全与非门变换（两次求反 + 摩根定律）。</strong></p><ul><li>$$F = \\overline{\\overline{\\overline{B}D + B\\overline{D}}} = \\overline{\\overline{\\overline{B}D} \\cdot \\overline{B\\overline{D}}}$$</li></ul>"
  },
  {
    "id": "Q013",
    "part": "part2",
    "topic": "门电路外部特性三要素",
    "type": "choice",
    "difficulty": "basic",
    "isTrap": false,
    "questionHtml": "在数字集成电路数据手册中，门电路的外部特性重点关注三个核心指标。下列关于这三项指标的说法中，<strong>错误</strong>的是（ ）。",
    "options": [
      "A. 噪声容限反映了门电路抗干扰的能力，高低电平标准需留有余量以兼顾温度变化和器件离散性",
      "B. 扇出系数 $N$ 是指一个门电路输出端能够稳定驱动同类负载门的最大数目",
      "C. 平均传输延迟时间 $t_{pd}$ 越小，说明门电路的开关速度越快，允许的最高工作频率越高",
      "D. 扇出系数只由输出高电平时的拉电流决定，与输出低电平时的灌电流无关"
    ],
    "hint": "TTL 门电路输出低电平时灌入的电流往往比高电平拉电流更大，扇出系数取高电平扇出数与低电平扇出数中的较小值！",
    "answer": "D",
    "analysisHtml": "<p><strong>原理解析：</strong></p><ul><li>门电路的扇出系数 $N = \\min(N_{OH}, N_{OL})$，必须同时校核输出高电平时的拉电流能力（$N_{OH} = I_{OH(\\max)} / I_{IH}$）和输出低电平时的灌电流能力（$N_{OL} = I_{OL(\\max)} / I_{IL}$）。</li><li>对于标准 TTL 门，低电平灌电流限制往往更关键，因此 D 选项说“与灌电流无关”是错误的。</li></ul>"
  },
  {
    "id": "Q014",
    "part": "part2",
    "topic": "CMOS 门电路结构识图",
    "type": "choice",
    "difficulty": "medium",
    "isTrap": true,
    "questionHtml": "观察下图所示的 CMOS 逻辑门电路（上拉网络 $T_1, T_2$ 为 PMOS 管，下拉网络 $T_3, T_4$ 为 NMOS 管），该电路实现的逻辑功能是（ ）。<br/><svg viewBox=\"0 0 260 210\" style=\"max-width:260px;display:block;margin:8px auto;\"><line x1=\"60\" y1=\"20\" x2=\"200\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"115\" y=\"14\" font-size=\"12\" fill=\"currentColor\">VDD</text><line x1=\"90\" y1=\"20\" x2=\"90\" y2=\"45\" stroke=\"currentColor\"/><line x1=\"170\" y1=\"20\" x2=\"170\" y2=\"45\" stroke=\"currentColor\"/><rect x=\"75\" y=\"45\" width=\"30\" height=\"35\" rx=\"4\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><text x=\"80\" y=\"67\" font-size=\"11\" fill=\"#2563eb\">T1(P)</text><rect x=\"155\" y=\"45\" width=\"30\" height=\"35\" rx=\"4\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><text x=\"160\" y=\"67\" font-size=\"11\" fill=\"#2563eb\">T2(P)</text><text x=\"55\" y=\"67\" font-size=\"12\" fill=\"currentColor\">A</text><text x=\"192\" y=\"67\" font-size=\"12\" fill=\"currentColor\">B</text><line x1=\"90\" y1=\"80\" x2=\"90\" y2=\"100\" stroke=\"currentColor\"/><line x1=\"170\" y1=\"80\" x2=\"170\" y2=\"100\" stroke=\"currentColor\"/><line x1=\"90\" y1=\"100\" x2=\"170\" y2=\"100\" stroke=\"currentColor\"/><line x1=\"130\" y1=\"100\" x2=\"220\" y2=\"100\" stroke=\"currentColor\"/><circle cx=\"130\" cy=\"100\" r=\"3\" fill=\"currentColor\"/><text x=\"225\" y=\"104\" font-size=\"13\" font-weight=\"bold\" fill=\"currentColor\">F</text><line x1=\"130\" y1=\"100\" x2=\"130\" y2=\"115\" stroke=\"currentColor\"/><rect x=\"115\" y=\"115\" width=\"30\" height=\"30\" rx=\"4\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><text x=\"120\" y=\"134\" font-size=\"11\" fill=\"#dc2626\">T3(N)</text><text x=\"95\" y=\"134\" font-size=\"12\" fill=\"currentColor\">A</text><line x1=\"130\" y1=\"145\" x2=\"130\" y2=\"155\" stroke=\"currentColor\"/><rect x=\"115\" y=\"155\" width=\"30\" height=\"30\" rx=\"4\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><text x=\"120\" y=\"174\" font-size=\"11\" fill=\"#dc2626\">T4(N)</text><text x=\"95\" y=\"174\" font-size=\"12\" fill=\"currentColor\">B</text><line x1=\"130\" y1=\"185\" x2=\"130\" y2=\"200\" stroke=\"currentColor\"/><line x1=\"110\" y1=\"200\" x2=\"150\" y2=\"200\" stroke=\"currentColor\" stroke-width=\"2\"/></svg>",
    "options": [
      "A. 2 输入与非门 $F = \\overline{AB}$",
      "B. 2 输入或非门 $F = \\overline{A+B}$",
      "C. 2 输入与门 $F = AB$",
      "D. 2 输入异或门 $F = A \\oplus B$"
    ],
    "hint": "口诀：上并下串是与非，上串下并是或非！注意 CMOS 门级本身带反相功能。",
    "answer": "A",
    "analysisHtml": "<p><strong>分析步骤：</strong></p><ul><li>下拉网络（NMOS）：$T_3$ 和 $T_4$ <strong>串联</strong>。只有当 $A=1$ 且 $B=1$ 时，$T_3, T_4$ 才同时导通，将输出 $F$ 拉低至 $GND$（$F=0$）。</li><li>上拉网络（PMOS）：$T_1$ 和 $T_2$ <strong>并联</strong>。只要 $A=0$ 或 $B=0$，$T_1$ 或 $T_2$ 导通，将输出 $F$ 上拉至 $V_{DD}$（$F=1$）。</li><li>故真值表为：全 $1$ 出 $0$，有 $0$ 出 $1$，即<strong>2 输入与非门</strong> $F = \\overline{AB}$。</li></ul><p><strong>防阴点：</strong>若反过来“PMOS 串联、NMOS 并联”，则是或非门；绝不可能单级直接输出正逻辑与门或或门。</p>"
  },
  {
    "id": "Q015",
    "part": "part2",
    "topic": "CMOS 与 TTL 多余输入端处理陷阱",
    "type": "choice",
    "difficulty": "basic",
    "isTrap": true,
    "questionHtml": "关于 CMOS 门电路和 TTL 门电路<strong>多余输入端</strong>的处理方法，下列说法<strong>正确</strong>的是（ ）。",
    "options": [
      "A. CMOS 与非门的多余输入端可以悬空，等效于接逻辑 1",
      "B. CMOS 或非门的多余输入端应接高电平 $V_{DD}$",
      "C. TTL 与非门的多余输入端悬空等效于逻辑 1，但抗干扰能力差，工程上常接高电平或与有用端并联",
      "D. TTL 或非门的多余输入端可以接高电平 $V_{CC}$"
    ],
    "hint": "CMOS 输入阻抗极高，任何情况都严禁悬空！或非门接 1 会把输出锁死为 0！",
    "answer": "C",
    "analysisHtml": "<p><strong>逐项排雷：</strong></p><ul><li><strong>A 错：</strong>CMOS 门栅极输入阻抗极高，悬空极易感应静电或噪声导致误翻转甚至击穿栅氧层，<strong>绝对禁止悬空</strong>。</li><li><strong>B 错 / D 错：</strong>无论是 CMOS 还是 TTL 的<strong>或非门</strong>，只要有一个输入接 $1$（高电平），输出就会被永远锁死为 $0$！因此或非门多余端必须接地（逻辑 $0$）或与有用端并联。</li><li><strong>C 对：</strong>TTL 内部多发射极晶体管输入悬空相当于反偏，等效输入逻辑 $1$，但易受干扰，工程上推荐接高电平（如通过限流电阻接 $V_{CC}$）或与有用端并联。</li></ul>"
  },
  {
    "id": "Q016",
    "part": "part2",
    "topic": "TTL 输入端接电阻的临界电阻陷阱",
    "type": "choice",
    "difficulty": "medium",
    "isTrap": true,
    "questionHtml": "将 74LS 系列 TTL 与非门的一个输入端 $A$ 悬空，另一个输入端 $B$ 通过一个电阻 $R$ 接地（$GND$）。当 $R$ 的阻值从 $100\\,\\Omega$ 逐渐增大到 $10\\,\\text{k}\\Omega$ 时，输出 $Y$ 的电平变化趋势是（ ）。",
    "options": [
      "A. 始终保持高电平",
      "B. 始终保持低电平",
      "C. 由高电平跳变为低电平",
      "D. 由低电平跳变为高电平"
    ],
    "hint": "TTL 输入端为低电平时会有电流从输入端流出（灌向地），在电阻 R 上产生压降 U_B = I_IL * R！",
    "answer": "C",
    "analysisHtml": "<p><strong>原理解析（lec04 重点防阴题）：</strong></p><ul><li>输入端 $A$ 悬空等效于逻辑 $1$。</li><li>输入端 $B$ 通过电阻 $R$ 接地时，TTL 输入级电流 $I_{IL}$ 从 $B$ 端流出经 $R$ 入地，产生输入电压 $U_B = I_{IL} \\cdot R$。</li><li>当 $R$ 很小（$100\\,\\Omega$）时，$U_B \\lt V_{IL(\\max)}$，等效输入逻辑 $0$，与非门输出高电平 $Y=1$。</li><li>当 $R$ 增大超过临界电阻 $R_{\\text{临界}}$（达到 $10\\,\\text{k}\\Omega$）时，$U_B$ 升高到阈值电压以上，等效输入变为逻辑 $1$，此时 $A=1, B=1$，与非门输出跳变为低电平 $Y=0$。</li></ul>"
  },
  {
    "id": "Q017",
    "part": "part2",
    "topic": "OC 门线与逻辑与上拉电阻",
    "type": "short",
    "difficulty": "medium",
    "isTrap": true,
    "questionHtml": "两片集电极开路（OC）2 输入与非门的输出端直接相连，并经上拉电阻 $R_L$ 接到 $+5\\text{V}$ 电源，其中第一个门的输入为 $A, B$，第二个门的输入为 $C, D$。请写出输出 $Y$ 的逻辑表达式，并说明为何必须外接上拉电阻 $R_L$。",
    "hint": "OC 门输出三极管集电极悬空（无内部有源上拉管），并联实现“线与”：只要任一门输出低电平，总线即为低电平。",
    "answer": "Y = \\overline{AB} \\cdot \\overline{CD} = \\overline{AB + CD}；因为 OC 门内部无上拉负载管，不接 R_L 无法输出高电平。",
    "analysisHtml": "<p><strong>逻辑功能推导：</strong></p><ul><li>第一个 OC 与非门输出为 $Y_1 = \\overline{AB}$，第二个为 $Y_2 = \\overline{CD}$。</li><li>两者输出直接并联构成“线与”（只要任一输出管饱和导通拉低，公共端即输出低电平 $0$；仅当两者同时截止时才靠 $R_L$ 上拉为高电平 $1$）：$$Y = Y_1 \\cdot Y_2 = \\overline{AB} \\cdot \\overline{CD} = \\overline{AB + CD}$$（实现了与或非逻辑）。</li></ul><p><strong>上拉电阻作用：</strong>OC 门输出级三极管集电极开路，内部没有推挽上拉晶体管，若不外接 $R_L$ 至电源，输出截止时将处于悬空高阻状态，无法获得稳定的高电平输出（典型如七段译码器 74LS49 也需外接上拉电阻）。</p>"
  },
  {
    "id": "Q018",
    "part": "part2",
    "topic": "OC 门上拉电阻取值范围与物理限制",
    "type": "choice",
    "difficulty": "medium",
    "isTrap": false,
    "questionHtml": "在 OC 门“线与”电路设计中，若外接上拉电阻 $R_L$ 选得<strong>过大</strong>，最可能导致的工程问题是（ ）。",
    "options": [
      "A. 输出低电平时灌电流过大，烧毁输出三极管",
      "B. 输出高电平上升沿变缓（$RC$ 延迟增大），且带负载时高电平 $V_{OH}$ 偏低",
      "C. 输出低电平 $V_{OL}$ 显著升高，导致逻辑 0 误判",
      "D. 静态功耗急剧增大"
    ],
    "hint": "RL 决定下限（灌电流上限）和上限（高电平压降与上升时间）。RL 太大时充电电流小、压降大。",
    "answer": "B",
    "analysisHtml": "<p><strong>上拉电阻 $R_L$ 的上下限物理意义：</strong></p><ul><li><strong>$R_L$ 过小（下限受限）：</strong>输出低电平时，电源通过 $R_L$ 向导通的输出管灌入电流，导致灌电流超过 $I_{OL(\\max)}$ 烧毁器件或使 $V_{OL}$ 抬高（A、C 是 $R_L$ 过小的问题）。</li><li><strong>$R_L$ 过大（上限受限）：</strong>输出从低变高时，需要通过 $R_L$ 对负载电容 $C_L$ 充电，时间常数 $\\tau = R_L C_L$ 变大导致上升沿变慢；同时负载门拉电流在 $R_L$ 上产生较大压降，拉低输出高电平 $V_{OH}$。</li></ul>"
  },
  {
    "id": "Q019",
    "part": "part2",
    "topic": "三态门（TSL）与总线分时复用",
    "type": "choice",
    "difficulty": "basic",
    "isTrap": false,
    "questionHtml": "关于三态输出门（Three-State Logic, TSL）及其在数据总线中的应用，下列说法<strong>错误</strong>的是（ ）。",
    "options": [
      "A. 三态门的三种输出状态分别是高电平、低电平与高阻态（Hi-Z）",
      "B. 当控制端使三态门处于高阻态时，其输出端等效于与总线断开",
      "C. 多片三态门挂接在同一根总线上时，同一时刻最多只能有一片处于使能工作状态",
      "D. 两片三态门同时使能且输出相反电平时，总线会自动取逻辑“线与”结果"
    ],
    "hint": "普通三态门内部仍是推挽输出，绝不能像 OC 门那样直接线与！",
    "answer": "D",
    "analysisHtml": "<p><strong>原理解析：</strong></p><ul><li>三态门在使能有效时输出正常的推挽高/低电平，使能无效时上下输出管均截止，呈现高阻态（Hi-Z），等效脱离总线。</li><li>若两片三态门同时使能且分别输出高电平与低电平，会在 $V_{CC}$ 与 $GND$ 之间形成低阻直流通路（总线冲突），产生极大短路电流烧毁芯片，绝不会实现“线与”。</li></ul>"
  },
  {
    "id": "Q020",
    "part": "part2",
    "topic": "普通推挽输出门并联的致命错误",
    "type": "short",
    "difficulty": "medium",
    "isTrap": true,
    "questionHtml": "某同学在实验室尝试将两个普通 74LS00（推挽输出 TTL 与非门）的输出端直接连在一起，试图实现“线与”功能。请问这种做法会产生什么后果？应当改用什么类型的门电路？",
    "hint": "推挽输出级由上拉管和下拉管组成，一高一低直接短接会形成直流通路。",
    "answer": "后果：当一个门输出高电平而另一个门输出低电平时，电源与地之间通过两输出管形成低阻短路通路，产生极大电流烧毁芯片，且输出电平处于非高非低的不确定区。应改用 OC（集电极开路）或 OD（漏极开路）门并外接上拉电阻。",
    "analysisHtml": "<p><strong>核心解析：</strong></p><ul><li>普通 74LS00 采用图腾柱（推挽）输出级：输出高电平时上管导通、输出低电平时下管导通。</li><li>若直接并联，当门 1 输出 $1$（上管通）而门 2 输出 $0$（下管通）时，$+5\\text{V}$ 电源经门 1 上管与门 2 下管直接对地短路，电流远超器件额定值，极易烧毁芯片，同时总线电平既非有效高电平也非有效低电平。</li><li><strong>正确做法：</strong>使用集电极开路（OC 门，如 74LS03）或漏极开路（OD 门）并外接上拉电阻，或者使用三态门分时控制。</li></ul>"
  },
  {
    "id": "Q021",
    "part": "part2",
    "topic": "CMOS 传输门（TG）双向开关与逻辑应用",
    "type": "choice",
    "difficulty": "hard",
    "isTrap": true,
    "questionHtml": "由两个 CMOS 传输门 $TG_1, TG_2$ 和反相器构成的电路如下图所示（$TG_1$ 控制端 $C$ 接高电平导通，$TG_2$ 控制端 $\\overline{C}$ 接高电平导通；即 $S=1$ 时 $TG_1$ 通、$TG_2$ 断，$S=0$ 时 $TG_2$ 通、$TG_1$ 断）。若 $TG_1$ 输入接 $B$，$TG_2$ 输入接 $\\overline{B}$，控制端 $S$ 接输入信号 $A$，则输出 $Y$ 实现的逻辑功能为（ ）。",
    "options": [
      "A. 同或门 $Y = A \\odot B$",
      "B. 异或门 $Y = A \\oplus B$",
      "C. 与门 $Y = AB$",
      "D. 或非门 $Y = \\overline{A+B}$"
    ],
    "hint": "写出 Y 关于 A 和 B 的表达式：S=1(即A=1)时 Y=B；S=0(即A=0)时 Y=\\overline{B}。",
    "answer": "A",
    "analysisHtml": "<p><strong>逐步推导：</strong></p><ul><li>当 $S = A = 1$ 时，$TG_1$ 导通、$TG_2$ 截止，输出 $Y = B$。</li><li>当 $S = A = 0$ 时，$TG_2$ 导通、$TG_1$ 截止，输出 $Y = \\overline{B}$。</li><li>合并逻辑式：$$Y = AB + \\overline{A}\\,\\overline{B} = A \\odot B$$即<strong>同或门</strong>（防阴点：若 $TG_1$ 接 $\\overline{B}$、$TG_2$ 接 $B$，才是异或门 $A\\oplus B$，切勿背反！）。</li></ul>"
  },
  {
    "id": "Q022",
    "part": "part2",
    "topic": "TTL 与 CMOS 接口电平匹配陷阱",
    "type": "choice",
    "difficulty": "medium",
    "isTrap": true,
    "questionHtml": "用工作在 $+5\\text{V}$ 的标准 74LS 系列 TTL 门电路直接驱动 $+5\\text{V}$ 的 4000 系列或 74HC 系列 CMOS 门电路时，最容易出现的接口隐患及解决措施是（ ）。",
    "options": [
      "A. TTL 输出低电平过高，需串联分压电阻",
      "B. TTL 输出高电平 $V_{OH(\\min)} \\approx 2.4\\text{V}$ 低于 CMOS 的高电平输入门限 $V_{IH(\\min)} \\approx 3.5\\text{V}$，需在输出端接上拉电阻至 $+5\\text{V}$",
      "C. TTL 扇出系数太小，无法驱动 1 个 CMOS 门",
      "D. CMOS 输入电容太小，导致 TTL 过流烧毁"
    ],
    "hint": "TTL 与 CMOS 高电平标准不同：TTL V_OH(min)=2.4V，而 5V CMOS 要求 V_IH(min)=0.7*VDD=3.5V！",
    "answer": "B",
    "analysisHtml": "<p><strong>电平兼容核查：</strong></p><ul><li>5V 供电的 74LS TTL 门输出高电平典型值为 $3.4\\text{V}$，最小保证值 $V_{OH(\\min)} = 2.4\\text{V}$。</li><li>5V 供电的 74HC / 4000 系列 CMOS 门要求高电平输入不低于 $0.7 V_{DD} = 3.5\\text{V}$。</li><li>直接相连时，$2.4\\text{V} \\sim 3.4\\text{V}$ 落入 CMOS 的不确定区，可能无法可靠识别逻辑 $1$！</li><li><strong>解决方法：</strong>在 TTL 输出端接上拉电阻至 $+5\\text{V}$ 将高电平抬升至接近 $5\\text{V}$（或选用兼容 TTL 电平的 74HCT 系列）。</li></ul>"
  },
  {
    "id": "Q023",
    "part": "part2",
    "topic": "组合逻辑电路分析四步法",
    "type": "short",
    "difficulty": "basic",
    "isTrap": false,
    "questionHtml": "某组合逻辑电路的输入为 $A, B, C$，输出为 $F$，其逻辑表达式经门级追踪得到：$F = \\overline{\\overline{AB} \\cdot \\overline{AC} \\cdot \\overline{BC}}$。请化简 $F$ 并说明该电路实现的实际逻辑功能。",
    "hint": "连续使用两次摩根定律展开，再对照真值表判断多数表决逻辑。",
    "answer": "F = AB + AC + BC；功能：三人表决电路（至少两人同意/输入至少两个 1 时输出为 1）。",
    "analysisHtml": "<p><strong>标准分析步骤：</strong></p><ul><li><strong>1. 化简表达式：</strong>由摩根定律 $$F = \\overline{\\overline{AB}} + \\overline{\\overline{AC}} + \\overline{\\overline{BC}} = AB + AC + BC$$</li><li><strong>2. 列真值表核对：</strong>当 $A,B,C$ 中有 $2$ 个或 $3$ 个为 $1$ 时，$F=1$；当只有 $0$ 个或 $1$ 个为 $1$ 时，$F=0$。</li><li><strong>3. 概括功能：</strong>该电路为<strong>3 输入多数表决电路</strong>（三人表决，少数服从多数）。</li></ul>"
  },
  {
    "id": "Q024",
    "part": "part2",
    "topic": "组合逻辑设计（全与非门实现）",
    "type": "design",
    "difficulty": "medium",
    "isTrap": false,
    "questionHtml": "设计一个 4 变量组合逻辑电路：输入 $A,B,C,D$（$A$ 为最高位）为 8421 BCD 码，当输入的十进制数<strong>大于或等于 5</strong> 时，输出 $Y=1$，否则 $Y=0$。要求：用卡诺图化简，并仅用<strong>与非门</strong>写出最终逻辑表达式。",
    "hint": "合法输入为 0~9，其中 5~9 输出 1（m5~m9），10~15 为无关项 ×！充分利用无关项可大幅化简。",
    "answer": "最简与或式：Y = A + BC + BD；全与非门式：Y = \\overline{\\overline{A} \\cdot \\overline{BC} \\cdot \\overline{BD}}",
    "analysisHtml": "<p><strong>第一步：列最小项与无关项。</strong></p><ul><li>有效输入 $5,6,7,8,9$ 输出为 $1$：$m_5, m_6, m_7, m_8, m_9$。</li><li>非法码 $10\\sim 15$ 为无关项：$d(10,11,12,13,14,15)$。</li></ul><p><strong>第二步：卡诺图圈组化简。</strong></p><ul><li>$m_8, m_9$ 与无关项 $m_{10}\\sim m_{15}$ 构成整行/半图 8 格大圈（$A=1$），得 <strong>$A$</strong>。</li><li>$m_6, m_7$ 与无关项 $m_{14}, m_{15}$ 圈成 4 格，得 <strong>$BC$</strong>。</li><li>$m_5, m_7$ 与无关项 $m_{13}, m_{15}$ 圈成 4 格，得 <strong>$BD$</strong>。</li><li>最简与或式：$Y = A + BC + BD$。</li></ul><p><strong>第三步：全与非门变换。</strong></p><ul><li>$$Y = \\overline{\\overline{A + BC + BD}} = \\overline{\\overline{A} \\cdot \\overline{BC} \\cdot \\overline{BD}}$$（共需 2 个 2 输入与非门、1 个 3 输入与非门及 1 个反相器/接成反相器的与非门）。</li></ul>"
  },
  {
    "id": "Q025",
    "part": "part2",
    "topic": "74LS138 使能端与高低位权重陷阱",
    "type": "choice",
    "difficulty": "basic",
    "isTrap": true,
    "questionHtml": "一片 3-8 线译码器 74LS138，其使能端为 $G_1$（高有效）、$\\overline{G_{2A}}$（低有效）、$\\overline{G_{2B}}$（低有效），地址端从高到低为 $A_2, A_1, A_0$（权重分别为 $4, 2, 1$），输出为 $\\overline{Y_0}\\sim\\overline{Y_7}$（低电平有效）。若电路连接为：$G_1=1$，$\\overline{G_{2A}}=0$，$\\overline{G_{2B}}=0$，且 $A_2=0, A_1=1, A_0=1$，则输出 $\\overline{Y_7}\\sim\\overline{Y_0}$ 的状态为（ ）。",
    "options": [
      "A. 仅 $\\overline{Y_3} = 0$，其余全为 $1$",
      "B. 仅 $\\overline{Y_3} = 1$，其余全为 $0$",
      "C. 仅 $\\overline{Y_6} = 0$，其余全为 $1$",
      "D. 全为 $1$（译码器被禁止）"
    ],
    "hint": "138 使能条件：G1=1 且 G2A=0 且 G2B=0；地址 A2A1A0 = 011 对应十进制 3；输出低电平有效！",
    "answer": "A",
    "analysisHtml": "<p><strong>核对步骤：</strong></p><ul><li><strong>使能检查：</strong>$G_1=1, \\overline{G_{2A}}=0, \\overline{G_{2B}}=0$，满足工作条件（若其中任一不满足，则 8 个输出全为 $1$）。</li><li><strong>地址译码：</strong>$A_2 A_1 A_0 = 011_2 = 3$。</li><li><strong>有效输出：</strong>74LS138 输出低电平有效，因此仅 $\\overline{Y_3} = 0$，其余 7 个输出均为 $1$。</li></ul>"
  },
  {
    "id": "Q026",
    "part": "part2",
    "topic": "74LS138 实现组合逻辑函数",
    "type": "design",
    "difficulty": "medium",
    "isTrap": true,
    "questionHtml": "试用一片 74LS138（地址端 $A_2=A, A_1=B, A_0=C$，使能端已有效接通）和<strong>最少的外部门电路</strong>实现逻辑函数 $F(A,B,C) = \\sum m(1, 2, 4, 7)$。请写出 $F$ 与译码器输出端 $\\overline{Y_0}\\sim\\overline{Y_7}$ 的表达式，并说明若外部误用了<strong>与门</strong>会得到什么函数。",
    "hint": "74LS138 每个输出 \\overline{Y_i} = \\overline{m_i}。用与非门把对应输出相与非，即可利用摩根定律还原最小项之和！",
    "answer": "F = \\overline{\\overline{Y_1} \\cdot \\overline{Y_2} \\cdot \\overline{Y_4} \\cdot \\overline{Y_7}}（接一个 4 输入与非门）；若误用与门，将得到反函数 \\overline{F} = \\sum m(0,3,5,6)。",
    "analysisHtml": "<p><strong>第一步：推导表达式。</strong></p><ul><li>74LS138 输出为最小项的反：$\\overline{Y_i} = \\overline{m_i}$。</li><li>由摩根定律，将所需的最小项相加等价于把对应的 $\\overline{Y_i}$ 相<strong>与非</strong>：$$F = m_1 + m_2 + m_4 + m_7 = \\overline{\\overline{m_1}\\cdot\\overline{m_2}\\cdot\\overline{m_4}\\cdot\\overline{m_7}} = \\overline{\\overline{Y_1}\\cdot\\overline{Y_2}\\cdot\\overline{Y_4}\\cdot\\overline{Y_7}}$$</li><li>因此只需外接一个 <strong>4 输入与非门</strong>。</li></ul><p><strong>防阴点：</strong>若误用普通“与门”，得到的是 $\\overline{m_1}\\cdot\\overline{m_2}\\cdot\\overline{m_4}\\cdot\\overline{m_7} = \\overline{m_1+m_2+m_4+m_7} = \\overline{F}$，逻辑完全相反！</p>"
  },
  {
    "id": "Q027",
    "part": "part2",
    "topic": "两片 74LS138 级联扩展为 4-16 线译码器",
    "type": "design",
    "difficulty": "hard",
    "isTrap": true,
    "questionHtml": "用两片 74LS138（片 I 与片 II）级联组成一个 4-16 线译码器，输入变量为 $D, C, B, A$（$D$ 为最高位，$A$ 为最低位）。要求：<strong>不额外增加反相器</strong>，实现 $D=0$ 时片 I 译码输出 $\\overline{Y_0}\\sim\\overline{Y_7}$，$D=1$ 时片 II 译码输出 $\\overline{Y_8}\\sim\\overline{Y_{15}}$。请写出两片使能端与地址端的具体接法。",
    "hint": "巧妙利用 74LS138 自带的高有效使能端 G1 和低有效使能端 G2A/G2B！",
    "answer": "两片的 A2,A1,A0 均接 C,B,A；片 I：G1 接 1，\\overline{G_{2A}} 接 D，\\overline{G_{2B}} 接 0；片 II：G1 接 D，\\overline{G_{2A}} 接 0，\\overline{G_{2B}} 接 0。",
    "analysisHtml": "<p><strong>级联原理（无需外部反相器的经典技巧）：</strong></p><ul><li>两片低三位地址输入 $A_2, A_1, A_0$ 并联，分别接 $C, B, A$。</li><li>利用片 I 的低有效使能端 $\\overline{G_{2A}}$ 和片 II 的高有效使能端 $G_1$ 同时接收最高位 $D$：</li><li><strong>片 I（低 8 位 $\\overline{Y_0}\\sim\\overline{Y_7}$）：</strong>$G_1 = 1$，$\\overline{G_{2A}} = D$，$\\overline{G_{2B}} = 0$。当 $D=0$ 时片 I 工作，$D=1$ 时片 I 禁止。</li><li><strong>片 II（高 8 位 $\\overline{Y_8}\\sim\\overline{Y_{15}}$）：</strong>$G_1 = D$，$\\overline{G_{2A}} = 0$，$\\overline{G_{2B}} = 0$。当 $D=1$ 时片 II 工作，$D=0$ 时片 II 禁止。</li></ul><p><strong>防阴点：</strong>切勿把两片的 $G_1$ 都接 $D$ 或未使用的使能端悬空。</p>"
  },
  {
    "id": "Q028",
    "part": "part2",
    "topic": "8 选 1 数据选择器 74LS151 实现 4 变量函数",
    "type": "choice",
    "difficulty": "medium",
    "isTrap": false,
    "questionHtml": "利用一片 8 选 1 数据选择器 74LS151 实现 4 变量逻辑函数 $F(A,B,C,D) = \\sum m(0, 1, 3, 5, 8, 10, 14, 15)$。若将地址选择端 $S_2, S_1, S_0$ 分别接 $A, B, C$，使能端 $\\overline{E}=0$，则数据输入端 $D_0, D_4, D_5, D_7$ 应分别连接（ ）。",
    "options": [
      "A. $D_0=1,\\; D_4=\\overline{D},\\; D_5=\\overline{D},\\; D_7=1$",
      "B. $D_0=1,\\; D_4=D,\\; D_5=\\overline{D},\\; D_7=1$",
      "C. $D_0=\\overline{D},\\; D_4=\\overline{D},\\; D_5=D,\\; D_7=0$",
      "D. $D_0=1,\\; D_4=\\overline{D},\\; D_5=0,\\; D_7=1$"
    ],
    "hint": "将 (A,B,C) 固定为 000(D0), 100(D4), 101(D5), 111(D7)，分别检查 D=0 和 D=1 两个最小项是否在函数 F 中！",
    "answer": "A",
    "analysisHtml": "<p><strong>降维代数法（最快且零失误）：</strong></p><ul><li>$ABC=000$（$D_0$）：对应最小项 $m_0(D=0)$ 与 $m_1(D=1)$。两者都在 $F$ 中，故 $D_0 = \\overline{D} + D = 1$。</li><li>$ABC=100$（$D_4$）：对应 $m_8(D=0)$ 与 $m_9(D=1)$。$m_8 \\in F$ 而 $m_9 \\notin F$，故 $D_4 = \\overline{D}$。</li><li>$ABC=101$（$D_5$）：对应 $m_{10}(D=0)$ 与 $m_{11}(D=1)$。$m_{10} \\in F$ 而 $m_{11} \\notin F$，故 $D_5 = \\overline{D}$。</li><li>$ABC=111$（$D_7$）：对应 $m_{14}(D=0)$ 与 $m_{15}(D=1)$。两者都在 $F$ 中，故 $D_7 = 1$。</li></ul><p>（顺便列出其余端：$D_1=D, D_2=D, D_3=0, D_6=0$，故选 A。）</p>"
  },
  {
    "id": "Q029",
    "part": "part2",
    "topic": "双 4 选 1 数据选择器 74LS153 扩展为 8 选 1",
    "type": "design",
    "difficulty": "hard",
    "isTrap": true,
    "questionHtml": "利用一片双 4 选 1 数据选择器 74LS153（两路共用地址端 $A_1, A_0$，独立使能端 $\\overline{E_1}, \\overline{E_2}$ 低电平有效，输出为 $1Y, 2Y$）及最少门电路，扩展为一个 8 选 1 数据选择器（选择控制端为 $S_2, S_1, S_0$，数据端为 $I_0\\sim I_7$，总输出为 $Y$）。请写出接线方案。",
    "hint": "S2 控制哪一路使能：S2=0 时第 1 路工作、第 2 路输出 0；S2=1 时第 2 路工作、第 1 路输出 0。两路输出通过或门合并！",
    "answer": "A1=S1, A0=S0；\\overline{E_1} 接 S2，\\overline{E_2} 接 \\overline{S_2}（需 1 个反相器）；1D0~1D3 接 I0~I3，2D0~2D3 接 I4~I7；总输出 Y = 1Y + 2Y（接 1 个 2 输入或门）。",
    "analysisHtml": "<p><strong>扩展方案：</strong></p><ul><li><strong>地址端：</strong>$A_1 = S_1, A_0 = S_0$。</li><li><strong>片选端：</strong>$\\overline{E_1} = S_2$，$\\overline{E_2} = \\overline{S_2}$（外加 1 个非门）。当 $S_2=0$ 时，第 1 路使能、第 2 路被禁止（$2Y=0$）；当 $S_2=1$ 时，第 2 路使能、第 1 路被禁止（$1Y=0$）。</li><li><strong>数据端：</strong>$1D_0\\sim 1D_3$ 接 $I_0\\sim I_3$；$2D_0\\sim 2D_3$ 接 $I_4\\sim I_7$。</li><li><strong>输出合并：</strong>因为 74LS153 被禁止时输出恒为 $0$，所以用 1 个<strong>或门</strong>实现 $Y = 1Y + 2Y$。</li></ul><p><strong>防阴点：</strong>切勿把 $1Y$ 和 $2Y$ 直接短接！74LS153 不是三态输出也不是 OC 输出，直接短接会烧毁芯片。</p>"
  },
  {
    "id": "Q030",
    "part": "part2",
    "topic": "优先编码器 74LS148 优先级与反码输出陷阱",
    "type": "choice",
    "difficulty": "medium",
    "isTrap": true,
    "questionHtml": "8 线-3 线优先编码器 74LS148 的输入端 $\\overline{I_0}\\sim\\overline{I_7}$ 和使能端 $\\overline{EI}$ 均为低电平有效，输出 $\\overline{A_2}\\,\\overline{A_1}\\,\\overline{A_0}$ 为反码输出，且 $\\overline{I_7}$ 优先级最高。当 $\\overline{EI}=0$，且输入 $\\overline{I_5}=0, \\overline{I_2}=0$，其余输入端全为 $1$ 时，输出 $\\overline{A_2}\\,\\overline{A_1}\\,\\overline{A_0}$ 为（ ）。",
    "options": [
      "A. 010",
      "B. 101",
      "C. 110",
      "D. 011"
    ],
    "hint": "优先级看下标大的（5 > 2），且输出是 5 (101) 的按位取反！",
    "answer": "A",
    "analysisHtml": "<p><strong>防阴两重关：</strong></p><ul><li><strong>第一关（优先级）：</strong>$\\overline{I_5}=0$ 和 $\\overline{I_2}=0$ 同时有效，由于 74LS148 按下标从大到小优先（$\\overline{I_7}$ 最高），故优先响应 $\\overline{I_5}$。</li><li><strong>第二关（反码输出）：</strong>十进制 $5$ 的原码二进制为 <code>101</code>，但 74LS148 输出为低电平有效（反码），故 $\\overline{A_2}\\,\\overline{A_1}\\,\\overline{A_0} = \\overline{101} = $ <code>010</code>。</li></ul>"
  },
  {
    "id": "Q031",
    "part": "part2",
    "topic": "4 位超前进位加法器 74LS283 实现减法与码制转换",
    "type": "fill",
    "difficulty": "basic",
    "isTrap": false,
    "questionHtml": "利用 4 位二进制加法器 74LS283（输入 $A_3\\sim A_0$、$B_3\\sim B_0$、低位进位 $C_0$，输出 $S_3\\sim S_0$、高位进位 $C_4$）：<br/>(1) 若要实现 4 位无符号减法 $A - B$（补码加法实现），$B$ 端应输入 <code>________</code>，且 $C_0$ 必须接 <code>________</code>；<br/>(2) 若要将 8421 BCD 码（接至 $A_3\\sim A_0$）转换为余 3 码，则 $B_3 B_2 B_1 B_0$ 应固定接 <code>________</code>，$C_0$ 接 <code>________</code>。",
    "hint": "A - B = A + (~B) + 1；余 3 码 = 8421 码 + 3。",
    "answer": "(1) \\overline{B}（B 按位取反）, 1；(2) 0011, 0（或 0010, 1）",
    "analysisHtml": "<p><strong>原理解析：</strong></p><ul><li><strong>(1) 减法转换：</strong>在 4 位模 $2^4$ 算术中，$-B \\equiv \\overline{B} + 1 \\pmod{16}$，因此将 $B_3\\sim B_0$ 经过反相器后接至加法器 $B$ 端，同时令低位进位 $C_0 = 1$，即可完成 $A + \\overline{B} + 1 = A - B$。</li><li><strong>(2) 8421 转余 3 码：</strong>余 3 码比 8421 码大 $3$（<code>0011</code>），故 $B_3 B_2 B_1 B_0 = 0011$，$C_0 = 0$（也可 $B=0010, C_0=1$）。</li></ul>"
  },
  {
    "id": "Q032",
    "part": "part2",
    "topic": "两片 74LS283 构成 1 位十进制 8421 BCD 加法器",
    "type": "design",
    "difficulty": "hard",
    "isTrap": true,
    "questionHtml": "用两片 4 位加法器 74LS283（片 I、片 II）和少量逻辑门设计一个 <strong>1 位 8421 BCD 码加法器</strong>（输入为两个 4 位 8421 BCD 码 $A, B$ 和低位进位 $C_{in}$，输出为 4 位和 $F_3\\sim F_0$ 及向十位的进位 $C_{out}$）。请写出：<br/>(1) 判别需要“加 6 修正”并产生十进制进位 $C_{out}$ 的最简逻辑表达式；<br/>(2) 片 II 修正加法器的 $B$ 输入端和 $C_0$ 端应如何连接？",
    "hint": "片 I 输出二进制和 S3S2S1S0 与进位 C4。需要加 6 修正的条件是：产生进位 C4=1，或者 S3S2S1S0 >= 1010（即 S3=1 且 (S2=1 或 S1=1)）。",
    "answer": "(1) C_out = C4 + S3*S2 + S3*S1；(2) 片 II 的 A 端接片 I 的 S3~S0，B 端接 (0, C_out, C_out, 0)，C0 接 0。",
    "analysisHtml": "<p><strong>设计推导：</strong></p><ul><li><strong>第一步：片 I 完成二进制初加。</strong>片 I 输入 $A, B, C_{in}$，输出 4 位二进制和 $S_3 S_2 S_1 S_0$ 及进位 $C_4$。</li><li><strong>第二步：推导“加 6 修正”兼进位条件 $C_{out}$。</strong><ul><li>当 $C_4 = 1$ 时（真实和为 $16\\sim 19$），必须加 6 且向高位进 1。</li><li>当 $C_4 = 0$ 且 $S_3 S_2 S_1 S_0 \\ge 10$（即 $1010\\sim 1111$）时，满足 $S_3(S_2 + S_1) = 1$，也必须加 6 且向高位进 1。</li><li>合并得：$$C_{out} = C_4 + S_3 S_2 + S_3 S_1$$</li></ul></li><li><strong>第三步：片 II 完成条件加 6。</strong><ul><li>当 $C_{out}=1$ 时需加 <code>0110</code>，当 $C_{out}=0$ 时需加 <code>0000</code>。</li><li>因此将片 II 的加数端 $B_3 B_2 B_1 B_0$ 直接接为 <code>(0, C_out, C_out, 0)</code>，$C_0=0$（片 II 自身产生的进位 $C_4'$ 丢弃不用，最终进位直接取 $C_{out}$）。</li></ul></li></ul><p><strong>防阴点：</strong>若漏掉 $C_4$ 项（只写了 $S_3 S_2 + S_3 S_1$），则 $9+8=17$ 这种 $C_4=1$ 但 $S=0001$ 的情况就会漏掉修正！</p>"
  },
  {
    "id": "Q033",
    "part": "part2",
    "topic": "4 位数值比较器 74LS85 级联陷阱",
    "type": "choice",
    "difficulty": "medium",
    "isTrap": true,
    "questionHtml": "用两片 4 位数值比较器 74LS85 级联构成 8 位数值比较器（片 I 比较低 4 位 $A_3\\sim A_0$ 与 $B_3\\sim B_0$，片 II 比较高 4 位 $A_7\\sim A_4$ 与 $B_7\\sim B_4$）。片 I 的输出端接至片 II 的级联输入端 $I_{A>B}, I_{A=B}, I_{A<B}$。为了使 8 位比较器正常工作，<strong>最低位片（片 I）的三个级联输入端 $(I_{A>B}, I_{A=B}, I_{A<B})$ 必须接为</strong>（ ）。",
    "options": [
      "A. $(0, 1, 0)$",
      "B. $(0, 0, 0)$",
      "C. $(1, 1, 1)$",
      "D. $(1, 0, 0)$"
    ],
    "hint": "当高 4 位和低 4 位都相等时，74LS85 会直接把级联输入端的状态作为最终比较结果输出！",
    "answer": "A",
    "analysisHtml": "<p><strong>原理解析：</strong></p><ul><li>74LS85 优先比较本片 4 位大小；仅当本片 4 位完全相等（$A_3\\sim A_0 = B_3\\sim B_0$）时，才参考级联输入端 $(I_{A>B}, I_{A=B}, I_{A<B})$。</li><li>对于最低位片（片 I），若低 4 位相等，应向高 4 位片传递“目前相等”的状态，即 $I_{A=B}=1$，而 $I_{A>B}=0, I_{A<B}=0$。</li><li><strong>防阴点：</strong>若误将 $(I_{A>B}, I_{A=B}, I_{A<B})$ 全接 0，则在 $A=B$ 时最终三个输出全为 0，逻辑出错！</li></ul>"
  },
  {
    "id": "Q034",
    "part": "part2",
    "topic": "竞争与冒险基本概念",
    "type": "choice",
    "difficulty": "basic",
    "isTrap": false,
    "questionHtml": "在组合逻辑电路中，关于“竞争”和“冒险”的下列叙述，<strong>正确</strong>的是（ ）。",
    "options": [
      "A. 只要电路中存在竞争，就一定会产生冒险（毛刺）",
      "B. 门电路两个输入信号同时向相反方向变化时，必然导致逻辑功能永久错误",
      "C. 冒险现象仅存在于包含触发器的时序电路中",
      "D. 某个输入变量经两条不同路径（延迟不同）到达同一门电路，在稳态化简后表现为 $A+\\overline{A}$ 或 $A\\overline{A}$ 形式时，可能产生瞬态尖峰脉冲（冒险）"
    ],
    "hint": "有竞争不一定有冒险，只有存在信号延迟差且逻辑上出现 A+~A 或 A*~A 时才可能出现瞬态毛刺。",
    "answer": "D",
    "analysisHtml": "<p><strong>概念辨析：</strong></p><ul><li>竞争是“多路信号同时变化到达的时间不一致”；冒险（险象）是“竞争引起的输出端瞬态毛刺（尖峰脉冲）”。有竞争不一定产生冒险，故 A 错。</li><li>冒险是瞬态现象，稳态后输出会恢复正确值，故 B 错；冒险主要分析组合逻辑中的延迟差，故 C 错。</li><li>当某变量按其他变量固定取某些值后，逻辑式退化为 $A + \\overline{A}$（静态 1 冒险，负尖峰）或 $A\\overline{A}$（静态 0 冒险，正尖峰）时，就会出现冒险，D 正确。</li></ul>"
  },
  {
    "id": "Q035",
    "part": "part2",
    "topic": "静态冒险的代数与卡诺图判别",
    "type": "short",
    "difficulty": "medium",
    "isTrap": true,
    "questionHtml": "已知某组合逻辑电路的表达式为 $F(A,B,C) = AB + \\overline{A}C$。请用<strong>代数法</strong>和<strong>卡诺图法</strong>判别该电路是否存在竞争-冒险？若存在，指出在什么输入条件下、当哪个变量跳变时会产生何种类型的冒险？",
    "hint": "令 B=1, C=1 代入 F；在卡诺图上观察两个乘积项的圈是否“相切而不相交”。",
    "answer": "存在静态 1 冒险（0 型负尖峰）。当 B=1, C=1 且 A 在 0 与 1 之间跳变时，F 退化为 A + \\overline{A}，输出可能出现负尖峰毛刺。",
    "analysisHtml": "<p><strong>第一步：代数法判别。</strong></p><ul><li>令 $B=1, C=1$，代入原式得：$F = A \\cdot 1 + \\overline{A} \\cdot 1 = A + \\overline{A}$。</li><li>在 $A$ 从 $1\\to 0$（或 $0\\to 1$）跳变瞬间，若 $\\overline{A}$ 路径比 $A$ 路径慢，则可能短暂出现 $A=0$ 且 $\\overline{A}=0$，导致输出 $F$ 从 $1$ 短暂跌落为 $0$ 再回到 $1$（静态 1 冒险 / 负尖峰）。</li></ul><p><strong>第二步：卡诺图判别。</strong></p><ul><li>在 3 变量卡诺图中，$AB$ 圈覆盖 $m_6, m_7$，$\\overline{A}C$ 圈覆盖 $m_1, m_3$。两个圈在 $m_3(011)$ 与 $m_7(111)$ 处<strong>相邻相切但未相交</strong>，这正是静态 1 冒险的图形特征！</li></ul>"
  },
  {
    "id": "Q036",
    "part": "part2",
    "topic": "竞争-冒险的消除方法实战",
    "type": "design",
    "difficulty": "hard",
    "isTrap": true,
    "questionHtml": "针对上一题的电路 $F(A,B,C) = AB + \\overline{A}C$，要求在不改变稳态逻辑功能的前提下彻底消除静态 1 冒险：<br/>(1) 请用<strong>增加冗余项法</strong>写出消除冒险后的新逻辑表达式；<br/>(2) 除增加冗余项外，工程上还有哪三种常用的消除竞争-冒险方法？",
    "hint": "用卡诺图把相邻相切的两个圈用一个新的冗余圈（包含 m3 和 m7）连接起来，即加上多余项 BC！",
    "answer": "(1) F = AB + \\overline{A}C + BC；(2) 增加滤波电容、引入选通脉冲（仅在稳态后采样）、修改逻辑设计（如改用格雷码或无冒险结构）。",
    "analysisHtml": "<p><strong>第一步：增加冗余项法。</strong></p><ul><li>在卡诺图中，$m_3(011)$ 和 $m_7(111)$ 逻辑相邻，新增冗余圈覆盖这两格，对应乘积项 $BC$：$$F = AB + \\overline{A}C + BC$$</li><li>验证：当 $B=1, C=1$ 时，$BC = 1$ 将输出稳稳“托住”为 $1$，不受 $A$ 跳变延迟差的影响，从根本上消除了静态 1 冒险。</li></ul><p><strong>第二步：其他工程常用方法：</strong></p><ul><li><strong>输出端接小电容滤波：</strong>吸收窄脉冲毛刺（但会略微减缓边沿速度）。</li><li><strong>加选通脉冲（Strobe）：</strong>待信号稳定后再用选通脉冲采样输出（同步时序系统的核心抗毛刺思想）。</li><li><strong>改写逻辑结构或编码：</strong>如使用格雷码保证每次只有 1 位输入跳变。</li></ul>"
  },
  {
    "id": "Q037",
    "part": "part4",
    "topic": "Verilog assign 位宽截断与拼接陷阱",
    "type": "verilog",
    "difficulty": "basic",
    "isTrap": true,
    "questionHtml": "某同学编写 4 位全加器 Verilog 代码如下：<pre><code>input [3:0] x, y;\ninput cin;\noutput [3:0] s;\noutput cout;\nassign {cout, s} = cin + x + y;</code></pre>在 Vivado 仿真时发现当 $x=4'd15, y=4'd1, cin=0$ 时，<code>s</code> 为 <code>4'd0</code>，但进位输出 <code>cout</code> 却恒为 <code>0</code>！请问原因是什么？应如何修改？",
    "hint": "Verilog 中表达式的求值位宽由右端操作数的最大位宽（这里是 4 位）决定！拼接符左侧的 5 位并不会自动把右端扩展到 5 位！",
    "answer": "原因：右端 cin+x+y 最长操作数为 4 位，Verilog 先按 4 位求值并截断第 5 位进位，再赋给 5 位的 {cout, s} 导致 cout 恒为 0。修改：assign {cout, s} = {1'b0, x} + {1'b0, y} + cin;（或 {1'b0, x} + y + cin）。",
    "analysisHtml": "<p><strong>实验 1 真实高发坑点解析：</strong></p><ul><li>在 Verilog 表达式 <code>rhs</code> 中，若 <code>{cout, s}</code> 是 5 位，而右端 <code>cin + x + y</code> 中操作数最大位宽仅为 4 位（<code>x</code> 和 <code>y</code> 为 4 位，<code>cin</code> 为 1 位），部分综合/仿真工具按自定规则或右端最大位宽求值时，会把 4 位加法溢出的第 5 位进位丢弃，导致 <code>cout</code> 永远为 <code>0</code>。</li><li><strong>正确写法：</strong>显式在右端补足 5 位：<code>assign {cout, s} = {1'b0, x} + {1'b0, y} + cin;</code>。</li></ul>"
  },
  {
    "id": "Q038",
    "part": "part4",
    "topic": "Verilog 常数表示与按位/逻辑取反辨析",
    "type": "verilog",
    "difficulty": "basic",
    "isTrap": false,
    "questionHtml": "在 Verilog HDL 中，已知 <code>reg [3:0] a = 4'b0101;</code>，<code>reg [3:0] b = 4'b110;</code>。下列关于常量与运算符求值结果的描述，<strong>错误</strong>的是（ ）。",
    "options": [
      "A. <code>b</code> 的实际存储值为 <code>4'b0110</code>（高位自动补 0）",
      "B. <code>~a</code> 的结果为 <code>4'b1010</code>",
      "C. <code>!a</code> 的结果为 <code>1'b0</code>",
      "D. <code>&amp;a</code>（缩位与）的结果为 <code>1'b1</code>"
    ],
    "hint": "缩位与 &a 表示将 a 的所有 4 位相与：0 & 1 & 0 & 1！",
    "answer": "D",
    "analysisHtml": "<p><strong>逐项核对：</strong></p><ul><li><strong>A 正确：</strong>4 位二进制常量缺省高位时在左侧自动补 0（无符号数零扩展），故 <code>4'b110 == 4'b0110</code>。</li><li><strong>B 正确：</strong><code>~</code> 为按位取反，<code>~4'b0101 == 4'b1010</code>。</li><li><strong>C 正确：</strong><code>!</code> 为逻辑非，非零数取逻辑非恒为 1 位 <code>1'b0</code>。</li><li><strong>D 错误：</strong><code>&amp;a</code> 是单目缩位与运算符，等价于 <code>a[3] &amp; a[2] &amp; a[1] &amp; a[0] = 0 &amp; 1 &amp; 0 &amp; 1 = 1'b0</code>（并非 <code>1'b1</code>）。</li></ul>"
  },
  {
    "id": "Q039",
    "part": "part4",
    "topic": "组合逻辑 always 块防 Latch 找错",
    "type": "verilog",
    "difficulty": "medium",
    "isTrap": true,
    "questionHtml": "下面这段描述组合逻辑的 Verilog 代码存在严重综合隐患：<pre><code>always @(*) begin\n  if (en) begin\n    case (sel)\n      2'b00: y = a;\n      2'b01: y = b;\n      2'b10: y = c;\n    endcase\n  end\nend</code></pre>请问该代码会被综合出什么多余的硬件元件？请给出<strong>两种</strong>消除该隐患的修改方法。",
    "hint": "当 en=0 时或 sel=2'b11 时，y 没有被赋值，Verilog 语义要求保持原值，从而综合出锁存器 Latch！",
    "answer": "会综合出不必要的锁存器（Latch）。修改方法：(1) 在 always @(*) 块开头赋默认值 y = 1'b0;；或 (2) 补全 if-else 的 else 分支以及 case 的 default 分支。",
    "analysisHtml": "<p><strong>防阴分析（老师考前点名必考）：</strong></p><ul><li>在组合逻辑 <code>always @(*)</code> 中，如果存在任何输入组合使输出变量未被赋值（本题有两处漏洞：<code>en == 0</code> 时无 <code>else</code> 分支；<code>sel == 2'b11</code> 时 <code>case</code> 无 <code>default</code> 分支），综合器为了“保持原值”会自动插入<strong>电平敏感锁存器（Latch）</strong>，这在同步数字设计中极易引起毛刺与时序违规。</li><li><strong>方法一（最推荐）：</strong>在 <code>always @(*) begin</code> 第一行先写默认值 <code>y = 0;</code>（注意组合块用阻塞赋值 <code>=</code>）。</li><li><strong>方法二：</strong>完整补全 <code>else y = 0;</code> 和 <code>default: y = 0;</code>。</li></ul>"
  },
  {
    "id": "Q040",
    "part": "part4",
    "topic": "Verilog case 与 if-else 综合电路差异",
    "type": "verilog",
    "difficulty": "medium",
    "isTrap": true,
    "questionHtml": "在 Verilog 组合逻辑设计中，<code>case</code> 语句与 <code>if-else if</code> 语句综合出的硬件电路结构有何本质区别？若要设计一个 <strong>4-2 线优先编码器</strong>（<code>in[3]</code> 优先级最高），应该选用哪种语句？为什么？",
    "hint": "case 各分支互斥且并行（无优先级的多路选择器）；if-else if 具有从上到下的顺序优先级（级联二选一 MUX 链）。",
    "answer": "case 综合出并行无优先级的多路选择器（MUX）；if-else if 综合出串行有优先级的多级选择链。设计优先编码器应选用 if-else if（或 casex），因为其天然体现从高到低的条件优先级。",
    "analysisHtml": "<p><strong>电路结构对比（lec07 &amp; 考前复习重点）：</strong></p><ul><li><strong><code>case</code> 语句：</strong>各分支条件互斥、地位平等，综合器生成<strong>并行无优先级的多路选择器</strong>，各支路延迟均衡。</li><li><strong><code>if-else if</code> 语句：</strong>按代码书写顺序从上到下判断，综合器生成<strong>带优先级的串行多路选择链</strong>（先判断的条件离输出最近、延迟最小）。</li><li><strong>优先编码器选型：</strong>4-2 优先编码器要求高位优先（如 <code>if (in[3]) out = 2'd3; else if (in[2]) out = 2'd2; ...</code>），因此必须使用 <code>if-else if</code>（或使用带通配符 <code>?</code> 的 <code>casex</code>），不能用普通互斥 <code>case</code> 代替。</li></ul>"
  },
  {
    "id": "Q041",
    "part": "part4",
    "topic": "阻塞赋值(=) vs 非阻塞赋值(<=)综合电路差异",
    "type": "verilog",
    "difficulty": "medium",
    "isTrap": true,
    "questionHtml": "对比下面两段时序逻辑 Verilog 代码：<br/><strong>代码 A：</strong><pre><code>always @(posedge clk) begin\n  x = next_x;\n  y = x;\nend</code></pre><strong>代码 B：</strong><pre><code>always @(posedge clk) begin\n  x &lt;= next_x;\n  y &lt;= x;\nend</code></pre>请问代码 A 和代码 B 分别会综合出几个 D 触发器？在每个时钟上升沿后，<code>y</code> 的值分别等于什么？",
    "hint": "阻塞赋值立即更新，第二句读到的是新 x；非阻塞赋值并行更新，第二句读到的是旧 x。",
    "answer": "代码 A 综合出 1 个 D 触发器（x 和 y 合并同源，时钟上升沿后 y = next_x）；代码 B 综合出 2 个串联的 D 触发器（两级移位寄存器，时钟上升沿后 y 等于上一拍的 x，即两拍前的 next_x）。",
    "analysisHtml": "<p><strong>电路结构对比图（源自 lec12 经典例题）：</strong></p><svg viewBox=\"0 0 420 140\" style=\"max-width:420px;display:block;margin:8px auto;\"><text x=\"15\" y=\"20\" font-size=\"12\" font-weight=\"bold\" fill=\"#dc2626\">代码 A (=)：1 个触发器</text><rect x=\"50\" y=\"35\" width=\"60\" height=\"60\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><text x=\"55\" y=\"58\" font-size=\"11\" fill=\"currentColor\">D</text><text x=\"95\" y=\"58\" font-size=\"11\" fill=\"currentColor\">Q</text><polyline points=\"50,78 60,83 50,88\" fill=\"none\" stroke=\"currentColor\"/><line x1=\"15\" y1=\"54\" x2=\"50\" y2=\"54\" stroke=\"currentColor\"/><text x=\"10\" y=\"50\" font-size=\"10\" fill=\"currentColor\">next_x</text><line x1=\"110\" y1=\"54\" x2=\"165\" y2=\"54\" stroke=\"currentColor\"/><text x=\"150\" y=\"48\" font-size=\"11\" fill=\"currentColor\">x, y</text><text x=\"210\" y=\"20\" font-size=\"12\" font-weight=\"bold\" fill=\"#2563eb\">代码 B (&lt;=)：2 级触发器</text><rect x=\"235\" y=\"35\" width=\"50\" height=\"60\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><text x=\"240\" y=\"58\" font-size=\"11\" fill=\"currentColor\">D</text><text x=\"272\" y=\"58\" font-size=\"11\" fill=\"currentColor\">Q</text><polyline points=\"235,78 245,83 235,88\" fill=\"none\" stroke=\"currentColor\"/><line x1=\"200\" y1=\"54\" x2=\"235\" y2=\"54\" stroke=\"currentColor\"/><text x=\"195\" y=\"50\" font-size=\"10\" fill=\"currentColor\">next_x</text><line x1=\"285\" y1=\"54\" x2=\"325\" y2=\"54\" stroke=\"currentColor\"/><text x=\"300\" y=\"48\" font-size=\"11\" fill=\"currentColor\">x</text><rect x=\"325\" y=\"35\" width=\"50\" height=\"60\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><text x=\"330\" y=\"58\" font-size=\"11\" fill=\"currentColor\">D</text><text x=\"362\" y=\"58\" font-size=\"11\" fill=\"currentColor\">Q</text><polyline points=\"325,78 335,83 325,88\" fill=\"none\" stroke=\"currentColor\"/><line x1=\"375\" y1=\"54\" x2=\"405\" y2=\"54\" stroke=\"currentColor\"/><text x=\"395\" y=\"48\" font-size=\"11\" fill=\"currentColor\">y</text></svg><ul><li><strong>代码 A（阻塞赋值 <code>=</code>）：</strong><code>x = next_x</code> 立即生效，下一句 <code>y = x</code> 读到的是刚更新的 <code>next_x</code>，因此 <code>x</code> 和 <code>y</code> 在硬件上共用同一个触发器输出。</li><li><strong>代码 B（非阻塞赋值 <code>&lt;=</code>）：</strong>两条赋值在时钟沿同时采样右侧旧值并在时间步结束时统一更新，因此 <code>y</code> 采样的是更新前的 <code>x</code>，综合出标准的<strong>两级移位寄存器</strong>。</li></ul><p><strong>黄金法则：</strong>时序逻辑一律用 <code>&lt;=</code>，组合逻辑一律用 <code>=</code>，严禁在同一 <code>always</code> 块中混用。</p>"
  },
  {
    "id": "Q042",
    "part": "part4",
    "topic": "Verilog 延迟仿真波形判读（= vs <=）",
    "type": "verilog",
    "difficulty": "hard",
    "isTrap": true,
    "questionHtml": "设初始时刻 $t=0$ 时，<code>a = 1, b = 2, c = 0</code>。分别执行以下两段仿真测试代码：<br/><strong>块 1：</strong><pre><code>initial begin\n  a = #5 b;\n  c = #10 a;\nend</code></pre><strong>块 2：</strong><pre><code>initial begin\n  a &lt;= #5 b;\n  c &lt;= #10 a;\nend</code></pre>请问仿真到 $t = 15$ 时，块 1 和块 2 中变量 <code>(a, c)</code> 的值分别是多少？在什么时刻发生跳变？",
    "hint": "块 1 是阻塞延迟：先等 5ns 更新 a，再从 t=5 起等 10ns（即 t=15）读新 a 赋给 c；块 2 是非阻塞延迟：两条语句在 t=0 同时调度，分别在 t=5 和 t=10 更新！",
    "answer": "块 1：t=5 时 a=2，t=15 时 c=2，最终 (a,c)=(2,2)；块 2：t=5 时 a=2，t=10 时 c=1（读的是 t=0 时的旧 a），最终 (a,c)=(2,1)。",
    "analysisHtml": "<p><strong>仿真时间轴与波形对比（源自 lec12 Slide 007）：</strong></p><svg viewBox=\"0 0 420 130\" style=\"max-width:420px;display:block;margin:8px auto;\"><text x=\"10\" y=\"18\" font-size=\"11\" font-weight=\"bold\" fill=\"currentColor\">t:      0         5         10        15</text><line x1=\"50\" y1=\"25\" x2=\"380\" y2=\"25\" stroke=\"currentColor\" stroke-dasharray=\"2,2\"/><text x=\"10\" y=\"48\" font-size=\"11\" fill=\"#dc2626\">块1 a:</text><polyline points=\"50,50 130,50 130,35 380,35\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"80\" y=\"46\" font-size=\"10\" fill=\"#dc2626\">1</text><text x=\"180\" y=\"32\" font-size=\"10\" fill=\"#dc2626\">2 (t=5)</text><text x=\"10\" y=\"73\" font-size=\"11\" fill=\"#dc2626\">块1 c:</text><polyline points=\"50,75 290,75 290,60 380,60\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\"/><text x=\"160\" y=\"71\" font-size=\"10\" fill=\"#dc2626\">0</text><text x=\"310\" y=\"57\" font-size=\"10\" fill=\"#dc2626\">2 (t=15)</text><text x=\"10\" y=\"98\" font-size=\"11\" fill=\"#2563eb\">块2 a:</text><polyline points=\"50,100 130,100 130,85 380,85\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"80\" y=\"96\" font-size=\"10\" fill=\"#2563eb\">1</text><text x=\"180\" y=\"82\" font-size=\"10\" fill=\"#2563eb\">2 (t=5)</text><text x=\"10\" y=\"123\" font-size=\"11\" fill=\"#2563eb\">块2 c:</text><polyline points=\"50,125 210,125 210,110 380,110\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/><text x=\"120\" y=\"121\" font-size=\"10\" fill=\"#2563eb\">0</text><text x=\"230\" y=\"107\" font-size=\"10\" fill=\"#2563eb\">1 (t=10)</text></svg><ul><li><strong>块 1（阻塞赋值）：</strong><code>a = #5 b</code> 阻塞进程 5 个单位时间，在 $t=5$ 时把 <code>b(2)</code> 赋给 <code>a</code>；随后才执行 <code>c = #10 a</code>，再等 10 个单位时间（即 $t=15$），此时读到的 <code>a</code> 已是 <code>2</code>，故 <code>c=2</code>。</li><li><strong>块 2（非阻塞赋值）：</strong>两句都在 $t=0$ 启动调度，不阻塞后续语句！<code>a &lt;= #5 b</code> 计划在 $t=5$ 更新 <code>a=2</code>；<code>c &lt;= #10 a</code> 在 $t=0$ 就已经采样了当时的 <code>a(1)</code>，计划在 $t=10$ 更新 <code>c=1</code>。</li></ul>"
  },
  {
    "id": "Q043",
    "part": "part4",
    "topic": "Verilog 同步复位与异步复位敏感列表",
    "type": "verilog",
    "difficulty": "basic",
    "isTrap": false,
    "questionHtml": "若要使用 Verilog 描述一个带<strong>异步低电平有效复位</strong>（<code>rst_n</code>）和时钟上升沿触发的 4 位寄存器 <code>q</code>，下列 <code>always</code> 块头部与复位判断写法完全正确的是（ ）。",
    "options": [
      "A. <code>always @(posedge clk or negedge rst_n) if (!rst_n) q &lt;= 4'b0; else q &lt;= d;</code>",
      "B. <code>always @(posedge clk) if (!rst_n) q &lt;= 4'b0; else q &lt;= d;</code>",
      "C. <code>always @(posedge clk or rst_n) if (!rst_n) q &lt;= 4'b0; else q &lt;= d;</code>",
      "D. <code>always @(posedge clk or posedge rst_n) if (!rst_n) q &lt;= 4'b0; else q &lt;= d;</code>"
    ],
    "hint": "异步复位必须把复位信号的触发沿（低有效用 negedge）放进敏感列表；同步复位不放复位信号进敏感列表。",
    "answer": "A",
    "analysisHtml": "<p><strong>逐项核对：</strong></p><ul><li><strong>A 正确：</strong>异步低电平有效复位，敏感列表必须包含 <code>negedge rst_n</code>，且 <code>if (!rst_n)</code> 放在最外层最优先判断。</li><li><strong>B 错：</strong>这是<strong>同步复位</strong>（只有时钟上升沿来临时才检查 <code>rst_n</code>）。</li><li><strong>C 错：</strong>Verilog 综合器不允许在同一个敏感列表中混用边沿触发（<code>posedge clk</code>）和电平触发（<code>rst_n</code>）。</li><li><strong>D 错：</strong>敏感列表写了上升沿 <code>posedge rst_n</code>，而判断条件却是低有效 <code>!rst_n</code>，自相矛盾！</li></ul>"
  },
  {
    "id": "Q044",
    "part": "part4",
    "topic": "读 Verilog 代码还原时序电路功能",
    "type": "verilog",
    "difficulty": "medium",
    "isTrap": false,
    "questionHtml": "阅读下面一段 Verilog 代码：<pre><code>module mystery_ring (\n  input clk, rst_n,\n  output reg [3:0] q\n);\n  always @(posedge clk or negedge rst_n) begin\n    if (!rst_n) q &lt;= 4'b0001;\n    else        q &lt;= {q[2:0], q[3]};\n  end\nendmodule</code></pre>请问该电路是一个什么功能电路？复位释放后连续 5 个时钟上升沿到来后，<code>q</code> 的输出序列依次是什么？",
    "hint": "观察拼接操作 {q[2:0], q[3]}：将最低 3 位左移，最高位 q[3] 补到最低位！",
    "answer": "4 位循环左移环形计数器（Ring Counter）；序列依次为：0001 -> 0010 -> 0100 -> 1000 -> 0001 -> 0010。",
    "analysisHtml": "<p><strong>代码追踪：</strong></p><ul><li>异步复位 <code>rst_n = 0</code> 时，<code>q</code> 初始化为 <code>4'b0001</code>。</li><li>每次时钟上升沿，<code>{q[2:0], q[3]}</code> 把原来的 <code>q[2:0]</code> 移到高 3 位，把最高位 <code>q[3]</code> 送回最低位 <code>q[0]</code>，实现<strong>循环左移</strong>。</li><li>状态序列：<code>0001</code>（初始） $\\to$ <code>0010</code>（第1拍） $\\to$ <code>0100</code>（第2拍） $\\to$ <code>1000</code>（第3拍） $\\to$ <code>0001</code>（第4拍） $\\to$ <code>0010</code>（第5拍）。</li><li>这是一个模 4 的独热码（One-Hot）环形计数器。</li></ul>"
  },
  {
    "id": "Q045",
    "part": "part4",
    "topic": "Verilog 时钟分频器“差一计数”与位宽陷阱",
    "type": "verilog",
    "difficulty": "medium",
    "isTrap": true,
    "questionHtml": "在 BASYS 3 开发板上（板载主时钟 <code>clk</code> 频率为 $100\\text{ MHz}$），需要用 Verilog 分频器产生一个周期为 $1\\text{ s}$（频率 $1\\text{ Hz}$、占空比 $50\\%$）的 LED 闪烁信号 <code>led</code>。若采用从 <code>0</code> 开始计数的计数器 <code>cnt</code> 在半周期翻转 <code>led</code>，则：<br/>(1) 计数器的最大计数值（翻转阈值）应设为多少？<br/>(2) 计数器 <code>cnt</code> 至少需要定义为多少位宽的 <code>reg</code>？",
    "hint": "1 秒 = 100,000,000 个时钟周期，半周期为 0.5 秒 = 50,000,000 个周期；从 0 数到 N-1 共 N 拍！",
    "answer": "(1) 49_999_999（即 50_000_000 - 1）；(2) 26 位（reg [25:0] cnt，因为 2^25 = 33,554,432 < 49,999,999 < 2^26 = 67,108,864）。",
    "analysisHtml": "<p><strong>实验 2 真实工程计算：</strong></p><ul><li><strong>半周期时钟数：</strong>$100\\text{ MHz}$ 周期为 $10\\text{ ns}$，$1\\text{ Hz}$ 方波半周期为 $0.5\\text{ s}$，包含时钟脉冲数：$$N_{\\text{half}} = \\frac{0.5\\text{ s}}{10\\text{ ns}} = 50{,}000{,}000$$</li><li><strong>防阴点（差一计数）：</strong>计数器从 <code>0</code> 开始计数，数满 $50{,}000{,}000$ 拍时，最后一个计数值是 <strong><code>49_999_999</code></strong>（如果写成 <code>50_000_000</code>，实际周期变成 $50{,}000{,}001$ 拍，频率产生微小偏差）。</li><li><strong>位宽计算：</strong>$2^{25} = 33{,}554{,}432 \\lt 49{,}999{,}999 \\lt 2^{26} = 67{,}108{,}864$，因此至少需要 <strong>26 位</strong>（<code>reg [25:0] cnt</code>）。</li></ul>"
  },
  {
    "id": "Q046",
    "part": "part4",
    "topic": "三段式状态机（FSM）典型错误排查",
    "type": "verilog",
    "difficulty": "hard",
    "isTrap": true,
    "questionHtml": "下面是一段同学手写的“三段式状态机”代码，其中暗藏 <strong>4 处典型综合/逻辑错误</strong>，请逐一指出并给出修正写法：<pre><code>// 第1段：状态寄存\nalways @(posedge clk) begin\n  if (!rst_n) c_s = S0;\n  else        c_s &lt;= n_s;\nend\n// 第2段：次态逻辑\nalways @(c_s) begin\n  case (c_s)\n    S0: n_s &lt;= in ? S1 : S0;\n    S1: n_s &lt;= in ? S1 : S0;\n  endcase\nend\n// 第3段：输出逻辑\nalways @(posedge clk) begin\n  if (!rst_n) out &lt;= 1'b0;\n  else if (c_s == S1) out &lt;= 1'b1;\n  else out &lt;= 1'b0;\nend</code></pre>",
    "hint": "重点检查：(1) 第1段混用 = 与 <=；(2) 第2段敏感列表漏了输入 in；(3) 第2段组合块误用 <=；(4) 第2段 case 缺 default 产生 Latch！",
    "answer": "4 处错误：(1) 第1段时序块复位分支误用了阻塞赋值 =（应改为 c_s <= S0;）；(2) 第2段敏感列表 always @(c_s) 漏掉了输入信号 in（应改为 always @(*)）；(3) 第2段组合逻辑误用了非阻塞赋值 <=（应改为 =）；(4) 第2段 case 缺少 default 分支，综合出 Latch（应加 default: n_s = S0;）。",
    "analysisHtml": "<p><strong>逐段排雷（考场手写三段式最高频扣分点）：</strong></p><ol><li><strong>第 1 段（混用赋值）：</strong><code>if (!rst_n) c_s = S0;</code> 在时序块内使用了阻塞赋值 <code>=</code>，而 <code>else</code> 分支用了 <code>&lt;=</code>，必须统一改为 <code>c_s &lt;= S0;</code>。</li><li><strong>第 2 段（敏感列表不全）：</strong><code>always @(c_s)</code> 漏掉了输入 <code>in</code>！当 <code>c_s</code> 不变而 <code>in</code> 变化时仿真不会触发更新，必须改为 <code>always @(*)</code>。</li><li><strong>第 2 段（组合块误用非阻塞赋值）：</strong><code>n_s &lt;= ...</code> 应改为阻塞赋值 <code>n_s = ...</code>。</li><li><strong>第 2 段（缺失 default 产生 Latch）：</strong>状态编码通常为 2 位或以上，未覆盖所有状态时若不写 <code>default: n_s = S0;</code>，会综合出锁存器并失去自启动能力。</li></ol>"
  },
  {
    "id": "Q047",
    "part": "part4",
    "topic": "标准三段式 Moore 型状态机手写实战",
    "type": "verilog",
    "difficulty": "hard",
    "isTrap": false,
    "questionHtml": "请用标准的<strong>三段式 Verilog 状态机</strong>描述一个 <strong>Moore 型序列检测器</strong>（对应课程第 12 讲例 5）：输入为 <code>x</code>，时钟为 <code>clk</code>，同步高电平有效复位为 <code>rst</code>，输出为 <code>z</code>。当连续收到 3 个或 3 个以上 <code>1</code>（即 <code>111</code>，支持重叠检测）时，<code>z=1</code>，否则 <code>z=0</code>。要求：采用 4 个状态 <code>S0, S1, S2, S3</code> 并给出完整可综合代码。",
    "hint": "S0:0个1, S1:连续1个1, S2:连续2个1, S3:连续3个及以上1。Moore 型输出 z 只与当前状态 c_s 有关（仅 S3 时 z=1）。",
    "answer": "见解析中的标准三段式 Moore FSM 代码（第1段同步时序寄存，第2段 always @(*) 组合次态，第3段输出逻辑在 S3 输出 1）。",
    "analysisHtml": "<p><strong>标准三段式 Moore 状态机参考答案：</strong></p><pre><code>module seq_111_moore (\n  input  wire clk, rst, x,\n  output reg  z\n);\n  localparam S0 = 2'b00, S1 = 2'b01, S2 = 2'b11, S3 = 2'b10;\n  reg [1:0] c_s, n_s;\n\n  // 第1段：同步时序状态寄存器\n  always @(posedge clk) begin\n    if (rst) c_s &lt;= S0;\n    else     c_s &lt;= n_s;\n  end\n\n  // 第2段：组合逻辑次态译码\n  always @(*) begin\n    case (c_s)\n      S0: n_s = x ? S1 : S0;\n      S1: n_s = x ? S2 : S0;\n      S2: n_s = x ? S3 : S0;\n      S3: n_s = x ? S3 : S0;\n      default: n_s = S0;\n    endcase\n  end\n\n  // 第3段：Moore 型输出逻辑（仅依赖现态 c_s）\n  always @(*) begin\n    case (c_s)\n      S3: z = 1'b1;\n      default: z = 1'b0;\n    endcase\n  end\nendmodule</code></pre><p><strong>加分细节：</strong>第 2 段和第 3 段均使用 <code>always @(*)</code> + 阻塞赋值 <code>=</code> + 完整 <code>default</code>，无 Latch；状态编码采用了格雷码。</p>"
  },
  {
    "id": "Q048",
    "part": "part4",
    "topic": "Mealy 型三段式状态机与 Moore 拍数对比",
    "type": "verilog",
    "difficulty": "hard",
    "isTrap": true,
    "questionHtml": "设计一个检测二进制序列 <code>101</code>（支持重叠检测）的 <strong>Mealy 型三段式状态机</strong>（输入 <code>x</code>，异步低电平复位 <code>rst_n</code>，输出 <code>z</code>）。请写出状态定义与第 2、3 段核心代码，并说明在收到序列第 3 位 <code>1</code> 时，Mealy 型与 Moore 型输出 <code>z=1</code> 的时刻有何差异？",
    "hint": "Mealy 型只需 3 个状态：S0(初态/收到0)、S1(收到1)、S2(收到10)；在 S2 状态遇到 x=1 时，z 立即输出 1 且次态跳转到 S1（支持重叠）！",
    "answer": "Mealy 只需 3 个状态（S0, S1, S2），在 S2 且 x=1 时 n_s=S1, z=1；差异：Mealy 在第 3 位输入 x=1 有效的当前周期（时钟沿到来前）即输出 z=1，比 Moore 型早一拍，但输出直接受输入 x 毛刺影响。",
    "analysisHtml": "<p><strong>Mealy 型核心代码（3 状态重叠检测 101）：</strong></p><pre><code>localparam S0 = 2'b00, S1 = 2'b01, S2 = 2'b10;\n// 第2段：次态逻辑\nalways @(*) begin\n  case (c_s)\n    S0: n_s = x ? S1 : S0;\n    S1: n_s = x ? S1 : S2;\n    S2: n_s = x ? S1 : S0; // 收到101后，末尾的1可作为下一个101的开头\n    default: n_s = S0;\n  endcase\nend\n// 第3段：Mealy 输出逻辑（同时依赖 c_s 和 x）\nalways @(*) begin\n  z = (c_s == S2 &amp;&amp; x == 1'b1) ? 1'b1 : 1'b0;\nend</code></pre><p><strong>防阴对比：</strong></p><ul><li><strong>状态数更少：</strong>Mealy 只需 3 个状态，Moore 需要 4 个状态。</li><li><strong>输出时刻差一拍：</strong>若第 3 段用组合逻辑描述，Mealy 在第 3 位 <code>x=1</code> 出现当拍就输出 <code>z=1</code>（Moore 要等时钟沿跳进第 4 个状态才输出 <code>z=1</code>）；若第 3 段用寄存输出（<code>always @(posedge clk)</code>），则输出同步到下一拍且无毛刺。</li></ul>"
  },
  {
    "id": "Q049",
    "part": "part4",
    "topic": "Verilog Testbench 编写规范与端口类型",
    "type": "verilog",
    "difficulty": "basic",
    "isTrap": false,
    "questionHtml": "在编写 Verilog Testbench（测试平台）例化被测模块 <code>dut</code> 时，下列说法<strong>错误</strong>的是（ ）。",
    "options": [
      "A. Testbench 模块本身通常没有输入输出端口，即 <code>module tb_top;</code>",
      "B. 在 Testbench 中，连接到 <code>dut</code> 输入端的激励信号应声明为 <code>reg</code>，连接到 <code>dut</code> 输出端的观测信号应声明为 <code>wire</code>",
      "C. 编译指令 <code>`timescale 1ns/1ps</code> 中，<code>1ns</code> 表示时间单位，<code>1ps</code> 表示仿真时间精度",
      "D. 语句 <code>always #5 clk = ~clk;</code> 在不给 <code>clk</code> 赋初值的情况下，可直接产生周期为 <code>10ns</code> 的方波"
    ],
    "hint": "reg 变量在仿真初始 t=0 时刻默认值为未知态 x，而 ~x 依然等于 x！",
    "answer": "D",
    "analysisHtml": "<p><strong>逐项核查（源自 lec12 Testbench 专题）：</strong></p><ul><li><strong>A、B、C 均正确：</strong>Testbench 无外部端口；在 <code>initial</code>/<code>always</code> 块中被赋值的激励信号必须是 <code>reg</code>，被 <code>dut</code> 驱动的输出观测信号必须是 <code>wire</code>；<code>`timescale 单位/精度</code> 含义准确。</li><li><strong>D 错误（经典坑点）：</strong><code>reg clk;</code> 默认初值为 <code>1'bx</code>，<code>~1'bx</code> 仍然是 <code>1'bx</code>！必须先在 <code>initial begin clk = 1'b0; end</code> 中赋初值，<code>always #5 clk = ~clk;</code> 才能正常翻转生成 100 MHz 时钟。</li></ul>"
  },
  {
    "id": "Q050",
    "part": "part4",
    "topic": "Testbench for 循环遍历与复位竞争防坑",
    "type": "verilog",
    "difficulty": "hard",
    "isTrap": true,
    "questionHtml": "某同学为 3-8 线译码器 <code>decoder_3_8</code> 编写了如下 Testbench 片段，请指出其中的<strong>两处</strong>编写问题并说明 <code>$stop</code> 与 <code>$finish</code> 的区别：<pre><code>`timescale 1ns/1ns\nmodule tb_dec;\n  reg [2:0] in;\n  wire [7:0] out;\n  integer i;\n  decoder_3_8 dut(.a(in), .y(out));\n  initial begin\n    for (i = 0; i &lt;= 7; i = i + 1)\n      in = i;\n      #10;\n    $stop;\n  end\nendmodule</code></pre>",
    "hint": "仔细看 for 循环有没有 begin...end！没有 begin...end 时 #10 在循环外面，所有 8 次赋值都在 t=0 瞬间完成！",
    "answer": "问题1：for 循环缺少 begin...end，导致 #10 不在循环体内，i=0~7 在 t=0 瞬间覆盖，仅最后一个值 i=7 持续 10ns；问题2：应在循环内加延时（如 for (...) begin in = i; #10; end），且若测试时序电路复位释放应避开时钟上升沿以防建立/保持时间竞争。区别：$stop 暂停仿真并停留在调试界面，可继续运行；$finish 彻底结束并退出仿真。",
    "analysisHtml": "<p><strong>Testbench 实战排雷（源自 lec12 Slide 032~034）：</strong></p><ul><li><strong>致命缩进陷阱：</strong>Verilog 不像 Python 靠缩进控制代码块！<code>for (i = 0; i &lt;= 7; i = i + 1) in = i; #10;</code> 仅把 <code>in = i;</code> 视为循环体，<code>#10;</code> 在循环结束后才执行，结果波形上只会看到 <code>in = 3'd7</code> 维持 <code>10ns</code>，前 7 个状态全部被 t=0 零延时覆盖！必须加上 <code>begin ... end</code>。</li><li><strong>扩展防坑（时序复位竞争）：</strong>对于时序模块 Testbench，复位释放（如 <code>rst_n = 1</code>）最好放在时钟下降沿或错开上升沿（如 <code>#13 rst_n = 1;</code>），避免与 <code>posedge clk</code> 重合引起仿真不确定。</li><li><strong>系统任务区别：</strong><code>$stop</code> 暂停仿真等待交互命令；<code>$finish</code> 结束仿真并退出。</li></ul>"
  }
];
