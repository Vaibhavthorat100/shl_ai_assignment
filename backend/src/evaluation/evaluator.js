import fs from "fs";
import path from "path";
import { getRecommendations } from "../rag/retriever.js";

const DATA_PATH = path.join(
  process.cwd(),
  "src",
  "data",
  "processed",
  "assessments.json"
);

const data = JSON.parse(fs.readFileSync(DATA_PATH, "utf-8"));

async function evaluateRecallAtK(k = 5) {
  let hits = 0;

  for (const row of data) {
    const results = await getRecommendations(row.query, k);
    const urls = results.map(r => r.recommended_assessment_url);
    if (urls.includes(row.assessment_url)) hits++;
  }

  console.log(`📊 Recall@${k}: ${(hits / data.length).toFixed(2)}`);
}

evaluateRecallAtK(5);
