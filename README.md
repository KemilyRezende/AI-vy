# AI·vy 🌱

**Get to know your plant. Help it thrive.**

AI·vy is an AI-powered plant identification and care assistant. Upload a plant image to discover its identity, receive care recommendations, and ask questions through an AI-powered chat.

## Features

- **Plant Identification:** Identify plants from uploaded images.
- **Care Recommendations:** Get information about lighting, watering, temperature, and pet safety.
- **AI Chat:** Ask questions and receive personalized plant care guidance.
- **Web Search:** Retrieve additional information through Tavily when needed.

## Technologies

**Frontend:** React, TypeScript, Vite, Tailwind CSS.

**Backend:** Python, Flask, LangChain, Google Gemini, Tavily Search.

## Project Structure

```text
AIvy/
├── backend/
│   ├── schemas/
│   ├── services/
│   ├── app.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.12+
- Node.js and npm
- Google Gemini API key
- Tavily API key

### Backend

```bash
cd backend

python -m venv .venv
source .venv/bin/activate

pip install -r requirements.txt

cp .env.example .env
```

Configure your API keys in `backend/.env`, then start the Flask server:

```bash
python app.py
```

### Frontend

In another terminal:

```bash
cd frontend

npm install

cp .env.example .env

npm run dev
```

Configure the backend URL in the frontend environment file if necessary.

**Note:** Never commit `.env` files or expose API credentials.

---

_AI·vy — Get to know your plant. Help it thrive._ 🌱
