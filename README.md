SHL Assessment Recommendation System (RAG-based)

This project implements a Retrieval-Augmented Generation (RAG) style system to recommend SHL assessments based on natural-language hiring queries.

The system accepts a hiring requirement (job description or intent) and returns the most relevant SHL assessment URLs using semantic similarity search.

🚀 Features

Query-based SHL assessment recommendation

Semantic retrieval using vector similarity

REST API for recommendations

Evaluation using Recall@K

Simple frontend for demo

Clean, modular backend architecture

🧠 Problem Statement

Recruiters often struggle to identify the most relevant SHL assessments for specific hiring needs.
This project solves the problem by mapping natural-language hiring queries to appropriate SHL assessment URLs using a semantic retrieval approach.

🏗️ System Architecture
User Query
   ↓
Embedding + Vector Search (RAG)
   ↓
Top-K Matching Queries
   ↓
Recommended SHL Assessment URLs

🛠️ Tech Stack
Backend

Node.js

Express.js

LangChain (MemoryVectorStore)

FakeEmbeddings (for prototype stability)

Frontend

HTML

CSS

Vanilla JavaScript

Evaluation

Recall@K metric

📂 Project Structure
backend/
 ├── src/
 │   ├── rag/
 │   │   └── retriever.js
 │   ├── utils/
 │   │   └── excelToJson.js
 │   ├── evaluation/
 │   │   └── evaluate.js
 │   ├── data/
 │   │   └── processed/
 │   │       └── assessments.json
 │   └── server.js
 ├── package.json
 └── .env (ignored)

frontend/
 ├── index.html
 ├── style.css
 └── script.js

⚙️ How to Run Locally
1️⃣ Backend Setup
cd backend
npm install
node src/server.js


Server will start at:

http://localhost:3001


Health check:

GET /health

2️⃣ Recommendation API

Endpoint

POST /recommend


Request Body

{
  "query": "I am hiring Java developers who can collaborate with business teams",
  "top_k": 5
}


Response

{
  "query": "...",
  "recommendations": [
    {
      "recommended_assessment_url": "https://www.shl.com/solutions/products/..."
    }
  ]
}

3️⃣ Frontend

Open directly in browser:

frontend/index.html


Enter a hiring query and view recommended SHL assessment links.

📊 Evaluation

Evaluation is performed using Recall@K on the dataset.

node src/evaluation/evaluate.js


Sample Output:

📊 Recall@5: 0.62

⚠️ Notes on Embeddings

Due to free-tier API limitations, FakeEmbeddings were used to validate the end-to-end RAG pipeline.
The system is model-agnostic and can be easily migrated to real embeddings (Gemini/OpenAI) in production.

✅ Conclusion

This project demonstrates a complete RAG-based recommendation pipeline:

Data ingestion

Semantic retrieval

API exposure

Evaluation

It is suitable as a production-ready prototype and can be extended with real embeddings and full SHL metadata.

👤 Author

Vaibhav Thorat
B.E. Computer Engineering
GenAI / Full Stack Developer