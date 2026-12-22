import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const seen = sessionStorage.getItem('kp_agency_preloader');
    if (prefersReduced || seen) {
      setVisible(false);
      onComplete();
      return;
    }

    sessionStorage.setItem('kp_agency_preloader', '1');
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onComplete, 400);
    }, 850);

    return () => clearTimeout(timer);
  }, [prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#07080A] text-[#F4F5F7] flex items-center justify-center"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center space-y-2"
          >
            <p className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
              Kurra Pavan
            </p>
            <div className="mx-auto h-0.5 w-16 bg-[#F2643D]" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
