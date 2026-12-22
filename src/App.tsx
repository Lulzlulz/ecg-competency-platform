import { useState, useRef } from "react";
import CasePlayer from "./components/CasePlayer";
import Dashboard from "./components/Dashboard";
import { approvedCases } from "./data/cases";
import { scoreAttempt, Response } from "./engine/CompetencyEngine";
import { saveAttempt } from "./storage/progressStore";

type View = "player" | "dashboard" | "done";

function newAttemptId() {
  return `att-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function App() {
  const [view, setView] = useState<View>("player");
  const caseData = approvedCases[0];
  const attemptIdRef = useRef(newAttemptId());
  const [attemptId, setAttemptId] = useState(attemptIdRef.current);
  const [playerKey, setPlayerKey] = useState(0);

  const startNewAttempt = () => {
    const id = newAttemptId();
    attemptIdRef.current = id;
    setAttemptId(id);
    setPlayerKey((k) => k + 1);
    setView("player");
  };

  const handleComplete = async (responses: Response[]) => {
    const score = scoreAttempt(caseData, responses, attemptId);
    await saveAttempt(score);
    setView("done");
  };

  return (
    <div style={{ background: "#f4efe6", minHeight: "100vh", color: "#0c1726" }}>
      <header style={{ padding: 16, borderBottom: "1px solid #ddd" }}>
        <h1 style={{ margin: 0, fontSize: 20 }}>ECG Interpretation Competency Platform</h1>
        <p style={{ margin: "4px 0 0", fontSize: 12 }}>
          Educational tool only. Not a medical device. Not for clinical decision-making.
        </p>
        <nav style={{ marginTop: 8 }}>
          <button onClick={() => setView("player")}>Case</button>
          <button onClick={() => setView("dashboard")} style={{ marginLeft: 8 }}>Dashboard</button>
        </nav>
      </header>

      <main>
        <div style={{ display: view === "player" ? "block" : "none" }}>
          <CasePlayer
            key={playerKey}
            caseData={caseData}
            attemptId={attemptId}
            onComplete={handleComplete}
          />
        </div>
        {view === "dashboard" && <Dashboard />}
        {view === "done" && (
          <div style={{ padding: 16, textAlign: "center" }}>
            <h2>Case complete</h2>
            <p>Attempt saved.</p>
            <button onClick={() => setView("dashboard")}>View dashboard</button>
            <button onClick={startNewAttempt} style={{ marginLeft: 8 }}>Retry case</button>
          </div>
        )}
      </main>
    </div>
  );
}
