"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useToastStore } from "@/store/toast";
import { CheckCircle, AlertCircle, Info, X } from "lucide-react";

const ICONS = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
};

const COLORS = {
  success: "bg-brand-charcoal border-brand-forest/30 text-white",
  error: "bg-red-900/90 border-red-500/30 text-white",
  info: "bg-brand-taupe/90 border-brand-gold/30 text-white",
};

export function ToastContainer() {
  const { toasts, removeToast } = useToastStore();

  return (
    <div className="fixed bottom-8 right-6 z-[300] flex flex-col gap-3 pointer-events-none">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const Icon = ICONS[toast.type];
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, x: 60, scale: 0.85 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.85 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className={`pointer-events-auto flex items-center gap-3 px-5 py-4 rounded-2xl border shadow-2xl backdrop-blur-md max-w-sm ${COLORS[toast.type]}`}
            >
              <Icon className="w-4 h-4 shrink-0 opacity-80" />
              <span className="text-[11px] uppercase tracking-[0.18em] font-bold flex-1">{toast.message}</span>
              <button
                onClick={() => removeToast(toast.id)}
                className="opacity-50 hover:opacity-100 transition-opacity"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
