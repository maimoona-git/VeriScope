"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, AlertTriangle, XCircle, Info } from "lucide-react";
import { useEffect } from "react";

export type ToastType = "success" | "error" | "warning" | "info";

interface ToastProps {
    message: string;
    type?: ToastType;
    isVisible: boolean;
    onClose: () => void;
}

export default function Toast({ message, type = "info", isVisible, onClose }: ToastProps) {
    useEffect(() => {
        if (isVisible) {
            const timer = setTimeout(() => {
                onClose();
            }, 3000); // Auto-dismiss after 3 seconds
            return () => clearTimeout(timer);
        }
    }, [isVisible, onClose]);

    const getIcon = () => {
        switch (type) {
            case "success": return <CheckCircle className="w-5 h-5 text-green-400" />;
            case "error": return <XCircle className="w-5 h-5 text-red-400" />;
            case "warning": return <AlertTriangle className="w-5 h-5 text-yellow-400" />;
            case "info": return <Info className="w-5 h-5 text-blue-400" />;
        }
    };

    const getColors = () => {
        switch (type) {
            case "success": return "bg-green-950/80 border-green-500/30 text-green-100";
            case "error": return "bg-red-950/80 border-red-500/30 text-red-100";
            case "warning": return "bg-yellow-950/80 border-yellow-500/30 text-yellow-100";
            case "info": return "bg-blue-950/80 border-blue-500/30 text-blue-100";
        }
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.95 }}
                    className={`fixed bottom-8 right-8 z-50 flex items-center gap-3 px-4 py-3 rounded-lg border backdrop-blur-md shadow-xl ${getColors()}`}
                >
                    {getIcon()}
                    <span className="text-sm font-medium">{message}</span>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
