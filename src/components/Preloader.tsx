import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 850;
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          setTimeout(onComplete, 450);
        }, 120);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#0C0C0E] text-[#F4F2ED] flex flex-col justify-between p-6 sm:p-10"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono text-xs text-[#A19E96]">
            <span>// KP — PORTFOLIO</span>
            <span>2026 EDITION</span>
          </div>

          <div className="flex items-baseline justify-between gap-4">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight"
            >
              Kurra Pavan<span className="text-[#FF4D29]">.</span>
            </motion.div>
            <div className="font-mono text-3xl sm:text-5xl font-semibold tabular-nums text-[#F4F2ED]">
              {String(count).padStart(2, '0')}
            </div>
          </div>

          <div className="h-[1px] w-full bg-white/10 overflow-hidden">
            <motion.div
              className="h-full bg-[#FF4D29]"
              style={{ width: `${count}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
