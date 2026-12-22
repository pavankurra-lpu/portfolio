import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

const LETTERS = 'Kurra Pavan'.split('');

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem('kp_preloader_seen');
    if (prefersReduced || alreadyShown) {
      setVisible(false);
      onComplete();
      return;
    }

    sessionStorage.setItem('kp_preloader_seen', '1');
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onComplete, 420);
    }, 950);

    return () => clearTimeout(timer);
  }, [prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#111113] text-[#F4F2ED] flex items-center justify-center p-6"
          aria-hidden="true"
        >
          <div className="font-display text-4xl sm:text-6xl md:text-7xl font-bold flex overflow-hidden">
            {LETTERS.map((char, idx) => (
              <motion.span
                key={`${char}-${idx}`}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.38,
                  delay: idx * 0.035,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={char === ' ' ? 'w-4 sm:w-6' : 'inline-block'}
              >
                {char}
              </motion.span>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
