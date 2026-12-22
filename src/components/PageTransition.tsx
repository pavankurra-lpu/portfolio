import { ReactNode, useEffect } from 'react';
import { motion } from 'framer-motion';

interface PageTransitionProps {
  title: string;
  description: string;
  curtainColor?: string;
  children: ReactNode;
}

export function PageTransition({
  title,
  description,
  curtainColor = '#111113',
  children,
}: PageTransitionProps) {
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
      {/* Solid color curtain */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
        style={{ originY: 0, backgroundColor: curtainColor }}
        className="fixed inset-0 z-40 pointer-events-none"
      />
      <motion.div
        initial={{ opacity: 0.99 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
      >
        {children}
      </motion.div>
    </div>
  );
}
