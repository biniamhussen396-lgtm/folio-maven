import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

export const SectionHeading = ({ children, subtitle, className }: { children: React.ReactNode, subtitle?: string, className?: string }) => (
  <div className={cn("mb-12 md:mb-20", className)}>
    {subtitle && (
      <motion.span 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-xs uppercase tracking-[0.3em] text-neutral-500 mb-4 block"
      >
        {subtitle}
      </motion.span>
    )}
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-4xl md:text-6xl font-light tracking-tight"
    >
      {children}
    </motion.h2>
  </div>
);