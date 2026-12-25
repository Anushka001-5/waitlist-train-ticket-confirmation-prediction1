# Train Waitlist Confirmation Prediction using XGBoost and RAG

An ML project that predicts whether a waitlisted Indian Railways ticket will get confirmed and explains the result.

🚧 Live Link -- https://waitlist-train-ticket-confirmation.vercel.app

📌 Overview
Waitlisted passengers often don't know whether to wait or make other plans. This project estimates the confirmation probability with XGBoost and uses RAG over railway documents to give a short explanation and practical advice.

✨ Features
- Confirmation probability from ticket details
- AI-generated explanation grounded in railway documents
- Simple web form, no sign-up required

🛠️ Tech Stack

| Component | Technology |
|---|---|
| Language | Python, JavaScript |
| Model | XGBoost |
| RAG | ChromaDB, Sentence Transformers |
| LLM | gpt-oss-20b on Groq |
| Backend | FastAPI, Docker, Railway |
| Frontend | React, Vercel |

🧠 How It Works
1. **Input:** The user enters train name, class, quota, waitlist position and days before departure
2. **Prediction:** XGBoost estimates the confirmation probability
3. **Retrieval:** Relevant railway rules are fetched from ChromaDB
4. **Explanation:** The LLM explains the result and suggests what to do

📊 Model Performance

| Metric | Score |
|---|---|
| ROC-AUC | 0.77 |
| Training Data | 20,000+ synthetic records |

🚀 Run Locally

```bash
git clone https://github.com/Anushka001-5/waitlist-train-ticket-confirmation-prediction1.git
cd waitlist-train-ticket-confirmation-prediction1
```

Create a `.env` file in the root folder:

```
GROQ_API_KEY=your_key_here
```

With Docker (app runs at http://localhost):

```bash
docker compose up --build
```

Or without Docker, in two terminals:

```bash
# Backend
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

```bash
# Frontend
cd frontend
npm install
npm run dev
```

📁 Project Structure

```
├── backend/
│   ├── main.py              # FastAPI app
│   ├── train_mapping.py     # Train name to train details
│   ├── rag/pipeline.py      # Prediction and RAG pipeline
│   ├── model/               # XGBoost model and scaler
│   └── knowledge_base/      # Railway PDFs
├── frontend/                # React app
├── generate_dataset.py      # Synthetic data generation
└── docker-compose.yml
```

👩‍💻 Author
Anushka Sharma
B.Tech AI & Data Engineering — IIIT Kota
[LinkedIn](https://linkedin.com/in/anushka-sharma) • [GitHub](https://github.com/Anushka001-5)
