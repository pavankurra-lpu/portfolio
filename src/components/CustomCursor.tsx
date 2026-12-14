import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string>('');
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const x = useSpring(mouseX, { stiffness: 450, damping: 32, mass: 0.4 });
  const y = useSpring(mouseY, { stiffness: 450, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactive = target?.closest('a, button');

      if (cursorZone) {
        setLabel(cursorZone.getAttribute('data-cursor') || '');
        setHovered(true);
      } else if (interactive) {
        setLabel('');
        setHovered(true);
      } else {
        setLabel('');
        setHovered(false);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [prefersReduced, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="fixed top-0 left-0 z-[90] pointer-events-none -translate-x-1/2 -translate-y-1/2 hidden lg:flex items-center justify-center"
    >
      <motion.div
        animate={{
          width: label ? 64 : hovered ? 32 : 14,
          height: label ? 64 : hovered ? 32 : 14,
          backgroundColor: label
            ? 'rgba(255, 77, 41, 0.95)'
            : hovered
              ? 'rgba(255, 77, 41, 0.18)'
              : 'rgba(12, 12, 14, 0.75)',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="rounded-full border border-[#FF4D29]/60 flex items-center justify-center text-[10px] font-mono font-semibold text-white tracking-wider shadow-sm"
      >
        {label && <span>{label}</span>}
      </motion.div>
    </motion.div>
  );
}
