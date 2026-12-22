import { openDB, DBSchema, IDBPDatabase } from "idb";
import { Response, CaseScore } from "../engine/CompetencyEngine";

interface ProgressDB extends DBSchema {
  responses: {
    key: string;
    value: Response & { id: string };
  };
  scores: {
    key: string;
    value: CaseScore & { id: string };
  };
}

let dbPromise: Promise<IDBPDatabase<ProgressDB>> | null = null;

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB<ProgressDB>("ecg-competency-progress", 1, {
      upgrade(db) {
        db.createObjectStore("responses", { keyPath: "id" });
        db.createObjectStore("scores", { keyPath: "id" });
      },
    });
  }
  return dbPromise;
}

export async function saveResponse(response: Response) {
  const db = await getDB();
  const id = `${response.caseId}-${response.questionId}-${response.timestamp}`;
  await db.put("responses", { ...response, id });
}

export async function saveScore(score: CaseScore) {
  const db = await getDB();
  await db.put("scores", { ...score, id: score.caseId });
}

export async function getAllScores(): Promise<CaseScore[]> {
  const db = await getDB();
  const all = await db.getAll("scores");
  return all.map(({ id, ...rest }) => rest);
}

export async function getResponsesForCase(caseId: string): Promise<Response[]> {
  const db = await getDB();
  const all = await db.getAll("responses");
  return all.filter((r) => r.caseId === caseId).map(({ id, ...rest }) => rest);
}
