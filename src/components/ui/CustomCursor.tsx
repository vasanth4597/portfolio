import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

interface KnifeTheme {
  glow: string;
  glowSoft: string;
  edge: string;
  bladeLight: string;
  bladeDark: string;
  guard: string;
  handle: string;
  labelBg: string;
  labelText: string;
  isLightSurface: boolean;
}

const KNIFE_THEMES: Record<string, KnifeTheme> = {
  hero: {
    glow: '#5EA3A3',
    glowSoft: 'rgba(94, 163, 163, 0.55)',
    edge: '#D9F1EF',
    bladeLight: '#F4FBFA',
    bladeDark: '#5EA3A3',
    guard: '#5EA3A3',
    handle: '#0F1F2B',
    labelBg: '#5EA3A3',
    labelText: '#0F1F2B',
    isLightSurface: false,
  },
  about: {
    glow: '#8B4F39',
    glowSoft: 'rgba(139, 79, 57, 0.48)',
    edge: '#8B4F39',
    bladeLight: '#F6F1EA',
    bladeDark: '#B57B63',
    guard: '#8B4F39',
    handle: '#241E1A',
    labelBg: '#241E1A',
    labelText: '#F6F1EA',
    isLightSurface: true,
  },
  expertise: {
    glow: '#C8A97E',
    glowSoft: 'rgba(200, 169, 126, 0.55)',
    edge: '#F3F0E8',
    bladeLight: '#F3F0E8',
    bladeDark: '#B89566',
    guard: '#C8A97E',
    handle: '#141E1A',
    labelBg: '#C8A97E',
    labelText: '#141E1A',
    isLightSurface: false,
  },
  projects: {
    glow: '#D6C6A5',
    glowSoft: 'rgba(214, 198, 165, 0.58)',
    edge: '#F2F0EC',
    bladeLight: '#FFFFFF',
    bladeDark: '#C2B18C',
    guard: '#D6C6A5',
    handle: '#111419',
    labelBg: '#D6C6A5',
    labelText: '#111419',
    isLightSurface: false,
  },
  projectsLight: {
    glow: '#1B1D21',
    glowSoft: 'rgba(27, 29, 33, 0.32)',
    edge: '#1B1D21',
    bladeLight: '#ECE8DF',
    bladeDark: '#7C7A74',
    guard: '#1B1D21',
    handle: '#111419',
    labelBg: '#1B1D21',
    labelText: '#ECE8DF',
    isLightSurface: true,
  },
  experience: {
    glow: '#5D2A3A',
    glowSoft: 'rgba(93, 42, 58, 0.45)',
    edge: '#5D2A3A',
    bladeLight: '#F4F0F1',
    bladeDark: '#9A6374',
    guard: '#5D2A3A',
    handle: '#1F181B',
    labelBg: '#5D2A3A',
    labelText: '#F4F0F1',
    isLightSurface: true,
  },
  credentials: {
    glow: '#1F4D5A',
    glowSoft: 'rgba(31, 77, 90, 0.42)',
    edge: '#1F4D5A',
    bladeLight: '#F4FBFA',
    bladeDark: '#5EA3A3',
    guard: '#1F4D5A',
    handle: '#0F1F2B',
    labelBg: '#0F1F2B',
    labelText: '#F4FBFA',
    isLightSurface: true,
  },
  contact: {
    glow: '#5EA3A3',
    glowSoft: 'rgba(94, 163, 163, 0.62)',
    edge: '#D9F1EF',
    bladeLight: '#F4FBFA',
    bladeDark: '#5EA3A3',
    guard: '#D9F1EF',
    handle: '#0F1F2B',
    labelBg: '#5EA3A3',
    labelText: '#0F1F2B',
    isLightSurface: false,
  },
};

export default function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState('');
  const [themeKey, setThemeKey] = useState<string>('hero');
  const [active, setActive] = useState(false);
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Subtle trailing luminous aura following the blade tip
  const auraX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.55 });
  const auraY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.55 });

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
      const surfaceEl = target.closest<HTMLElement>('[data-surface]');
      const sectionEl = target.closest<HTMLElement>('section[id]');

      if (sectionEl?.id === 'projects' && surfaceEl?.dataset.surface === 'light') {
        setThemeKey('projectsLight');
      } else if (sectionEl?.id && KNIFE_THEMES[sectionEl.id]) {
        setThemeKey(sectionEl.id);
      } else {
        setThemeKey('hero');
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

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown, { passive: true });
    window.addEventListener('mouseup', handleUp, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, visible, mouseX, mouseY]);

  if (!enabled || prefersReduced) return null;

  const theme = KNIFE_THEMES[themeKey] ?? KNIFE_THEMES.hero;
  const glowFilter = theme.isLightSurface
    ? active || pressed
      ? `drop-shadow(0 0 6px ${theme.glowSoft}) drop-shadow(0 2px 6px rgba(0,0,0,0.22))`
      : `drop-shadow(0 0 3px ${theme.glowSoft}) drop-shadow(0 1px 4px rgba(0,0,0,0.18))`
    : active || pressed
      ? `drop-shadow(0 0 8px ${theme.glow}) drop-shadow(0 0 18px ${theme.glowSoft})`
      : `drop-shadow(0 0 5px ${theme.glow}) drop-shadow(0 0 12px ${theme.glowSoft})`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] hidden md:block no-print"
    >
      {/* Trailing soft luminous aura aligned behind the blade tip */}
      <motion.div
        style={{
          x: auraX,
          y: auraY,
          translateX: '-50%',
          translateY: '-50%',
          background: `radial-gradient(circle, ${theme.glowSoft} 0%, transparent 72%)`,
        }}
        animate={{
          opacity: visible ? (active ? 0.9 : theme.isLightSurface ? 0.38 : 0.6) : 0,
          width: pressed ? 26 : active ? 46 : 32,
          height: pressed ? 26 : active ? 46 : 32,
        }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 rounded-full"
      />

      {/* Precision Glowing Architectural Knife Cursor (tip anchored at exact 0,0 pointer coords) */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          originX: '3px',
          originY: '3px',
          filter: glowFilter,
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.88 : active ? 1.12 : 1,
          rotate: pressed ? -10 : active ? -3 : 0,
        }}
        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 -ml-[3px] -mt-[3px]"
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block"
        >
          <defs>
            <linearGradient id="bladeBevelLight" x1="3" y1="3" x2="26" y2="26" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor={theme.bladeLight} />
              <stop offset="100%" stopColor={theme.bladeDark} />
            </linearGradient>
            <linearGradient id="bladeBevelDark" x1="3" y1="3" x2="24" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={theme.edge} />
              <stop offset="60%" stopColor={theme.bladeDark} />
              <stop offset="100%" stopColor={theme.handle} stopOpacity="0.92" />
            </linearGradient>
          </defs>

          {/* Upper sharp beveled blade facet (cutting edge) */}
          <path
            d="M3 3 L23.5 14.2 L20.4 17.8 L3 3 Z"
            fill="url(#bladeBevelLight)"
          />
          {/* Lower spine blade facet for realistic metallic depth */}
          <path
            d="M3 3 L20.4 17.8 L16.2 21.8 L3 3 Z"
            fill="url(#bladeBevelDark)"
          />
          {/* Crisp luminous blade edge highlight */}
          <path
            d="M3 3 L23.5 14.2 L20.4 17.8 L16.2 21.8 Z"
            stroke={theme.edge}
            strokeWidth="0.95"
            strokeLinejoin="round"
          />
          {/* Center ridge spine line */}
          <path
            d="M3 3 L20.4 17.8"
            stroke="#FFFFFF"
            strokeOpacity="0.72"
            strokeWidth="0.7"
          />

          {/* Sculpted crossguard collar */}
          <path
            d="M25.6 12.8 L14.4 23.6 L16.4 25.6 L27.6 14.8 Z"
            fill={theme.guard}
            stroke={theme.handle}
            strokeWidth="0.6"
            strokeLinejoin="round"
          />

          {/* Slim tapered architectural grip handle */}
          <path
            d="M23.6 18.2 L33.8 29.2 C35.1 30.6 34.8 32.8 33.4 34.1 C32.0 35.4 29.8 35.5 28.4 34.2 L18.2 23.6 Z"
            fill={theme.handle}
            stroke={theme.guard}
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
          {/* Subtle grip inlay bands */}
          <path
            d="M22.2 23.4 L24.6 21.1 M25.2 26.5 L27.6 24.2 M28.2 29.6 L30.6 27.3"
            stroke={theme.guard}
            strokeOpacity="0.58"
            strokeWidth="0.8"
            strokeLinecap="round"
          />
          {/* Glowing pommel rivet matching current chapter */}
          <circle cx="31.8" cy="31.8" r="1.45" fill={theme.glow} />
        </svg>
      </motion.div>

      {/* Contextual action pill offset cleanly beside the glowing blade */}
      {label && visible && (
        <motion.div
          style={{
            x: mouseX,
            y: mouseY,
            backgroundColor: theme.labelBg,
            color: theme.labelText,
            boxShadow: `0 0 12px ${theme.glowSoft}`,
          }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="fixed left-7 top-6 rounded-sm px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.18em]"
        >
          {label}
        </motion.div>
      )}
    </div>
  );
}
