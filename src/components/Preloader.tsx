import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const seen = sessionStorage.getItem('kp_chrome_preloader');
    if (prefersReduced || seen) {
      setVisible(false);
      onComplete();
      return;
    }

    sessionStorage.setItem('kp_chrome_preloader', '1');
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onComplete, 350);
    }, 800);

    return () => clearTimeout(timer);
  }, [prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#05070D] text-[#F3F5FA] flex items-center justify-center px-6"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="text-center space-y-3"
          >
            <p className="font-display text-3xl sm:text-5xl font-bold text-[#F3F5FA]">
              Kurra Pavan
            </p>
            <div className="mx-auto w-28 h-[2px] bg-[#101624] overflow-hidden rounded-full">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                style={{ originX: 0 }}
                className="h-full bg-[#FFB224]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
