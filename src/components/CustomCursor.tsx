import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isProject, setIsProject] = useState(false);
  const [isButton, setIsButton] = useState(false);
  const [hidden, setHidden] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const dotX = useSpring(mouseX, { stiffness: 700, damping: 35 });
  const dotY = useSpring(mouseY, { stiffness: 700, damping: 35 });
  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28 });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      setHidden(Boolean(target?.closest('[data-hide-cursor="true"]')));
      setIsProject(Boolean(target?.closest('[data-cursor="view"]')));
      setIsButton(Boolean(target?.closest('a, button')));
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [prefersReduced, mouseX, mouseY]);

  if (!enabled || hidden) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 z-[90] pointer-events-none hidden lg:block">
      {/* Inner dot */}
      {!isProject && (
        <motion.div
          style={{ x: dotX, y: dotY }}
          className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#FFB224]"
        />
      )}

      {/* Outer ring / View pill */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: isProject ? 64 : isButton ? 44 : 28,
          height: isProject ? 64 : isButton ? 44 : 28,
          backgroundColor: isProject ? '#FFB224' : 'transparent',
          borderColor: isProject ? '#FFB224' : 'rgba(217, 222, 232, 0.45)',
        }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border flex items-center justify-center text-xs font-bold text-[#05070D]"
      >
        {isProject && <span>View</span>}
      </motion.div>
    </div>
  );
}
