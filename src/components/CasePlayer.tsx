import { useState } from "react";
import { ECGCase } from "../types/case";
import { Response } from "../engine/CompetencyEngine";
import { saveResponse } from "../storage/progressStore";
import ECGStrip from "./ECGStrip";

interface Props {
  caseData: ECGCase;
  attemptId: string;
  onComplete: (responses: Response[]) => void;
}

export default function CasePlayer({ caseData, attemptId, onComplete }: Props) {
  const [currentQ, setCurrentQ] = useState(0);
  const [responses, setResponses] = useState<Response[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const q = caseData.questions[currentQ];

  const handleAnswer = async (optionIndex: number) => {
    const option = q.options?.[optionIndex];
    if (!option) return;

    const resp: Response = {
      caseId: caseData.id,
      questionId: q.id,
      selectedOptionIndex: optionIndex,
      isCorrect: option.correct,
      misconceptionTag: option.misconceptionTag,
      type: q.type,
      timestamp: Date.now(),
      attemptId,
    };

    setResponses((prev) => [...prev, resp]);
    setSelectedIndex(optionIndex);
    setShowFeedback(true);
    await saveResponse(resp);
  };

  const next = () => {
    setShowFeedback(false);
    setSelectedIndex(null);
    if (currentQ < caseData.questions.length - 1) {
      setCurrentQ((c) => c + 1);
    } else {
      onComplete(responses);
    }
  };

  if (!q) return <div>No questions in this case.</div>;

  const selected = selectedIndex !== null ? q.options?.[selectedIndex] : undefined;

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 16, fontFamily: "system-ui" }}>
      <h2>{caseData.displayLabel}</h2>
      <p><strong>Clinical context:</strong> {caseData.clinicalContext}</p>
      <ECGStrip />
      <p style={{ fontSize: 12, color: "#666", marginTop: 8 }}>
        Review status: Pending clinician review
      </p>

      {!showFeedback ? (
        <>
          <h3>{q.text}</h3>
          <div>
            {q.options?.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                style={{ display: "block", width: "100%", margin: "8px 0", padding: 12, textAlign: "left" }}
              >
                {opt.text}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div style={{ background: selected?.correct ? "#e6f4ea" : "#fce8e6", padding: 16, borderRadius: 8 }}>
          <h3>{selected?.correct ? "Correct" : "Incorrect"}</h3>
          <p>{selected?.feedback}</p>
          <button onClick={next} style={{ marginTop: 12, padding: "8px 16px" }}>
            {currentQ < caseData.questions.length - 1 ? "Next question" : "Finish case"}
          </button>
        </div>
      )}
    </div>
  );
}
