import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/portfolioData';
import { ARCHITECTURAL_EASE } from '../../utils/motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [surface, setSurface] = useState<'dark' | 'light'>('dark');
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
        setSurface(el.dataset.surface === 'light' ? 'light' : 'dark');
        if (el.id) {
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

  const isLight = surface === 'light' && !menuOpen;

  const headerClasses = menuOpen
    ? 'bg-forest/95 border-transparent'
    : scrolled
      ? isLight
        ? 'bg-ivory/88 border-stone-border backdrop-blur-md'
        : 'bg-forest/88 border-darkBorder/80 backdrop-blur-md'
      : 'bg-transparent border-transparent';

  const inkPrimary = isLight ? 'text-charcoal' : 'text-ivory';
  const inkMuted = isLight ? 'text-mutedText hover:text-charcoal' : 'text-stone-grey hover:text-ivory';
  const accentColor = isLight ? 'bg-forest-muted' : 'bg-champagne';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-500 no-print ${headerClasses}`}
      >
        {/* Minimal scroll-progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className={`absolute top-0 left-0 right-0 h-[1.5px] transition-colors duration-500 ${accentColor}`}
        />

        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 md:h-[72px] md:px-10 lg:px-14">
          {/* Editorial Personal Wordmark */}
          <a
            href="#hero"
            onClick={() => setMenuOpen(false)}
            className={`group flex items-baseline gap-1.5 whitespace-nowrap transition-colors duration-300 ${
              isLight ? 'text-forest' : 'text-white'
            }`}
            aria-label="Vasantharaj S. — Back to top"
          >
            <span className="font-display-serif text-[23px] font-semibold tracking-[0.01em] leading-none md:text-[26px]">
              Vasantharaj
            </span>
            <span
              className={`font-display-serif text-[23px] font-semibold italic leading-none transition-colors duration-300 md:text-[26px] ${
                isLight ? 'text-forest-muted' : 'text-champagne'
              }`}
            >
              S.
            </span>
          </a>

          {/* Minimal Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 lg:gap-10">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative py-2 text-[12px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${
                    isActive ? inkPrimary : inkMuted
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
                      className={`absolute left-0 right-0 -bottom-[1px] h-[1px] ${accentColor}`}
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
              className={`hidden lg:inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] border-b pb-0.5 transition-colors duration-300 ${
                isLight
                  ? 'border-forest-muted/40 text-forest-muted hover:border-charcoal hover:text-charcoal'
                  : 'border-champagne/40 text-champagne hover:border-ivory hover:text-ivory'
              }`}
            >
              <span>Inquire</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 md:hidden ${
                isLight
                  ? 'border-stone-border text-charcoal hover:border-charcoal'
                  : 'border-darkBorder text-ivory hover:border-champagne'
              }`}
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
