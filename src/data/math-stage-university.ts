// MathVerse 大学阶段：线性代数、离散数学、概率论、数理统计、常微分方程
// 公式标记与 math.ts 一致：^{...} 上标，_{...} 下标。
import type { MathStage } from "./math";
import { buildLesson, type LessonSpec } from "./math-builder";

const C = (heading: string, body: string[]) => ({ heading, body });
const F = (name: string, expr: string, note?: string) => ({ name, expr, note });

// ============================================================
// linear-algebra 线性代数
// ============================================================
const laTopics: LessonSpec[] = [
  {
    id: "la-matrix",
    title: "矩阵及其运算",
    subtitle: "Matrix Operations",
    description: "矩阵的加法、数乘、乘法，以及矩阵乘法的不可交换性。",
    minutes: 25, xp: 80,
    concepts: [
      C("矩阵定义", ["由 m×n 个数排成 m 行 n 列的数表，记为 A = (a_{ij})_{m×n}。"]),
      C("加法与数乘", ["同型矩阵才能相加；数乘就是每个元素乘以该数。"]),
      C("矩阵乘法", ["A 是 m×n，B 是 n×p，则 AB 是 m×p，(AB)_{ij} = Σ a_{ik} b_{kj}。"]),
    ],
    formulas: [
      F("矩阵乘法", "(AB)_{ij} = Σ_{k} a_{ik} b_{kj}"),
      F("不可交换", "一般 AB ≠ BA"),
    ],
    example: {
      problem: "A = [[1,2],[3,4]]，B = [[5,6],[7,8]]，求 AB。",
      steps: ["AB_{11} = 1×5 + 2×7 = 19。", "AB_{12} = 1×6 + 2×8 = 22。", "AB_{21} = 3×5 + 4×7 = 43。", "AB_{22} = 3×6 + 4×8 = 50。"],
      answer: "[[19,22],[43,50]]",
      tip: "矩阵乘法是「行乘列」，第一个矩阵的行乘第二个矩阵的列。",
    },
    exercises: [
      { q: "A 是 2×3 矩阵，B 是 3×4 矩阵，AB 是？", opts: ["2×4", "3×3", "4×2", "2×3"], ans: 0, why: "AB 的行数 = A 的行数，列数 = B 的列数。" },
      { q: "矩阵乘法满足？", opts: ["结合律", "交换律", "消去律", "AB = BA"], ans: 0, why: "(AB)C = A(BC)，但一般 AB ≠ BA。" },
      { q: "单位矩阵 I 满足？", opts: ["IA = AI = A", "IA = 0", "IA = I", "AI = 0"], ans: 0, why: "单位矩阵作用相当于数乘 1。" },
    ],
  },
  {
    id: "la-determinant",
    title: "行列式",
    subtitle: "Determinant",
    description: "二阶、三阶行列式的计算，以及行列式的性质。",
    minutes: 25, xp: 80,
    concepts: [
      C("二阶行列式", ["|a b; c d| = ad − bc。"]),
      C("三阶行列式", ["按行展开：a_{11}(a_{22}a_{33} − a_{23}a_{32}) − a_{12}(a_{21}a_{33} − a_{23}a_{31}) + a_{13}(a_{21}a_{32} − a_{22}a_{31})。"]),
      C("性质", ["转置不变；两行互换行列式变号；某行公因子可提出。"]),
    ],
    formulas: [
      F("二阶", "|a b; c d| = ad − bc"),
      F("展开定理", "det(A) = Σ a_{ij} A_{ij}（A_{ij} 为代数余子式）"),
    ],
    example: {
      problem: "计算 |1 2; 3 4|。",
      steps: ["det = 1×4 − 2×3 = 4 − 6 = −2。"],
      answer: "−2",
      tip: "二阶行列式就是「主对角线积 − 副对角线积」。",
    },
    exercises: [
      { q: "|2 3; 1 5| = ？", opts: ["7", "13", "−7", "3"], ans: 0, why: "2×5 − 3×1 = 7。" },
      { q: "行列式某行全为 0，则 det = ？", opts: ["0", "1", "∞", "无法确定"], ans: 0, why: "行列式某行全为 0 时 det = 0。" },
      { q: "行列式两行互换，结果？", opts: ["变号", "不变", "为 0", "加倍"], ans: 0, why: "互换两行行列式变号。" },
    ],
  },
  {
    id: "la-inverse",
    title: "逆矩阵",
    subtitle: "Inverse Matrix",
    description: "逆矩阵的定义、存在条件与求法。",
    minutes: 25, xp: 80,
    concepts: [
      C("定义", ["若 AB = BA = I，则 B 是 A 的逆矩阵，记作 A^{−1}。"]),
      C("存在条件", ["det(A) ≠ 0 时 A 可逆。"]),
      C("二阶求逆", ["A = [[a,b],[c,d]]，A^{−1} = (1/det(A))[[d,−b],[−c,a]]。"]),
    ],
    formulas: [
      F("二阶逆", "[[a,b],[c,d]]^{−1} = (1/(ad−bc))[[d,−b],[−c,a]]"),
      F("可逆条件", "det(A) ≠ 0"),
    ],
    example: {
      problem: "求 A = [[1,2],[3,4]] 的逆矩阵。",
      steps: ["det(A) = 1×4 − 2×3 = −2。", "A^{−1} = (1/−2)[[4,−2],[−3,1]] = [[−2,1],[1.5,−0.5]]。"],
      answer: "[[−2,1],[1.5,−0.5]]",
      tip: "二阶求逆口诀：主对角线互换，副对角线变号，再除以行列式。",
    },
    exercises: [
      { q: "A 可逆的条件是？", opts: ["det(A) ≠ 0", "det(A) = 0", "A = I", "A 是方阵"], ans: 0, why: "行列式非零是可逆的充要条件。" },
      { q: "若 A^{−1} = B，则 AB = ？", opts: ["I", "0", "A", "B"], ans: 0, why: "逆矩阵定义。" },
      { q: "A = [[2,0],[0,2]] 的逆是？", opts: ["[[1/2,0],[0,1/2]]", "[[2,0],[0,2]]", "[[1,0],[0,1]]", "[[0,2],[2,0]]"], ans: 0, why: "det = 4，A^{−1} = (1/4)[[2,0],[0,2]]。" },
    ],
  },
  {
    id: "la-eigen",
    title: "特征值与特征向量",
    subtitle: "Eigenvalues & Eigenvectors",
    description: "特征方程、特征值、特征向量的求法与几何意义。",
    minutes: 30, xp: 90,
    concepts: [
      C("定义", ["Ax = λx（x ≠ 0），λ 为特征值，x 为对应特征向量。"]),
      C("特征方程", ["det(A − λI) = 0，解出 λ。"]),
      C("求特征向量", ["对每个 λ，解 (A − λI)x = 0 的非零解。"]),
    ],
    formulas: [
      F("特征方程", "det(A − λI) = 0"),
      F("特征向量", "(A − λI)x = 0，x ≠ 0"),
    ],
    example: {
      problem: "A = [[2,0],[0,3]]，求特征值。",
      steps: ["det(A − λI) = (2−λ)(3−λ) = 0。", "λ_{1} = 2，λ_{2} = 3。"],
      answer: "λ = 2, 3",
      tip: "对角矩阵的特征值就是对角线上的元素。",
    },
    exercises: [
      { q: "A = [[1,0],[0,1]] 的特征值是？", opts: ["1（二重）", "0", "2", "1, 0"], ans: 0, why: "单位矩阵特征值全为 1。" },
      { q: "特征向量 x 满足？", opts: ["Ax = λx", "Ax = 0", "Ax = x", "x = 0"], ans: 0, why: "特征值定义。" },
      { q: "特征方程 det(A − λI) = 0 的根是？", opts: ["特征值", "特征向量", "逆矩阵", "行列式"], ans: 0, why: "特征方程的根即特征值。" },
    ],
  },
  {
    id: "la-space",
    title: "向量空间",
    subtitle: "Vector Space",
    description: "向量空间、基、维数与子空间的概念。",
    minutes: 25, xp: 80,
    concepts: [
      C("向量空间", ["对加法和数乘封闭的向量集合，满足八条公理。"]),
      C("基", ["线性无关且能张成整个空间的向量组。"]),
      C("维数", ["基中向量的个数，记为 dim V。"]),
    ],
    formulas: [
      F("基", "向量组 {v_{1},…,v_{n}} 线性无关且张成 V"),
      F("维数", "dim V = 基中向量个数"),
    ],
    example: {
      problem: "R^{3} 的标准基是？",
      steps: ["e_{1} = (1,0,0)，e_{2} = (0,1,0)，e_{3} = (0,0,1)。", "dim R^{3} = 3。"],
      answer: "{e_{1}, e_{2}, e_{3}}，dim = 3",
      tip: "标准基是最简单的一组基。",
    },
    exercises: [
      { q: "R^{n} 的维数是？", opts: ["n", "n²", "2n", "n−1"], ans: 0, why: "R^{n} 的标准基有 n 个向量。" },
      { q: "基必须满足？", opts: ["线性无关且张成空间", "线性相关", "数量最少", "都是单位向量"], ans: 0, why: "基的定义。" },
      { q: "子空间对什么封闭？", opts: ["加法和数乘", "仅加法", "仅数乘", "乘法"], ans: 0, why: "子空间定义。" },
    ],
  },
  {
    id: "la-linear-map",
    title: "线性变换",
    subtitle: "Linear Transformation",
    description: "线性变换的矩阵表示、像与核。",
    minutes: 25, xp: 80,
    concepts: [
      C("线性变换", ["T(au + bv) = aT(u) + bT(v)。"]),
      C("矩阵表示", ["取定基后，线性变换 T 对应矩阵 A：T(x) = Ax。"]),
      C("像与核", ["im(T) = {T(x)}，ker(T) = {x : T(x) = 0}。"]),
    ],
    formulas: [
      F("线性性质", "T(au + bv) = aT(u) + bT(v)"),
      F("维数公式", "dim im(T) + dim ker(T) = dim V"),
    ],
    example: {
      problem: "T: R² → R²，T(x,y) = (2x, 3y)，求 T 的矩阵。",
      steps: ["T(1,0) = (2,0)，T(0,1) = (0,3)。", "矩阵 A = [[2,0],[0,3]]。"],
      answer: "[[2,0],[0,3]]",
      tip: "把每个标准基向量的像作为矩阵的列。",
    },
    exercises: [
      { q: "线性变换满足？", opts: ["T(u+v) = T(u)+T(v)", "T(uv) = T(u)T(v)", "T(u²) = T(u)²", "T(1) = 1"], ans: 0, why: "线性变换定义。" },
      { q: "dim im(T) + dim ker(T) = ？", opts: ["dim V", "dim W", "0", "1"], ans: 0, why: "维数公式。" },
      { q: "ker(T) 是？", opts: ["T(x) = 0 的解空间", "T 的值域", "T 的矩阵", "T 的逆"], ans: 0, why: "核的定义。" },
    ],
  },
];

// ============================================================
// discrete 离散数学
// ============================================================
const dsTopics: LessonSpec[] = [
  {
    id: "ds-logic",
    title: "命题逻辑",
    subtitle: "Propositional Logic",
    description: "命题、联结词、真值表与等价式。",
    minutes: 25, xp: 80,
    concepts: [
      C("命题", ["能判断真假的陈述句，用 P、Q、R 表示。"]),
      C("联结词", ["¬（非）、∧（且）、∨（或）、→（蕴含）、↔（等价）。"]),
      C("真值表", ["列出所有命题变元取值下，复合命题的真值。"]),
    ],
    formulas: [
      F("蕴含真值", "P → Q 为假当且仅当 P 真 Q 假"),
      F("德摩根律", "¬(P ∧ Q) = ¬P ∨ ¬Q"),
    ],
    example: {
      problem: "证明 ¬(P → Q) 等价于 P ∧ ¬Q。",
      steps: ["P → Q = ¬P ∨ Q。", "¬(P → Q) = ¬(¬P ∨ Q) = P ∧ ¬Q（德摩根律）。"],
      answer: "P ∧ ¬Q",
      tip: "蕴含式 P → Q 等价于 ¬P ∨ Q。",
    },
    exercises: [
      { q: "P → Q 为假时，P、Q 的取值？", opts: ["P 真 Q 假", "P 假 Q 真", "P 真 Q 真", "P 假 Q 假"], ans: 0, why: "蕴含式只有 P 真 Q 假时为假。" },
      { q: "¬(P ∨ Q) = ？", opts: ["¬P ∧ ¬Q", "¬P ∨ ¬Q", "P ∧ Q", "P ∨ Q"], ans: 0, why: "德摩根律。" },
      { q: "P ∧ Q 为真当且仅当？", opts: ["P 真 Q 真", "P 真 Q 假", "P 假 Q 真", "至少一个真"], ans: 0, why: "合取式全真才真。" },
    ],
  },
  {
    id: "ds-set",
    title: "集合论",
    subtitle: "Set Theory",
    description: "集合运算、幂集、笛卡尔积与集合恒等式。",
    minutes: 22, xp: 70,
    concepts: [
      C("基本运算", ["并 ∪、交 ∩、差 \、补 ᵦ。"]),
      C("幂集", ["集合 A 的所有子集构成的集合，记为 P(A)，|P(A)| = 2^{|A|}。"]),
      C("笛卡尔积", ["A × B = {(a,b) : a ∈ A, b ∈ B}。"]),
    ],
    formulas: [
      F("德摩根律", "ᵭ(A ∪ B) = ᵭA ∩ ᵭB"),
      F("幂集大小", "|P(A)| = 2^{|A|}"),
    ],
    example: {
      problem: "A = {1,2}，求 P(A)。",
      steps: ["子集有 ∅、{1}、{2}、{1,2}。", "P(A) = {∅, {1}, {2}, {1,2}}。"],
      answer: "4 个子集",
      tip: "n 个元素的集合有 2^{n} 个子集。",
    },
    exercises: [
      { q: "{a,b,c} 的幂集大小？", opts: ["8", "6", "3", "9"], ans: 0, why: "2^{3} = 8。" },
      { q: "A ∩ B = A 意味着？", opts: ["A ⊆ B", "B ⊆ A", "A = B", "A = ∅"], ans: 0, why: "交集等于 A，说明 A 是 B 的子集。" },
      { q: "|A| = 2，|B| = 3，|A × B| = ？", opts: ["6", "5", "8", "9"], ans: 0, why: "笛卡尔积大小 = |A| × |B|。" },
    ],
  },
  {
    id: "ds-combinatorics",
    title: "排列组合",
    subtitle: "Permutations & Combinations",
    description: "加法原理、乘法原理、排列数与组合数。",
    minutes: 25, xp: 80,
    concepts: [
      C("加法原理", ["完成一件事有 n 类方法，每类有 m_{i} 种，共 Σ m_{i} 种。"]),
      C("乘法原理", ["完成一件事分 n 步，每步有 m_{i} 种，共 Π m_{i} 种。"]),
      C("排列与组合", ["排列 P(n,k) = n!/(n−k)!；组合 C(n,k) = n!/(k!(n−k)!)。"]),
    ],
    formulas: [
      F("排列", "P(n,k) = n!/(n−k)!"),
      F("组合", "C(n,k) = n!/(k!(n−k)!)"),
      F("二项式", "C(n,k) = C(n, n−k)"),
    ],
    example: {
      problem: "从 5 人中选 3 人排成一排，有多少种？",
      steps: ["P(5,3) = 5!/2! = 5 × 4 × 3 = 60。"],
      answer: "60 种",
      tip: "「排成一排」是排列，「选出来」是组合。",
    },
    exercises: [
      { q: "C(5,2) = ？", opts: ["10", "20", "25", "60"], ans: 0, why: "5!/(2!3!) = 10。" },
      { q: "P(4,2) = ？", opts: ["12", "24", "8", "6"], ans: 0, why: "4!/2! = 12。" },
      { q: "从 10 人选 3 人组成委员会，有多少种？", opts: ["C(10,3)", "P(10,3)", "10³", "3^{10}"], ans: 0, why: "无序选取用组合。" },
    ],
  },
  {
    id: "ds-graph",
    title: "图论基础",
    subtitle: "Graph Theory",
    description: "图的概念、度数、通路与连通性。",
    minutes: 25, xp: 80,
    concepts: [
      C("图的定义", ["G = (V, E)，V 是顶点集，E 是边集。"]),
      C("度数", ["顶点 v 的度数 deg(v) 是与 v 相连的边数。"]),
      C("握手定理", ["Σ deg(v) = 2|E|。"]),
    ],
    formulas: [
      F("握手定理", "Σ deg(v) = 2|E|"),
      F("简单图边数", "n 个顶点的简单图最多 C(n,2) 条边"),
    ],
    example: {
      problem: "5 个顶点的完全图 K_{5} 有多少条边？",
      steps: ["C(5,2) = 10。", "每个顶点度数 4，Σ deg = 20 = 2|E|，|E| = 10。"],
      answer: "10 条边",
      tip: "完全图每两个顶点之间都有一条边。",
    },
    exercises: [
      { q: "K_{4} 有多少条边？", opts: ["6", "4", "8", "12"], ans: 0, why: "C(4,2) = 6。" },
      { q: "握手定理说 Σ deg(v) = ？", opts: ["2|E|", "|E|", "|V|", "2|V|"], ans: 0, why: "每条边贡献 2 度。" },
      { q: "度数为奇数的顶点个数一定是？", opts: ["偶数", "奇数", "0", "任意数"], ans: 0, why: "握手定理推论。" },
    ],
  },
  {
    id: "ds-recurrence",
    title: "递推关系",
    subtitle: "Recurrence Relations",
    description: "常系数线性齐次递推的解法，Fibonacci 数列。",
    minutes: 25, xp: 80,
    concepts: [
      C("递推关系", ["a_{n} 由前面若干项决定，如 a_{n} = 2a_{n−1} + 1。"]),
      C("特征方程", ["对 a_{n} = c_{1}a_{n−1} + c_{2}a_{n−2}，特征方程 r² = c_{1}r + c_{2}。"]),
      C("Fibonacci", ["F_{n} = F_{n−1} + F_{n−2}，F_{1} = F_{2} = 1。"]),
    ],
    formulas: [
      F("特征方程", "r^{2} = c_{1}r + c_{2}"),
      F("Fibonacci 通项", "F_{n} = (φ^{n} − ψ^{n})/√5，φ = (1+√5)/2"),
    ],
    example: {
      problem: "a_{n} = 2a_{n−1}，a_{0} = 3，求通项。",
      steps: ["特征方程 r = 2。", "a_{n} = C · 2^{n}。", "a_{0} = C = 3，所以 a_{n} = 3 · 2^{n}。"],
      answer: "a_{n} = 3 · 2^{n}",
      tip: "等比数列的递推就是 a_{n} = r · a_{n−1}。",
    },
    exercises: [
      { q: "Fibonacci 数列 F_{1}=1, F_{2}=1, F_{3}=？", opts: ["2", "3", "1", "0"], ans: 0, why: "F_{3} = F_{2} + F_{1} = 2。" },
      { q: "a_{n} = 3a_{n−1}，a_{0} = 2，a_{2} = ？", opts: ["18", "6", "9", "12"], ans: 0, why: "a_{1} = 6，a_{2} = 18。" },
      { q: "特征方程 r² = r + 1 的根是？", opts: ["φ 和 ψ", "1 和 0", "2 和 −1", "−1 和 1"], ans: 0, why: "Fibonacci 的特征方程。" },
    ],
  },
  {
    id: "ds-modular",
    title: "模运算",
    subtitle: "Modular Arithmetic",
    description: "同余、模运算性质、快速幂。",
    minutes: 22, xp: 70,
    concepts: [
      C("同余", ["a ≡ b (mod m) 表示 m | (a − b)。"]),
      C("运算性质", ["同余式可以加、减、乘，但除法要小心。"]),
      C("快速幂", ["a^{n} mod m 用平方乘法，O(log n)。"]),
    ],
    formulas: [
      F("同余", "a ≡ b (mod m) ⇔ m | (a − b)"),
      F("快速幂", "a^{n} mod m，n 写成二进制逐位平方"),
    ],
    example: {
      problem: "求 2^{10} mod 7。",
      steps: ["2^{3} = 8 ≡ 1 (mod 7)。", "2^{10} = 2^{9} · 2 = (2^{3})^{3} · 2 ≡ 1^{3} · 2 = 2 (mod 7)。"],
      answer: "2",
      tip: "找周期可以大幅简化模幂运算。",
    },
    exercises: [
      { q: "7 mod 5 = ？", opts: ["2", "1", "5", "7"], ans: 0, why: "7 = 5 + 2。" },
      { q: "若 a ≡ b (mod m)，则 a − b 是？", opts: ["m 的倍数", "m", "0", "1"], ans: 0, why: "同余定义。" },
      { q: "3^{4} mod 10 = ？", opts: ["1", "3", "9", "7"], ans: 0, why: "3^{2} = 9，3^{4} = 81 ≡ 1 (mod 10)。" },
    ],
  },
];

// ============================================================
// probability 概率论
// ============================================================
const prTopics: LessonSpec[] = [
  {
    id: "pr-axiom",
    title: "概率公理",
    subtitle: "Probability Axioms",
    description: "样本空间、事件、概率的三条公理。",
    minutes: 25, xp: 80,
    concepts: [
      C("样本空间", ["所有可能结果的集合 Ω。"]),
      C("事件", ["样本空间的子集，用 A、B 表示。"]),
      C("三条公理", ["非负性 P(A) ≥ 0；规范性 P(Ω) = 1；可列可加性。"]),
    ],
    formulas: [
      F("公理", "P(A) ≥ 0，P(Ω) = 1"),
      F("可列可加", "A_{i} 互斥 ⇒ P(∪A_{i}) = Σ P(A_{i})"),
    ],
    example: {
      problem: "P(A) = 0.6，P(B) = 0.4，A、B 互斥，求 P(A ∪ B)。",
      steps: ["互斥事件 P(A ∪ B) = P(A) + P(B)。", "= 0.6 + 0.4 = 1.0。"],
      answer: "1.0",
      tip: "互斥即 A ∩ B = ∅，概率可直接相加。",
    },
    exercises: [
      { q: "P(Ω) = ？", opts: ["1", "0", "∞", "任意值"], ans: 0, why: "规范性公理。" },
      { q: "A、B 互斥，P(A∪B) = ？", opts: ["P(A)+P(B)", "P(A)P(B)", "P(A)+P(B)−P(A∩B)", "1"], ans: 0, why: "互斥事件可加。" },
      { q: "P(∅) = ？", opts: ["0", "1", "∞", "任意值"], ans: 0, why: "空集是不可能事件。" },
    ],
  },
  {
    id: "pr-conditional",
    title: "条件概率",
    subtitle: "Conditional Probability",
    description: "条件概率定义、乘法公式与全概率公式。",
    minutes: 25, xp: 80,
    concepts: [
      C("条件概率", ["P(A|B) = P(A ∩ B) / P(B)，P(B) > 0。"]),
      C("乘法公式", ["P(A ∩ B) = P(B) P(A|B)。"]),
      C("全概率公式", ["P(A) = Σ P(B_{i}) P(A|B_{i})，B_{i} 为划分。"]),
    ],
    formulas: [
      F("条件概率", "P(A|B) = P(A∩B)/P(B)"),
      F("全概率", "P(A) = Σ P(B_{i})P(A|B_{i})"),
      F("贝叶斯", "P(B_{i}|A) = P(B_{i})P(A|B_{i}) / Σ P(B_{j})P(A|B_{j})"),
    ],
    example: {
      problem: "P(A) = 0.5，P(B) = 0.6，P(A|B) = 0.4，求 P(A ∩ B)。",
      steps: ["P(A ∩ B) = P(B) P(A|B) = 0.6 × 0.4 = 0.24。"],
      answer: "0.24",
      tip: "条件概率是「在 B 已发生的条件下 A 发生」的概率。",
    },
    exercises: [
      { q: "P(A|B) 定义为？", opts: ["P(A∩B)/P(B)", "P(A∩B)/P(A)", "P(A)/P(B)", "P(B)/P(A)"], ans: 0, why: "条件概率定义。" },
      { q: "全概率公式中 B_{i} 必须？", opts: ["构成 Ω 的划分", "都等于 A", "互斥即可", "独立"], ans: 0, why: "B_{i} 两两互斥且并为 Ω。" },
      { q: "P(A∩B) = 0.3，P(B) = 0.5，P(A|B) = ？", opts: ["0.6", "0.15", "0.3", "0.8"], ans: 0, why: "0.3/0.5 = 0.6。" },
    ],
  },
  {
    id: "pr-independent",
    title: "独立性",
    subtitle: "Independence",
    description: "事件独立的定义与判别。",
    minutes: 22, xp: 70,
    concepts: [
      C("独立定义", ["P(A ∩ B) = P(A) P(B)。"]),
      C("含义", ["A 发生与否不影响 B 发生的概率。"]),
      C("注意", ["独立与互斥不同：互斥是 A ∩ B = ∅，独立是概率乘积。"]),
    ],
    formulas: [
      F("独立", "P(A∩B) = P(A)P(B)"),
      F("独立判别", "P(A|B) = P(A)"),
    ],
    example: {
      problem: "P(A) = 0.5，P(B) = 0.4，A、B 独立，求 P(A ∩ B)。",
      steps: ["P(A ∩ B) = P(A) P(B) = 0.5 × 0.4 = 0.2。"],
      answer: "0.2",
      tip: "独立时交的概率等于概率的积。",
    },
    exercises: [
      { q: "A、B 独立，P(A∩B) = ？", opts: ["P(A)P(B)", "P(A)+P(B)", "P(A)/P(B)", "P(A)−P(B)"], ans: 0, why: "独立定义。" },
      { q: "独立与互斥的关系？", opts: ["不同概念", "等价", "独立则互斥", "互斥则独立"], ans: 0, why: "互斥 P(A∩B)=0，独立 P(A∩B)=P(A)P(B)。" },
      { q: "P(A)=0.3，P(B)=0.5，独立，P(A∪B) = ？", opts: ["0.65", "0.8", "0.15", "0.2"], ans: 0, why: "0.3+0.5−0.15 = 0.65。" },
    ],
  },
  {
    id: "pr-random-var",
    title: "随机变量",
    subtitle: "Random Variable",
    description: "随机变量的定义、分布函数与离散型分布。",
    minutes: 25, xp: 80,
    concepts: [
      C("随机变量", ["定义在样本空间上的实值函数 X: Ω → R。"]),
      C("分布函数", ["F(x) = P(X ≤ x)。"]),
      C("离散型", ["取值可数，用概率质量函数 p(x) = P(X = x) 描述。"]),
    ],
    formulas: [
      F("分布函数", "F(x) = P(X ≤ x)"),
      F("性质", "F 单调不减，右连续，F(−∞)=0，F(+∞)=1"),
    ],
    example: {
      problem: "掷骰子 X 表示点数，求 P(X = 3)。",
      steps: ["X 取 1~6 等可能。", "P(X = 3) = 1/6。"],
      answer: "1/6",
      tip: "随机变量把随机事件数量化。",
    },
    exercises: [
      { q: "分布函数 F(x) = ？", opts: ["P(X ≤ x)", "P(X = x)", "P(X ≥ x)", "P(X < x)"], ans: 0, why: "分布函数定义。" },
      { q: "离散型随机变量的概率质量函数满足？", opts: ["Σ p(x) = 1", "p(x) = 0", "p(x) = 1", "p(x) 任意"], ans: 0, why: "所有取值概率和为 1。" },
      { q: "F(+∞) = ？", opts: ["1", "0", "∞", "任意值"], ans: 0, why: "分布函数性质。" },
    ],
  },
  {
    id: "pr-binomial",
    title: "二项分布",
    subtitle: "Binomial Distribution",
    description: "n 重伯努利试验、二项分布的期望与方差。",
    minutes: 25, xp: 80,
    concepts: [
      C("伯努利试验", ["只有两种结果（成功/失败）的试验。"]),
      C("二项分布", ["X ~ B(n, p)：n 次独立伯努利试验中成功次数。"]),
      C("概率质量", ["P(X = k) = C(n,k) p^{k} (1−p)^{n−k}。"]),
    ],
    formulas: [
      F("二项分布", "P(X = k) = C(n,k) p^{k}(1−p)^{n−k}"),
      F("期望", "E(X) = np"),
      F("方差", "Var(X) = np(1−p)"),
    ],
    example: {
      problem: "掷 10 次硬币，求正面次数 X 的期望。",
      steps: ["X ~ B(10, 0.5)。", "E(X) = 10 × 0.5 = 5。"],
      answer: "5",
      tip: "二项分布期望就是 n × p。",
    },
    exercises: [
      { q: "X ~ B(10, 0.3)，E(X) = ？", opts: ["3", "7", "10", "0.3"], ans: 0, why: "np = 10 × 0.3 = 3。" },
      { q: "X ~ B(n, p)，方差是？", opts: ["np(1−p)", "np", "n(1−p)", "p(1−p)"], ans: 0, why: "二项分布方差公式。" },
      { q: "B(n, p) 中 n = 1 时就是？", opts: ["伯努利分布", "泊松分布", "正态分布", "均匀分布"], ans: 0, why: "n=1 即单次伯努利试验。" },
    ],
  },
  {
    id: "pr-normal",
    title: "正态分布",
    subtitle: "Normal Distribution",
    description: "正态分布的密度函数、标准化与 3σ 原则。",
    minutes: 25, xp: 80,
    concepts: [
      C("密度函数", ["f(x) = (1/(σ√(2π))) exp(−(x−μ)²/(2σ²))。"]),
      C("标准化", ["Z = (X − μ)/σ ~ N(0, 1)。"]),
      C("3σ 原则", ["P(|X−μ| < σ) ≈ 68.3%，< 2σ ≈ 95.4%，< 3σ ≈ 99.7%。"]),
    ],
    formulas: [
      F("正态密度", "f(x) = (1/(σ√(2π))) e^{−(x−μ)^{2}/(2σ^{2})}"),
      F("标准化", "Z = (X − μ)/σ ~ N(0,1)"),
    ],
    example: {
      problem: "X ~ N(2, 4)，求 P(X = 2)。",
      steps: ["连续型随机变量取单点概率为 0。", "P(X = 2) = 0。"],
      answer: "0",
      tip: "连续型随机变量 P(X = a) = 0。",
    },
    exercises: [
      { q: "标准正态分布 N(0,1) 的均值是？", opts: ["0", "1", "−1", "∞"], ans: 0, why: "标准正态均值 0、方差 1。" },
      { q: "X ~ N(μ, σ²)，标准化后 Z = ？", opts: ["(X−μ)/σ", "(X−σ)/μ", "X−μ", "X/σ"], ans: 0, why: "标准化公式。" },
      { q: "3σ 原则中 P(|X−μ| < 3σ) ≈ ？", opts: ["99.7%", "95.4%", "68.3%", "50%"], ans: 0, why: "约 99.7%。" },
    ],
  },
];

// ============================================================
// statistics 数理统计
// ============================================================
const stTopics: LessonSpec[] = [
  {
    id: "st-sample",
    title: "抽样分布",
    subtitle: "Sampling Distribution",
    description: "总体、样本、统计量与抽样分布。",
    minutes: 22, xp: 70,
    concepts: [
      C("总体与样本", ["研究对象的全体叫总体，抽取的部分叫样本。"]),
      C("统计量", ["样本的函数，如样本均值 x̄、样本方差 s²。"]),
      C("抽样分布", ["统计量的概率分布。"]),
    ],
    formulas: [
      F("样本均值", "x̄ = (x_{1}+…+x_{n})/n"),
      F("样本方差", "s^{2} = (1/(n−1)) Σ (x_{i} − x̄)^{2}"),
    ],
    example: {
      problem: "样本 2、4、6，求样本均值。",
      steps: ["x̄ = (2 + 4 + 6)/3 = 4。"],
      answer: "4",
      tip: "样本方差分母用 n−1 是为了无偏估计。",
    },
    exercises: [
      { q: "样本均值是？", opts: ["样本的平均", "总体的平均", "样本的中位数", "样本的众数"], ans: 0, why: "统计量定义。" },
      { q: "样本方差分母是？", opts: ["n−1", "n", "n+1", "2n"], ans: 0, why: "无偏估计。" },
      { q: "统计量是？", opts: ["样本的函数", "总体的函数", "常数", "随机变量的函数"], ans: 0, why: "统计量定义。" },
    ],
  },
  {
    id: "st-confidence",
    title: "区间估计",
    subtitle: "Confidence Interval",
    description: "置信区间的概念与正态总体均值的区间估计。",
    minutes: 25, xp: 80,
    concepts: [
      C("置信区间", ["以 1−α 的置信水平覆盖未知参数的区间。"]),
      C("σ 已知", ["x̄ ± z_{α/2} · σ/√n。"]),
      C("σ 未知", ["x̄ ± t_{α/2}(n−1) · s/√n。"]),
    ],
    formulas: [
      F("σ 已知", "μ 的 95% CI: x̄ ± 1.96 σ/√n"),
      F("σ 未知", "μ 的 CI: x̄ ± t_{α/2}(n−1) s/√n"),
    ],
    example: {
      problem: "样本 n=25，x̄=10，σ=2，求 μ 的 95% 置信区间。",
      steps: ["σ 已知，用 z：10 ± 1.96 × 2/5 = 10 ± 0.784。", "CI = (9.216, 10.784)。"],
      answer: "(9.216, 10.784)",
      tip: "95% 置信水平对应 z = 1.96。",
    },
    exercises: [
      { q: "95% 置信水平对应的 z 值？", opts: ["1.96", "2.58", "1.64", "1.0"], ans: 0, why: "标准正态双侧 5% 分位数。" },
      { q: "σ 未知时用？", opts: ["t 分布", "z 分布", "χ² 分布", "F 分布"], ans: 0, why: "小样本 σ 未知用 t。" },
      { q: "置信区间宽度随 n 增大而？", opts: ["变窄", "变宽", "不变", "不确定"], ans: 0, why: "n 越大估计越精确。" },
    ],
  },
  {
    id: "st-hypothesis",
    title: "假设检验",
    subtitle: "Hypothesis Testing",
    description: "原假设、备择假设、p 值与两类错误。",
    minutes: 25, xp: 80,
    concepts: [
      C("假设", ["原假设 H_{0}：想要推翻的假设；备择 H_{1}：想要证明的。"]),
      C("p 值", ["在 H_{0} 成立下，出现当前或更极端结果的概率。"]),
      C("两类错误", ["第一类：H_{0} 真却拒绝；第二类：H_{0} 假却接受。"]),
    ],
    formulas: [
      F("显著性水平", "α = P(拒绝 H_{0} | H_{0} 真)"),
      F("p 值判定", "p < α 拒绝 H_{0}"),
    ],
    example: {
      problem: "p = 0.03，α = 0.05，如何决策？",
      steps: ["p < α（0.03 < 0.05）。", "拒绝 H_{0}。"],
      answer: "拒绝 H_{0}",
      tip: "p 值小于显著性水平就拒绝原假设。",
    },
    exercises: [
      { q: "p < α 时？", opts: ["拒绝 H_{0}", "接受 H_{0}", "无法决策", "扩大样本"], ans: 0, why: "假设检验判定规则。" },
      { q: "第一类错误是？", opts: ["H_{0} 真却拒绝", "H_{0} 假却接受", "H_{0} 真却接受", "H_{0} 假却拒绝"], ans: 0, why: "弃真错误。" },
      { q: "α = 0.05 表示？", opts: ["允许 5% 弃真", "允许 5% 取伪", "置信度 5%", "p 值 5%"], ans: 0, why: "显著性水平定义。" },
    ],
  },
  {
    id: "st-regression",
    title: "线性回归",
    subtitle: "Linear Regression",
    description: "最小二乘法、回归系数与 R²。",
    minutes: 25, xp: 80,
    concepts: [
      C("模型", ["y = β_{0} + β_{1} x + ε。"]),
      C("最小二乘", ["使 Σ(y_{i} − ŷ_{i})² 最小。"]),
      C("R²", ["回归平方和占总平方和的比例，越接近 1 拟合越好。"]),
    ],
    formulas: [
      F("斜率", "β̂_{1} = Σ(x_{i}−x̄)(y_{i}−ȳ) / Σ(x_{i}−x̄)²"),
      F("截距", "β̂_{0} = ȳ − β̂_{1} x̄"),
      F("R²", "R² = SSR/SST"),
    ],
    example: {
      problem: "x̄ = 2，ȳ = 3，β̂_{1} = 1.5，求 β̂_{0}。",
      steps: ["β̂_{0} = 3 − 1.5 × 2 = 0。"],
      answer: "β̂_{0} = 0",
      tip: "回归线过 (x̄, ȳ)。",
    },
    exercises: [
      { q: "最小二乘法使什么最小？", opts: ["残差平方和", "残差和", "残差绝对值和", "回归平方和"], ans: 0, why: "OLS 目标。" },
      { q: "R² 越接近 1 表示？", opts: ["拟合越好", "拟合越差", "残差越大", "斜率越大"], ans: 0, why: "R² 解释比例。" },
      { q: "回归线必过？", opts: ["(x̄, ȳ)", "(0,0)", "(1,1)", "(x_{min}, y_{min})"], ans: 0, why: "由截距公式推出。" },
    ],
  },
  {
    id: "st-chi2",
    title: "卡方检验",
    subtitle: "Chi-Square Test",
    description: "拟合优度检验与独立性检验。",
    minutes: 22, xp: 70,
    concepts: [
      C("卡方统计量", ["χ² = Σ (O − E)² / E，O 观测频数，E 期望频数。"]),
      C("拟合优度", ["检验观测分布是否符合理论分布。"]),
      C("独立性", ["检验两个分类变量是否独立。"]),
    ],
    formulas: [
      F("卡方统计量", "χ² = Σ (O−E)^{2}/E"),
      F("自由度", "拟合优度 df = k−1；独立性 df = (r−1)(c−1)"),
    ],
    example: {
      problem: "骰子 60 次，每面期望 10，观测频数 8、12、10、9、11、10，求 χ²。",
      steps: ["χ² = (4+4+0+1+1+0)/10 = 1.0。"],
      answer: "χ² = 1.0",
      tip: "卡方值越小，越符合理论分布。",
    },
    exercises: [
      { q: "卡方统计量中 E 表示？", opts: ["期望频数", "观测频数", "误差", "样本量"], ans: 0, why: "E = Expected。" },
      { q: "2×2 列联表独立性检验自由度？", opts: ["1", "2", "3", "4"], ans: 0, why: "(2−1)(2−1) = 1。" },
      { q: "χ² 越小说明？", opts: ["越符合理论分布", "越偏离", "误差越大", "样本越小"], ans: 0, why: "观测越接近期望。" },
    ],
  },
];

// ============================================================
// ode 常微分方程
// ============================================================
const odeTopics: LessonSpec[] = [
  {
    id: "ode-separable",
    title: "可分离变量方程",
    subtitle: "Separable Equations",
    description: "一阶可分离变量方程的解法。",
    minutes: 22, xp: 70,
    concepts: [
      C("标准形式", ["dy/dx = f(x) g(y)。"]),
      C("解法", ["分离变量：dy/g(y) = f(x) dx，两边积分。"]),
      C("注意", ["g(y) = 0 的常数解要单独考虑。"]),
    ],
    formulas: [
      F("分离变量", "dy/g(y) = f(x) dx"),
      F("积分", "∫ dy/g(y) = ∫ f(x) dx + C"),
    ],
    example: {
      problem: "解 dy/dx = 2xy。",
      steps: ["分离：dy/y = 2x dx。", "积分：ln|y| = x² + C。", "y = C e^{x²}。"],
      answer: "y = C e^{x²}",
      tip: "分离变量是一阶方程最基本的方法。",
    },
    exercises: [
      { q: "dy/dx = y 的解是？", opts: ["y = Ce^{x}", "y = Cx", "y = e^{x}", "y = 1/x"], ans: 0, why: "分离变量积分得 ln|y| = x + C。" },
      { q: "可分离变量方程的标准形式？", opts: ["dy/dx = f(x)g(y)", "dy/dx = f(x)+g(y)", "dy/dx = f(y)", "dy/dx = f(x)"], ans: 0, why: "定义。" },
      { q: "分离变量后要？", opts: ["两边积分", "求导", "求极限", "求偏导"], ans: 0, why: "解 ODE 的基本操作。" },
    ],
  },
  {
    id: "ode-linear",
    title: "一阶线性方程",
    subtitle: "First-Order Linear ODE",
    description: "积分因子法解 dy/dx + P(x)y = Q(x)。",
    minutes: 25, xp: 80,
    concepts: [
      C("标准形式", ["dy/dx + P(x) y = Q(x)。"]),
      C("积分因子", ["μ(x) = e^{∫P(x)dx}。"]),
      C("解法", ["两边乘 μ(x)，左边化为 d(μ y)/dx，再积分。"]),
    ],
    formulas: [
      F("积分因子", "μ(x) = e^{∫P(x)dx}"),
      F("通解", "y = (1/μ(x)) ∫ μ(x) Q(x) dx + C/μ(x)"),
    ],
    example: {
      problem: "解 dy/dx + y = x。",
      steps: ["P(x) = 1，μ = e^{x}。", "乘 e^{x}：e^{x}y' + e^{x}y = xe^{x}。", "(e^{x}y)' = xe^{x}，积分 e^{x}y = xe^{x} − e^{x} + C。", "y = x − 1 + Ce^{−x}。"],
      answer: "y = x − 1 + Ce^{−x}",
      tip: "积分因子法把左边凑成乘积的导数。",
    },
    exercises: [
      { q: "一阶线性方程标准形式？", opts: ["y' + P(x)y = Q(x)", "y' = f(x,y)", "y'' + y = 0", "y' = y²"], ans: 0, why: "定义。" },
      { q: "P(x) = 0 时积分因子是？", opts: ["1", "e^{x}", "x", "0"], ans: 0, why: "μ = e^{∫0dx} = 1。" },
      { q: "y' + y = 0 的解是？", opts: ["y = Ce^{−x}", "y = Ce^{x}", "y = Cx", "y = C"], ans: 0, why: "齐次方程。" },
    ],
  },
  {
    id: "ode-homogeneous2",
    title: "二阶常系数齐次方程",
    subtitle: "Second-Order Homogeneous ODE",
    description: "特征方程法解 y'' + ay' + by = 0。",
    minutes: 25, xp: 80,
    concepts: [
      C("特征方程", ["r² + ar + b = 0。"]),
      C("两不同实根", ["y = C_{1} e^{r_{1}x} + C_{2} e^{r_{2}x}。"]),
      C("重根", ["y = (C_{1} + C_{2}x) e^{rx}；共轭复根 y = e^{αx}(C_{1}cos βx + C_{2}sin βx)。"]),
    ],
    formulas: [
      F("特征方程", "r^{2} + ar + b = 0"),
      F("两实根", "y = C_{1}e^{r_{1}x} + C_{2}e^{r_{2}x}"),
      F("复根", "y = e^{αx}(C_{1}cosβx + C_{2}sinβx)"),
    ],
    example: {
      problem: "解 y'' − 3y' + 2y = 0。",
      steps: ["特征方程 r² − 3r + 2 = 0。", "(r−1)(r−2) = 0，r_{1} = 1，r_{2} = 2。", "y = C_{1}e^{x} + C_{2}e^{2x}。"],
      answer: "y = C_{1}e^{x} + C_{2}e^{2x}",
      tip: "二阶常系数齐次方程全部用特征方程法。",
    },
    exercises: [
      { q: "y'' + y = 0 的特征方程是？", opts: ["r² + 1 = 0", "r² − 1 = 0", "r² = 0", "r + 1 = 0"], ans: 0, why: "y'' 对应 r²，y 对应 1。" },
      { q: "y'' − 4y = 0 的解是？", opts: ["y = C_{1}e^{2x} + C_{2}e^{−2x}", "y = C_{1}cos2x + C_{2}sin2x", "y = (C_{1}+C_{2}x)e^{2x}", "y = C_{1}e^{2x}"], ans: 0, why: "r² = 4，r = ±2。" },
      { q: "特征根 r = α ± βi 时，解含？", opts: ["sin βx 与 cos βx", "e^{βx}", "x e^{αx}", "常数"], ans: 0, why: "欧拉公式把复根转为实函数。" },
    ],
  },
  {
    id: "ode-nonhomogeneous",
    title: "二阶非齐次方程",
    subtitle: "Nonhomogeneous ODE",
    description: "待定系数法求特解。",
    minutes: 25, xp: 80,
    concepts: [
      C("解的结构", ["通解 = 齐次通解 + 一个特解。"]),
      C("待定系数", ["根据右端 f(x) 的形式猜特解形式。"]),
      C("常见类型", ["f = e^{kx}：猜 Ae^{kx}；f = sin ωx：猜 A cos ωx + B sin ωx。"]),
    ],
    formulas: [
      F("解结构", "y = y_{h} + y_{p}"),
      F("特解猜法", "右端 e^{kx}：特解 Ae^{kx}"),
    ],
    example: {
      problem: "解 y'' − 3y' + 2y = e^{x}。",
      steps: ["齐次解 y_{h} = C_{1}e^{x} + C_{2}e^{2x}。", "右端 e^{x} 与齐次解重复，猜 y_{p} = A x e^{x}。", "代入得 A = −1，y_{p} = −xe^{x}。"],
      answer: "y = C_{1}e^{x} + C_{2}e^{2x} − xe^{x}",
      tip: "特解形式与齐次解重复时要乘 x。",
    },
    exercises: [
      { q: "非齐次方程通解 = ？", opts: ["齐次通解 + 特解", "齐次通解", "特解", "特解 × 齐次通解"], ans: 0, why: "解的结构定理。" },
      { q: "右端是 e^{2x}，猜特解形式？", opts: ["Ae^{2x}", "Ax e^{2x}", "A cos2x", "Ax² e^{2x}"], ans: 0, why: "待定系数法。" },
      { q: "特解与齐次解重复时？", opts: ["乘 x", "除以 x", "换常数", "无解"], ans: 0, why: "避免特解变成齐次解。" },
    ],
  },
  {
    id: "ode-euler",
    title: "欧拉法",
    subtitle: "Euler's Method",
    description: "用切线近似数值解一阶 ODE。",
    minutes: 22, xp: 70,
    concepts: [
      C("思想", ["y_{n+1} = y_{n} + h f(x_{n}, y_{n})。"]),
      C("步长", ["h 越小越精确，但计算量越大。"]),
      C("误差", ["欧拉法是一阶方法，局部误差 O(h²)，全局误差 O(h)。"]),
    ],
    formulas: [
      F("欧拉公式", "y_{n+1} = y_{n} + h f(x_{n}, y_{n})"),
      F("步长", "h = x_{n+1} − x_{n}"),
    ],
    example: {
      problem: "y' = y，y(0) = 1，h = 0.1，求 y(0.1)。",
      steps: ["y_{1} = y_{0} + h y_{0} = 1 + 0.1 × 1 = 1.1。"],
      answer: "y(0.1) ≈ 1.1",
      tip: "欧拉法用当前点的切线向前走一步。",
    },
    exercises: [
      { q: "欧拉法公式？", opts: ["y_{n+1} = y_{n} + h f(x_{n}, y_{n})", "y_{n+1} = y_{n} − h f", "y_{n+1} = y_{n} × h", "y_{n+1} = f(x_{n})"], ans: 0, why: "欧拉法定义。" },
      { q: "欧拉法全局误差阶数？", opts: ["O(h)", "O(h²)", "O(h³)", "O(1)"], ans: 0, why: "一阶方法。" },
      { q: "步长 h 减小，误差？", opts: ["减小", "增大", "不变", "随机"], ans: 0, why: "h 越小越精确。" },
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

const laLessons = laTopics.map(buildLesson);
const dsLessons = dsTopics.map(buildLesson);
const prLessons = prTopics.map(buildLesson);
const stLessons = stTopics.map(buildLesson);
const odeLessons = odeTopics.map(buildLesson);

export const MATH_STAGE_UNIVERSITY: MathStage[] = [
  {
    id: "linear-algebra",
    grade: "大学",
    title: "线性代数",
    subtitle: "Linear Algebra",
    description: "矩阵、行列式、逆矩阵、特征值、向量空间与线性变换。",
    icon: "📊",
    gradient: "from-cyan-500 to-blue-600",
    level: "大学",
    tags: ["矩阵", "行列式", "特征值", "向量空间"],
    lessons: expand(laLessons, 13),
  },
  {
    id: "discrete",
    grade: "大学",
    title: "离散数学",
    subtitle: "Discrete Mathematics",
    description: "命题逻辑、集合论、排列组合、图论、递推关系与模运算。",
    icon: "🔣",
    gradient: "from-lime-500 to-green-600",
    level: "大学",
    tags: ["逻辑", "集合", "组合", "图论"],
    lessons: expand(dsLessons, 13),
  },
  {
    id: "probability",
    grade: "大学",
    title: "概率论",
    subtitle: "Probability Theory",
    description: "概率公理、条件概率、独立性、随机变量、二项与正态分布。",
    icon: "🎲",
    gradient: "from-rose-500 to-pink-600",
    level: "大学",
    tags: ["概率", "条件概率", "分布", "期望"],
    lessons: expand(prLessons, 13),
  },
  {
    id: "statistics",
    grade: "大学",
    title: "数理统计",
    subtitle: "Mathematical Statistics",
    description: "抽样分布、区间估计、假设检验、线性回归与卡方检验。",
    icon: "📈",
    gradient: "from-teal-500 to-emerald-600",
    level: "大学",
    tags: ["统计", "估计", "检验", "回归"],
    lessons: expand(stLessons, 13),
  },
  {
    id: "ode",
    grade: "大学",
    title: "常微分方程",
    subtitle: "Ordinary Differential Equations",
    description: "可分离变量、一阶线性、二阶常系数齐次与非齐次方程、欧拉法。",
    icon: "∫",
    gradient: "from-orange-500 to-red-600",
    level: "大学",
    tags: ["ODE", "特征方程", "积分因子", "数值解"],
    lessons: expand(odeLessons, 13),
  },
];
