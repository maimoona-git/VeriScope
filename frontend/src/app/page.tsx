"use client";

import { useState } from "react";
import axios from "axios";
import { AnalysisResponse } from "@/types";
import AnalyzeInput from "@/components/AnalyzeInput";
import VerdictCard from "@/components/VerdictCard";
import ScopingReportView from "@/components/ScopingReport";
import Toast, { ToastType } from "@/components/Toast";
import { ShieldCheck } from "lucide-react";

export default function Home() {
    const [result, setResult] = useState<AnalysisResponse | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [toastState, setToastState] = useState<{ message: string; type: ToastType; isVisible: boolean }>({
        message: "",
        type: "info",
        isVisible: false,
    });

    const showToast = (message: string, type: ToastType) => {
        setToastState({ message, type, isVisible: true });
    };

    const closeToast = () => {
        setToastState((prev) => ({ ...prev, isVisible: false }));
    };

    const handleAnalyze = async (formData: FormData) => {
        setIsLoading(true);
        setResult(null);

        try {
            const response = await axios.post("http://localhost:8000/analyze", formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            setResult(response.data);

            // Determine toast message based on verdict
            const verdictSummary = response.data.veriscope_core?.verdict?.summary;
            const isDanger = response.data.ui_state?.theme_hint === "danger";

            showToast(
                verdictSummary || "Analysis Complete",
                isDanger ? "warning" : "success"
            );

        } catch (err: any) {
            console.error(err);
            const errorMsg = err.response?.data?.detail || "Failed to analyze content. Is the backend running?";
            showToast(errorMsg, "error");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-black text-white selection:bg-blue-500/30">
            {/* Background Gradients */}
            <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black pointer-events-none" />

            {/* Toast Notification */}
            <Toast
                message={toastState.message}
                type={toastState.type}
                isVisible={toastState.isVisible}
                onClose={closeToast}
            />

            <div className="relative max-w-5xl mx-auto px-6 py-12">
                {/* Header */}
                <header className="mb-16 text-center space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full text-xs font-mono mb-4">
                        <ShieldCheck className="w-3 h-3" />
                        <span>DIGITAL TRUTH SAFEGUARD</span>
                    </div>
                    <h1 className="text-5xl font-bold tracking-tighter bg-gradient-to-br from-white via-gray-300 to-gray-600 bg-clip-text text-transparent">
                        VeriScope
                    </h1>
                    <p className="text-gray-400 max-w-lg mx-auto text-lg">
                        Multimodal Misinformation Intelligence Platform. Detect deepfakes and fake news with forensic precision.
                    </p>
                </header>

                {/* Input Section */}
                <div className="mb-12">
                    <AnalyzeInput onAnalyze={handleAnalyze} isLoading={isLoading} />
                </div>

                {/* Results Section */}
                {result && (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
                        <VerdictCard
                            verdict={result.veriscope_core.verdict}
                            theme={result.ui_state.theme_hint}
                        />

                        <ScopingReportView report={result.veriscope_core.scoping_report} />

                        <div className="grid md:grid-cols-2 gap-6 mt-8">
                            {/* Action Center - Safety Tip */}
                            <div className="p-6 rounded-xl border border-blue-900/30 bg-blue-950/10">
                                <h4 className="text-blue-400 font-bold mb-2">Safety Recommendation</h4>
                                <p className="text-gray-300 text-sm">{result.action_center.safety_tip}</p>
                            </div>

                            {/* Network Scope - Brief */}
                            <div className="p-6 rounded-xl border border-purple-900/30 bg-purple-950/10">
                                <h4 className="text-purple-400 font-bold mb-2">Network Scope</h4>
                                <p className="text-gray-300 text-sm">
                                    Attack Detected: <span className={result.veriscope_core.coordinated_network_scope.is_attack_detected ? "text-red-400" : "text-green-400"}>
                                        {result.veriscope_core.coordinated_network_scope.is_attack_detected ? "YES" : "NO"}
                                    </span>
                                </p>
                                <p className="text-gray-400 text-xs mt-1">
                                    {result.veriscope_core.coordinated_network_scope.velocity_description}
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}
