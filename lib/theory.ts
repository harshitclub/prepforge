import fs from "node:fs";
import path from "node:path";

export interface TheoryQuestion {
  id: string;
  topic: string;
  subtopic: string;
  question: string;
  explanation: string;
  keyTakeaway: string;
}

export function getTheoryQuestions(): TheoryQuestion[] {
  const theoryDir = path.resolve(process.cwd(), "data", "theory");
  if (!fs.existsSync(theoryDir)) return [];

  const files = fs
    .readdirSync(theoryDir)
    .filter((f) => f.endsWith(".json"))
    .sort();

  const all: TheoryQuestion[] = [];
  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(theoryDir, file), "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        for (const item of parsed) {
          if (item && typeof item.question === "string" && typeof item.explanation === "string") {
            all.push({
              id: String(item.id ?? `${file}-${all.length + 1}`),
              topic: String(item.topic ?? "General"),
              subtopic: String(item.subtopic ?? ""),
              question: item.question,
              explanation: item.explanation,
              keyTakeaway: String(item.keyTakeaway ?? "")
            });
          }
        }
      }
    } catch {
      // Ignore malformed file during partial generation
    }
  }
  return all;
}
