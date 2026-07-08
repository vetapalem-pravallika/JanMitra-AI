import os
import json
from google import genai
from dotenv import load_dotenv

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

def analyze_issue(issue):

    prompt = f"""
You are JanMitra AI.

Analyze the citizen issue below.

Citizen Issue:
{issue}

Return ONLY valid JSON.
Do NOT use markdown.
Do NOT use ```json.

Format:

{{
    "category":"",
    "urgency":"",
    "affected_population":"",
    "priority_score":0,
    "recommendation":""
}}
"""

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=prompt
    )

    text = response.text.strip()

    return json.loads(text)