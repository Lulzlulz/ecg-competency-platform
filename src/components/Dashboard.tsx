import { useEffect, useState } from "react";
import { getAllScores } from "../storage/progressStore";
import { CaseScore, aggregateProgress } from "../engine/CompetencyEngine";

export default function Dashboard() {
  const [scores, setScores] = useState<CaseScore[]>([]);

  useEffect(() => {
    getAllScores().then(setScores);
  }, []);

  const agg = aggregateProgress(scores);

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 16, fontFamily: "system-ui" }}>
      <h2>Your Progress</h2>
      <p>Cases completed: {agg.count}</p>
      <p>Average score: {(agg.average * 100).toFixed(0)}%</p>
      <p style={{ fontSize: 12, color: "#666" }}>
        Scores are experimental educational metrics only. They have not been validated as measures of real-world clinical competence.
      </p>
      {scores.length > 0 && (
        <ul>
          {scores.map((s) => (
            <li key={s.caseId}>
              {s.caseId}: {(s.total * 100).toFixed(0)}%
              {s.misconceptions.length > 0 && ` (misconceptions: ${s.misconceptions.join(", ")})`}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
