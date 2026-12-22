import { useState } from "react";
import { ECGCase } from "../types/case";
import { Response } from "../engine/CompetencyEngine";
import { saveResponse } from "../storage/progressStore";

interface Props {
  caseData: ECGCase;
  onComplete: (responses: Response[]) => void;
}

export default function CasePlayer({ caseData, onComplete }: Props) {
  const [currentQ, setCurrentQ] = useState(0);
  const [responses, setResponses] = useState<Response[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastCorrect, setLastCorrect] = useState(false);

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
    };

    setResponses((prev) => [...prev, resp]);
    setLastCorrect(option.correct);
    setShowFeedback(true);
    await saveResponse(resp);
  };

  const next = () => {
    setShowFeedback(false);
    if (currentQ < caseData.questions.length - 1) {
      setCurrentQ((c) => c + 1);
    } else {
      onComplete(responses);
    }
  };

  if (!q) return <div>No questions in this case.</div>;

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 16, fontFamily: "system-ui" }}>
      <h2>Case: {caseData.id}</h2>
      <p><strong>Clinical context:</strong> {caseData.clinicalContext}</p>
      <img
        src={caseData.imagePath}
        alt="ECG schematic"
        style={{ width: "100%", maxHeight: 300, objectFit: "contain", border: "1px solid #ccc", margin: "16px 0" }}
      />
      <p style={{ fontSize: 12, color: "#666" }}>
        Provenance: {caseData.provenance.attribution} | License: {caseData.provenance.license} | Review: {caseData.review.status}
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
        <div style={{ background: lastCorrect ? "#e6f4ea" : "#fce8e6", padding: 16, borderRadius: 8 }}>
          <h3>{lastCorrect ? "Correct" : "Incorrect"}</h3>
          <p><strong>Explanation:</strong> {caseData.explanation}</p>
          <p><strong>Clinical significance:</strong> {caseData.clinicalSignificance}</p>
          {caseData.commonMistakes.length > 0 && (
            <p><strong>Common mistakes:</strong> {caseData.commonMistakes.join("; ")}</p>
          )}
          <button onClick={next} style={{ marginTop: 12, padding: "8px 16px" }}>
            {currentQ < caseData.questions.length - 1 ? "Next question" : "Finish case"}
          </button>
        </div>
      )}
    </div>
  );
}
