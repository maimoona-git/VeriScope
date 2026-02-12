export interface UIState {
  status: string;
  animation_trigger: string;
  theme_hint: "danger" | "warning" | "safe";
}

export interface Verdict {
  summary: string;
  confidence: string;
  threat_level: "Critical" | "High" | "Medium" | "Low";
}

export interface ScopingReport {
  what_is_wrong: string;
  technical_deep_dive: string[];
  model_contributions: {
    text_layer: string;
    vision_layer: string;
    structural_layer: string;
  };
}

export interface CoordinatedNetworkScope {
  is_attack_detected: boolean;
  repetition_factor: string;
  velocity_description: string;
}

export interface VeriScopeCore {
  verdict: Verdict;
  scoping_report: ScopingReport;
  coordinated_network_scope: CoordinatedNetworkScope;
}

export interface ActionCenter {
  safety_tip: string;
  fact_check_source: string;
}

export interface AnalysisResponse {
  ui_state: UIState;
  veriscope_core: VeriScopeCore;
  action_center: ActionCenter;
}
