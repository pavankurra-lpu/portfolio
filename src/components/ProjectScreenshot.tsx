import { motion } from 'framer-motion';

interface ProjectScreenshotProps {
  src: string;
  alt: string;
  layoutId?: string;
  className?: string;
  priority?: boolean;
}

export function ProjectScreenshot({
  src,
  alt,
  layoutId,
  className = '',
  priority = false,
}: ProjectScreenshotProps) {
  return (
    <motion.div
      layoutId={layoutId}
      className={`overflow-hidden rounded-2xl bg-[#161922] border border-white/8 ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
    </motion.div>
  );
}
