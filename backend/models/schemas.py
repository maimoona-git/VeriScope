from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class UIState(BaseModel):
    status: str
    animation_trigger: str
    theme_hint: str

class Verdict(BaseModel):
    summary: str
    confidence: str
    threat_level: str

class ScopingReport(BaseModel):
    what_is_wrong: str
    technical_deep_dive: List[str]
    model_contributions: Dict[str, str]

class CoordinatedNetworkScope(BaseModel):
    is_attack_detected: bool
    repetition_factor: str
    velocity_description: str

class VeriScopeCore(BaseModel):
    verdict: Verdict
    scoping_report: ScopingReport
    coordinated_network_scope: CoordinatedNetworkScope

class ActionCenter(BaseModel):
    safety_tip: str
    fact_check_source: str

class AnalysisResponse(BaseModel):
    ui_state: UIState
    veriscope_core: VeriScopeCore
    action_center: ActionCenter
