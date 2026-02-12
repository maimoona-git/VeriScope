import os
import json
from fastapi import FastAPI, UploadFile, Form, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import google.generativeai as genai
from backend.models.schemas import AnalysisResponse
from backend.utils.prompt_templates import VERISCOPE_MASTER_PROMPT
from backend.models.submodels import analyze_text, analyze_image, analyze_url, analyze_video, get_network_data

# Initialize FastAPI
app = FastAPI(title="VeriScope Backend", version="1.0.0")

# CORS (Allow all for development)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure Gemini (Expects API Key in Environment or Client handling)
# For this demo, we'll try to get it from env, if not user needs to provide it.
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

@app.post("/analyze", response_model=AnalysisResponse)
async def analyze_content(
    text: str = Form(None),
    url: str = Form(None),
    file: UploadFile = File(None)
):
    """
    Analyzes content (text, URL, or file) using the hybrid submodels and Gemini Pro.
    """
    
    user_payload = ""
    submodel_scores = {}
    
    # 1. Processing Input & Submodel Scoring
    if text:
        user_payload = f"Text: {text}"
        submodel_scores["text_hybrid"] = analyze_text(text)
    elif url:
        user_payload = f"URL: {url}"
        submodel_scores["url_hybrid"] = analyze_url(url)
    elif file:
        content = await file.read()
        user_payload = f"File: {file.filename}"
        if file.content_type.startswith("image"):
            submodel_scores["vision_hybrid"] = analyze_image(content, filename=file.filename)
        elif file.content_type.startswith("video"):
            submodel_scores["video_hybrid"] = analyze_video(content, filename=file.filename)
        else:
             # Default fallback or error
             user_payload += " (Unknown Type)"

    network_data = get_network_data()

    # 2. Construct Prompt
    prompt = VERISCOPE_MASTER_PROMPT.format(
        user_payload=user_payload,
        submodel_scores=json.dumps(submodel_scores, indent=2),
        network_data=json.dumps(network_data, indent=2)
    )

    # 3. Call Gemini Pro (or Mock if no key)
    # 3. Call Gemini Pro (or Mock if no key)
    try:
        if GEMINI_API_KEY:
             model = genai.GenerativeModel('gemini-pro')
             response = model.generate_content(prompt)
             # Clean up JSON markdown if present
             response_text = response.text.replace("```json", "").replace("```", "").strip()
             result_json = json.loads(response_text)
        else:
             print("WARNING: No GEMINI_API_KEY found. Returning deterministic response based on submodels.")
             
             # Calculate aggregate score
             max_score = 0.0
             for key, res in submodel_scores.items():
                 # submodel_scores values are dicts, need to extract score
                 if "score" in res:
                     max_score = max(max_score, res["score"])
                 elif "domain_similarity" in res: # URL
                     max_score = max(max_score, res["domain_similarity"])
                 # Add other key checks if needed
            
             is_fake = max_score > 0.5
             
             result_json = {
                "ui_state": {
                    "status": "success",
                    "animation_trigger": "forensic_reveal",
                    "theme_hint": "danger" if is_fake else "safe"
                },
                "veriscope_core": {
                    "verdict": {
                        "summary": "Potential Misinformation Detected" if is_fake else "Content Verified as Authentic",
                        "confidence": f"{int(max_score * 100)}%",
                        "threat_level": "High" if is_fake else "Low"
                    },
                    "scoping_report": {
                        "what_is_wrong": "The content exhibits signs of manipulation consistent with known deepfake patterns." if is_fake else "No anomalies detected. Content appears consistent with its metadata.",
                        "technical_deep_dive": [f"Submodel {k} detected anomaly score: {v.get('score', v.get('domain_similarity'))}" for k, v in submodel_scores.items() if v.get('score', v.get('domain_similarity', 0)) > 0.5] if is_fake else ["All submodel scores are within normal ranges."],
                        "model_contributions": {k: f"{int(v.get('score', v.get('domain_similarity', 0)) * 100)}%" for k, v in submodel_scores.items()}
                    },
                    "coordinated_network_scope": {
                        "is_attack_detected": is_fake,
                        "repetition_factor": f"{network_data['matches']} matches" if is_fake else "0 matches",
                        "velocity_description": "Rapid spread detected." if is_fake and network_data['matches'] > 10 else "Normal verified distribution."
                    }
                },
                "action_center": {
                    "safety_tip": "Verify this content with a secondary trusted source." if is_fake else "This content is likely safe to share.",
                    "fact_check_source": "https://factcheck.org"
                }
            }

    except Exception as e:
        print(f"Error calling Gemini or parsing: {e}")
        raise HTTPException(status_code=500, detail=str(e))

    return result_json

@app.get("/")
def root():
    return {"message": "VeriScope Backend is Running"}
