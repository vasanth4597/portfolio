import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export default function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState('');
  const [tone, setTone] = useState<'dark' | 'light'>('dark');
  const [active, setActive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 32, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 32, mass: 0.45 });

  useEffect(() => {
    if (prefersReduced) return;
    const mq = window.matchMedia('(pointer: fine) and (hover: hover)');
    const update = () => {
      const ok = mq.matches;
      setEnabled(ok);
      document.body.classList.toggle('has-custom-cursor', ok);
    };
    update();
    mq.addEventListener('change', update);
    return () => {
      mq.removeEventListener('change', update);
      document.body.classList.remove('has-custom-cursor');
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorEl = target.closest<HTMLElement>('[data-cursor]');
      const interactiveEl = target.closest<HTMLElement>('a, button, [role="button"]');
      const sectionEl = target.closest<HTMLElement>('[data-surface]');

      if (sectionEl?.dataset.surface === 'light') {
        setTone('light');
      } else {
        setTone('dark');
      }

      if (cursorEl?.dataset.cursor) {
        setLabel(cursorEl.dataset.cursor);
        setActive(true);
      } else if (interactiveEl) {
        setLabel('');
        setActive(true);
      } else {
        setLabel('');
        setActive(false);
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, visible, mouseX, mouseY]);

  if (!enabled || prefersReduced) return null;

  const isExpanded = Boolean(label);
  const ringBorder = tone === 'light' ? 'rgba(23, 35, 31, 0.55)' : 'rgba(214, 198, 165, 0.65)';
  const ringBg = isExpanded
    ? tone === 'light'
      ? 'rgba(23, 35, 31, 0.92)'
      : 'rgba(214, 198, 165, 0.94)'
    : active
      ? tone === 'light'
        ? 'rgba(23, 35, 31, 0.08)'
        : 'rgba(214, 198, 165, 0.1)'
      : 'transparent';
  const dotColor = tone === 'light' ? '#17231F' : '#D6C6A5';
  const labelColor = tone === 'light' ? '#F0EEE7' : '#17231F';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] hidden md:block no-print"
    >
      {/* Center pinpoint dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          backgroundColor: dotColor,
        }}
        animate={{
          opacity: visible && !isExpanded ? 1 : 0,
          scale: active ? 0.5 : 1,
        }}
        transition={{ duration: 0.16 }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full"
      />

      {/* Architectural spring ring / contextual label pill */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          borderColor: ringBorder,
          backgroundColor: ringBg,
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: isExpanded ? 74 : active ? 44 : 28,
          height: isExpanded ? 74 : active ? 44 : 28,
        }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border backdrop-blur-[1px]"
      >
        {isExpanded && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ color: labelColor }}
            className="font-mono text-[9px] font-medium uppercase tracking-[0.18em]"
          >
            {label}
          </motion.span>
        )}
      </motion.div>
    </div>
  );
}
