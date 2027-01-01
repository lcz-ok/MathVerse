// MathVerse 数据构建器：用轻量 spec 生成完整 MathLesson，避免每节课手写 200 行模板。
// 公式标记与 math.ts 一致：^{...} 上标，_{...} 下标。
import type { MathLesson, MathConcept, MathFormula, MathExample, MathExercise } from "./math";

export interface ExerciseSpec {
  q: string;
  opts: [string, string, string, string];
  ans: number; // 0..3
  why: string;
}

export interface LessonSpec {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  minutes?: number;
  xp?: number;
  concepts: [MathConcept, MathConcept, MathConcept?];
  formulas: MathFormula[];
  example: MathExample;
  exercises: [ExerciseSpec, ExerciseSpec, ExerciseSpec, ExerciseSpec?, ExerciseSpec?];
}

const toExercise = (e: ExerciseSpec): MathExercise => ({
  question: e.q,
  options: [e.opts[0], e.opts[1], e.opts[2], e.opts[3]],
  answer: e.ans,
  explanation: e.why,
});

export const buildLesson = (s: LessonSpec): MathLesson => ({
  id: s.id,
  title: s.title,
  subtitle: s.subtitle,
  description: s.description,
  minutes: s.minutes ?? 20,
  xp: s.xp ?? 70,
  concepts: s.concepts.filter(Boolean) as MathConcept[],
  formulas: s.formulas,
  example: s.example,
  exercises: (s.exercises.filter(Boolean) as ExerciseSpec[]).map(toExercise),
});

export const buildLessons = (specs: LessonSpec[]): MathLesson[] => specs.map(buildLesson);
