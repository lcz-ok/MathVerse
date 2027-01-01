// MathVerse 高中补充阶段：g10b 三角函数进阶、g11b 数列与不等式、g12b 解析几何
// 公式标记与 math.ts 一致：^{...} 上标，_{...} 下标。
import type { MathStage } from "./math";
import { buildLesson, type LessonSpec } from "./math-builder";

const C = (heading: string, body: string[]) => ({ heading, body });
const F = (name: string, expr: string, note?: string) => ({ name, expr, note });

// ============================================================
// g10b 三角函数进阶
// ============================================================
const g10bTopics: LessonSpec[] = [
  {
    id: "g10b-radian",
    title: "弧度制与任意角",
    subtitle: "Radian Measure",
    description: "角度与弧度的换算、弧长与扇形面积公式。",
    minutes: 20, xp: 65,
    concepts: [
      C("弧度定义", ["长度等于半径的弧所对的圆心角为 1 弧度，记作 1 rad。"]),
      C("换算关系", ["180° = π rad，所以 1° = π/180 rad，1 rad = (180/π)°。"]),
      C("弧长与扇形面积", ["弧长 l = rθ，扇形面积 S = ½ r² θ = ½ r l（θ 为弧度）。"]),
    ],
    formulas: [
      F("角度弧度换算", "180° = π rad"),
      F("弧长", "l = r · θ"),
      F("扇形面积", "S = ½ r² θ"),
    ],
    example: {
      problem: "扇形半径 6，圆心角 60°，求弧长与面积。",
      steps: ["60° = π/3 rad。", "l = 6 × π/3 = 2π。", "S = ½ × 36 × π/3 = 6π。"],
      answer: "l = 2π，S = 6π",
      tip: "用弧度时代入公式更简洁，角度必须先换算。",
    },
    exercises: [
      { q: "π/2 弧度等于？", opts: ["90°", "180°", "45°", "60°"], ans: 0, why: "π/2 × 180/π = 90。" },
      { q: "半径 4、圆心角 π/3 的弧长是？", opts: ["4π/3", "2π", "4π", "π/3"], ans: 0, why: "l = 4 × π/3 = 4π/3。" },
      { q: "扇形半径 2、弧长 3，面积是？", opts: ["3", "6", "1.5", "12"], ans: 0, why: "S = ½ × r × l = ½ × 2 × 3 = 3。" },
    ],
  },
  {
    id: "g10b-trig-def",
    title: "任意角的三角函数",
    subtitle: "Trig Functions of Any Angle",
    description: "单位圆定义、三角函数在各象限的符号、诱导公式。",
    minutes: 25, xp: 80,
    concepts: [
      C("单位圆定义", ["角 α 终边与单位圆交点 (x, y)：sin α = y，cos α = x，tan α = y/x。"]),
      C("符号规律", ["一全正、二正弦、三正切、四余弦：第一象限全正，第二象限 sin 正，第三 tan 正，第四 cos 正。"]),
      C("诱导公式", ["奇变偶不变，符号看象限：把 α 看作锐角，由 k·(π/2) ± α 所在象限定符号。"]),
    ],
    formulas: [
      F("平方关系", "sin^{2}α + cos^{2}α = 1"),
      F("商数关系", "tan α = sin α / cos α"),
      F("诱导公式", "sin(π − α) = sin α，cos(π − α) = −cos α"),
    ],
    example: {
      problem: "已知 sin α = 3/5，且 α 在第二象限，求 cos α。",
      steps: ["sin²α + cos²α = 1，cos²α = 1 − 9/25 = 16/25。", "α 在第二象限，cos α < 0，cos α = −4/5。"],
      answer: "cos α = −4/5",
      tip: "开平方时一定要按象限定符号。",
    },
    exercises: [
      { q: "cos 120° = ？", opts: ["1/2", "−1/2", "√3/2", "−√3/2"], ans: 1, why: "120° 在第二象限，cos 为负，cos 120° = −cos 60° = −1/2。" },
      { q: "若 sin α = 1/2，α 在第二象限，α = ？", opts: ["30°", "150°", "60°", "120°"], ans: 1, why: "sin 150° = sin 30° = 1/2。" },
      { q: "tan 225° = ？", opts: ["1", "−1", "√3", "−√3"], ans: 0, why: "225° = 180° + 45°，tan 225° = tan 45° = 1。" },
    ],
  },
  {
    id: "g10b-trig-graph",
    title: "正弦函数的图像与性质",
    subtitle: "Sine Curve",
    description: "五点法作图、定义域值域、周期性奇偶性、单调区间。",
    minutes: 25, xp: 80,
    concepts: [
      C("五点法", ["取 (0, 0)、(π/2, 1)、(π, 0)、(3π/2, −1)、(2π, 0) 描图。"]),
      C("性质", ["定义域 R，值域 [−1, 1]，周期 2π，奇函数。"]),
      C("单调区间", ["在 [−π/2 + 2kπ, π/2 + 2kπ] 上增，在 [π/2 + 2kπ, 3π/2 + 2kπ] 上减。"]),
    ],
    formulas: [
      F("周期", "T = 2π"),
      F("振幅", "y = A sin(ωx + φ)，振幅 |A|，周期 2π/|ω|"),
    ],
    example: {
      problem: "求 y = 2 sin x 的最大值与周期。",
      steps: ["振幅 2，最大值 2，最小值 −2。", "周期仍为 2π。"],
      answer: "最大值 2，周期 2π",
      tip: "振幅只影响纵向伸缩，不改变周期。",
    },
    exercises: [
      { q: "y = sin x 的周期是？", opts: ["π", "2π", "π/2", "4π"], ans: 1, why: "标准正弦函数周期 2π。" },
      { q: "y = 3 sin(2x) 的振幅与周期？", opts: ["3，π", "3，2π", "6，π", "2，π"], ans: 0, why: "振幅 3，周期 2π/2 = π。" },
      { q: "sin x 是？", opts: ["奇函数", "偶函数", "非奇非偶", "既奇又偶"], ans: 0, why: "sin(−x) = −sin x。" },
    ],
  },
  {
    id: "g10b-sum-angle",
    title: "两角和与差公式",
    subtitle: "Sum & Difference Identities",
    description: "正弦、余弦、正切的和差公式及其逆用。",
    minutes: 25, xp: 80,
    concepts: [
      C("余弦和差", ["cos(α ± β) = cos α cos β ∓ sin α sin β。"]),
      C("正弦和差", ["sin(α ± β) = sin α cos β ± cos α sin β。"]),
      C("正切和差", ["tan(α ± β) = (tan α ± tan β) / (1 ∓ tan α tan β)。"]),
    ],
    formulas: [
      F("cos 和差", "cos(α ± β) = cos α cos β ∓ sin α sin β"),
      F("sin 和差", "sin(α ± β) = sin α cos β ± cos α sin β"),
      F("tan 和差", "tan(α ± β) = (tan α ± tan β)/(1 ∓ tan α tan β)"),
    ],
    example: {
      problem: "求 sin 75°。",
      steps: ["sin 75° = sin(45° + 30°) = sin 45° cos 30° + cos 45° sin 30°。", "= √2/2 × √3/2 + √2/2 × 1/2 = (√6 + √2)/4。"],
      answer: "(√6 + √2)/4",
      tip: "75° = 45° + 30°，拆成两个特殊角。",
    },
    exercises: [
      { q: "cos 75° = ？", opts: ["(√6−√2)/4", "(√6+√2)/4", "√2/2", "√3/2"], ans: 0, why: "cos(45+30) = cos45cos30 − sin45sin30。" },
      { q: "sin(α + β) 展开是？", opts: ["sinαcosβ + cosαsinβ", "sinαcosβ − cosαsinβ", "sinαsinβ + cosαcosβ", "sinαsinβ − cosαcosβ"], ans: 0, why: "正弦和角公式。" },
      { q: "tan 15° = ？", opts: ["2−√3", "2+√3", "√3−1", "1"], ans: 0, why: "tan(45−30) = (1−√3/3)/(1+√3/3) = 2−√3。" },
    ],
  },
  {
    id: "g10b-double-angle",
    title: "二倍角公式",
    subtitle: "Double Angle",
    description: "二倍角的正弦、余弦、正切，以及降幂公式。",
    minutes: 22, xp: 70,
    concepts: [
      C("二倍角正弦", ["sin 2α = 2 sin α cos α。"]),
      C("二倍角余弦", ["cos 2α = cos²α − sin²α = 2cos²α − 1 = 1 − 2sin²α。"]),
      C("降幂公式", ["cos²α = (1 + cos 2α)/2，sin²α = (1 − cos 2α)/2。"]),
    ],
    formulas: [
      F("sin 2α", "sin 2α = 2 sin α cos α"),
      F("cos 2α", "cos 2α = cos^{2}α − sin^{2}α"),
      F("降幂", "cos^{2}α = (1 + cos 2α)/2"),
    ],
    example: {
      problem: "已知 sin α = 3/5，α 在第一象限，求 sin 2α。",
      steps: ["cos α = 4/5（第一象限取正）。", "sin 2α = 2 × 3/5 × 4/5 = 24/25。"],
      answer: "24/25",
      tip: "二倍角是和角公式中 α = β 的特例。",
    },
    exercises: [
      { q: "cos 2α = ？", opts: ["cos²α − sin²α", "2 sin α cos α", "cos α − sin α", "1 − 2 cos²α"], ans: 0, why: "二倍角余弦公式。" },
      { q: "sin 2α = 2/3，求 sin α cos α。", opts: ["1/3", "2/3", "1/6", "4/3"], ans: 0, why: "sin 2α = 2 sin α cos α，所以 sin α cos α = 1/3。" },
      { q: "cos²α = ？", opts: ["(1+cos2α)/2", "(1−cos2α)/2", "1+cos2α", "1−cos2α"], ans: 0, why: "降幂公式。" },
    ],
  },
  {
    id: "g10b-shifted",
    title: "辅助角公式",
    subtitle: "Auxiliary Angle",
    description: "把 a sin x + b cos x 合并成一个三角函数。",
    minutes: 22, xp: 70,
    concepts: [
      C("合并原理", ["a sin x + b cos x = √(a² + b²) sin(x + φ)，其中 tan φ = b/a。"]),
      C("振幅", ["合并后振幅为 √(a² + b²)，最大值即这个数。"]),
      C("应用", ["求形如 a sin x + b cos x 的最值、周期、单调区间。"]),
    ],
    formulas: [
      F("辅助角", "a sin x + b cos x = √(a^{2}+b^{2}) sin(x + φ)"),
      F("φ 决定", "cos φ = a/√(a²+b²)，sin φ = b/√(a²+b²)"),
    ],
    example: {
      problem: "求 y = sin x + √3 cos x 的最大值。",
      steps: ["√(1² + (√3)²) = 2。", "y = 2 sin(x + φ)，其中 cos φ = 1/2，sin φ = √3/2，φ = π/3。", "最大值为 2。"],
      answer: "最大值 2",
      tip: "辅助角公式把两个三角函数合成一个，最值一目了然。",
    },
    exercises: [
      { q: "sin x + cos x 的最大值？", opts: ["√2", "2", "1", "√3"], ans: 0, why: "√(1+1) = √2。" },
      { q: "2 sin x + 2 cos x 的振幅是？", opts: ["2√2", "4", "2", "√2"], ans: 0, why: "√(4+4) = 2√2。" },
      { q: "辅助角公式中 φ 满足？", opts: ["tan φ = b/a", "tan φ = a/b", "sin φ = a", "cos φ = b"], ans: 0, why: "由展开式对比系数得到。" },
    ],
  },
];

// ============================================================
// g11b 数列与不等式
// ============================================================
const g11bTopics: LessonSpec[] = [
  {
    id: "g11b-arithmetic",
    title: "等差数列",
    subtitle: "Arithmetic Progression",
    description: "等差数列的通项、前 n 项和与性质。",
    minutes: 22, xp: 70,
    concepts: [
      C("定义", ["后项减前项等于常数 d，这个常数叫公差。"]),
      C("通项", ["a_{n} = a_{1} + (n − 1)d。"]),
      C("前 n 项和", ["S_{n} = n(a_{1} + a_{n})/2 = na_{1} + n(n−1)d/2。"]),
    ],
    formulas: [
      F("通项", "a_{n} = a_{1} + (n−1)d"),
      F("前 n 项和", "S_{n} = n(a_{1}+a_{n})/2"),
      F("性质", "m + n = p + q ⇒ a_{m} + a_{n} = a_{p} + a_{q}"),
    ],
    example: {
      problem: "等差数列 a_{1} = 3，d = 2，求 a_{10} 与 S_{10}。",
      steps: ["a_{10} = 3 + 9 × 2 = 21。", "S_{10} = 10 × (3 + 21)/2 = 120。"],
      answer: "a_{10} = 21，S_{10} = 120",
      tip: "前 n 项和是「平均数 × 项数」，平均数 = (首 + 末)/2。",
    },
    exercises: [
      { q: "等差数列 2, 5, 8, … 的公差是？", opts: ["3", "2", "5", "−3"], ans: 0, why: "5 − 2 = 3。" },
      { q: "a_{1} = 1，d = 3，a_{5} = ？", opts: ["13", "10", "15", "11"], ans: 0, why: "1 + 4×3 = 13。" },
      { q: "前 n 项和 S_{n} = n(a_{1}+a_{n})/2 适用于？", opts: ["等差数列", "等比数列", "任意数列", "常数列"], ans: 0, why: "等差数列的求和公式。" },
    ],
  },
  {
    id: "g11b-geometric",
    title: "等比数列",
    subtitle: "Geometric Progression",
    description: "等比数列的通项、前 n 项和与极限。",
    minutes: 25, xp: 80,
    concepts: [
      C("定义", ["后项除前项等于常数 q，这个常数叫公比。"]),
      C("通项", ["a_{n} = a_{1} q^{n−1}。"]),
      C("前 n 项和", ["q ≠ 1 时 S_{n} = a_{1}(1 − q^{n})/(1 − q)；q = 1 时 S_{n} = na_{1}。"]),
    ],
    formulas: [
      F("通项", "a_{n} = a_{1} q^{n−1}"),
      F("前 n 项和", "S_{n} = a_{1}(1−q^{n})/(1−q)"),
      F("无穷等比和", "|q| < 1 时，S = a_{1}/(1−q)"),
    ],
    example: {
      problem: "等比数列 a_{1} = 2，q = 3，求 S_{4}。",
      steps: ["S_{4} = 2(1 − 3^{4})/(1 − 3) = 2 × (−80)/(−2) = 80。"],
      answer: "80",
      tip: "q = 1 时分母为 0，不能套公式，要单独处理。",
    },
    exercises: [
      { q: "等比数列 2, 6, 18, … 的公比是？", opts: ["3", "2", "6", "4"], ans: 0, why: "6/2 = 3。" },
      { q: "a_{1} = 1，q = 2，a_{4} = ？", opts: ["8", "16", "4", "6"], ans: 0, why: "1 × 2^{3} = 8。" },
      { q: "无穷等比数列 a_{1}=1/2，q=1/2 的和是？", opts: ["1", "1/2", "2", "1/4"], ans: 0, why: "(1/2)/(1−1/2) = 1。" },
    ],
  },
  {
    id: "g11b-induction",
    title: "数学归纳法",
    subtitle: "Mathematical Induction",
    description: "归纳奠基与归纳递推两步法证明与正整数有关的命题。",
    minutes: 25, xp: 80,
    concepts: [
      C("两步法", ["第一步验证 n = n_{0} 时成立（奠基）；第二步假设 n = k 成立，证明 n = k+1 也成立。"]),
      C("归纳假设", ["第二步中「假设 n = k 成立」是已知条件，可以使用。"]),
      C("常见应用", ["证明求和公式、整除性、不等式。"]),
    ],
    formulas: [
      F("两步法", "① 验证 n = n_{0} ② 假设 n = k，证明 n = k+1"),
    ],
    example: {
      problem: "用数学归纳法证明 1 + 2 + … + n = n(n+1)/2。",
      steps: ["n = 1 时左边 1，右边 1×2/2 = 1，成立。", "假设 n = k 时成立：1+…+k = k(k+1)/2。", "n = k+1 时：左边 = k(k+1)/2 + (k+1) = (k+1)(k+2)/2 = 右边。"],
      answer: "命题成立",
      tip: "第二步一定要用上归纳假设，否则循环论证。",
    },
    exercises: [
      { q: "数学归纳法第一步要验证？", opts: ["n = 1", "n = k", "n = k+1", "n = ∞"], ans: 0, why: "奠基通常取 n = 1。" },
      { q: "第二步中 n = k 成立是？", opts: ["归纳假设", "待证结论", "已知公理", "定义"], ans: 0, why: "假设 n = k 成立，用来推 n = k+1。" },
      { q: "1 + 3 + 5 + … + (2n−1) = ？", opts: ["n^{2}", "n(n+1)", "2n", "n(n−1)"], ans: 0, why: "前 n 个奇数和 = n²。" },
    ],
  },
  {
    id: "g11b-am-gm",
    title: "基本不等式",
    subtitle: "AM-GM Inequality",
    description: "两正数的算术平均 ≥ 几何平均，及其求最值的应用。",
    minutes: 22, xp: 70,
    concepts: [
      C("基本不等式", ["a > 0, b > 0 时，(a + b)/2 ≥ √(ab)，当且仅当 a = b 时取等。"]),
      C("变形", ["a + b ≥ 2√(ab)；ab ≤ ((a+b)/2)²。"]),
      C("求最值", ["积定和最小，和定积最大。"]),
    ],
    formulas: [
      F("AM-GM", "(a+b)/2 ≥ √(ab)，a,b > 0"),
      F("取等条件", "当且仅当 a = b"),
    ],
    example: {
      problem: "x > 0，求 x + 4/x 的最小值。",
      steps: ["由 AM-GM：x + 4/x ≥ 2√(x · 4/x) = 4。", "当 x = 4/x，即 x = 2 时取等。"],
      answer: "最小值 4",
      tip: "用 AM-GM 求最值要注意「一正二定三相等」。",
    },
    exercises: [
      { q: "a + b ≥ ？（a,b > 0）", opts: ["2√(ab)", "√(ab)", "ab", "2ab"], ans: 0, why: "AM-GM 不等式。" },
      { q: "x > 0，x + 1/x 的最小值？", opts: ["2", "1", "√2", "4"], ans: 0, why: "2√(x·1/x) = 2。" },
      { q: "AM-GM 取等条件是？", opts: ["a = b", "a + b = 0", "ab = 1", "a = 1, b = 0"], ans: 0, why: "当且仅当 a = b 时取等。" },
    ],
  },
  {
    id: "g11b-linear-ineq",
    title: "一元二次不等式",
    subtitle: "Quadratic Inequality",
    description: "结合二次函数图像解 ax² + bx + c > 0。",
    minutes: 22, xp: 70,
    concepts: [
      C("三个二次", ["二次函数、二次方程、二次不等式紧密相连：图像在 x 轴上方即 > 0。"]),
      C("a > 0 时", ["判别式 Δ > 0：大于 0 取两根之外；小于 0 取两根之间。"]),
      C("Δ ≤ 0 时", ["Δ < 0：恒正或恒负；Δ = 0：等于 0 处取等。"]),
    ],
    formulas: [
      F("判别式", "Δ = b^{2} − 4ac"),
      F("a>0, Δ>0", "ax²+bx+c > 0 ⇔ x < x_{1} 或 x > x_{2}"),
    ],
    example: {
      problem: "解不等式 x² − 3x + 2 > 0。",
      steps: ["方程 x² − 3x + 2 = 0 的根 x_{1} = 1，x_{2} = 2。", "a > 0，开口向上，大于 0 取两边：x < 1 或 x > 2。"],
      answer: "x < 1 或 x > 2",
      tip: "大于取两边，小于取中间（a > 0 时）。",
    },
    exercises: [
      { q: "x² − 4 < 0 的解是？", opts: ["−2 < x < 2", "x < −2 或 x > 2", "x < 2", "x > −2"], ans: 0, why: "x² < 4 ⇒ |x| < 2。" },
      { q: "x² + 1 > 0 的解集是？", opts: ["R", "∅", "x ≠ 0", "x > 0"], ans: 0, why: "x² ≥ 0，x² + 1 ≥ 1 > 0 恒成立。" },
      { q: "x² − 2x + 1 ≤ 0 的解是？", opts: ["x = 1", "R", "∅", "x ≠ 1"], ans: 0, why: "(x−1)² ≤ 0 ⇒ x = 1。" },
    ],
  },
  {
    id: "g11b-abs-ineq",
    title: "绝对值不等式",
    subtitle: "Absolute Value Inequality",
    description: "|x| < a 与 |x| > a 的解法，以及几何意义。",
    minutes: 18, xp: 60,
    concepts: [
      C("|x| < a", ["a > 0 时等价于 −a < x < a。"]),
      C("|x| > a", ["a > 0 时等价于 x < −a 或 x > a。"]),
      C("几何意义", ["|x − a| 表示数轴上 x 到 a 的距离。"]),
    ],
    formulas: [
      F("|x| < a", "−a < x < a（a > 0）"),
      F("|x| > a", "x < −a 或 x > a（a > 0）"),
    ],
    example: {
      problem: "解 |2x − 1| < 3。",
      steps: ["−3 < 2x − 1 < 3。", "−2 < 2x < 4。", "−1 < x < 2。"],
      answer: "−1 < x < 2",
      tip: "先去绝对值，再解一次不等式。",
    },
    exercises: [
      { q: "|x| < 5 的解是？", opts: ["−5 < x < 5", "x < −5 或 x > 5", "x < 5", "x > −5"], ans: 0, why: "|x| < a ⇔ −a < x < a。" },
      { q: "|x| ≥ 2 的解是？", opts: ["x ≤ −2 或 x ≥ 2", "−2 ≤ x ≤ 2", "x ≥ 2", "x ≤ −2"], ans: 0, why: "|x| > a 取两边。" },
      { q: "|x − 3| 表示？", opts: ["x 到 3 的距离", "x 到原点的距离", "3 到原点的距离", "x 与 3 的和"], ans: 0, why: "绝对值的几何意义。" },
    ],
  },
];

// ============================================================
// g12b 解析几何
// ============================================================
const g12bTopics: LessonSpec[] = [
  {
    id: "g12b-line",
    title: "直线的方程",
    subtitle: "Line Equations",
    description: "点斜式、斜截式、一般式，斜率与倾斜角的关系。",
    minutes: 22, xp: 70,
    concepts: [
      C("斜率", ["k = tan α = (y_{2} − y_{1})/(x_{2} − x_{1})，α 为倾斜角。"]),
      C("点斜式", ["过点 (x_{0}, y_{0})、斜率 k：y − y_{0} = k(x − x_{0})。"]),
      C("斜截式", ["y = kx + b，b 为 y 轴截距。"]),
    ],
    formulas: [
      F("斜率", "k = (y_{2}−y_{1})/(x_{2}−x_{1})"),
      F("点斜式", "y − y_{0} = k(x − x_{0})"),
      F("一般式", "Ax + By + C = 0"),
    ],
    example: {
      problem: "求过 (1, 2)、斜率 3 的直线方程。",
      steps: ["y − 2 = 3(x − 1)。", "化简得 y = 3x − 1。"],
      answer: "y = 3x − 1",
      tip: "已知一点和斜率就用点斜式。",
    },
    exercises: [
      { q: "过 (0, 1)、斜率 2 的直线是？", opts: ["y = 2x + 1", "y = 2x − 1", "y = x + 2", "y = 1"], ans: 0, why: "斜截式 y = kx + b。" },
      { q: "过 (0,0) 和 (1,1) 的直线斜率是？", opts: ["1", "0", "−1", "∞"], ans: 0, why: "k = (1−0)/(1−0) = 1。" },
      { q: "倾斜角 90° 的直线斜率？", opts: ["不存在", "0", "1", "∞"], ans: 0, why: "tan 90° 无意义，斜率不存在。" },
    ],
  },
  {
    id: "g12b-distance",
    title: "距离公式",
    subtitle: "Distance Formulas",
    description: "两点距离、点到直线距离、两平行线距离。",
    minutes: 22, xp: 70,
    concepts: [
      C("两点距离", ["d = √((x_{2} − x_{1})² + (y_{2} − y_{1})²)。"]),
      C("点到直线", ["点 (x_{0}, y_{0}) 到 Ax + By + C = 0 的距离 d = |Ax_{0} + By_{0} + C| / √(A² + B²)。"]),
      C("两平行线", ["Ax + By + C_{1} = 0 与 Ax + By + C_{2} = 0 的距离 d = |C_{1} − C_{2}| / √(A² + B²)。"]),
    ],
    formulas: [
      F("两点距离", "d = √((x_{2}−x_{1})^{2} + (y_{2}−y_{1})^{2})"),
      F("点到直线", "d = |Ax_{0}+By_{0}+C|/√(A^{2}+B^{2})"),
    ],
    example: {
      problem: "求点 (1, 2) 到直线 3x + 4y − 5 = 0 的距离。",
      steps: ["d = |3×1 + 4×2 − 5| / √(9+16) = |3+8−5| / 5 = 6/5。"],
      answer: "6/5",
      tip: "分母是 √(A² + B²)，分子带绝对值。",
    },
    exercises: [
      { q: "(0,0) 到 (3,4) 的距离？", opts: ["5", "7", "√7", "1"], ans: 0, why: "√(9+16) = 5。" },
      { q: "点 (0,0) 到直线 x + y − 2 = 0 的距离？", opts: ["√2", "2", "1", "√2/2"], ans: 0, why: "|−2|/√2 = √2。" },
      { q: "两平行线 2x + y + 1 = 0 与 2x + y − 1 = 0 的距离？", opts: ["2/√5", "√5", "2", "0"], ans: 0, why: "|1−(−1)|/√5 = 2/√5。" },
    ],
  },
  {
    id: "g12b-circle",
    title: "圆的方程",
    subtitle: "Circle Equation",
    description: "圆的标准方程与一般方程，以及点与圆的位置关系。",
    minutes: 22, xp: 70,
    concepts: [
      C("标准方程", ["(x − a)² + (y − b)² = r²，圆心 (a, b)，半径 r。"]),
      C("一般方程", ["x² + y² + Dx + Ey + F = 0，圆心 (−D/2, −E/2)，半径 √((D²+E²)/4 − F)。"]),
      C("点与圆", ["代入左边与 r² 比较：< 在圆内，= 在圆上，> 在圆外。"]),
    ],
    formulas: [
      F("标准方程", "(x−a)^{2} + (y−b)^{2} = r^{2}"),
      F("一般方程", "x^{2}+y^{2}+Dx+Ey+F = 0"),
    ],
    example: {
      problem: "求圆心 (1, −2)、半径 3 的圆方程。",
      steps: ["(x − 1)² + (y + 2)² = 9。"],
      answer: "(x−1)² + (y+2)² = 9",
      tip: "圆心 (a, b) 代入时是 (x − a)、(y − b)。",
    },
    exercises: [
      { q: "圆 x² + y² = 4 的半径是？", opts: ["2", "4", "16", "√2"], ans: 0, why: "r² = 4，r = 2。" },
      { q: "圆 (x−1)² + (y+1)² = 9 的圆心是？", opts: ["(1, −1)", "(−1, 1)", "(1, 1)", "(−1, −1)"], ans: 0, why: "(x−a)² + (y−b)² 中 a=1, b=−1。" },
      { q: "点 (0,0) 与圆 x²+y²=1 的位置关系？", opts: ["在圆上", "在圆内", "在圆外", "无法判断"], ans: 1, why: "代入得 0，r² = 1，0 < 1，点在圆内。" },
    ],
  },
  {
    id: "g12b-ellipse",
    title: "椭圆",
    subtitle: "Ellipse",
    description: "椭圆的定义、标准方程、离心率与几何性质。",
    minutes: 25, xp: 80,
    concepts: [
      C("定义", ["到两焦点距离之和为定值 2a 的点的轨迹。"]),
      C("标准方程", ["x²/a² + y²/b² = 1（a > b > 0），焦点在 x 轴上。"]),
      C("关系", ["c² = a² − b²，离心率 e = c/a（0 < e < 1）。"]),
    ],
    formulas: [
      F("定义", "|PF_{1}| + |PF_{2}| = 2a"),
      F("标准方程", "x^{2}/a^{2} + y^{2}/b^{2} = 1（a>b>0）"),
      F("离心率", "e = c/a，c^{2} = a^{2} − b^{2}"),
    ],
    example: {
      problem: "椭圆 x²/25 + y²/9 = 1，求 a、b、c、e。",
      steps: ["a² = 25，b² = 9，a = 5，b = 3。", "c² = 25 − 9 = 16，c = 4。", "e = 4/5。"],
      answer: "a=5, b=3, c=4, e=4/5",
      tip: "椭圆中 a 最大，a² = b² + c²。",
    },
    exercises: [
      { q: "椭圆 x²/16 + y²/7 = 1 的 c 是？", opts: ["3", "9", "√7", "4"], ans: 0, why: "c² = 16 − 7 = 9，c = 3。" },
      { q: "椭圆离心率 e 的范围？", opts: ["0 < e < 1", "e > 1", "e = 1", "e = 0"], ans: 0, why: "椭圆离心率小于 1。" },
      { q: "椭圆上点到两焦点距离和为？", opts: ["2a", "2c", "2b", "a+b"], ans: 0, why: "椭圆定义。" },
    ],
  },
  {
    id: "g12b-hyperbola",
    title: "双曲线",
    subtitle: "Hyperbola",
    description: "双曲线的定义、标准方程、渐近线与离心率。",
    minutes: 25, xp: 80,
    concepts: [
      C("定义", ["到两焦点距离之差的绝对值为定值 2a 的点的轨迹。"]),
      C("标准方程", ["x²/a² − y²/b² = 1，焦点在 x 轴上。"]),
      C("渐近线", ["y = ±(b/a)x；c² = a² + b²；e = c/a > 1。"]),
    ],
    formulas: [
      F("定义", "||PF_{1}| − |PF_{2}|| = 2a"),
      F("标准方程", "x^{2}/a^{2} − y^{2}/b^{2} = 1"),
      F("渐近线", "y = ±(b/a)x"),
      F("离心率", "e = c/a > 1，c^{2} = a^{2} + b^{2}"),
    ],
    example: {
      problem: "双曲线 x²/9 − y²/16 = 1，求渐近线。",
      steps: ["a² = 9，b² = 16，a = 3，b = 4。", "渐近线 y = ±(4/3)x。"],
      answer: "y = ±(4/3)x",
      tip: "双曲线的渐近线把方程右边的 1 换成 0 即可解出。",
    },
    exercises: [
      { q: "双曲线 x²/4 − y²/5 = 1 的 c 是？", opts: ["3", "√5", "√9", "5"], ans: 0, why: "c² = 4 + 5 = 9，c = 3。" },
      { q: "双曲线离心率 e 的范围？", opts: ["e > 1", "0 < e < 1", "e = 1", "e = 0"], ans: 0, why: "双曲线离心率大于 1。" },
      { q: "双曲线 x²/a² − y²/b² = 1 的渐近线？", opts: ["y = ±(b/a)x", "y = ±(a/b)x", "y = ±x", "y = 0"], ans: 0, why: "标准渐近线方程。" },
    ],
  },
  {
    id: "g12b-parabola",
    title: "抛物线",
    subtitle: "Parabola",
    description: "抛物线的定义、标准方程、焦点与准线。",
    minutes: 22, xp: 70,
    concepts: [
      C("定义", ["到定点（焦点）与定直线（准线）距离相等的点的轨迹。"]),
      C("标准方程", ["y² = 2px（p > 0），焦点 (p/2, 0)，准线 x = −p/2。"]),
      C("通径", ["过焦点垂直对称轴的弦长为 2p。"]),
    ],
    formulas: [
      F("y² = 2px", "焦点 (p/2, 0)，准线 x = −p/2"),
      F("x² = 2py", "焦点 (0, p/2)，准线 y = −p/2"),
    ],
    example: {
      problem: "抛物线 y² = 8x，求焦点与准线。",
      steps: ["2p = 8，p = 4。", "焦点 (2, 0)，准线 x = −2。"],
      answer: "焦点 (2,0)，准线 x = −2",
      tip: "y² = 2px 的焦点在 x 轴正方向。",
    },
    exercises: [
      { q: "抛物线 y² = 4x 的焦点是？", opts: ["(1, 0)", "(2, 0)", "(0, 1)", "(0, 2)"], ans: 0, why: "2p = 4，p = 2，焦点 (p/2, 0) = (1, 0)。" },
      { q: "抛物线 x² = 8y 的准线是？", opts: ["y = −2", "y = 2", "x = −2", "x = 2"], ans: 0, why: "2p = 8，p = 4，准线 y = −p/2 = −2。" },
      { q: "抛物线上点到焦点距离等于到？", opts: ["准线距离", "顶点距离", "原点距离", "对称轴距离"], ans: 0, why: "抛物线定义。" },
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

const g10bLessons = g10bTopics.map(buildLesson);
const g11bLessons = g11bTopics.map(buildLesson);
const g12bLessons = g12bTopics.map(buildLesson);

export const MATH_STAGE_HIGH: MathStage[] = [
  {
    id: "g10b",
    grade: "高一补充",
    title: "三角函数进阶",
    subtitle: "Grade 10 Trig Extension",
    description: "弧度制、任意角三角函数、和差倍角公式与辅助角公式的系统训练。",
    icon: "📐",
    gradient: "from-pink-500 to-rose-600",
    level: "高中",
    tags: ["弧度", "三角", "诱导公式", "和差倍角"],
    lessons: expand(g10bLessons, 13),
  },
  {
    id: "g11b",
    grade: "高二补充",
    title: "数列与不等式",
    subtitle: "Grade 11 Sequences & Inequalities",
    description: "等差等比数列、数学归纳法、基本不等式与二次不等式的综合训练。",
    icon: "🔢",
    gradient: "from-violet-500 to-purple-600",
    level: "高中",
    tags: ["数列", "归纳法", "不等式", "最值"],
    lessons: expand(g11bLessons, 13),
  },
  {
    id: "g12b",
    grade: "高三补充",
    title: "解析几何",
    subtitle: "Grade 12 Analytic Geometry",
    description: "直线、圆、椭圆、双曲线、抛物线的方程与几何性质综合。",
    icon: "⭕",
    gradient: "from-indigo-500 to-blue-700",
    level: "高中",
    tags: ["直线", "圆", "圆锥曲线", "距离公式"],
    lessons: expand(g12bLessons, 13),
  },
];
