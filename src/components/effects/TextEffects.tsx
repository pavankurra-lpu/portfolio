import { ReactNode, useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

export function SplitText({
  text,
  className = '',
  as = 'h1',
}: {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}) {
  const words = text.split(' ');
  const Tag = motion[as];

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden mr-[0.25em] align-bottom"
        >
          <motion.span
            className="inline-block"
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{
              duration: 0.52,
              delay: idx * 0.04,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function WordRotate({
  words,
  className = '',
}: {
  words: string[];
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2200);
    return () => clearInterval(id);
  }, [words.length, prefersReduced]);

  return (
    <span className={cn('inline-flex overflow-hidden align-bottom', className)}>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block text-[#FFB224]"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function TextGenerateEffect({
  words,
  className = '',
}: {
  words: string;
  className?: string;
}) {
  const parts = words.split(' ');
  return (
    <p className={className}>
      {parts.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0.06, filter: 'blur(10px)', y: 18 }}
          whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.35, delay: idx * 0.06 }}
          className="inline-block mr-[0.26em]"
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}

export function BlurText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  return (
    <motion.h1
      initial={{ opacity: 0, filter: 'blur(18px)', y: 40 }}
      animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {text}
    </motion.h1>
  );
}

export function BlurFade({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(14px)', y: 56 }}
      whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function DecryptedText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

  const trigger = () => {
    if (prefersReduced) return;
    let iter = 0;
    const interval = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ') return ' ';
            if (idx < iter) return text[idx];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );
      iter += 0.65;
      if (iter >= text.length) {
        clearInterval(interval);
        setDisplay(text);
      }
    }, 24);
  };

  return (
    <span onMouseEnter={trigger} className={className}>
      {display}
    </span>
  );
}

export function ShimmerButton({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'relative overflow-hidden inline-flex items-center justify-center rounded-full bg-[#FFB224] hover:bg-[#F3F5FA] text-[#05070D] font-semibold transition-colors',
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full animate-[shimmer_2.8s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent"
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </span>
  );
}

export function MovingBorderButton({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'relative inline-flex rounded-full p-[1.5px] overflow-hidden bg-[#101624]',
        className
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-[-100%] animate-[spin_5s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#101624_0%,#8FD3FF_50%,#101624_100%)] opacity-80"
      />
      <span className="relative z-10 inline-flex items-center gap-2 rounded-full bg-[#05070D] px-6 min-h-[46px] text-sm font-medium text-[#F3F5FA] hover:text-[#8FD3FF] transition-colors">
        {children}
      </span>
    </span>
  );
}
