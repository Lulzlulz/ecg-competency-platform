export interface ECGFindings {
  rate?: string;
  rhythm?: string;
  axis?: string;
  intervals?: string;
  stTChanges?: string;
  other?: string[];
}

export interface CaseReview {
  status: "draft" | "reviewed" | "approved" | "pending";
  reviewedBy?: string;
  reviewDate?: string;
  notes?: string;
}

export interface Provenance {
  sourceDataset: string;
  sourceRecordId?: string;
  license: string;
  attribution: string;
  createdBy: string;
  createdDate: string;
  imageGenerationNotes?: string;
}

export interface ECGCase {
  id: string;
  displayLabel: string;
  version: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  abcdCategory?: "A" | "B" | "C" | "D";
  tags: string[];
  imagePath?: string;
  clinicalContext: string;
  ecgFindings: ECGFindings;
  systematicInterpretation: string;
  confirmedClinicalDiagnosis?: string;
  dangerousFindings: string[];
  clinicalSignificance: string;
  commonMistakes: string[];
  explanation: string;
  learningPoints: string[];
  references: { type: string; citation: string }[];
  provenance: Provenance;
  review: CaseReview;
  questions: {
    id: string;
    text: string;
    type: "recognition" | "systematic" | "dangerous" | "prioritization";
    options?: {
      text: string;
      correct: boolean;
      misconceptionTag?: string;
      feedback: string;
    }[];
    correctAnswerText?: string;
  }[];
}
