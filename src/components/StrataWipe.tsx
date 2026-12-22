import { ReactNode, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface StrataWipeProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function StrataWipe({ title, description, children }: StrataWipeProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [title, description]);

  return (
    <div className="relative">
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 1 }}
          animate={{ scaleX: 0 }}
          exit={{ scaleX: 1 }}
          transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          style={{ originX: 1, backgroundColor: '#B9785A' }}
          className="fixed inset-0 z-50 pointer-events-none"
        />
      )}
      <motion.div
        initial={{ opacity: prefersReduced ? 1 : 0.96 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: prefersReduced ? 1 : 0 }}
        transition={{ duration: 0.25 }}
      >
        {children}
      </motion.div>
    </div>
  );
}
