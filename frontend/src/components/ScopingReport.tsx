import { ScopingReport } from "@/types";
import { motion } from "framer-motion";

interface ScopingReportProps {
    report: ScopingReport;
}

export default function ScopingReportView({ report }: ScopingReportProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8 bg-gray-900/50 backdrop-blur-md rounded-xl border border-gray-800 p-6"
        >
            <h3 className="text-xl font-semibold mb-4 text-blue-400">Analysis Breakdown</h3>

            <p className="text-gray-300 text-lg mb-6 leading-relaxed border-l-4 border-blue-500 pl-4 py-2 bg-blue-500/10">
                {report.what_is_wrong}
            </p>

            <div className="grid md:grid-cols-2 gap-8">
                <div>
                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
                        Technical Signals
                    </h4>
                    <ul className="space-y-2">
                        {report.technical_deep_dive.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-gray-300">
                                <span className="text-blue-500 mt-1">•</span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
                        Model Confidence
                    </h4>
                    <div className="space-y-4">
                        {Object.entries(report.model_contributions).map(([layer, score]) => (
                            <div key={layer}>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="capitalize">{layer.replace("_", " ")}</span>
                                    <span className="font-mono text-blue-400">{score}</span>
                                </div>
                                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: score }}
                                        transition={{ duration: 1, delay: 0.5 }}
                                        className="h-full bg-blue-600 rounded-full"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
