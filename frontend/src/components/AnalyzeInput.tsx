import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, Link as LinkIcon, Type } from "lucide-react";
import { motion } from "framer-motion";
import clsx from "clsx";

interface AnalyzeInputProps {
    onAnalyze: (data: FormData) => void;
    isLoading: boolean;
}

export default function AnalyzeInput({ onAnalyze, isLoading }: AnalyzeInputProps) {
    const [activeTab, setActiveTab] = useState<"text" | "url" | "file">("text");
    const [text, setText] = useState("");
    const [url, setUrl] = useState("");
    const [file, setFile] = useState<File | null>(null);

    const onDrop = (acceptedFiles: File[]) => {
        setFile(acceptedFiles[0]);
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            "image/*": [],
            "video/*": [],
        },
        maxFiles: 1,
    });

    const handleSubmit = () => {
        const formData = new FormData();
        if (activeTab === "text" && text) formData.append("text", text);
        if (activeTab === "url" && url) formData.append("url", url);
        if (activeTab === "file" && file) formData.append("file", file);
        onAnalyze(formData);
    };

    return (
        <div className="w-full max-w-2xl mx-auto bg-gray-900/50 p-6 rounded-2xl border border-gray-800 backdrop-blur-sm">
            <div className="flex gap-2 mb-6 p-1 bg-gray-800/50 rounded-lg">
                {["text", "url", "file"].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab as any)}
                        className={clsx(
                            "flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all capitalize flex items-center justify-center gap-2",
                            activeTab === tab
                                ? "bg-blue-600 text-white shadow-lg"
                                : "text-gray-400 hover:text-white hover:bg-gray-700/50"
                        )}
                    >
                        {tab === "text" && <Type className="w-4 h-4" />}
                        {tab === "url" && <LinkIcon className="w-4 h-4" />}
                        {tab === "file" && <Upload className="w-4 h-4" />}
                        {tab}
                    </button>
                ))}
            </div>

            <div className="min-h-[150px] flex flex-col justify-center">
                {activeTab === "text" && (
                    <textarea
                        className="w-full h-32 bg-gray-950 border border-gray-700 rounded-lg p-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Paste text to analyze..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />
                )}

                {activeTab === "url" && (
                    <input
                        type="url"
                        className="w-full bg-gray-950 border border-gray-700 rounded-lg p-3 text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="https://example.com/article"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                    />
                )}

                {activeTab === "file" && (
                    <div
                        {...getRootProps()}
                        className={clsx(
                            "border-2 border-dashed rounded-lg h-32 flex flex-col items-center justify-center text-gray-400 cursor-pointer transition-colors",
                            isDragActive
                                ? "border-blue-500 bg-blue-500/10 text-blue-200"
                                : "border-gray-700 hover:border-gray-500 hover:bg-gray-800/50"
                        )}
                    >
                        <input {...getInputProps()} />
                        {file ? (
                            <p className="text-blue-400 font-medium">{file.name}</p>
                        ) : (
                            <>
                                <Upload className="w-8 h-8 mb-2 opacity-50" />
                                <p>Drag & drop or click to upload</p>
                            </>
                        )}
                    </div>
                )}
            </div>

            <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSubmit}
                disabled={isLoading || (!text && !url && !file)}
                className="w-full mt-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg font-bold text-white shadow-lg shadow-blue-900/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {isLoading ? "Running Forensic Analysis..." : "Analyze Content"}
            </motion.button>
        </div>
    );
}
