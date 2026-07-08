from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from gemini_service import analyze_issue

app = FastAPI(
    title="JanMitra AI API",
    version="1.0.0",
    description="AI-Powered Constituency Development Planning Platform"
)

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Later replace with your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Issue(BaseModel):
    description: str


@app.get("/")
def home():
    return {
        "status": "success",
        "message": "🇮🇳 JanMitra AI Backend Running"
    }


@app.post("/analyze")
def analyze(data: Issue):
    try:
        result = analyze_issue(data.description)
        return result

    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }