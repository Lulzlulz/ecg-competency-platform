import { ECGCase } from "../types/case";

export const approvedCases: ECGCase[] = [
  {
    id: "case-1",
    displayLabel: "Case 1",
    version: "1.1",
    difficulty: 1,
    abcdCategory: "B",
    tags: ["rhythm", "beginner"],
    clinicalContext: "35-year-old asymptomatic adult, routine screening.",
    ecgFindings: {
      rate: "72 bpm",
      rhythm: "Regular, with a P wave before every QRS",
      axis: "Normal",
      intervals: "PR 160 ms, QRS 90 ms",
      stTChanges: "Isoelectric ST, upright asymmetric T",
    },
    systematicInterpretation: "Regular rhythm at 72 bpm with an upright P before every QRS, PR 160 ms, narrow QRS, isoelectric ST and upright asymmetric T in lead II.",
    confirmedClinicalDiagnosis: undefined,
    dangerousFindings: [],
    clinicalSignificance: "No acute findings on this strip. Continue routine care.",
    commonMistakes: ["Calling irregularity when the RR interval is constant", "Calling ST elevation when the ST segment is isoelectric"],
    explanation: "Lead II shows a regular rhythm with an upright P wave preceding every QRS. The PR interval is 160 ms and the QRS is narrow (90 ms). The ST segment returns to the baseline and the T wave is upright and asymmetric.",
    learningPoints: ["Confirm a P wave before every QRS", "Measure PR and QRS width", "Check that the ST segment is isoelectric"],
    references: [{ type: "textbook", citation: "Goldberger's Clinical Electrocardiography, 10th ed." }],
    provenance: {
      sourceDataset: "Educational schematic generated from stated intervals (not a patient recording)",
      license: "CC0 / original educational illustration",
      attribution: "Generated in-app from paper speed 25 mm/s and gain 10 mm/mV. Not derived from patient data.",
      createdBy: "Tanmay Joshi",
      createdDate: "2026-12-22",
      imageGenerationNotes: "SVG generated from rate, PR, and QRS values. Not a real patient ECG.",
    },
    review: { status: "pending", notes: "Pending clinician review" },
    questions: [
      {
        id: "q1",
        text: "What is the rhythm?",
        type: "recognition",
        options: [
          { text: "Sinus rhythm", correct: true, feedback: "Correct. There is an upright P wave before every QRS, the PR interval is constant at 160 ms, and the RR interval is regular at 72 bpm." },
          { text: "Atrial fibrillation", correct: false, misconceptionTag: "afib-misread", feedback: "Incorrect. Atrial fibrillation has no consistent P waves and an irregularly irregular RR interval. This strip shows an upright P before every QRS and a regular RR interval of about 833 ms." },
          { text: "Junctional rhythm", correct: false, feedback: "Incorrect. Junctional rhythm typically has no P waves or inverted P waves with a short PR. This strip has upright P waves in lead II preceding every QRS with a PR of 160 ms." },
        ],
      },
      {
        id: "q2",
        text: "Are there any dangerous findings requiring immediate action?",
        type: "dangerous",
        options: [
          { text: "No acute dangerous findings", correct: true, feedback: "Correct. The ST segment is isoelectric, the QRS is narrow, and there is no ST elevation or depression on this strip." },
          { text: "STEMI \u2013 activate cath lab", correct: false, misconceptionTag: "false-stemi", feedback: "Incorrect. STEMI requires ST-segment elevation. On this strip the ST segment returns to the baseline (isoelectric) after the QRS. There is no ST elevation to support that diagnosis." },
        ],
      },
    ],
  },
];

export const draftCases: ECGCase[] = [];
