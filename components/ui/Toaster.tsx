"use client";

import { useEffect, useState } from "react";
import { X, CheckCircle, AlertCircle, Info } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastType = "success" | "error" | "info";

interface Toast {
    id: string;
    message: string;
    type: ToastType;
}

let toastCallback: ((toast: Toast) => void) | null = null;

export function toast(message: string, type: ToastType = "info") {
    if (toastCallback) {
        toastCallback({
            id: Math.random().toString(36).slice(2),
            message,
            type,
        });
    }
}

export function Toaster() {
    const [toasts, setToasts] = useState<Toast[]>([]);

    useEffect(() => {
        toastCallback = (toast) => {
            setToasts((prev) => [...prev, toast]);
            setTimeout(() => {
                setToasts((prev) => prev.filter((t) => t.id !== toast.id));
            }, 4000);
        };
        return () => {
            toastCallback = null;
        };
    }, []);

    if (toasts.length === 0) return null;

    return (
        <div
            aria-live="polite"
            className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm w-full"
        >
            {toasts.map((t) => (
                <div
                    key={t.id}
                    className={cn(
                        "flex items-start gap-3 rounded-xl p-4 shadow-lg border text-sm animate-slide-up",
                        t.type === "success" &&
                        "bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200",
                        t.type === "error" &&
                        "bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200",
                        t.type === "info" &&
                        "bg-blue-50 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200"
                    )}
                >
                    {t.type === "success" && <CheckCircle className="h-5 w-5 shrink-0 mt-0.5" />}
                    {t.type === "error" && <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />}
                    {t.type === "info" && <Info className="h-5 w-5 shrink-0 mt-0.5" />}
                    <p className="flex-1">{t.message}</p>
                    <button
                        onClick={() => setToasts((prev) => prev.filter((item) => item.id !== t.id))}
                        className="shrink-0 opacity-70 hover:opacity-100"
                        aria-label="Close notification"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>
            ))}
        </div>
    );
}
