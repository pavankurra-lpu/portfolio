import { ReactNode, useEffect } from 'react';
import { motion } from 'framer-motion';

interface LiquidWipeProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function LiquidWipe({ title, description, children }: LiquidWipeProps) {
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
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
        style={{ originY: 0 }}
        className="fixed inset-0 z-40 bg-[#101624] pointer-events-none"
      />
      <motion.div
        initial={{ opacity: 0.99 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
    </div>
  );
}
