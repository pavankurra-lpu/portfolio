import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

const NAME_CHARS = 'Kurra Pavan'.split('');

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [stage, setStage] = useState<'assemble' | 'split' | 'done'>('assemble');

  useEffect(() => {
    const seen = sessionStorage.getItem('kp_studio_preloader');
    if (prefersReduced || seen) {
      setStage('done');
      onComplete();
      return;
    }

    sessionStorage.setItem('kp_studio_preloader', '1');
    const splitTimer = setTimeout(() => setStage('split'), 700);
    const doneTimer = setTimeout(() => {
      setStage('done');
      onComplete();
    }, 1250);

    return () => {
      clearTimeout(splitTimer);
      clearTimeout(doneTimer);
    };
  }, [prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {stage !== 'done' && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[100] pointer-events-none overflow-hidden"
        >
          {/* Top split curtain */}
          <motion.div
            initial={{ y: '0%' }}
            animate={{ y: stage === 'split' ? '-100%' : '0%' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#0B0D17]"
          />

          {/* Bottom split curtain */}
          <motion.div
            initial={{ y: '0%' }}
            animate={{ y: stage === 'split' ? '100%' : '0%' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#0B0D17]"
          />

          {/* Assembling Name */}
          <motion.div
            animate={{ opacity: stage === 'split' ? 0 : 1 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 h-full flex items-center justify-center px-6"
          >
            <div className="font-display text-4xl sm:text-6xl font-extrabold text-[#F5F3EE] flex">
              {NAME_CHARS.map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={{ y: idx % 2 === 0 ? 28 : -28, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.36,
                    delay: idx * 0.03,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={char === ' ' ? 'w-3 sm:w-5' : 'inline-block'}
                >
                  {char}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
