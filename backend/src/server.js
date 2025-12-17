import express from "express";
import cors from "cors";
import { getRecommendations } from "./rag/retriever.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/recommend", async (req, res) => {
  const { query, top_k = 5 } = req.body;

  if (!query) {
    return res.status(400).json({ error: "query is required" });
  }

  const recommendations = await getRecommendations(query, top_k);
  res.json({ query, recommendations });
});

app.listen(3001, () =>
  console.log("🚀 Backend running on http://localhost:3001")
);

app.get("/", (req, res) => {
  res.send("SHL RAG API is running");
});

