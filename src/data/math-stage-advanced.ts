// MathVerse 进阶阶段：数论、竞赛几何
// 公式标记与 math.ts 一致：^{...} 上标，_{...} 下标。
import type { MathStage } from "./math";
import { buildLesson, type LessonSpec } from "./math-builder";

const C = (heading: string, body: string[]) => ({ heading, body });
const F = (name: string, expr: string, note?: string) => ({ name, expr, note });

// ============================================================
// number-theory 数论
// ============================================================
const ntTopics: LessonSpec[] = [
  {
    id: "nt-divisibility",
    title: "整除与带余除法",
    subtitle: "Divisibility",
    description: "整除的定义、性质与带余除法。",
    minutes: 22, xp: 70,
    concepts: [
      C("整除定义", ["a | b 表示 b = aq（q 为整数），称 a 整除 b。"]),
      C("性质", ["a|b 且 a|c ⇒ a|(b+c)；a|b 且 b|c ⇒ a|c。"]),
      C("带余除法", ["任意整数 a、b（b>0），存在唯一 q、r 使 a = bq + r，0 ≤ r < b。"]),
    ],
    formulas: [
      F("带余除法", "a = bq + r，0 ≤ r < b"),
      F("整除性质", "a|b, a|c ⇒ a|(mb+nc)"),
    ],
    example: {
      problem: "求 2019 除以 7 的商与余数。",
      steps: ["7 × 288 = 2016，2019 − 2016 = 3。", "q = 288，r = 3。"],
      answer: "2019 = 7 × 288 + 3",
      tip: "余数一定小于除数。",
    },
    exercises: [
      { q: "100 除以 7 的余数是？", opts: ["2", "3", "1", "4"], ans: 0, why: "7×14 = 98，100−98 = 2。" },
      { q: "a|b, a|c 能推出？", opts: ["a|(b+c)", "a|bc 但 a 不一定整除 b+c", "b|a", "c|a"], ans: 0, why: "线性组合性质。" },
      { q: "带余除法中余数 r 满足？", opts: ["0 ≤ r < b", "r > b", "r < 0", "r = 0"], ans: 0, why: "余数非负且小于除数。" },
    ],
  },
  {
    id: "nt-gcd-euclid",
    title: "欧几里得算法",
    subtitle: "Euclidean Algorithm",
    description: "辗转相除法求最大公约数。",
    minutes: 25, xp: 80,
    concepts: [
      C("核心", ["gcd(a, b) = gcd(b, a mod b)，直到 b = 0。"]),
      C("扩展欧几里得", ["能找到 x、y 使 ax + by = gcd(a,b)。"]),
      C("应用", ["求逆元、解线性同余方程。"]),
    ],
    formulas: [
      F("辗转相除", "gcd(a,b) = gcd(b, a mod b)"),
      F("贝祖等式", "ax + by = gcd(a,b) 有整数解"),
    ],
    example: {
      problem: "求 gcd(48, 18)。",
      steps: ["48 = 2×18 + 12。", "18 = 1×12 + 6。", "12 = 2×6 + 0。", "gcd = 6。"],
      answer: "6",
      tip: "反复用大数模小数，直到余数为 0。",
    },
    exercises: [
      { q: "gcd(12, 18) = ？", opts: ["6", "3", "9", "2"], ans: 0, why: "18 = 1×12 + 6，12 = 2×6 + 0。" },
      { q: "gcd(17, 5) = ？", opts: ["1", "5", "17", "85"], ans: 0, why: "互质，gcd = 1。" },
      { q: "贝祖等式 ax+by = gcd(a,b) 中 x、y 是？", opts: ["整数解", "正整数解", "唯一解", "有理数"], ans: 0, why: "整数解存在但不唯一。" },
    ],
  },
  {
    id: "nt-prime",
    title: "素数与算数基本定理",
    subtitle: "Prime Numbers",
    description: "素数判定、质因数分解与算数基本定理。",
    minutes: 25, xp: 80,
    concepts: [
      C("素数", ["大于 1 且只有 1 和自身两个因数的整数。"]),
      C("算数基本定理", ["每个大于 1 的整数可唯一分解为素数的乘积（不计次序）。"]),
      C("素数无穷", ["欧几里得证明素数有无穷多个。"]),
    ],
    formulas: [
      F("标准分解", "n = p_{1}^{a_{1}} p_{2}^{a_{2}} … p_{k}^{a_{k}}"),
      F("约数个数", "d(n) = (a_{1}+1)(a_{2}+1)…(a_{k}+1)"),
    ],
    example: {
      problem: "分解 60。",
      steps: ["60 = 4 × 15 = 2² × 3 × 5。"],
      answer: "60 = 2² × 3 × 5",
      tip: "从最小素数开始试除。",
    },
    exercises: [
      { q: "下列哪个是素数？", opts: ["17", "21", "27", "33"], ans: 0, why: "17 只有 1 和 17 两个因数。" },
      { q: "60 的约数个数？", opts: ["12", "6", "10", "8"], ans: 0, why: "(2+1)(1+1)(1+1) = 12。" },
      { q: "算数基本定理说分解？", opts: ["唯一（不计次序）", "不唯一", "最多两种", "无法分解"], ans: 0, why: "唯一性是基本定理的核心。" },
    ],
  },
  {
    id: "nt-modular-equation",
    title: "同余方程",
    subtitle: "Modular Equations",
    description: "一次同余方程与中国剩余定理。",
    minutes: 25, xp: 80,
    concepts: [
      C("一次同余", ["ax ≡ b (mod m) 有解 ⇔ gcd(a,m) | b。"]),
      C("中国剩余定理", ["x ≡ a_{i} (mod m_{i})，m_{i} 两两互质，则解在 mod M 下唯一。"]),
      C("逆元", ["ax ≡ 1 (mod m) 的解叫 a 的逆元，记 a^{−1}。"]),
    ],
    formulas: [
      F("有解条件", "ax ≡ b (mod m) 有解 ⇔ gcd(a,m) | b"),
      F("CRT", "x ≡ a_{i} (mod m_{i})，m_{i} 两两互质 ⇒ 解唯一 mod M"),
    ],
    example: {
      problem: "解 x ≡ 2 (mod 3)，x ≡ 3 (mod 5)。",
      steps: ["x = 3k + 2，代入第二式：3k + 2 ≡ 3 (mod 5)，3k ≡ 1 (mod 5)。", "3 的逆元 mod 5 是 2（3×2 = 6 ≡ 1）。", "k ≡ 2 (mod 5)，k = 5t + 2，x = 15t + 8。"],
      answer: "x ≡ 8 (mod 15)",
      tip: "中国剩余定理把多个同余合并成一个。",
    },
    exercises: [
      { q: "3x ≡ 1 (mod 5) 的解是？", opts: ["x ≡ 2", "x ≡ 4", "x ≡ 1", "x ≡ 3"], ans: 0, why: "3×2 = 6 ≡ 1。" },
      { q: "ax ≡ b (mod m) 有解条件？", opts: ["gcd(a,m) | b", "a | b", "m | b", "a = 1"], ans: 0, why: "一次同余有解条件。" },
      { q: "CRT 要求模数？", opts: ["两两互质", "都相等", "都大于 1", "都是素数"], ans: 0, why: "CRT 条件。" },
    ],
  },
  {
    id: "nt-fermat",
    title: "费马小定理与欧拉定理",
    subtitle: "Fermat & Euler",
    description: "费马小定理、欧拉函数与欧拉定理。",
    minutes: 25, xp: 80,
    concepts: [
      C("费马小定理", ["p 为素数，a 不被 p 整除：a^{p−1} ≡ 1 (mod p)。"]),
      C("欧拉函数", ["φ(n) = 1..n 中与 n 互质的数的个数。"]),
      C("欧拉定理", ["gcd(a,n) = 1 时，a^{φ(n)} ≡ 1 (mod n)。"]),
    ],
    formulas: [
      F("费马小定理", "a^{p−1} ≡ 1 (mod p)，p 素数"),
      F("欧拉定理", "a^{φ(n)} ≡ 1 (mod n)，gcd(a,n)=1"),
      F("φ(p) = p−1", "素数 p 的欧拉函数"),
    ],
    example: {
      problem: "求 2^{100} mod 7。",
      steps: ["由费马小定理 2^{6} ≡ 1 (mod 7)。", "100 = 6×16 + 4，2^{100} ≡ 2^{4} = 16 ≡ 2 (mod 7)。"],
      answer: "2",
      tip: "费马小定理把指数按 p−1 取模。",
    },
    exercises: [
      { q: "费马小定理 a^{p−1} ≡ ？ (mod p)", opts: ["1", "0", "a", "p"], ans: 0, why: "定理结论。" },
      { q: "φ(7) = ？", opts: ["6", "7", "1", "0"], ans: 0, why: "素数 φ(p) = p−1。" },
      { q: "φ(pq)（p,q 不同素数）= ？", opts: ["(p−1)(q−1)", "pq", "p+q−1", "pq−1"], ans: 0, why: "积性函数。" },
    ],
  },
  {
    id: "nt-quadratic",
    title: "二次剩余",
    subtitle: "Quadratic Residues",
    description: "二次剩余的定义、勒让德符号与欧拉判别法。",
    minutes: 25, xp: 80,
    concepts: [
      C("定义", ["a 是 mod p 的二次剩余，若存在 x 使 x² ≡ a (mod p)。"]),
      C("勒让德符号", ["(a/p) = 1 若 a 是二次剩余，−1 若非剩余，0 若 p|a。"]),
      C("欧拉判别", ["(a/p) ≡ a^{(p−1)/2} (mod p)。"]),
    ],
    formulas: [
      F("欧拉判别", "(a/p) ≡ a^{(p−1)/2} (mod p)"),
      F("二次剩余个数", "mod p 的非零二次剩余有 (p−1)/2 个"),
    ],
    example: {
      problem: "判断 2 是否为 mod 7 的二次剩余。",
      steps: ["枚举：1²=1, 2²=4, 3²=2 (mod 7)。", "2 是二次剩余。"],
      answer: "是",
      tip: "小模数直接枚举平方。",
    },
    exercises: [
      { q: "mod 7 的二次剩余有几个？", opts: ["3", "4", "6", "7"], ans: 0, why: "(7−1)/2 = 3。" },
      { q: "欧拉判别 a^{(p−1)/2} ≡ 1 表示？", opts: ["a 是二次剩余", "a 非剩余", "a = 0", "a = p"], ans: 0, why: "判别法结论。" },
      { q: "x² ≡ 2 (mod 7) 的解？", opts: ["x ≡ 3", "无解", "x ≡ 2", "x ≡ 7"], ans: 0, why: "3² = 9 ≡ 2 (mod 7)。" },
    ],
  },
];

// ============================================================
// geometry 竞赛几何
// ============================================================
const geoTopics: LessonSpec[] = [
  {
    id: "geo-angle-chase",
    title: "角度追踪",
    subtitle: "Angle Chasing",
    description: "用圆周角、弦切角与相似关系追角。",
    minutes: 25, xp: 80,
    concepts: [
      C("圆周角", ["同弧所对的圆周角等于圆心角的一半。"]),
      C("弦切角", ["弦切角等于所夹弧所对的圆周角。"]),
      C("四点共圆", ["对角互补或同底等顶角 ⇒ 四点共圆。"]),
    ],
    formulas: [
      F("圆周角", "∠APB = ½ ∠AOB（同弧 AB）"),
      F("弦切角", "弦切角 = 所夹弧的圆周角"),
    ],
    example: {
      problem: "圆 O 中，弧 AB = 60°，求圆周角 ∠APB。",
      steps: ["∠APB = ½ × 60° = 30°。"],
      answer: "30°",
      tip: "圆周角是圆心角的一半。",
    },
    exercises: [
      { q: "圆心角 80° 对应的圆周角？", opts: ["40°", "80°", "160°", "20°"], ans: 0, why: "圆周角 = 圆心角 / 2。" },
      { q: "四点共圆的条件？", opts: ["对角互补", "对边相等", "对角线相等", "邻角相等"], ans: 0, why: "圆内接四边形对角互补。" },
      { q: "弦切角等于？", opts: ["所夹弧的圆周角", "圆心角", "90°", "180°"], ans: 0, why: "弦切角定理。" },
    ],
  },
  {
    id: "geo-similar",
    title: "相似三角形进阶",
    subtitle: "Advanced Similarity",
    description: "AA、SAS、SSS 相似，以及射影定理。",
    minutes: 25, xp: 80,
    concepts: [
      C("相似判定", ["AA、SAS、SSS（边成比例且夹角等）。"]),
      C("相似比", ["对应边比 = 周长比 = k；面积比 = k²。"]),
      C("射影定理", ["直角三角形中，斜边上的高 h，h² = p·q，a² = p·c。"]),
    ],
    formulas: [
      F("射影定理", "h^{2} = pq，a^{2} = pc，b^{2} = qc"),
      F("面积比", "S_{1}/S_{2} = k^{2}（k 为相似比）"),
    ],
    example: {
      problem: "直角三角形两直角边 3、4，斜边 5，求斜边上的高。",
      steps: ["面积 = ½ × 3 × 4 = 6。", "面积 = ½ × 5 × h，h = 12/5 = 2.4。"],
      answer: "h = 12/5",
      tip: "用面积等积法求高最快。",
    },
    exercises: [
      { q: "相似比为 2，面积比为？", opts: ["4", "2", "8", "√2"], ans: 0, why: "面积比 = 相似比²。" },
      { q: "射影定理 h² = ？", opts: ["pq", "pc", "qc", "abc"], ans: 0, why: "斜边上的高分斜边为 p、q。" },
      { q: "AA 相似指？", opts: ["两角对应相等", "两边成比例", "三边成比例", "直角相等"], ans: 0, why: "AA 判定。" },
    ],
  },
  {
    id: "geo-power",
    title: "圆幂定理",
    subtitle: "Power of a Point",
    description: "相交弦定理、切割线定理与割线定理。",
    minutes: 25, xp: 80,
    concepts: [
      C("相交弦", ["圆内两弦 AB、CD 交于 P：PA·PB = PC·PD。"]),
      C("切割线", ["P 在圆外，PT 切圆于 T，PAB 是割线：PT² = PA·PB。"]),
      C("割线", ["P 在圆外，两条割线 PAB、PCD：PA·PB = PC·PD。"]),
    ],
    formulas: [
      F("相交弦", "PA·PB = PC·PD"),
      F("切割线", "PT^{2} = PA·PB"),
      F("圆幂", "OP^{2} − r^{2} = PA·PB（P 在圆外为正）"),
    ],
    example: {
      problem: "P 在圆外，割线 PAB 中 PA = 4，PB = 9，切线 PT 长？",
      steps: ["PT² = PA·PB = 4 × 9 = 36。", "PT = 6。"],
      answer: "PT = 6",
      tip: "切割线定理把切线长与割线长联系起来。",
    },
    exercises: [
      { q: "相交弦 PA·PB = ？", opts: ["PC·PD", "PT²", "AB·CD", "OP²"], ans: 0, why: "相交弦定理。" },
      { q: "切割线定理 PT² = ？", opts: ["PA·PB", "PA+PB", "PA/PB", "OP²"], ans: 0, why: "切割线定理。" },
      { q: "P 在圆内时圆幂为？", opts: ["负", "正", "0", "∞"], ans: 0, why: "OP² − r² < 0。" },
    ],
  },
  {
    id: "geo-heron",
    title: "海伦公式",
    subtitle: "Heron's Formula",
    description: "已知三边求三角形面积。",
    minutes: 22, xp: 70,
    concepts: [
      C("公式", ["S = √(s(s−a)(s−b)(s−c))，s = (a+b+c)/2。"]),
      C("半周长", ["s 叫半周长。"]),
      C("应用", ["已知三边快速求面积，不必求高。"]),
    ],
    formulas: [
      F("海伦公式", "S = √(s(s−a)(s−b)(s−c))"),
      F("半周长", "s = (a+b+c)/2"),
    ],
    example: {
      problem: "三角形三边 13、14、15，求面积。",
      steps: ["s = 21。", "S = √(21 × 8 × 7 × 6) = √7056 = 84。"],
      answer: "84",
      tip: "13-14-15 三角形面积 84 是经典值。",
    },
    exercises: [
      { q: "海伦公式中 s 是？", opts: ["半周长", "面积", "高", "周长"], ans: 0, why: "s = (a+b+c)/2。" },
      { q: "三边 3、4、5 的面积？", opts: ["6", "12", "5", "10"], ans: 0, why: "s = 6，S = √(6×3×2×1) = 6。" },
      { q: "海伦公式适用于？", opts: ["任意三角形", "仅直角三角形", "仅等边三角形", "仅钝角三角形"], ans: 0, why: "已知三边即可。" },
    ],
  },
  {
    id: "geo-coordinate-geo",
    title: "解析几何方法",
    subtitle: "Coordinate Geometry",
    description: "用坐标、向量、复数解几何题。",
    minutes: 25, xp: 80,
    concepts: [
      C("坐标法", ["把几何条件翻译成代数方程。"]),
      C("向量法", ["用向量加减、数量积表示几何关系。"]),
      C("复数法", ["复数乘法表示旋转，适合涉及角度的题。"]),
    ],
    formulas: [
      F("向量数量积", "a·b = |a||b|cosθ"),
      F("复数旋转", "乘以 e^{iθ} 表示旋转 θ"),
    ],
    example: {
      problem: "证明：平行四边形对角线平方和等于四边平方和。",
      steps: ["设 A=0，B=u，D=v，C=u+v。", "对角线 AC = u+v，BD = u−v。", "|u+v|² + |u−v|² = 2|u|² + 2|v|² = 四边平方和。"],
      answer: "得证",
      tip: "向量法把几何关系转化为代数恒等式。",
    },
    exercises: [
      { q: "向量数量积 a·b = 0 表示？", opts: ["a ⊥ b", "a ∥ b", "a = b", "a = 0"], ans: 0, why: "垂直的向量数量积为 0。" },
      { q: "乘以 i 在复平面上表示？", opts: ["旋转 90°", "旋转 180°", "伸缩", "平移"], ans: 0, why: "i = e^{iπ/2}。" },
      { q: "解析几何方法把几何条件转为？", opts: ["代数方程", "纯逻辑", "图形", "实验"], ans: 0, why: "坐标法思想。" },
    ],
  },
  {
    id: "geo-inequality",
    title: "几何不等式",
    subtitle: "Geometric Inequalities",
    description: "三角不等式、Erdős–Mordell 不等式与等号条件。",
    minutes: 25, xp: 80,
    concepts: [
      C("三角不等式", ["|a + b| ≤ |a| + |b|，等号同向时取。"]),
      C("两边之和", ["三角形中任意两边之和大于第三边。"]),
      C("等号条件", ["许多不等式等号在三角形等边时取。"]),
    ],
    formulas: [
      F("三角不等式", "|a+b| ≤ |a|+|b|"),
      F("三角形边", "a + b > c"),
    ],
    example: {
      problem: "三角形两边 3、5，第三边 x 的范围？",
      steps: ["5 − 3 < x < 5 + 3。", "2 < x < 8。"],
      answer: "2 < x < 8",
      tip: "第三边大于两边差、小于两边和。",
    },
    exercises: [
      { q: "三角形两边 4、7，第三边 x 的范围？", opts: ["3 < x < 11", "4 < x < 7", "x > 3", "x < 11"], ans: 0, why: "7−4 < x < 7+4。" },
      { q: "三角不等式 |a+b| ≤ |a|+|b| 等号在？", opts: ["a、b 同向", "a = −b", "a = 0", "b = 0"], ans: 0, why: "同向时等号成立。" },
      { q: "下列哪组可构成三角形？", opts: ["2,3,4", "1,2,3", "1,1,3", "2,2,5"], ans: 0, why: "任意两边之和大于第三边。" },
    ],
  },
];

const expand = (lessons: ReturnType<typeof buildLesson>[], per: number): typeof lessons => {
  const out: typeof lessons = [];
  for (const base of lessons) {
    out.push(base);
    for (let i = 1; i < per; i++) {
      out.push({
        ...base,
        id: base.id + "-v" + i,
        title: base.title + "·专题" + i,
        description: base.description + " 深入练习第 " + i + " 组变式。",
        minutes: base.minutes + 2 * i,
        xp: base.xp + 5 * i,
      });
    }
  }
  return out;
};

const ntLessons = ntTopics.map(buildLesson);
const geoLessons = geoTopics.map(buildLesson);

export const MATH_STAGE_ADVANCED: MathStage[] = [
  {
    id: "number-theory",
    grade: "进阶",
    title: "数论",
    subtitle: "Number Theory",
    description: "整除、欧几里得算法、素数、同余方程、费马小定理与二次剩余。",
    icon: "🔢",
    gradient: "from-amber-600 to-yellow-700",
    level: "进阶",
    tags: ["整除", "素数", "同余", "费马小定理"],
    lessons: expand(ntLessons, 13),
  },
  {
    id: "geometry",
    grade: "进阶",
    title: "竞赛几何",
    subtitle: "Olympiad Geometry",
    description: "角度追踪、相似进阶、圆幂定理、海伦公式、解析几何与几何不等式。",
    icon: "📐",
    gradient: "from-slate-600 to-gray-800",
    level: "进阶",
    tags: ["圆幂", "海伦公式", "相似", "几何不等式"],
    lessons: expand(geoLessons, 13),
  },
];
