import random

def analyze_text(text: str) -> dict:
    """Deterministic analysis for Text"""
    # Keywords that trigger "fake" detection
    fake_keywords = ["fake", "scam", "click here", "free money", "urgent", "winner"]
    
    score = 0.0
    triggers = []
    
    lower_text = text.lower()
    for keyword in fake_keywords:
        if keyword in lower_text:
            score += 0.2
            triggers.append(keyword)
            
    # Cap score at 0.99
    score = min(score, 0.99)
    # If no keywords, return a low score (real)
    if score == 0:
        score = 0.05
        
    return {
        "submodel": "text_hybrid",
        "label": "fake" if score > 0.5 else "real",
        "score": round(score, 2),
        "triggers": triggers if score > 0.5 else ["verified_source"]
    }

def analyze_image(image_bytes: bytes, filename: str = "image.jpg") -> dict:
    """Deterministic analysis for Image based on filename"""
    # Filenames that trigger "fake" detection
    fake_keywords = ["fake", "manipulated", "edited", "shop", "doctored"]
    
    score = 0.0
    manipulated_regions = []
    
    lower_filename = filename.lower()
    for keyword in fake_keywords:
        if keyword in lower_filename:
            score += 0.3 # Stronger signal
            
    score = min(score, 0.95)
    if score == 0:
        score = 0.1
        
    if score > 0.5:
        manipulated_regions = ["metadata_inconsistency", "ela_anomaly"]

    return {
        "submodel": "vision_hybrid",
        "manipulated_regions": manipulated_regions,
        "score": round(score, 2)
    }

def analyze_url(url: str) -> dict:
    """Deterministic analysis for URL"""
    malicious_domains = ["malicious", "phishing", "fake-news", "suspicious"]
    
    score = 0.0
    
    lower_url = url.lower()
    for domain in malicious_domains:
        if domain in lower_url:
            score += 0.4
            
    score = min(score, 0.98)
    if score == 0:
        score = 0.05 # Trusted
        
    return {
        "submodel": "url_hybrid",
        "entropy": round(random.uniform(3.0, 5.0), 1), # Keep some randomness for "entropy" visual
        "domain_similarity": round(score, 2)
    }

def analyze_video(video_bytes: bytes, filename: str = "video.mp4") -> dict:
    """Deterministic analysis for Video based on filename"""
    fake_keywords = ["deepfake", "manipulated", "ai_generated", "fake"]
    
    score = 0.0
    frame_anomalies = 0.0
    
    lower_filename = filename.lower()
    for keyword in fake_keywords:
        if keyword in lower_filename:
            score += 0.35
            
    score = min(score, 0.95)
    
    if score > 0.5:
        frame_anomalies = score
    else:
        score = 0.12 # Real
        
    return {
        "submodel": "video_hybrid",
        "frame_anomalies": round(frame_anomalies, 2),
        "audio_sync_error": round(score * 0.5, 2)
    }

def get_network_data() -> dict:
    """Mock network data"""
    return {
        "matches": random.randint(0, 100),
        "time_window": "24 hours",
        "platforms": ["twitter", "facebook"]
    }
