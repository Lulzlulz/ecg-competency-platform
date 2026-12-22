import { openDB, DBSchema, IDBPDatabase } from "idb";
import { Response, AttemptScore } from "../engine/CompetencyEngine";

interface ProgressDB extends DBSchema {
  responses: {
    key: string;
    value: Response & { id: string };
  };
  attempts: {
    key: string;
    value: AttemptScore;
  };
}

let dbPromise: Promise<IDBPDatabase<ProgressDB>> | null = null;

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB<ProgressDB>("ecg-competency-progress-v2", 1, {
      upgrade(db) {
        db.createObjectStore("responses", { keyPath: "id" });
        db.createObjectStore("attempts", { keyPath: "id" });
      },
    });
  }
  return dbPromise;
}

export async function saveResponse(response: Response) {
  const db = await getDB();
  const id = `${response.attemptId}-${response.questionId}-${response.timestamp}`;
  await db.put("responses", { ...response, id });
}

export async function saveAttempt(score: AttemptScore) {
  const db = await getDB();
  await db.put("attempts", score);
}

export async function getAttemptsForCase(caseId: string): Promise<AttemptScore[]> {
  const db = await getDB();
  const all = await db.getAll("attempts");
  return all.filter((a) => a.caseId === caseId);
}

export async function getAllAttempts(): Promise<AttemptScore[]> {
  const db = await getDB();
  return db.getAll("attempts");
}
