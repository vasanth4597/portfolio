import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ARCHITECTURAL_EASE } from '../../utils/motion';

interface EditorialLabelProps {
  index?: string;
  children: ReactNode;
  tone?: 'dark' | 'teal' | 'light';
  className?: string;
}

export function EditorialLabel({
  index,
  children,
  tone = 'dark',
  className = '',
}: EditorialLabelProps) {
  const textColor =
    tone === 'dark'
      ? 'text-stone-grey'
      : tone === 'teal'
        ? 'text-stone-warm/90'
        : 'text-mutedText';
  const indexColor =
    tone === 'dark'
      ? 'text-champagne'
      : tone === 'teal'
        ? 'text-ivory'
        : 'text-forest-muted';
  const lineBg =
    tone === 'dark'
      ? 'bg-champagne/40'
      : tone === 'teal'
        ? 'bg-stone-warm/50'
        : 'bg-forest-muted/35';

  return (
    <div
      className={`inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] ${textColor} ${className}`}
    >
      {index && <span className={`font-medium ${indexColor}`}>{index}</span>}
      <span className={`h-px w-8 ${lineBg}`} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

interface MaskedRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'h1' | 'h2' | 'h3' | 'p';
}

const REVEAL_VARIANTS = {
  hidden: { y: '100%', opacity: 0 },
  visible: (delay: number) => ({
    y: '0%',
    opacity: 1,
    transition: { duration: 0.8, delay, ease: ARCHITECTURAL_EASE },
  }),
};

export function MaskedReveal({
  children,
  delay = 0,
  className = '',
  as = 'div',
}: MaskedRevealProps) {
  const MotionTag = motion[as];

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0 }}
      className={`overflow-hidden ${className}`}
    >
      <MotionTag custom={delay} variants={REVEAL_VARIANTS}>
        {children}
      </MotionTag>
    </motion.div>
  );
}
