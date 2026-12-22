import { ECGCase } from "../types/case";

export interface ScoringWeights {
  recognition: number;
  systematic: number;
  dangerous: number;
  prioritization: number;
}

export const DEFAULT_WEIGHTS: ScoringWeights = {
  recognition: 0.4,
  systematic: 0.25,
  dangerous: 0.25,
  prioritization: 0.1,
};

export interface Response {
  caseId: string;
  questionId: string;
  selectedOptionIndex?: number;
  isCorrect: boolean;
  misconceptionTag?: string;
  type: "recognition" | "systematic" | "dangerous" | "prioritization";
  timestamp: number;
}

export interface CaseScore {
  caseId: string;
  total: number;
  byDimension: Record<string, number>;
  misconceptions: string[];
}

export function scoreCase(
  caseData: ECGCase,
  responses: Response[],
  weights: ScoringWeights = DEFAULT_WEIGHTS
): CaseScore {
  const byDimension: Record<string, number> = {
    recognition: 0,
    systematic: 0,
    dangerous: 0,
    prioritization: 0,
  };
  const misconceptions: string[] = [];

  const relevant = responses.filter((r) => r.caseId === caseData.id);

  for (const resp of relevant) {
    const dim = resp.type;
    if (byDimension[dim] !== undefined) {
      byDimension[dim] += resp.isCorrect ? 1 : 0;
    }
    if (resp.misconceptionTag) {
      misconceptions.push(resp.misconceptionTag);
    }
  }

  const dims = Object.keys(byDimension);
  const normalized: Record<string, number> = {};
  for (const d of dims) {
    const count = relevant.filter((r) => r.type === d).length || 1;
    normalized[d] = byDimension[d] / count;
  }

  const total =
    normalized.recognition * weights.recognition +
    normalized.systematic * weights.systematic +
    normalized.dangerous * weights.dangerous +
    normalized.prioritization * weights.prioritization;

  return {
    caseId: caseData.id,
    total: Math.round(total * 100) / 100,
    byDimension: normalized,
    misconceptions: [...new Set(misconceptions)],
  };
}

export function aggregateProgress(scores: CaseScore[]) {
  if (scores.length === 0) return { average: 0, count: 0 };
  const avg = scores.reduce((sum, s) => sum + s.total, 0) / scores.length;
  return { average: Math.round(avg * 100) / 100, count: scores.length };
}
