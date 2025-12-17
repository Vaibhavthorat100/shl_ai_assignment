import fs from "fs";
import path from "path";
import { MemoryVectorStore } from "langchain/vectorstores/memory";
import { FakeEmbeddings } from "langchain/embeddings/fake";

const DATA_PATH = path.join(
  process.cwd(),
  "src",
  "data",
  "processed",
  "assessments.json"
);

const data = JSON.parse(fs.readFileSync(DATA_PATH, "utf-8"));
const embeddings = new FakeEmbeddings({ size: 768 });

let vectorStore;

async function initStore() {
  if (vectorStore) return vectorStore;

  const docs = data.map((row) => ({
    pageContent: row.query,
    metadata: { assessment_url: row.assessment_url },
  }));

  vectorStore = await MemoryVectorStore.fromDocuments(docs, embeddings);
  return vectorStore;
}

export async function getRecommendations(query, k = 5) {
  const store = await initStore();
  const results = await store.similaritySearch(query, k);

  return results.map((r) => ({
    recommended_assessment_url: r.metadata.assessment_url,
    matched_query: r.pageContent,
  }));
}
