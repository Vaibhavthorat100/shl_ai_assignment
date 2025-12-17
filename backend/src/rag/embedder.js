import "dotenv/config";
dotenv.config(); 
import fs from "fs";
import path from "path";
import { Chroma } from "@langchain/community/vectorstores/chroma";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";

// 🔹 Input JSON (tumhara converted data)
const DATA_PATH = path.join(
  process.cwd(),
  "src",
  "data",
  "processed",
  "assessments.json"
);

// 🔹 Chroma DB location
const CHROMA_PATH = path.join(
  process.cwd(),
  "src",
  "data",
  "embeddings"
);

// 🔹 Load data
const rawData = JSON.parse(fs.readFileSync(DATA_PATH, "utf-8"));

// 🔹 Gemini embeddings
const embeddings = new GoogleGenerativeAIEmbeddings({
  apiKey: process.env.GOOGLE_API_KEY,
  modelName: "models/embedding-001",
});

async function runEmbedding() {
  console.log("🔹 Creating embeddings...");

  const documents = rawData.map((item, index) => ({
    pageContent: `
Name: ${item.name}
Description: ${item.description}
Test Type: ${item.test_type}
Duration: ${item.duration}
Remote Testing: ${item.remote_testing}
Adaptive: ${item.adaptive}
    `,
    metadata: {
      id: index,
      name: item.name,
    },
  }));

  await Chroma.fromDocuments(documents, embeddings, {
    collectionName: "shl-assessments",
    persistDirectory: CHROMA_PATH,
  });

  console.log("✅ Embeddings stored in ChromaDB");
}

runEmbedding();
