import { motion } from "framer-motion";
import { Verdict } from "@/types";
import { ShieldAlert, ShieldCheck, ShieldQuestion } from "lucide-react";
import clsx from "clsx";

interface VerdictCardProps {
    verdict: Verdict;
    theme: "danger" | "warning" | "safe";
}

export default function VerdictCard({ verdict, theme }: VerdictCardProps) {
    const getIcon = () => {
        switch (theme) {
            case "danger":
                return <ShieldAlert className="w-12 h-12 text-red-500" />;
            case "safe":
                return <ShieldCheck className="w-12 h-12 text-green-500" />;
            default:
                return <ShieldQuestion className="w-12 h-12 text-yellow-500" />;
        }
    };

    const getBorderColor = () => {
        switch (theme) {
            case "danger":
                return "border-red-500 bg-red-950/20";
            case "safe":
                return "border-green-500 bg-green-950/20";
            default:
                return "border-yellow-500 bg-yellow-950/20";
        }
    };

    return (
        <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={clsx(
                "p-6 rounded-xl border border-l-4 shadow-lg backdrop-blur-md",
                getBorderColor()
            )}
        >
            <div className="flex items-center gap-4">
                {getIcon()}
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">{verdict.summary}</h2>
                    <div className="flex gap-4 mt-2 text-sm font-mono opacity-80">
                        <span>Confidence: {verdict.confidence}</span>
                        <span>Threat: {verdict.threat_level}</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
