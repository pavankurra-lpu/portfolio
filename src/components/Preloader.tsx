import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  const dismiss = () => {
    setVisible(false);
    setTimeout(onComplete, 250);
  };

  useEffect(() => {
    const seen = sessionStorage.getItem('kp_core_preloader');
    if (prefersReduced || seen) {
      setVisible(false);
      onComplete();
      return;
    }

    sessionStorage.setItem('kp_core_preloader', '1');
    const timer = setTimeout(dismiss, 850);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[100] bg-[var(--paper)] text-[var(--ink)] flex flex-col items-center justify-center px-6"
        >
          <div className="text-center space-y-4">
            <p className="font-display text-3xl sm:text-5xl font-semibold">Kurra Pavan</p>
            <div className="mx-auto flex w-40 h-2 overflow-hidden rounded-full">
              <span className="flex-1 bg-[#B9785A]" />
              <span className="flex-1 bg-[#56636B]" />
              <span className="flex-1 bg-[#D8C3A0]" />
              <span className="flex-1 bg-[#A8641E]" />
            </div>
            <button
              type="button"
              onClick={dismiss}
              className="text-xs text-[var(--stone)] hover:text-[var(--ink)] underline underline-offset-4"
            >
              Skip
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
