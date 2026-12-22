import { ECGCase } from "../types/case";

export const approvedCases: ECGCase[] = [
  {
    id: "demo-normal-sinus",
    version: "1.0",
    difficulty: 1,
    abcdCategory: "B",
    tags: ["normal", "sinus", "beginner"],
    imagePath: "/cases/images/placeholder-normal.svg",
    clinicalContext: "35-year-old asymptomatic adult, routine screening.",
    ecgFindings: {
      rate: "72 bpm",
      rhythm: "Sinus rhythm",
      axis: "Normal",
      intervals: "PR 160 ms, QRS 90 ms, QTc 410 ms",
    },
    systematicInterpretation: "Normal sinus rhythm with normal intervals and no ST-T abnormalities.",
    confirmedClinicalDiagnosis: undefined,
    dangerousFindings: [],
    clinicalSignificance: "No acute findings. Continue routine care.",
    commonMistakes: ["Misreading normal early repolarization as ischemia"],
    explanation: "P waves upright in II, aVF; consistent PR; narrow QRS; no ST elevation or depression.",
    learningPoints: ["Recognize normal sinus rhythm", "Check calibration and lead placement first"],
    references: [
      { type: "textbook", citation: "Goldberger's Clinical Electrocardiography, 10th ed." },
    ],
    provenance: {
      sourceDataset: "Educational schematic (not a real patient recording)",
      license: "CC0 / original educational illustration",
      attribution: "Created for this educational platform as a labeled schematic. Not derived from patient data.",
      createdBy: "Tanmay Joshi",
      createdDate: "2026-12-22",
      imageGenerationNotes: "SVG schematic for demonstration only. Replace with properly licensed real ECG image from PTB-XL or equivalent before clinical use.",
    },
    review: {
      status: "approved",
      reviewedBy: "Educational draft – pending full clinical review",
      reviewDate: "2026-12-22",
      notes: "Schematic only. Replace image with sourced ECG before use in real training.",
    },
    questions: [
      {
        id: "q1",
        text: "What is the rhythm?",
        type: "recognition",
        options: [
          { text: "Sinus rhythm", correct: true },
          { text: "Atrial fibrillation", correct: false, misconceptionTag: "afib-misread" },
          { text: "Junctional rhythm", correct: false },
        ],
      },
      {
        id: "q2",
        text: "Are there any dangerous findings requiring immediate action?",
        type: "dangerous",
        options: [
          { text: "No acute dangerous findings", correct: true },
          { text: "STEMI – activate cath lab", correct: false, misconceptionTag: "false-stemi" },
        ],
      },
    ],
  },
];

export const draftCases: ECGCase[] = [];
