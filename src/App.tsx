import { useState } from "react";
import CasePlayer from "./components/CasePlayer";
import Dashboard from "./components/Dashboard";
import { approvedCases } from "./data/cases";
import { scoreCase } from "./engine/CompetencyEngine";
import { saveScore } from "./storage/progressStore";
import { Response } from "./engine/CompetencyEngine";

type View = "player" | "dashboard" | "done";

export default function App() {
  const [view, setView] = useState<View>("player");
  const caseData = approvedCases[0];

  const handleComplete = async (responses: Response[]) => {
    const score = scoreCase(caseData, responses);
    await saveScore(score);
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
        {view === "player" && <CasePlayer caseData={caseData} onComplete={handleComplete} />}
        {view === "dashboard" && <Dashboard />}
        {view === "done" && (
          <div style={{ padding: 16, textAlign: "center" }}>
            <h2>Case complete</h2>
            <p>Progress saved locally.</p>
            <button onClick={() => setView("dashboard")}>View dashboard</button>
            <button onClick={() => setView("player")} style={{ marginLeft: 8 }}>Retry case</button>
          </div>
        )}
      </main>
    </div>
  );
}
