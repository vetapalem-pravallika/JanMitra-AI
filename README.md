# 🇮🇳 JanMitra AI

### AI-Powered Constituency Development Planning Platform
JanMitra AI is an AI-powered decision intelligence platform that enables citizens to submit constituency development issues through natural language. Using Google's Gemini AI, the platform analyzes each issue, determines its urgency and priority, and generates actionable recommendations for Members of Parliament (MPs) and local government officials.
The platform transforms scattered citizen feedback into structured, data-driven insights that support transparent and evidence-based development planning.

## 🚀 Problem Statement
Constituency development requests arrive through multiple channels:
* Public meetings
* Letters
* Social media
* Grievance portals
* Direct citizen interactions
Representatives often receive thousands of requests without an intelligent system to:
* Consolidate citizen feedback
* Detect recurring issues
* Prioritize development works
* Allocate resources effectively
* Support evidence-based decision making
JanMitra AI addresses this challenge by providing an AI-powered constituency planning platform.

# ✨ Features
* 🤖 Gemini AI-powered issue analysis
* 📝 Citizen issue submission
* 🎤 Voice input support (UI)
* 🖼 Image upload interface (planned)
* 📊 AI-generated priority score
* 🚨 Urgency detection
* 📂 Automatic issue categorization
* 💡 AI-generated development recommendations
* 🔥 Firestore database integration
* ☁️ Google Cloud Run backend
* 🌐 Next.js frontend
* 📈 MP Decision Dashboard
* 🗺 Constituency analytics
* 📍 Heatmap-ready architecture

# 🏗 System Architecture
Citizen
    │
    ▼
Next.js Frontend
    │
    ▼
FastAPI Backend
    │
    ▼
Gemini 2.5 Flash
    │
    ▼
AI Analysis Engine
    │
    ▼
Firestore Database
    │
    ▼
MP Decision Dashboard


# 🛠 Tech Stack
### Frontend
* Next.js
* React
* TypeScript
* Tailwind CSS
* Axios

### Backend
* FastAPI
* Python
* Google Gemini API

### Cloud
* Google Cloud Run
* Firebase Firestore

### AI
* Gemini 2.5 Flash

# 📂 Project Structure

JanMitra-AI/
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── public/
│
├── backend/
│   ├── app.py
│   ├── gemini_service.py
│   ├── requirements.txt
│   └── Dockerfile
│
└── README.md

# ⚙️ Installation
## Clone Repository
git clone https://github.com/vetapalem-pravallika/JanMitra-AI.git

## Frontend
cd frontend
npm install
npm run dev
Runs at:
http://localhost:3000

## Backend
cd backend
pip install -r requirements.txt
python app.py
Runs at:
http://localhost:8000

# Environment Variables
### Backend
GEMINI_API_KEY=YOUR_GEMINI_API_KEY

### Frontend
NEXT_PUBLIC_API_URL=YOUR_BACKEND_URL
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=

# AI Output
JanMitra AI generates:
* Issue Category
* Urgency Level
* Priority Score
* Affected Population
* Development Recommendation

# Future Enhancements
* Voice submission
* Image analysis using Gemini Vision
* WhatsApp integration
* Geospatial demand heatmaps
* Multilingual support
* MP analytics dashboard
* Department recommendation engine
* Constituency trend analysis
* Predictive development planning

# Use Cases
* Members of Parliament
* MLAs
* Municipal Corporations
* Smart Cities
* Rural Development
* Panchayats
* District Administration
* Government Departments

# Built With
* Google Gemini API
* Google Cloud Run
* Firebase Firestore
* FastAPI
* Next.js
* React
* TypeScript

# License
This project is developed for educational purposes and hackathon participation.

## 👩‍💻 Developer
**Pravallika Vetapalem**
AI • Machine Learning • Generative AI • Google Cloud • Data Science

⭐ If you found this project useful, consider giving it a star on GitHub.
