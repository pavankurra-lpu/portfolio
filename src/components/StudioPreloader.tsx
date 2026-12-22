import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface StudioPreloaderProps {
  onComplete: () => void;
}

export function StudioPreloader({ onComplete }: StudioPreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const seen = sessionStorage.getItem('kp_cinematic_preloader');
    if (prefersReduced || seen) {
      setVisible(false);
      onComplete();
      return;
    }

    sessionStorage.setItem('kp_cinematic_preloader', '1');
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onComplete, 420);
    }, 850);

    return () => clearTimeout(timer);
  }, [prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#06070B] text-[#F4F3EF] flex flex-col items-center justify-center px-6"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center space-y-4"
          >
            <p className="font-display text-3xl sm:text-5xl font-bold">Kurra Pavan</p>
            <div className="mx-auto w-36 h-[2px] bg-white/10 overflow-hidden rounded-full">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                style={{ originX: 0 }}
                className="h-full bg-[#F2643D]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
