import { motion } from 'framer-motion';

interface SplitTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}

export function SplitText({ text, className = '', as = 'h1' }: SplitTextProps) {
  const words = text.split(' ');
  const Tag = motion[as];

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden mr-[0.26em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '100%' }}
            animate={{ y: '0%' }}
            transition={{
              duration: 0.55,
              delay: idx * 0.045,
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
