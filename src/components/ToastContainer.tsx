import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useStore();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 right-5 z-[100] flex max-w-sm flex-col gap-2.5 sm:bottom-6 sm:right-6"
    >
      <AnimatePresence>
        {toasts.map((toast) => {
          const icon =
            toast.type === 'success' ? (
              <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#254D3D]" />
            ) : toast.type === 'warning' ? (
              <AlertCircle className="h-4.5 w-4.5 shrink-0 text-[#F07862]" />
            ) : (
              <Info className="h-4.5 w-4.5 shrink-0 text-[#24211F]" />
            );

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 24, scale: 0.95 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto flex items-start gap-3 rounded-xl border border-[#24211F]/10 bg-white px-4 py-3.5 shadow-[0_14px_34px_-12px_rgba(36,33,31,0.22)]"
            >
              <div className="mt-0.5">{icon}</div>
              <div className="min-w-0 flex-1 pr-2">
                <p className="font-sans text-sm font-semibold text-[#24211F]">{toast.title}</p>
                {toast.description && (
                  <p className="mt-0.5 truncate font-sans text-xs text-[#24211F]/65">
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                onClick={() => dismissToast(toast.id)}
                className="rounded-md p-0.5 text-[#24211F]/40 transition-colors hover:bg-[#FAF7F0] hover:text-[#24211F]"
                aria-label="Dismiss notification"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
