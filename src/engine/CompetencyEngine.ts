import { ECGCase } from "../types/case";

export interface Response {
  caseId: string;
  questionId: string;
  selectedOptionIndex?: number;
  isCorrect: boolean;
  misconceptionTag?: string;
  type: "recognition" | "systematic" | "dangerous" | "prioritization";
  timestamp: number;
  attemptId: string;
}

export interface AttemptScore {
  id: string;
  caseId: string;
  attemptId: string;
  total: number;
  correctCount: number;
  totalQuestions: number;
  misconceptions: string[];
  completedAt: number;
}

export function scoreAttempt(
  caseData: ECGCase,
  responses: Response[],
  attemptId: string
): AttemptScore {
  const forAttempt = responses.filter(
    (r) => r.caseId === caseData.id && r.attemptId === attemptId
  );

  const totalQuestions = caseData.questions.length;
  const correctCount = forAttempt.filter((r) => r.isCorrect).length;
  const total = totalQuestions === 0 ? 0 : correctCount / totalQuestions;

  const misconceptions = [
    ...new Set(forAttempt.filter((r) => r.misconceptionTag).map((r) => r.misconceptionTag as string)),
  ];

  return {
    id: attemptId,
    caseId: caseData.id,
    attemptId,
    total,
    correctCount,
    totalQuestions,
    misconceptions,
    completedAt: Date.now(),
  };
}

export function latestAndBest(attempts: AttemptScore[]): {
  latest: AttemptScore | null;
  best: AttemptScore | null;
} {
  if (attempts.length === 0) return { latest: null, best: null };
  const sorted = [...attempts].sort((a, b) => a.completedAt - b.completedAt);
  const latest = sorted[sorted.length - 1];
  const best = attempts.reduce((b, a) => (a.total > b.total ? a : b));
  return { latest, best };
}
