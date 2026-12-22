import { useEffect, useState } from "react";
import { getAllAttempts } from "../storage/progressStore";
import { AttemptScore, latestAndBest } from "../engine/CompetencyEngine";

export default function Dashboard() {
  const [attempts, setAttempts] = useState<AttemptScore[]>([]);

  useEffect(() => {
    getAllAttempts().then(setAttempts);
  }, []);

  const byCase = new Map<string, AttemptScore[]>();
  for (const a of attempts) {
    const list = byCase.get(a.caseId) ?? [];
    list.push(a);
    byCase.set(a.caseId, list);
  }

  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 16, fontFamily: "system-ui" }}>
      <h2>Your Progress</h2>
      <p style={{ fontSize: 12, color: "#666" }}>
        Scores are experimental educational metrics only. They have not been validated as measures of real-world clinical competence.
      </p>

      {attempts.length === 0 && <p>No completed attempts yet.</p>}

      {[...byCase.entries()].map(([caseId, list]) => {
        const { latest, best } = latestAndBest(list);
        return (
          <div key={caseId} style={{ marginTop: 16, padding: 12, background: "#fff", borderRadius: 8 }}>
            <strong>Case 1</strong>
            <p>Attempts: {list.length}</p>
            <p>Latest: {latest ? `${Math.round(latest.total * 100)}%` : "\u2014"}</p>
            <p>Best: {best ? `${Math.round(best.total * 100)}%` : "\u2014"}</p>
          </div>
        );
      })}
    </div>
  );
}
