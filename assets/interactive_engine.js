/* ==========================================================================
   数字电路与数字系统 · 核心交互引擎 (Interactive Engine v2.0)
   100% 离线 file:// & GitHub Pages 兼容，零 fetch()，零外部 CDN
   四大核心能力：
   1. 📌 钉图伴读分屏 (Sticky Visual Dock)
   2. ✏️ 图上直接圈画标注 (Canvas Annotation Overlay + localStorage)
   3. 🎯 符号图文双向高亮引擎 (110+ 数电符号词典 + SVG 脉冲光圈)
   4. 🌊 通用声明式交互动画引擎 (stepper / waveform / circuit / fsm / verilog)
   ========================================================================== */

(function () {
  "use strict";

  if (window.__DC_INTERACTIVE_ENGINE__) return;
  window.__DC_INTERACTIVE_ENGINE__ = true;

  /* ---------- Safe localStorage & Helpers ---------- */
  function storeGet(key, fallback) {
    try {
      var val = window.localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function storeSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      // Ignore in restricted file:// contexts
    }
  }

  function storeRemove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (e) {}
  }

  function getPageKey() {
    return (
      document.body.getAttribute("data-chapter") ||
      document.body.getAttribute("data-page") ||
      window.location.pathname.split("/").pop() ||
      "page"
    );
  }

  function escHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ==========================================================================
     1. 110+ 数电核心符号物理词典 (Symbol-to-Diagram Dictionary)
     ========================================================================== */
  var SYM_DICT = {
    // --- 半导体开关与 TTL/CMOS 基础 (lec04) ---
    "B": {
      title: "基极 Base (B)",
      plain: "三极管的“水龙头阀门控制柄”。只需极小的基极电流 IB，就能控制 C 到 E 之间巨大的集电极电流 IC。",
      formula: "硅管导通门槛：u_BE ≈ 0.7V",
      tip: "口诀：基极电流是“四两拨千斤”的杠杆钥匙。"
    },
    "C": {
      title: "集电极 Collector (C)",
      plain: "三极管的“主水流入口”。电流从 VCC 经过负载电阻流入 C 极；管子饱和时 C 极电压被拉低到 ~0.2V。",
      formula: "饱和时 V_CES ≈ 0.2V (逻辑 0)",
      tip: "常见考法：OC 门就是把集电极悬空引出，必须外接上拉电阻！"
    },
    "E": {
      title: "发射极 Emitter (E)",
      plain: "三极管的“主水流出口”（带箭头的那一极）。NPN 管中电流从 C 流向 E 并入地 GND。",
      formula: "I_E = I_B + I_C",
      tip: "多发射极 T1 管有多个 E 极作为逻辑输入端 A、B，谁电位低谁先抢走电流。"
    },
    "T1": {
      title: "多发射极输入管 T1",
      plain: "TTL 与非门的“电流抢道总管”。只要任一输入发射极为 0V，基极电流就会被它抢走，后级全部截止，输出高电平 1。",
      formula: "V_B1 ≈ 0.7V + V_in(min)",
      tip: "输入悬空等价于接高电平 1；多余端若接大电阻 (>2.5kΩ) 也会被抬高成逻辑 1！"
    },
    "T2": {
      title: "中间倒相级 T2",
      plain: "TTL 门的“分水岭放大管”。负责把 T1 送来的信号一分为二：集电极去控制上管 T4，发射极去推动下管 T5。",
      formula: "T2 导通 → T5 导通、T4 截止 (输出 0)",
      tip: "T2 与 T5 总是同开同关，与 T4 刚好反相（推挽互补）。"
    },
    "T3": {
      title: "有源泄放管 / 复合管 T3",
      plain: "74LS 系列中用于加速下管 T5 关断、改善传输特性过渡区的辅助三极管。",
      formula: "减小转折区宽度，提高抗干扰能力",
      tip: "74LS 用肖特基二极管 + 有源泄放代替老式电阻，速度更快功耗更低。"
    },
    "T4": {
      title: "推挽上拉输出管 T4",
      plain: "输出级的“高电平推手”。当输出 Y=1 时 T4 导通，向外部负载提供拉电流 I_OH。",
      formula: "V_OH = V_CC - V_BE4 - V_D ≈ 3.4V",
      tip: "因为上面有 T4，普通 TTL 绝对不能直接把两个输出端并联（线与），否则会 VCC 直通 GND 烧毁！"
    },
    "T5": {
      title: "推挽下拉输出管 T5",
      plain: "输出级的“低电平排水阀”。当输出 Y=0 时 T5 饱和导通，把外部负载的灌电流 I_OL 吸入地 GND。",
      formula: "V_OL ≈ 0.2V ~ 0.3V (≤ 0.4V)",
      tip: "扇出数 N 越大，灌进 T5 的电流越大，V_OL 会被抬高，超过 0.4V 就会逻辑出错！"
    },
    "D": {
      title: "电平抬升二极管 D / 触发器输入 D",
      plain: "在 TTL 推挽级中用于抬高 T4 导通门槛，确保 T5 导通时 T4 彻底关断；在时序电路中代表 D 触发器的数据输入端。",
      formula: "TTL：V_D ≈ 0.7V；D触发器：Q* = D",
      tip: "注意结合上下文区分是 TTL 电平移位二极管还是 D 触发器输入！"
    },
    "u_GS": {
      title: "栅源电压 u_GS / V_GS",
      plain: "决定 MOS 管“水阀开多大”的核心控制电压，等于栅极电位减去源极电位。",
      formula: "u_GS = V_G - V_S",
      tip: "大坑！横放传输门时 S 极不是 GND 而是输出端，传 5V 时 V_S 升高导致 u_GS 不断缩小直至 0.7V 夹断！"
    },
    "V_GS": { alias: "u_GS" },
    "V_DS": {
      title: "漏源电压 V_DS",
      plain: "MOS 管漏极 D 与源极 S 之间的压降，决定电流从 D 流向 S 的驱动力。",
      formula: "V_DS = V_D - V_S",
      tip: "MOS 管完全对称，谁电位低谁就是 NMOS 的源极 S（PMOS 相反，谁高谁是 S）。"
    },
    "V_TN": {
      title: "NMOS 开启阈值电压 V_TN",
      plain: "NMOS 管从截止到刚能形成导电沟道所需的最小栅源电压（通常约 0.7V~1V）。",
      formula: "NMOS 导通条件：u_GS > V_TN",
      tip: "单 NMOS 传高电平 5V 时最高只能传到 V_DD - V_TN ≈ 4.3V，就是因为卡在了这里！"
    },
    "V_TP": {
      title: "PMOS 开启阈值电压 V_TP",
      plain: "PMOS 管导通所需的负向栅源电压门槛（通常约 -0.7V~-1V）。",
      formula: "PMOS 导通条件：u_GS < V_TP (即 V_S - V_G > |V_TP|)",
      tip: "单 PMOS 传低电平 0V 时最低只能降到 |V_TP| ≈ 0.7V，传 5V 反而无损！"
    },
    "u_BE": {
      title: "基射结电压 u_BE",
      plain: "三极管 B 极与 E 极之间的 PN 结压降，相当于打开阀门的门槛。",
      formula: "硅管导通：u_BE ≈ 0.7V",
      tip: "低于 0.5V 截止，达到 0.7V 导通。"
    },
    "V_BE": { alias: "u_BE" },
    "V_CE": {
      title: "集射极电压 V_CE",
      plain: "三极管输出端 C 与接地端 E 之间的电压，直接对应反相器的输出电压 v_O。",
      formula: "截止时 V_CE ≈ V_CC；饱和时 V_CE = V_CES ≈ 0.2V",
      tip: "V_CE 越接近 0V，低电平质量越好。"
    },
    "V_CES": {
      title: "饱和压降 V_CES",
      plain: "三极管完全饱和导通后 C-E 之间残余的极小压降，代表数字电路里的“硬低电平 0”。",
      formula: "典型值：0.2V ~ 0.3V",
      tip: "即使水龙头开到最大，管子自身仍有约 0.2V 压降。"
    },
    "I_B": {
      title: "基极电流 I_B",
      plain: "流入三极管基极的微弱控制电流，负责把管子推入饱和区。",
      formula: "I_B > I_C / β 时进入饱和导通",
      tip: "数字电路中只关心截止 (I_B=0) 和饱和 (I_B 足够大) 两种状态。"
    },
    "I_C": {
      title: "集电极电流 I_C",
      plain: "流过三极管主通道的负载电流，饱和时由外部电源和电阻决定：I_CS ≈ (V_CC - 0.2)/R_C。",
      formula: "I_C = β·I_B (放大区) ≤ I_CS (饱和区)",
      tip: "OC 门灌电流能力强，就是因为 I_C 可以承受较大外部电流。"
    },
    "I_E": {
      title: "发射极电流 I_E",
      plain: "从发射极流出的总电流，等于基极和集电极电流之和。",
      formula: "I_E = I_B + I_C",
      tip: "TTL 多发射极输入端低电平时，电流就是从 E 极倒灌出去的。"
    },
    "I_OL": {
      title: "输出低电平灌电流 I_OL",
      plain: "门电路输出 0 时，从外部负载倒灌进下管 T5 集电极的电流。",
      formula: "74LS 典型极限：I_OL(max) = 8 mA",
      tip: "灌电流越大 V_OL 越高，这是限制 TTL 扇出系数 N 的核心瓶颈！"
    },
    "I_OH": {
      title: "输出高电平拉电流 I_OH",
      plain: "门电路输出 1 时，上管 T4 向外部负载“推出去”的电流（通常记为负值表示流出）。",
      formula: "74LS 典型极限：|I_OH(max)| = 0.4 mA",
      tip: "TTL 拉电流能力远弱于灌电流能力，所以 LED 驱动常用低电平有效（灌电流）！"
    },
    "I_IL": {
      title: "输入低电平电流 I_IL",
      plain: "当输入端接低电平 0 时，从 TTL 输入端倒流出来的电流（流向驱动级）。",
      formula: "74LS 典型值：|I_IL| = 0.4 mA (标准 TTL 为 1.6 mA)",
      tip: "I_OL(max) / |I_IL| = 8mA / 0.4mA = 20（工程保守取 10）。"
    },
    "I_IH": {
      title: "输入高电平电流 I_IH",
      plain: "当输入端接高电平 1 时，微弱流入输入端的漏电流（反偏漏流）。",
      formula: "74LS 典型值：I_IH = 20 μA",
      tip: "虽然只有 20μA，但计算 OC 门最大上拉电阻 R_L(max) 时必须把它算进去！"
    },
    "R_on": {
      title: "关门电阻 R_on",
      plain: "TTL 输入端经电阻接地时，仍能保证被识别为逻辑 0 的最大允许接地电阻。",
      formula: "标准 TTL：R_on ≈ 500 Ω ~ 700 Ω",
      tip: "接地电阻 ≤ R_on 才是安全的低电平 0；一旦大于 R_on 就进禁区！"
    },
    "R_off": {
      title: "开门电阻 R_off",
      plain: "TTL 输入端经电阻接地时，压降大到足以让门电路反转识别为逻辑 1 的最小电阻。",
      formula: "标准 TTL / 74LS：R_off ≈ 2.5 kΩ ~ 3 kΩ",
      tip: "大坑！TTL 输入端接 10kΩ 电阻接地，等效于输入逻辑 1，不是 0！"
    },
    "R_L": {
      title: "上拉电阻 R_L",
      plain: "OC/OD 门输出端必须外接的供电电阻，用于在输出管截止时把电压拉回高电平 V_OH。",
      formula: "R_L(min) ≤ R_L ≤ R_L(max)",
      tip: "R_L 太小会烧毁下管（超 I_OLmax），太大则高电平跌破 V_OHmin 且上升变慢！"
    },
    "R_B": {
      title: "基极限流电阻 R_B",
      plain: "串联在三极管基极的电阻，用来限制基极电流 I_B 并把输入电压转换成电流。",
      formula: "I_B = (V_in - 0.7V) / R_B",
      tip: "反相器中 R_B 决定管子能否可靠饱和。"
    },
    "R_C": {
      title: "集电极负载电阻 R_C",
      plain: "连接在 VCC 与集电极 C 之间的电阻，截止时把输出拉高到 VCC，导通时承担压降。",
      formula: "I_CS ≈ (V_CC - 0.2V) / R_C",
      tip: "R_C 越大静态功耗越低，但 RC 充电时间常数变大、速度变慢。"
    },
    "C_L": {
      title: "负载电容 C_L",
      plain: "输出端所带后级芯片输入电容与走线分布电容的总和，信号跳变实质就是给 C_L 充放电。",
      formula: "动态功耗 P_d = C_L · V_DD² · f",
      tip: "CMOS 功耗主要来自对 C_L 充放电，频率越高功耗越大！"
    },
    "V_DD": {
      title: "CMOS 电源电压 V_DD",
      plain: "MOS / CMOS 数字电路的正电源电压（常见 5V、3.3V、1.8V）。",
      formula: "CMOS 理想高电平 V_OH ≈ V_DD",
      tip: "CMOS 的阈值电压约为 0.5 V_DD，电源电压越高抗噪容限越大。"
    },
    "V_CC": {
      title: "TTL 电源电压 V_CC",
      plain: "双极型 TTL 数字电路的正电源电压，标准值严格为 +5V（±5%）。",
      formula: "标准 TTL：V_CC = +5.0 V",
      tip: "考题看到 74LS/74 系列，默认 V_CC = 5V。"
    },
    "GND": {
      title: "参考地 GND (0V)",
      plain: "整个电路的 0V 电位基准面，所有低电平电流最终都汇流到这里。",
      formula: "V_GND = 0 V",
      tip: "共地是多芯片互联的前提。"
    },
    "V_OH": {
      title: "输出高电平 V_OH",
      plain: "门电路输出逻辑 1 时的实际电压（必须高于下限 V_OH(min) 才算合格高电平）。",
      formula: "TTL：V_OH(min) = 2.4V (典型 3.4V)；CMOS：≈ V_DD",
      tip: "注意：TTL 最小合格高电平是 2.4V，不是 5V！"
    },
    "V_OL": {
      title: "输出低电平 V_OL",
      plain: "门电路输出逻辑 0 时的实际电压（必须低于上限 V_OL(max) 才算合格低电平）。",
      formula: "TTL：V_OL(max) = 0.4V (典型 0.2V)；CMOS：≈ 0V",
      tip: "若灌电流过大把 V_OL 抬过 0.4V，后级噪声容限就会缩水甚至误判！"
    },
    "V_IH": {
      title: "输入高电平门槛 V_IH(min)",
      plain: "后级门电路能保证把它识别为逻辑 1 的最低输入电压。",
      formula: "TTL：V_IH(min) = 2.0 V",
      tip: "V_OH(min) - V_IH(min) = 2.4 - 2.0 = 0.4V，这就是高电平噪声容限 V_NH！"
    },
    "V_IL": {
      title: "输入低电平门槛 V_IL(max)",
      plain: "后级门电路能保证把它识别为逻辑 0 的最高输入电压。",
      formula: "TTL：V_IL(max) = 0.8 V",
      tip: "V_IL(max) - V_OL(max) = 0.8 - 0.4 = 0.4V，这就是低电平噪声容限 V_NL！"
    },
    "V_th": {
      title: "电压传输阈值 V_th (开门/关门转折点)",
      plain: "电压传输特性曲线上输出发生剧烈翻转的中间临界电压。",
      formula: "TTL：V_th ≈ 1.4V；CMOS：V_th ≈ 0.5 V_DD",
      tip: "CMOS 阈值在电源正中间，对称性极好，抗干扰能力强。"
    },
    "V_NH": {
      title: "高电平噪声容限 V_NH",
      plain: "输出 1 在传输线上最多能承受多大的负向干扰电压而不被后级误认成 0。",
      formula: "V_NH = V_OH(min) - V_IH(min)",
      tip: "TTL 的 V_NH = 0.4V。"
    },
    "V_NL": {
      title: "低电平噪声容限 V_NL",
      plain: "输出 0 在传输线上最多能承受多大的正向毛刺而不被后级误认成 1。",
      formula: "V_NL = V_IL(max) - V_OL(max)",
      tip: "TTL 的 V_NL = 0.4V。"
    },
    "N_fanout": {
      title: "扇出系数 N (Fan-out)",
      plain: "一个门电路输出端最多能同时稳定驱动多少个同类型后级门电路的输入端。",
      formula: "N = min(I_OL(max)/|I_IL|, |I_OH(max)|/I_IH)",
      tip: "74LS 典型扇出为 10~20；超过上限会导致 V_OL > 0.4V 失效！"
    },
    "OC": {
      title: "集电极开路门 Open Collector (OC)",
      plain: "砍掉 TTL 推挽上管 T4 的门电路，输出端悬空，必须外接上拉电阻 R_L 才能输出高电平。",
      formula: "支持“线与”：Y = Y1 · Y2",
      tip: "OC 门两大用途：实现线与、驱动高压/大电流负载。"
    },
    "OD": {
      title: "漏极开路门 Open Drain (OD)",
      plain: "CMOS 版的 OC 门，砍掉上拉 PMOS 管，同样需要外接上拉电阻才能实现线与和电平转换。",
      formula: "I²C 总线 SDA/SCL 的标准输出结构",
      tip: "与 OC 门原理完全对偶。"
    },
    "EN": {
      title: "使能端 Enable (EN)",
      plain: "控制芯片或三态门“工作还是休眠/高阻态”的总开关引脚。",
      formula: "EN 无效时三态门输出高阻态 Z",
      tip: "三态门总线分时复用时，同一时刻只能有一个门 EN 有效！"
    },

    // --- 组合逻辑器件与 MSI 引脚 (lec05, lec06) ---
    "G1": {
      title: "74LS138 高有效使能端 G1",
      plain: "3-8 译码器 74LS138 的总闸门之一，无小圆圈，必须接高电平 1 芯片才工作。",
      formula: "工作条件：G1 = 1 且 G2A' = 0 且 G2B' = 0",
      tip: "G1 接输入变量时，可把 138 扩展成 4-16 译码器！"
    },
    "G2A": {
      title: "74LS138 低有效使能端 G2A'",
      plain: "3-8 译码器的低电平有效使能端（带小圆圈），必须接 0 才能开启译码。",
      formula: "G2A' = 1 时所有输出 Y0'~Y7' 全为 1",
      tip: "级联扩展时常把高位地址线接到 G1 和 G2A'/G2B' 上。"
    },
    "G2B": {
      title: "74LS138 低有效使能端 G2B'",
      plain: "3-8 译码器的另一个低电平有效使能端，与 G2A' 共同组成“双保险门锁”。",
      formula: "使能函数 E = G1 · G2A' · G2B'",
      tip: "三个使能端只要有一个不满足，芯片立即闭锁！"
    },
    "A0": { title: "地址/输入位 A0 (LSB)", plain: "编码器、译码器或数据选择器的最低位地址/输入端，权重为 2⁰ = 1。", formula: "权重 2⁰ = 1", tip: "连线时千万别把 A2 和 A0 的高低位顺序接反！" },
    "A1": { title: "地址/输入位 A1", plain: "芯片的中间位地址/输入端，权重为 2¹ = 2。", formula: "权重 2¹ = 2", tip: "4 选 1 MUX 中 A1 是高位选择端。" },
    "A2": { title: "地址/输入位 A2 (MSB)", plain: "74LS138 等 3 位地址器件的最高位地址输入，权重为 2² = 4。", formula: "权重 2² = 4", tip: "地址 A2A1A0 = 101 时选中 Y5'。" },
    "Y0": { title: "译码输出 Y0'", plain: "74LS138 的第 0 号输出端（低电平有效），对应最小项 m0 的反相。", formula: "Y0' = m0' (当使能有效时)", tip: "用 138 实现多输出函数时，直接把最小项对应 Y_i' 接到与非门即可！" },
    "Y7": { title: "译码输出 Y7'", plain: "74LS138 的第 7 号输出端（低电平有效），对应最小项 m7 的反相。", formula: "Y7' = m7' = (A2·A1·A0)'", tip: "任意时刻最多只有一个 Y_i' 为 0，其余全为 1。" },
    "EI": {
      title: "优先编码器使能输入 EI'",
      plain: "74LS148 的选通开关（低有效），只有 EI'=0 时芯片才响应输入编码。",
      formula: "级联时高片 EO' 接低片 EI'",
      tip: "记忆：高位片优先级高，高位有输入则通过 EO'=1 封锁低位片的 EI'。"
    },
    "EO": {
      title: "优先编码器级联使能输出 EO'",
      plain: "表示“本片已使能且没有任何输入有效”，此时输出 EO'=0 允许下一级低位片工作。",
      formula: "EO' = 0 ⇔ EI'=0 且 I0'~I7' 全为 1",
      tip: "判断“到底有没有按键按下”看 GS'，别看 EO'！"
    },
    "GS": {
      title: "优先编码器群选信号 GS'",
      plain: "Group Signal（低有效）。只要本片使能且至少有一个输入端有效(0)，GS' 就输出 0。",
      formula: "GS' = 0 ⇔ EI'=0 且至少一个 I_i'=0",
      tip: "区分 I0'=0 还是“全无输入”全靠 GS'！"
    },
    "S0": {
      title: "选择/模式控制端 S0",
      plain: "数据选择器(MUX)的低位选择端，或在 74LS194 双向移位寄存器中与 S1 共同决定工作模式。",
      formula: "74LS194：S1S0 = 00保持 / 01右移 / 10左移 / 11并行置数",
      tip: "考场上 74LS194 的 S1S0 编码表必背：01 右、10 左、11 置！"
    },
    "S1": {
      title: "选择/模式控制端 S1",
      plain: "MUX 的高位选择端，或 74LS194 移位寄存器的模式控制高位。",
      formula: "S1S0 决定 4 种功能",
      tip: "注意 74LS194 右移是从 Q_A 向 Q_D 移动，左移是从 Q_D 向 Q_A 移动。"
    },
    "S2": {
      title: "选择控制端 S2",
      plain: "8 选 1 数据选择器 (74LS151) 的最高位选择控制端。",
      formula: "S2S1S0 ∈ 000~111 选中 D0~D7",
      tip: "用 4 选 1 (74LS153) 实现 3 变量函数时，多余变量接数据端 D0~D3。"
    },
    "D0": { title: "数据输入端 D0", plain: "数据选择器或寄存器的第 0 路数据输入端。", formula: "当地址=00...0 时选通 D0", tip: "降维卡诺图法中直接对应第一列变量表达式。" },
    "D1": { title: "数据输入端 D1", plain: "数据选择器或寄存器的第 1 路数据输入端。", formula: "当地址=00...1 时选通 D1", tip: "接 0 / 1 / C / C' 四选一即可实现任意 3 变量函数。" },
    "C_in": { title: "低位进位输入 C_in", plain: "全加器或 74LS283 超前进位加法器的来自低位的进位输入。", formula: "S_i = A_i ⊕ B_i ⊕ C_in", tip: "做减法时，把 B 按位取反并令 C_in = 1（补码加法：A + B̄ + 1）。" },
    "C_out": { title: "高位进位输出 C_out", plain: "加法器向更高位送出的进位信号。", formula: "C_out = A·B + (A⊕B)·C_in", tip: "超前进位加法器提前算出所有进位，消除了逐位等待延迟！" },
    "A>B": { title: "比较器大于输出 A>B", plain: "74LS85 数值比较器的输出端，当 A > B 时为 1。", formula: "先比高位，高位相等再看低位级联输入", tip: "最低片级联端必须接 I(A=B)=1, I(A>B)=0, I(A<B)=0。" },
    "A=B": { title: "比较器相等输出 A=B", plain: "74LS85 数值比较器的输出端，仅当所有位都相等时输出 1。", formula: "依赖级联输入 I(A=B)", tip: "单片使用时记得把 I(A=B) 接高电平 1！" },
    "A<B": { title: "比较器小于输出 A<B", plain: "74LS85 数值比较器的输出端，当 A < B 时为 1。", formula: "高位决定一切，相等才向下问", tip: "可用于实现范围判断、越界检测电路。" },

    // --- 时序逻辑与触发器/计数器 (lec08, lec10, lec11) ---
    "CLK": {
      title: "时钟脉冲 Clock (CLK / CP)",
      plain: "整个同步时序电路的“指挥棒与节拍器”。只有在时钟边沿（↑ 或 ↓）到来的一瞬间，触发器才会采样输入并更新状态。",
      formula: "脉冲周期 T = 1 / f_CLK",
      tip: "画波形题第一步：先用竖虚线把所有有效时钟边沿（上升沿↑或下降沿↓）标出来！"
    },
    "CP": { alias: "CLK" },
    "SD": {
      title: "异步置 1 端 S̄D (Set Direct)",
      plain: "触发器的“最高优先级强制置 1 按钮”（通常低电平有效）。只要 SD'=0，无视时钟和 D/JK，Q 立即强制变 1！",
      formula: "S̄D = 0 ⇒ Q = 1 (异步最高优先级)",
      tip: "大坑！画波形时遇到异步置位/清零端变 0，不用等时钟边沿，Q 立刻跳变！"
    },
    "RD": {
      title: "异步清 0 端 R̄D (Reset Direct)",
      plain: "触发器的“最高优先级强制清 0 按钮”（通常低电平有效）。只要 RD'=0，无视时钟，Q 立即强制变 0！",
      formula: "R̄D = 0 ⇒ Q = 0 (异步最高优先级)",
      tip: "74LS161 的 CLR' 就是异步清零，74LS163 的 CLR' 才是同步清零！"
    },
    "CLR": {
      title: "清零端 CLR' (Clear)",
      plain: "计数器归零控制端。74LS161 为异步清零（立刻归零，用 N 态触发）；74LS163 为同步清零（等时钟上升沿归零，用 N-1 态触发）！",
      formula: "161 异步：见 N 即清；163 同步：见 N-1 等沿清",
      tip: "期末必考大坑：分清 161 还是 163，差 1 个状态直接零分！"
    },
    "CR": { alias: "CLR" },
    "LD": {
      title: "同步并行置数端 LD' (Load)",
      plain: "低电平有效。当 LD'=0 且下一个时钟上升沿到来时，把预置数 D0~D3 一次性装入计数器 Q0~Q3。",
      formula: "161/163 均为同步置数（需等 CLK↑）",
      tip: "用置数法设计任意进制计数器时，检测状态必须用“目标终点前一个状态”！"
    },
    "PE": { alias: "LD" },
    "RCO": {
      title: "行波进位输出 RCO / CO",
      plain: "计数器计满到 1111 (15) 且保持允许端 T=1 时输出高电平 1，用来通知高位片“进位加 1”。",
      formula: "RCO = Q3·Q2·Q1·Q0 · T",
      tip: "大坑！RCO 不仅看 1111，还受使能端 T (CET) 控制；用 RCO 反馈给 LD' 可构成置数法计数器！"
    },
    "CO": { alias: "RCO" },
    "P": {
      title: "计数使能端 P (CEP)",
      plain: "74LS161/163 的两个计数开关之一，高电平有效。必须 P=1 且 T=1 时计数器才会在时钟沿 +1。",
      formula: "P=0 或 T=0 ⇒ 计数器保持不变",
      tip: "P 不影响进位输出 RCO，只控制本片是否加 1。"
    },
    "T": {
      title: "计数使能端 T (CET)",
      plain: "74LS161/163 的另一个计数开关，高电平有效。同时控制本片计数和 RCO 进位输出。",
      formula: "RCO = Q3Q2Q1Q0 · T",
      tip: "多片同步级联时，低片的 RCO 接高片的 T（或 P&T）。"
    },
    "CEP": { alias: "P" },
    "CET": { alias: "T" },
    "Q": {
      title: "触发器状态输出 Q",
      plain: "存储单元当前保存的逻辑状态（0 或 1），也是时序电路的现态。",
      formula: "Q' 与 Q 永远互补",
      tip: "主从/边沿触发器只在时钟有效沿更新 Q。"
    },
    "Q_n": {
      title: "现态 Qⁿ",
      plain: "时钟有效边沿到来之前的当前状态。",
      formula: "分析时序电路时的“出发点”",
      tip: "特征方程里右边出现的是现态 Qⁿ。"
    },
    "Q_n+1": {
      title: "次态 Qⁿ⁺¹ (Q*)",
      plain: "时钟有效边沿到来之后将要跳转到的下一个状态。",
      formula: "D：Q*=D；JK：Q*=JQ̄+K̄Q；T：Q*=T⊕Q",
      tip: "列次态方程时，务必写成 Qⁿ⁺¹ = f(输入, Qⁿ) 的标准形式。"
    },
    "J": {
      title: "JK 触发器置 1 端 J",
      plain: "J=1, K=0 时在时钟沿置 1；J=1, K=1 时发生翻转（Q* = Q̄）。",
      formula: "Q* = J·Q̄ + K̄·Q",
      tip: "把 J 和 K 短接在一起就变成了 T 触发器！"
    },
    "K": {
      title: "JK 触发器置 0 端 K",
      plain: "J=0, K=1 时在时钟沿清 0；J=0, K=0 时保持不变。",
      formula: "Q* = J·Q̄ + K̄·Q",
      tip: "JK 触发器没有约束条件，任何输入组合都合法。"
    },
    "SR": {
      title: "右移串行输入 SR (DSR)",
      plain: "双向移位寄存器 (74LS194) 在右移模式 (S1S0=01) 时，从最左边 Q_A 灌入的新数据位。",
      formula: "右移：Q_A* = SR, Q_B* = Q_A, ...",
      tip: "扭环形计数器就是把 Q_D' 接回到 SR！"
    },
    "SL": {
      title: "左移串行输入 SL (DSL)",
      plain: "双向移位寄存器在左移模式 (S1S0=10) 时，从最右边 Q_D 灌入的新数据位。",
      formula: "左移：Q_D* = SL, Q_C* = Q_D, ...",
      tip: "别把右移输入 SR 和左移输入 SL 接混了。"
    },
    "DSL": { alias: "SL" },
    "DSR": { alias: "SR" },
    "t_su": {
      title: "建立时间 Setup Time (t_su)",
      plain: "时钟有效沿到来“之前”，输入数据 D 必须提前保持稳定的最短时间（好比拍照前喊“别动”）。",
      formula: "违背 t_su 会导致触发器进入亚稳态！",
      tip: "计算最高工作频率 f_max 时：T_min ≥ t_pd(FF) + t_comb(max) + t_su。"
    },
    "t_h": {
      title: "保持时间 Hold Time (t_h)",
      plain: "时钟有效沿到来“之后”，输入数据 D 必须继续保持稳定的最短时间（好比快门按下后不能立刻走开）。",
      formula: "安全条件：t_pd(FF) + t_comb(min) ≥ t_h",
      tip: "保持时间违例与时钟频率无关，降频也救不了，只能加缓冲器延迟！"
    },
    "t_pd": {
      title: "传输延迟时间 t_pd",
      plain: "从输入信号跳变到输出信号跟着跳变所经过的物理延迟时间（通常是 t_PLH 和 t_PHL 的平均值）。",
      formula: "环形振荡器周期 T = 2 · n · t_pd (n 为奇数个反相器)",
      tip: "奇数个反相器首尾相连就能自激振荡，频率就靠 t_pd 决定！"
    },
    "t_PLH": { title: "低到高传输延迟 t_PLH", plain: "输出从低电平跳变到高电平所需的延迟时间。", formula: "从输入 50% 处到输出上升 50% 处", tip: "若 t_PLH ≠ t_PHL，组合电路更容易产生竞争冒险。" },
    "t_PHL": { title: "高到低传输延迟 t_PHL", plain: "输出从高电平跳变到低电平所需的延迟时间。", formula: "从输入 50% 处到输出下降 50% 处", tip: "TTL 灌电流能力强，通常 t_PHL < t_PLH。" },
    "f_max": { title: "最高工作频率 f_max", plain: "时序电路不发生建立时间违例所能运行的最高时钟频率。", formula: "f_max = 1 / T_min", tip: "T_min 由最长组合路径（关键路径）决定。" },

    // --- Verilog HDL 核心信号 (lec07, lec12) ---
    "c_state": {
      title: "有限状态机现态 c_state",
      plain: "FSM 三段式写法中的“当前状态寄存器”，只在 always @(posedge clk) 中用非阻塞赋值 <= 更新。",
      formula: "c_state <= n_state;",
      tip: "三段式口诀：一段同步转态，二段组合算次态，三段组合/同步出结果！"
    },
    "n_state": {
      title: "有限状态机次态 n_state",
      plain: "FSM 中由组合逻辑根据 c_state 和输入计算出的“下一拍准备去的状态”。",
      formula: "always @(*) case(c_state) ... default: n_state = IDLE;",
      tip: "组合逻辑块里一定要写全分支或加 default，否则会综合出锁存器 (Latch)！"
    },

    // --- 555 / 施密特 / ADC / DAC (lec13, lec14) ---
    "V_T+": {
      title: "正向阈值电压 V_T+ (UT+)",
      plain: "施密特触发器的“高门槛”。输入电压往上升时，必须越过 V_T+ 输出才会翻转。",
      formula: "555 施密特接法：V_T+ = 2/3 V_CC",
      tip: "比普通比较器多了一个回差 ΔV_T = V_T+ - V_T-，专门用来抗毛刺！"
    },
    "V_T-": {
      title: "负向阈值电压 V_T- (UT-)",
      plain: "施密特触发器的“低门槛”。输入电压往下降时，必须跌破 V_T- 输出才会翻回来。",
      formula: "555 施密特接法：V_T- = 1/3 V_CC",
      tip: "只要干扰毛刺幅度不超过回差 ΔV_T，输出纹丝不动！"
    },
    "Delta_V_T": {
      title: "回差电压 ΔV_T",
      plain: "施密特触发器正负阈值之间的“抗干扰缓冲区宽度”。",
      formula: "ΔV_T = V_T+ - V_T-",
      tip: "回差越大抗噪越强，但灵敏度会降低。"
    },
    "V_CO": {
      title: "555 控制电压端 V_CO (Pin 5)",
      plain: "直接连到内部 3 个 5kΩ 分压电阻的上分压点。悬空时为 2/3 V_CC；外接电压可改变上下阈值！",
      formula: "外接 V_CO 时：V_T+ = V_CO, V_T- = 0.5 V_CO",
      tip: "不用时通常经 0.01μF 电容接地滤除噪声，不要直接接死 GND！"
    },
    "DIS": {
      title: "555 放电端 DIS (Pin 7)",
      plain: "内部集电极开路三极管，当内部 Q'=1（输出 V_O=0）时导通接地，把定时电容 C 里的电放掉。",
      formula: "V_O=0 时 DIS 接地；V_O=1 时 DIS 悬空",
      tip: "多谐振荡器中 C 通过 R1+R2 充电，只通过 R2 经 DIS 放电，所以占空比总大于 50%！"
    },
    "TH": {
      title: "555 高触发端 TH (Pin 6)",
      plain: "比较器 C1 的同相输入端，阈值 2/3 V_CC。当电压 > 2/3 V_CC 时，把 555 输出置 0。",
      formula: "TH > 2/3 V_CC ⇒ V_O = 0, DIS 导通",
      tip: "记住：6 管高（>2/3 变 0），2 管低（<1/3 变 1）！"
    },
    "TR": {
      title: "555 低触发端 TR' (Pin 2)",
      plain: "比较器 C2 的反相输入端，阈值 1/3 V_CC。当电压 < 1/3 V_CC 时，把 555 输出置 1。",
      formula: "TR' < 1/3 V_CC ⇒ V_O = 1, DIS 截止",
      tip: "单稳态触发器就是给 Pin 2 一个负脉冲启动定时！"
    },
    "V_REF": {
      title: "基准参考电压 V_REF",
      plain: "ADC/DAC 转换的“标准尺子总长”。数字量全 1 时对应的模拟满量程大约就是 V_REF。",
      formula: "n 位 DAC 最小步长 V_LSB = V_REF / 2ⁿ",
      tip: "考试计算输出电压前，先看清 V_REF 是多少伏以及运算放大器是否反相！"
    },
    "EOC": {
      title: "转换结束信号 EOC",
      plain: "End of Conversion。ADC 把模拟量彻底转换完并锁存好后，拉高 EOC 通知 CPU“可以来取数据了”。",
      formula: "转换期间 EOC=0，转换完成 EOC=1",
      tip: "查询方式读取 ADC 时，CPU 就是死等 EOC 变 1。"
    },
    "START": {
      title: "启动转换信号 START",
      plain: "给 ADC 发出的“开始干活”脉冲，清空内部寄存器并启动新一轮量化。",
      formula: "上升沿清零寄存器，下降沿开始转换（如 ADC0809）",
      tip: "注意不要在转换未结束时盲目发 START。"
    },
    "OE": {
      title: "输出允许端 OE (Output Enable)",
      plain: "控制 ADC 输出三态缓冲器的开关。OE=1 时把数字结果送到数据总线，OE=0 时输出高阻态。",
      formula: "先等 EOC=1，再拉高 OE=1 读数",
      tip: "多个传感器挂同一条总线时靠 OE 分时选通。"
    },
    "LSB": {
      title: "最低有效位 LSB (1 LSB 量化步长)",
      plain: "二进制数最右边的第 0 位，也是 ADC/DAC 能分辨的最小电压台阶（分辨率）。",
      formula: "1 LSB = V_REF / 2ⁿ (或 满量程 / (2ⁿ - 1))",
      tip: "权电阻网络最大阻值是最小阻值的 2ⁿ⁻¹ 倍，这也是为什么高位数 DAC 改用倒 T 型 R-2R！"
    },
    "MSB": {
      title: "最高有效位 MSB",
      plain: "二进制数最左边的最高位，权重占了半壁江山（V_REF / 2）。",
      formula: "逐次逼近型 ADC 先试探 MSB (=1000...)",
      tip: "SAR ADC 每次只测 1 位，n 位只需 n 个时钟周期！"
    },
    "V_o": {
      title: "模拟输出电压 V_o",
      plain: "DAC 经过运放求和后输出给外部的连续模拟电压。",
      formula: "倒 T 型 R-2R：V_o = - (R_f / R) · V_REF · (D / 2ⁿ)",
      tip: "遇到反相比例运放别忘了输出极性是负号！"
    },
    "R_f": {
      title: "运放反馈电阻 R_f",
      plain: "连接在 DAC 运放反相输入端与输出端之间的电阻，决定电压放大倍数。",
      formula: "倒 T 型常用 R_f = R",
      tip: "改变 R_f 可以线性缩放 DAC 的满量程输出电压。"
    },
    "T_W": {
      title: "单稳态输出脉宽 T_W",
      plain: "555 单稳态触发器受一次触发后输出高电平持续的固定时间，只由外部 RC 决定。",
      formula: "T_W = 1.1 · R · C",
      tip: "考前必背公式：单稳态 1.1RC；多谐振荡器 T_1=0.7(R1+R2)C，T_2=0.7R2C！"
    },
    "SAR": {
      title: "逐次逼近寄存器 SAR",
      plain: "类似“天平二分法称重”的逻辑核心：从 MSB 到 LSB 依次试放砝码，大于输入就拿掉，小于就保留。",
      formula: "n 位分辨率需 n 个时钟周期",
      tip: "速度与精度最均衡，是单片机内置 ADC 的绝对主力。"
    },
    "R-2R": {
      title: "倒 T 型 R-2R 电阻网络",
      plain: "只用 R 和 2R 两种阻值就能做出任意高位 DAC 的精妙网络，彻底解决权电阻阻值相差悬殊的工艺难题。",
      formula: "每个节点向右看等效电阻恒为 R",
      tip: "不管开关打到左(GND)还是右(运放虚地)，节点电位都是 0V，电流永不间断，速度极快！"
    }
  };

  function resolveSym(raw) {
    if (!raw) return null;
    var key = String(raw).trim();
    if (SYM_DICT[key]) {
      var entry = SYM_DICT[key];
      return entry.alias ? SYM_DICT[entry.alias] : entry;
    }
    // Normalize common variants: strip subscripts/primes/unicode
    var norm = key
      .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, function (d) { return "0123456789"["₀₁₂₃₄₅₆₇₈₉".indexOf(d)]; })
      .replace(/['’̄]/g, "")
      .replace(/^u_?/i, "V_")
      .replace(/\s+/g, "");
    var candidates = [key, norm, norm.toUpperCase(), key.replace(/_/g, "")];
    for (var i = 0; i < candidates.length; i++) {
      var c = candidates[i];
      if (SYM_DICT[c]) {
        var e = SYM_DICT[c];
        return e.alias ? SYM_DICT[e.alias] : e;
      }
      // Case-insensitive scan
      var keys = Object.keys(SYM_DICT);
      for (var k = 0; k < keys.length; k++) {
        if (keys[k].toLowerCase() === c.toLowerCase()) {
          var ek = SYM_DICT[keys[k]];
          return ek.alias ? SYM_DICT[ek.alias] : ek;
        }
      }
    }
    return null;
  }

  /* ==========================================================================
     2. 工具栏注入 + 📌 钉图伴读分屏 (Sticky Visual Dock)
     ========================================================================== */
  var dockEl = null;
  var dockBodyEl = null;
  var dockTitleEl = null;
  var dockZoom = 1;
  var pinnedCard = null;
  var cardIdCounter = 0;

  function ensureDock() {
    if (dockEl) return dockEl;
    dockEl = document.createElement("aside");
    dockEl.id = "sticky-visual-dock";
    dockEl.className = "sticky-dock";
    dockEl.setAttribute("aria-label", "钉图伴读分屏栏");
    dockEl.innerHTML =
      '<div class="sticky-dock-resizer" title="拖动调整分屏宽度"></div>' +
      '<div class="sticky-dock-header" id="sticky-dock-drag">' +
        '<span class="sticky-dock-title" id="sticky-dock-title">📌 钉图伴读</span>' +
        '<div class="sticky-dock-actions">' +
          '<button type="button" class="dock-btn" data-dock-act="zoom-out" title="缩小">－</button>' +
          '<button type="button" class="dock-btn" data-dock-act="zoom-reset" title="重置缩放">100%</button>' +
          '<button type="button" class="dock-btn" data-dock-act="zoom-in" title="放大">＋</button>' +
          '<button type="button" class="dock-btn dock-close" data-dock-act="close" title="关闭伴读">✕</button>' +
        '</div>' +
      '</div>' +
      '<div class="sticky-dock-body" id="sticky-dock-body"></div>';
    document.body.appendChild(dockEl);

    dockBodyEl = document.getElementById("sticky-dock-body");
    dockTitleEl = document.getElementById("sticky-dock-title");

    dockEl.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-dock-act]");
      if (!btn) return;
      var act = btn.getAttribute("data-dock-act");
      if (act === "close") closeDock();
      else if (act === "zoom-in") setDockZoom(dockZoom + 0.15);
      else if (act === "zoom-out") setDockZoom(dockZoom - 0.15);
      else if (act === "zoom-reset") setDockZoom(1);
    });

    // Resize handle on left edge
    var resizer = dockEl.querySelector(".sticky-dock-resizer");
    if (resizer) {
      var resizing = false;
      resizer.addEventListener("pointerdown", function (e) {
        resizing = true;
        resizer.setPointerCapture(e.pointerId);
        e.preventDefault();
      });
      resizer.addEventListener("pointermove", function (e) {
        if (!resizing) return;
        var newW = Math.max(300, Math.min(window.innerWidth * 0.65, window.innerWidth - e.clientX));
        dockEl.style.width = newW + "px";
        document.documentElement.style.setProperty("--dock-w", newW + "px");
      });
      resizer.addEventListener("pointerup", function () { resizing = false; });
      resizer.addEventListener("pointercancel", function () { resizing = false; });
    }

    return dockEl;
  }

  function setDockZoom(z) {
    dockZoom = Math.max(0.6, Math.min(2.2, z));
    if (dockBodyEl) {
      var inner = dockBodyEl.querySelector(".dock-zoom-wrap");
      if (inner) {
        inner.style.transform = "scale(" + dockZoom.toFixed(2) + ")";
        inner.style.transformOrigin = "top center";
      }
    }
    var rst = dockEl && dockEl.querySelector('[data-dock-act="zoom-reset"]');
    if (rst) rst.textContent = Math.round(dockZoom * 100) + "%";
  }

  function syncDockContent(card) {
    if (!dockEl || !dockBodyEl || pinnedCard !== card) return;
    var visual = card.querySelector(".anim-stage svg, svg, img");
    var cap = card.querySelector("figcaption, .anim-caption, .box-title");
    dockBodyEl.innerHTML = "";
    var wrap = document.createElement("div");
    wrap.className = "dock-zoom-wrap";
    if (visual) {
      var clone = visual.cloneNode(true);
      clone.removeAttribute("id");
      wrap.appendChild(clone);
    }
    if (cap) {
      var capEl = document.createElement("div");
      capEl.className = "dock-caption";
      capEl.textContent = cap.textContent.trim();
      wrap.appendChild(capEl);
    }
    dockBodyEl.appendChild(wrap);
    setDockZoom(dockZoom);
  }

  function openDockForCard(card) {
    ensureDock();
    if (pinnedCard === card && dockEl.classList.contains("open")) {
      closeDock();
      return;
    }
    if (pinnedCard) {
      var prevBtn = pinnedCard.querySelector(".card-pin-btn");
      if (prevBtn) prevBtn.classList.remove("active");
    }
    pinnedCard = card;
    var btn = card.querySelector(".card-pin-btn");
    if (btn) btn.classList.add("active");

    var titleText = "📌 钉图伴读";
    var titleEl = card.querySelector(".box-title, figcaption");
    if (titleEl) {
      var t = titleEl.textContent.trim();
      titleText = "📌 " + (t.length > 24 ? t.slice(0, 24) + "…" : t);
    }
    if (dockTitleEl) dockTitleEl.textContent = titleText;

    dockZoom = 1;
    syncDockContent(card);
    dockEl.classList.add("open");
    document.body.classList.add("has-sticky-dock");
    document.documentElement.style.setProperty("--dock-w", (dockEl.offsetWidth || 420) + "px");
  }

  function closeDock() {
    if (dockEl) dockEl.classList.remove("open");
    document.body.classList.remove("has-sticky-dock");
    if (pinnedCard) {
      var btn = pinnedCard.querySelector(".card-pin-btn");
      if (btn) btn.classList.remove("active");
      pinnedCard = null;
    }
  }

  /* ==========================================================================
     3. ✏️ 图上直接圈画标注 (Canvas Annotation Overlay + localStorage)
     ========================================================================== */
  function getAnnotStorageKey(card) {
    var cid = card.getAttribute("data-card-uid") || "0";
    return "dc_annot_v1::" + getPageKey() + "::" + cid;
  }

  function setupCardAnnotation(card, toolbar) {
    var targetWrap = card.querySelector(".anim-stage") || card.querySelector(".figure-visual-wrap");
    if (!targetWrap) {
      // Wrap visual element (svg or img) in a relative wrapper so canvas aligns 1:1
      var visual = card.querySelector("svg, img");
      if (!visual) return;
      targetWrap = document.createElement("div");
      targetWrap.className = "figure-visual-wrap";
      visual.parentNode.insertBefore(targetWrap, visual);
      targetWrap.appendChild(visual);
    } else {
      targetWrap.classList.add("figure-visual-wrap");
    }

    var canvas = document.createElement("canvas");
    canvas.className = "annot-canvas";
    targetWrap.appendChild(canvas);

    var annotBar = document.createElement("div");
    annotBar.className = "annot-toolbar";
    annotBar.innerHTML =
      '<span class="annot-label">✏️ 标注笔：</span>' +
      '<button type="button" class="annot-color active" data-color="#ef4444" data-w="3" data-alpha="0.92" title="红笔" style="background:#ef4444"></button>' +
      '<button type="button" class="annot-color" data-color="#2563eb" data-w="3" data-alpha="0.92" title="蓝笔" style="background:#2563eb"></button>' +
      '<button type="button" class="annot-color" data-color="#facc15" data-w="14" data-alpha="0.38" title="黄荧光笔" style="background:#facc15"></button>' +
      '<button type="button" class="annot-act-btn" data-act="undo">↩ 撤销</button>' +
      '<button type="button" class="annot-act-btn" data-act="clear">🗑 清空</button>' +
      '<button type="button" class="annot-act-btn annot-done-btn" data-act="done">✓ 完成</button>';
    toolbar.insertAdjacentElement("afterend", annotBar);

    var strokes = [];
    var curStroke = null;
    var brush = { color: "#ef4444", width: 3, alpha: 0.92 };
    var drawingEnabled = false;
    var storageKey = getAnnotStorageKey(card);

    function syncCanvasSize() {
      var rect = targetWrap.getBoundingClientRect();
      var w = Math.max(200, Math.round(rect.width));
      var h = Math.max(120, Math.round(rect.height));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        redraw();
      }
    }

    function redraw() {
      var ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var i = 0; i < strokes.length; i++) {
        var s = strokes[i];
        if (!s.pts || s.pts.length < 1) continue;
        ctx.save();
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.width;
        ctx.globalAlpha = s.alpha;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(s.pts[0][0] * canvas.width, s.pts[0][1] * canvas.height);
        for (var j = 1; j < s.pts.length; j++) {
          ctx.lineTo(s.pts[j][0] * canvas.width, s.pts[j][1] * canvas.height);
        }
        if (s.pts.length === 1) {
          ctx.lineTo(s.pts[0][0] * canvas.width + 0.1, s.pts[0][1] * canvas.height + 0.1);
        }
        ctx.stroke();
        ctx.restore();
      }
    }

    function saveStrokes() {
      if (strokes.length === 0) storeRemove(storageKey);
      else storeSet(storageKey, JSON.stringify(strokes));
    }

    function loadStrokes() {
      try {
        var raw = storeGet(storageKey, "");
        if (raw) {
          var arr = JSON.parse(raw);
          if (Array.isArray(arr) && arr.length > 0) {
            strokes = arr;
            syncCanvasSize();
            redraw();
            var annotBtn = card.querySelector(".card-annot-btn");
            if (annotBtn) annotBtn.classList.add("has-strokes");
          }
        }
      } catch (e) {}
    }

    function getNormPt(e) {
      var rect = canvas.getBoundingClientRect();
      return [
        Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width))),
        Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)))
      ];
    }

    canvas.addEventListener("pointerdown", function (e) {
      if (!drawingEnabled) return;
      syncCanvasSize();
      canvas.setPointerCapture(e.pointerId);
      curStroke = {
        color: brush.color,
        width: brush.width,
        alpha: brush.alpha,
        pts: [getNormPt(e)]
      };
      strokes.push(curStroke);
      redraw();
      e.preventDefault();
    });

    canvas.addEventListener("pointermove", function (e) {
      if (!drawingEnabled || !curStroke) return;
      curStroke.pts.push(getNormPt(e));
      redraw();
    });

    function finishStroke() {
      if (!curStroke) return;
      curStroke = null;
      saveStrokes();
      var annotBtn = card.querySelector(".card-annot-btn");
      if (annotBtn) annotBtn.classList.toggle("has-strokes", strokes.length > 0);
    }

    canvas.addEventListener("pointerup", finishStroke);
    canvas.addEventListener("pointercancel", finishStroke);

    annotBar.addEventListener("click", function (e) {
      var cbtn = e.target.closest(".annot-color");
      if (cbtn) {
        annotBar.querySelectorAll(".annot-color").forEach(function (b) { b.classList.remove("active"); });
        cbtn.classList.add("active");
        brush.color = cbtn.getAttribute("data-color");
        brush.width = parseFloat(cbtn.getAttribute("data-w")) || 3;
        brush.alpha = parseFloat(cbtn.getAttribute("data-alpha")) || 0.9;
        return;
      }
      var abtn = e.target.closest(".annot-act-btn");
      if (!abtn) return;
      var act = abtn.getAttribute("data-act");
      if (act === "undo") {
        strokes.pop();
        redraw();
        saveStrokes();
      } else if (act === "clear") {
        strokes = [];
        redraw();
        saveStrokes();
      } else if (act === "done") {
        toggleAnnotMode(false);
      }
      var annotBtn = card.querySelector(".card-annot-btn");
      if (annotBtn) annotBtn.classList.toggle("has-strokes", strokes.length > 0);
    });

    function toggleAnnotMode(force) {
      drawingEnabled = typeof force === "boolean" ? force : !drawingEnabled;
      syncCanvasSize();
      canvas.classList.toggle("drawing", drawingEnabled);
      annotBar.classList.toggle("open", drawingEnabled);
      var annotBtn = card.querySelector(".card-annot-btn");
      if (annotBtn) annotBtn.classList.toggle("active", drawingEnabled);
    }

    card._toggleAnnotMode = toggleAnnotMode;
    setTimeout(loadStrokes, 60);
    window.addEventListener("resize", function () {
      if (strokes.length > 0 || drawingEnabled) syncCanvasSize();
    });
  }

  function injectCardToolbars() {
    var cards = document.querySelectorAll(".figure-card, .anim-card");
    cards.forEach(function (card) {
      if (card.closest("#sticky-visual-dock") || card.getAttribute("data-card-uid")) return;
      cardIdCounter += 1;
      card.setAttribute("data-card-uid", String(cardIdCounter));

      var toolbar = document.createElement("div");
      toolbar.className = "card-float-toolbar";
      toolbar.innerHTML =
        '<button type="button" class="card-tool-btn card-pin-btn" title="钉到右侧分屏伴读">📌 钉图伴读</button>' +
        '<button type="button" class="card-tool-btn card-annot-btn" title="在图上圈画标注（自动保存）">✏️ 标注</button>';

      card.insertBefore(toolbar, card.firstChild);

      toolbar.querySelector(".card-pin-btn").addEventListener("click", function (e) {
        e.stopPropagation();
        openDockForCard(card);
      });

      setupCardAnnotation(card, toolbar);
      toolbar.querySelector(".card-annot-btn").addEventListener("click", function (e) {
        e.stopPropagation();
        if (card._toggleAnnotMode) card._toggleAnnotMode();
      });
    });
  }

  /* ==========================================================================
     4. 🎯 符号图文双向高亮引擎 (Symbol-to-Diagram Spotlight)
     ========================================================================== */
  var symPopover = null;
  var activeSpotlights = [];

  function ensureSymPopover() {
    if (symPopover) return symPopover;
    symPopover = document.createElement("div");
    symPopover.id = "sym-popover";
    symPopover.className = "sym-popover";
    symPopover.setAttribute("role", "tooltip");
    document.body.appendChild(symPopover);

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".sym-ref") && !e.target.closest("#sym-popover") && !e.target.closest("svg [data-sym]")) {
        hideSymPopover();
      }
    });
    return symPopover;
  }

  function clearSpotlights() {
    activeSpotlights.forEach(function (el) {
      el.classList.remove("sym-spotlight");
    });
    activeSpotlights = [];
    document.querySelectorAll(".sym-ref.sym-active").forEach(function (el) {
      el.classList.remove("sym-active");
    });
  }

  function hideSymPopover() {
    if (symPopover) symPopover.classList.remove("open");
    clearSpotlights();
  }

  function findNearbySvgs(anchorEl) {
    var svgs = [];
    // 1. Pinned SVG in dock
    if (dockEl && dockEl.classList.contains("open")) {
      dockEl.querySelectorAll("svg").forEach(function (s) { svgs.push(s); });
    }
    // 2. If anchor is inside a card, include that card's SVG
    var parentCard = anchorEl.closest(".figure-card, .anim-card");
    if (parentCard) {
      parentCard.querySelectorAll("svg").forEach(function (s) {
        if (svgs.indexOf(s) === -1) svgs.push(s);
      });
    }
    // 3. Search nearby sibling blocks in the article
    var block = anchorEl.closest("p, li, div.intuition-box, div.pitfall-box, div.example-box, figure, section") || anchorEl;
    var ptr = block;
    for (var step = 0; step < 5 && ptr; step++) {
      if (ptr.querySelectorAll) {
        ptr.querySelectorAll("svg").forEach(function (s) {
          if (svgs.indexOf(s) === -1) svgs.push(s);
        });
      }
      ptr = ptr.nextElementSibling;
    }
    ptr = block.previousElementSibling;
    for (var step2 = 0; step2 < 4 && ptr; step2++) {
      if (ptr.querySelectorAll) {
        ptr.querySelectorAll("svg").forEach(function (s) {
          if (svgs.indexOf(s) === -1) svgs.push(s);
        });
      }
      ptr = ptr.previousElementSibling;
    }
    return svgs;
  }

  function highlightSvgSymbol(symKey, anchorEl) {
    clearSpotlights();
    var targetNorm = String(symKey || "").trim().toLowerCase().replace(/['’̄_]/g, "");
    var svgs = findNearbySvgs(anchorEl);
    var hits = 0;

    svgs.forEach(function (svg) {
      // Match explicit [data-sym]
      svg.querySelectorAll("[data-sym]").forEach(function (el) {
        var list = el.getAttribute("data-sym").split(/[\s,]+/);
        for (var i = 0; i < list.length; i++) {
          var itemNorm = list[i].trim().toLowerCase().replace(/['’̄_]/g, "");
          if (itemNorm && (itemNorm === targetNorm || list[i].trim().toLowerCase() === symKey.toLowerCase())) {
            el.classList.add("sym-spotlight");
            activeSpotlights.push(el);
            hits += 1;
            break;
          }
        }
      });

      // Fallback: match <text> label whose text matches symKey
      if (hits === 0) {
        svg.querySelectorAll("text").forEach(function (t) {
          var txt = t.textContent.trim();
          var txtNorm = txt.toLowerCase().replace(/['’̄_]/g, "");
          if (txt && (txtNorm === targetNorm || txt.indexOf(symKey) === 0 && txt.length <= symKey.length + 3)) {
            t.classList.add("sym-spotlight");
            activeSpotlights.push(t);
            hits += 1;
          }
        });
      }
    });
    return hits;
  }

  function showSymPopover(symKey, anchorEl) {
    var pop = ensureSymPopover();
    var info = resolveSym(symKey);
    var hits = highlightSvgSymbol(symKey, anchorEl);

    if (anchorEl.classList && anchorEl.classList.contains("sym-ref")) {
      anchorEl.classList.add("sym-active");
    }

    if (!info) {
      pop.innerHTML =
        '<div class="sym-pop-head"><span class="sym-pop-badge">' + escHtml(symKey) + '</span></div>' +
        '<div class="sym-pop-plain">数电核心参数符号' + (hits > 0 ? "（已在图中高亮标出）" : "") + "。</div>";
    } else {
      pop.innerHTML =
        '<div class="sym-pop-head">' +
          '<span class="sym-pop-badge">' + escHtml(symKey) + '</span>' +
          '<span class="sym-pop-title">' + escHtml(info.title) + '</span>' +
        '</div>' +
        '<div class="sym-pop-plain">' + escHtml(info.plain) + '</div>' +
        (info.formula ? '<div class="sym-pop-formula">📐 ' + escHtml(info.formula) + '</div>' : '') +
        (info.tip ? '<div class="sym-pop-tip">💡 ' + escHtml(info.tip) + '</div>' : '') +
        (hits > 0 ? '<div class="sym-pop-spot">🎯 已在邻近/伴读图中点亮 ' + hits + ' 处对应位置</div>' : '');
    }

    pop.classList.add("open");
    var rect = anchorEl.getBoundingClientRect();
    var popW = 300;
    var left = Math.max(12, Math.min(window.innerWidth - popW - 12, rect.left));
    var top = rect.bottom + 8;
    if (top + 190 > window.innerHeight) {
      top = Math.max(12, rect.top - 180);
    }
    pop.style.left = left + "px";
    pop.style.top = top + "px";
  }

  function initSymbolSpotlight() {
    document.querySelectorAll(".sym-ref[data-sym]").forEach(function (el) {
      if (el.dataset.symBound) return;
      el.dataset.symBound = "1";
      el.setAttribute("tabindex", "0");

      el.addEventListener("mouseenter", function () {
        showSymPopover(el.getAttribute("data-sym"), el);
      });
      el.addEventListener("click", function (e) {
        e.stopPropagation();
        showSymPopover(el.getAttribute("data-sym"), el);
      });
      el.addEventListener("focus", function () {
        showSymPopover(el.getAttribute("data-sym"), el);
      });
    });

    // Reverse: clicking [data-sym] inside any SVG pops up meaning and highlights nearby .sym-ref
    document.addEventListener("click", function (e) {
      var svgPin = e.target.closest("svg [data-sym]");
      if (!svgPin) return;
      var sym = svgPin.getAttribute("data-sym").split(/[\s,]+/)[0];
      showSymPopover(sym, svgPin);
      document.querySelectorAll('.sym-ref[data-sym="' + sym + '"]').forEach(function (ref) {
        ref.classList.add("sym-active");
      });
    });
  }

  /* ==========================================================================
     5. 🌊 通用声明式交互动画引擎 (.anim-card)
     支持 5 种模式：stepper / waveform / circuit / fsm / verilog (+ custom)
     ========================================================================== */
  function initAnimCards() {
    document.querySelectorAll(".anim-card").forEach(function (card) {
      if (card.dataset.animBound) return;
      card.dataset.animBound = "1";

      var mode = (card.getAttribute("data-anim-mode") || "stepper").toLowerCase();
      if (mode === "custom") return; // Custom flagship animations manage their own controls

      var captions = [];
      try {
        var rawCaps = card.getAttribute("data-captions");
        if (rawCaps) captions = JSON.parse(rawCaps);
      } catch (e) {}

      var stepNodes = Array.from(card.querySelectorAll("[data-step]"));
      var vlogLines = Array.from(card.querySelectorAll("[data-vlog-line]"));
      var fsmStates = Array.from(card.querySelectorAll("[data-fsm-state]"));
      var fsmEdges = Array.from(card.querySelectorAll("[data-fsm-edge]"));
      var cursorPositions = [];
      var rawCursorX = card.getAttribute("data-cursor-x");
      if (rawCursorX) {
        cursorPositions = rawCursorX.split(",").map(function (v) { return parseFloat(v.trim()); }).filter(function (n) { return !isNaN(n); });
      }

      // Compute total steps
      var totalSteps = parseInt(card.getAttribute("data-steps-count") || "0", 10);
      if (!totalSteps) {
        var maxStepAttr = 0;
        stepNodes.forEach(function (n) {
          String(n.getAttribute("data-step")).split(/[\s,]+/).forEach(function (tok) {
            var num = parseInt(tok, 10);
            if (!isNaN(num) && num > maxStepAttr) maxStepAttr = num;
          });
        });
        totalSteps = Math.max(
          captions.length,
          maxStepAttr,
          cursorPositions.length,
          vlogLines.length,
          fsmStates.length,
          1
        );
      }

      // Inject unified controls if not already provided
      var ctrlBar = card.querySelector(".anim-controls");
      if (!ctrlBar) {
        ctrlBar = document.createElement("div");
        ctrlBar.className = "anim-controls";
        ctrlBar.innerHTML =
          '<button type="button" class="anim-btn anim-play-btn">▶ 播放</button>' +
          '<button type="button" class="anim-btn anim-prev-btn">⏮ 上一步</button>' +
          '<button type="button" class="anim-btn anim-next-btn">⏭ 下一步</button>' +
          '<button type="button" class="anim-btn anim-reset-btn">🔁 重置</button>' +
          '<span class="anim-step-badge">步骤 <b class="anim-cur">1</b> / ' + totalSteps + '</span>';
        card.appendChild(ctrlBar);
      }

      var captionEl = card.querySelector(".anim-caption");
      if (!captionEl) {
        captionEl = document.createElement("div");
        captionEl.className = "anim-caption";
        card.appendChild(captionEl);
      }

      var curStep = 1;
      var timer = null;
      var intervalMs = parseInt(card.getAttribute("data-interval") || "1500", 10);

      function renderStep(step) {
        curStep = Math.max(1, Math.min(totalSteps, step));
        var curBadge = card.querySelector(".anim-cur");
        if (curBadge) curBadge.textContent = String(curStep);

        // 1) Stepper / Circuit / General [data-step] layers
        stepNodes.forEach(function (el) {
          var tokens = String(el.getAttribute("data-step")).split(/[\s,]+/);
          var exact = tokens.indexOf(String(curStep)) !== -1;
          var cumulative = el.hasAttribute("data-cumulative") && tokens.some(function (t) { return parseInt(t, 10) <= curStep; });
          var active = exact || cumulative;
          el.classList.toggle("anim-active", active);
          el.classList.toggle("anim-dim", !active);
          if (el.classList.contains("flow-wire") || el.classList.contains("flow-droplet")) {
            el.classList.toggle("flowing", active);
          }
        });

        // 2) Waveform cursor mode
        if (mode === "waveform" || cursorPositions.length > 0) {
          var cursor = card.querySelector(".wave-cursor");
          if (cursor && cursorPositions[curStep - 1] !== undefined) {
            var x = cursorPositions[curStep - 1];
            cursor.setAttribute("x1", x);
            cursor.setAttribute("x2", x);
          }
        }

        // 3) FSM state ball mode
        if (mode === "fsm" || fsmStates.length > 0) {
          var ball = card.querySelector(".fsm-ball");
          var activeState = fsmStates[curStep - 1] || fsmStates.find(function (s) {
            return parseInt(s.getAttribute("data-fsm-state"), 10) === curStep;
          });
          fsmStates.forEach(function (s) { s.classList.toggle("anim-active", s === activeState); });
          fsmEdges.forEach(function (ed, idx) { ed.classList.toggle("anim-active", idx === curStep - 1); });
          if (ball && activeState) {
            var bx = activeState.getAttribute("data-x");
            var by = activeState.getAttribute("data-y");
            if (bx && by) {
              ball.setAttribute("cx", bx);
              ball.setAttribute("cy", by);
            }
          }
        }

        // 4) Verilog line highlight mode
        if (mode === "verilog" || vlogLines.length > 0) {
          vlogLines.forEach(function (ln) {
            var lineNo = parseInt(ln.getAttribute("data-vlog-line"), 10);
            ln.classList.toggle("vlog-active", lineNo === curStep);
          });
        }

        // 5) Caption update
        if (captions[curStep - 1]) {
          captionEl.innerHTML = captions[curStep - 1];
        } else if (activeState && activeState.getAttribute("data-caption")) {
          captionEl.textContent = activeState.getAttribute("data-caption");
        } else if (!captionEl.textContent.trim()) {
          captionEl.textContent = "当前处于第 " + curStep + " / " + totalSteps + " 步，可点击“下一步”或“播放”观察信号变化。";
        }

        // Sync if currently pinned in right dock
        syncDockContent(card);
      }

      function stopPlay() {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
        var pbtn = card.querySelector(".anim-play-btn");
        if (pbtn) {
          pbtn.textContent = "▶ 播放";
          pbtn.classList.remove("playing");
        }
      }

      function startPlay() {
        if (timer) {
          stopPlay();
          return;
        }
        var pbtn = card.querySelector(".anim-play-btn");
        if (pbtn) {
          pbtn.textContent = "⏸ 暂停";
          pbtn.classList.add("playing");
        }
        timer = setInterval(function () {
          var next = curStep >= totalSteps ? 1 : curStep + 1;
          renderStep(next);
        }, intervalMs);
      }

      var playBtn = card.querySelector(".anim-play-btn");
      var prevBtn = card.querySelector(".anim-prev-btn");
      var nextBtn = card.querySelector(".anim-next-btn");
      var resetBtn = card.querySelector(".anim-reset-btn");

      if (playBtn) playBtn.addEventListener("click", startPlay);
      if (prevBtn) prevBtn.addEventListener("click", function () { stopPlay(); renderStep(curStep <= 1 ? totalSteps : curStep - 1); });
      if (nextBtn) nextBtn.addEventListener("click", function () { stopPlay(); renderStep(curStep >= totalSteps ? 1 : curStep + 1); });
      if (resetBtn) resetBtn.addEventListener("click", function () { stopPlay(); renderStep(1); });

      // Circuit interactive switch buttons inside .anim-card
      card.querySelectorAll("[data-circuit-switch]").forEach(function (sw) {
        sw.addEventListener("click", function () {
          stopPlay();
          var targetStep = parseInt(sw.getAttribute("data-circuit-switch"), 10);
          card.querySelectorAll("[data-circuit-switch]").forEach(function (b) { b.classList.remove("active"); });
          sw.classList.add("active");
          if (!isNaN(targetStep)) renderStep(targetStep);
        });
      });

      renderStep(1);
    });
  }

  /* ---------- Expose API for flagship labs & custom widgets ---------- */
  window.DCInteractive = {
    SYM_DICT: SYM_DICT,
    resolveSym: resolveSym,
    showSymPopover: showSymPopover,
    openDockForCard: openDockForCard,
    syncDockContent: syncDockContent,
    refresh: function () {
      injectCardToolbars();
      initSymbolSpotlight();
      initAnimCards();
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    injectCardToolbars();
    initSymbolSpotlight();
    initAnimCards();
  });
})();
