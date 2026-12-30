import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/portfolioData';
import { ARCHITECTURAL_EASE } from '../../utils/motion';
import vrLogo from '../../assets/vr-logo.png';

const SECTION_NAV_THEMES: Record<
  string,
  { bg: string; border: string; accent: string; ink: string; muted: string; light: boolean }
> = {
  hero: {
    bg: 'rgba(15, 31, 43, 0.88)',
    border: 'rgba(37, 64, 78, 0.85)',
    accent: '#5EA3A3',
    ink: '#F4FBFA',
    muted: '#89ABB0',
    light: false,
  },
  about: {
    bg: 'rgba(246, 241, 234, 0.9)',
    border: '#D8C9BA',
    accent: '#8B4F39',
    ink: '#241E1A',
    muted: '#6B5A4E',
    light: true,
  },
  expertise: {
    bg: 'rgba(29, 43, 38, 0.9)',
    border: 'rgba(200, 169, 126, 0.32)',
    accent: '#C8A97E',
    ink: '#F3F0E8',
    muted: '#B5B0A2',
    light: false,
  },
  projects: {
    bg: 'rgba(17, 20, 25, 0.9)',
    border: 'rgba(214, 198, 165, 0.24)',
    accent: '#D6C6A5',
    ink: '#F2F0EC',
    muted: '#9C988F',
    light: false,
  },
  experience: {
    bg: 'rgba(244, 240, 241, 0.9)',
    border: '#DACDD1',
    accent: '#5D2A3A',
    ink: '#1F181B',
    muted: '#69535A',
    light: true,
  },
  credentials: {
    bg: 'rgba(217, 241, 239, 0.92)',
    border: '#B9DBD9',
    accent: '#1F4D5A',
    ink: '#0F1F2B',
    muted: '#3A5761',
    light: true,
  },
  contact: {
    bg: 'rgba(31, 77, 90, 0.9)',
    border: 'rgba(217, 241, 239, 0.24)',
    accent: '#5EA3A3',
    ink: '#F4FBFA',
    muted: '#D9F1EF',
    light: false,
  },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [sectionKey, setSectionKey] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      // Determine surface directly under header midpoint for adaptive ink contrast
      const probeY = 48;
      const sections = document.querySelectorAll<HTMLElement>('section[data-surface]');
      let found: HTMLElement | null = null;
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          found = sec;
        }
      });

      if (found) {
        const el = found as HTMLElement;
        if (el.id) {
          setSectionKey(el.id);
          setActiveId(el.id === 'credentials' ? 'experience' : el.id);
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Lock body scroll when full-screen mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setMenuOpen(false);
      };
      window.addEventListener('keydown', onKey);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', onKey);
      };
    }
    document.body.style.overflow = '';
  }, [menuOpen]);

  const navTheme = SECTION_NAV_THEMES[sectionKey] ?? SECTION_NAV_THEMES.hero;
  const isLight = navTheme.light && !menuOpen;

  return (
    <>
      <header
        style={
          menuOpen
            ? { backgroundColor: 'rgba(15, 31, 43, 0.95)', borderColor: 'transparent' }
            : scrolled
              ? { backgroundColor: navTheme.bg, borderColor: navTheme.border }
              : { backgroundColor: 'transparent', borderColor: 'transparent' }
        }
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-500 no-print ${
          scrolled && !menuOpen ? 'backdrop-blur-md' : ''
        }`}
      >
        {/* Minimal scroll-progress hairline synced to active chapter accent */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: '0% 50%', backgroundColor: navTheme.accent }}
          className="absolute top-0 left-0 right-0 h-[2px] transition-colors duration-500"
        />

        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 md:h-[72px] md:px-10 lg:px-14">
          {/* Editorial Personal Brand Logo & Wordmark */}
          <a
            href="#hero"
            onClick={() => setMenuOpen(false)}
            style={{ color: menuOpen ? '#FFFFFF' : isLight ? navTheme.ink : '#FFFFFF' }}
            className="group flex items-center gap-2.5 whitespace-nowrap transition-colors duration-300"
            aria-label="Vasantharaj S. — Back to top"
          >
            <img
              src={vrLogo}
              alt="VR monogram logo"
              className="h-9 w-9 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 md:h-10 md:w-10"
            />
            <span className="flex items-baseline gap-1.5">
              <span className="font-display-serif text-[21px] font-semibold tracking-[0.01em] leading-none lg:text-[25px]">
                Vasantharaj
              </span>
              <span
                style={{ color: menuOpen ? '#5EA3A3' : navTheme.accent }}
                className="font-display-serif text-[21px] font-semibold italic leading-none transition-colors duration-300 lg:text-[25px]"
              >
                S.
              </span>
            </span>
          </a>

          {/* Minimal Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-5 lg:gap-9">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  style={{ color: isActive ? navTheme.ink : navTheme.muted }}
                  className="relative py-2 text-[12px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 hover:opacity-100"
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
                      style={{ backgroundColor: navTheme.accent }}
                      className="absolute left-0 right-0 -bottom-[1px] h-[1.5px]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Minimal Action / Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              data-cursor="MAIL"
              style={{
                color: isLight ? navTheme.accent : navTheme.ink,
                borderColor: navTheme.accent,
              }}
              className="hidden lg:inline-flex items-center gap-1.5 border-b pb-0.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-opacity duration-300 hover:opacity-75"
            >
              <span>Inquire</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              style={{
                color: menuOpen ? '#F4FBFA' : navTheme.ink,
                borderColor: menuOpen ? 'rgba(244,251,250,0.28)' : navTheme.border,
              }}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 md:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-forest px-6 pb-10 pt-28 text-ivory md:hidden no-print"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="space-y-1">
              <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.24em] text-stone-grey">
                Navigation
              </p>
              <nav aria-label="Mobile navigation links" className="flex flex-col divide-y divide-darkBorder border-y border-darkBorder">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + idx * 0.05, duration: 0.5, ease: ARCHITECTURAL_EASE }}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-baseline justify-between py-5"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[11px] text-champagne">{item.index}</span>
                      <span className="font-display-serif text-4xl font-normal tracking-tight text-ivory transition-transform duration-300 group-hover:translate-x-2">
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-stone-grey transition-colors group-hover:text-champagne" />
                  </motion.a>
                ))}
              </nav>
            </div>

            <div className="space-y-4 border-t border-darkBorder pt-6">
              <div className="flex items-center justify-between text-xs text-stone-grey">
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="hover:text-champagne">
                  GitHub
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-champagne">
                  LinkedIn
                </a>
                <a href={`mailto:${PROFILE.email}`} className="text-champagne">
                  {PROFILE.email}
                </a>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone-grey/70">
                {PROFILE.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
