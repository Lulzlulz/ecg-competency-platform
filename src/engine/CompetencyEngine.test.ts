import { describe, it, expect } from "vitest";
import { scoreAttempt, latestAndBest, Response } from "./CompetencyEngine";
import { ECGCase } from "../types/case";

const mockCase: ECGCase = {
  id: "test-1",
  displayLabel: "Case 1",
  version: "1.0",
  difficulty: 2,
  tags: ["test"],
  clinicalContext: "Test",
  ecgFindings: {},
  systematicInterpretation: "Test",
  dangerousFindings: [],
  clinicalSignificance: "Test",
  commonMistakes: [],
  explanation: "Test",
  learningPoints: [],
  references: [],
  provenance: {
    sourceDataset: "test",
    license: "CC BY 4.0",
    attribution: "test",
    createdBy: "test",
    createdDate: "2026-01-01",
  },
  review: { status: "pending" },
  questions: [
    { id: "q1", text: "Q1", type: "recognition", options: [{ text: "A", correct: true, feedback: "ok" }] },
    { id: "q2", text: "Q2", type: "dangerous", options: [{ text: "B", correct: true, feedback: "ok" }] },
  ],
};

function resp(partial: Partial<Response> & { attemptId: string; isCorrect: boolean; questionId: string }): Response {
  return { caseId: "test-1", type: "recognition", timestamp: Date.now(), ...partial };
}

describe("scoreAttempt", () => {
  it("gives 100% when all answers are correct", () => {
    const responses = [
      resp({ attemptId: "a1", questionId: "q1", isCorrect: true }),
      resp({ attemptId: "a1", questionId: "q2", isCorrect: true }),
    ];
    const score = scoreAttempt(mockCase, responses, "a1");
    expect(score.total).toBe(1);
    expect(score.correctCount).toBe(2);
  });

  it("gives 0% when all answers are wrong", () => {
    const responses = [
      resp({ attemptId: "a1", questionId: "q1", isCorrect: false }),
      resp({ attemptId: "a1", questionId: "q2", isCorrect: false }),
    ];
    const score = scoreAttempt(mockCase, responses, "a1");
    expect(score.total).toBe(0);
    expect(score.correctCount).toBe(0);
  });

  it("scores only the current attempt", () => {
    const responses = [
      resp({ attemptId: "old", questionId: "q1", isCorrect: false }),
      resp({ attemptId: "old", questionId: "q2", isCorrect: false }),
      resp({ attemptId: "new", questionId: "q1", isCorrect: true }),
      resp({ attemptId: "new", questionId: "q2", isCorrect: true }),
    ];
    const score = scoreAttempt(mockCase, responses, "new");
    expect(score.total).toBe(1);
    expect(score.correctCount).toBe(2);
  });

  it("reports latest and best across attempts", () => {
    const attempts = [
      { id: "1", caseId: "test-1", attemptId: "1", total: 0.5, correctCount: 1, totalQuestions: 2, misconceptions: [], completedAt: 100 },
      { id: "2", caseId: "test-1", attemptId: "2", total: 1, correctCount: 2, totalQuestions: 2, misconceptions: [], completedAt: 200 },
      { id: "3", caseId: "test-1", attemptId: "3", total: 0, correctCount: 0, totalQuestions: 2, misconceptions: [], completedAt: 300 },
    ];
    const { latest, best } = latestAndBest(attempts);
    expect(latest?.attemptId).toBe("3");
    expect(best?.attemptId).toBe("2");
    expect(best?.total).toBe(1);
  });
});
