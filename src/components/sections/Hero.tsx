import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import MagneticButton from '../ui/MagneticButton';
import HeroEndState from './HeroEndState';
import { ARCHITECTURAL_EASE } from '../../utils/motion';

const TAPE_ITEMS = [0, 1, 2, 3, 4, 5];

function TapeSpark() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0 text-champagne sm:h-4 sm:w-4"
      fill="currentColor"
    >
      <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
    </svg>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const startPlaybackRef = useRef<(() => void) | null>(null);

  const [hasStarted, setHasStarted] = useState(false);
  const [videoEnded, setVideoEnded] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  // Always play with full clear sound (never mute).
  // If a browser requires a first user gesture before allowing unmuted audio,
  // resume immediately with sound on at the very first interaction.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoEnded) return;

    video.muted = false;
    video.volume = 1;

    let unlocked = false;
    let inFlight = false;
    const cleanupListeners = () => {
      window.removeEventListener('pointermove', startWithSound);
      window.removeEventListener('mousemove', startWithSound);
      window.removeEventListener('wheel', startWithSound);
      window.removeEventListener('scroll', startWithSound);
      window.removeEventListener('touchmove', startWithSound);
      window.removeEventListener('pointerdown', startWithSound);
      window.removeEventListener('click', startWithSound);
      window.removeEventListener('keydown', startWithSound);
      window.removeEventListener('touchstart', startWithSound);
    };

    const startWithSound = () => {
      if (unlocked || inFlight || videoEnded || video.ended) return;
      video.muted = false;
      video.volume = 1;
      if (!video.paused) {
        unlocked = true;
        setHasStarted(true);
        cleanupListeners();
        return;
      }
      inFlight = true;
      const p = video.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          inFlight = false;
          unlocked = true;
          setHasStarted(true);
          cleanupListeners();
        }).catch(() => {
          inFlight = false;
          // Remain unmuted and keep listening until the browser permits playback.
        });
      } else {
        inFlight = false;
      }
    };

    startPlaybackRef.current = startWithSound;

    window.addEventListener('pointermove', startWithSound, { passive: true });
    window.addEventListener('mousemove', startWithSound, { passive: true });
    window.addEventListener('wheel', startWithSound, { passive: true });
    window.addEventListener('scroll', startWithSound, { passive: true });
    window.addEventListener('touchmove', startWithSound, { passive: true });
    window.addEventListener('pointerdown', startWithSound, { passive: true });
    window.addEventListener('click', startWithSound, { passive: true });
    window.addEventListener('keydown', startWithSound);
    window.addEventListener('touchstart', startWithSound, { passive: true });

    startWithSound();

    return () => {
      startPlaybackRef.current = null;
      cleanupListeners();
    };
  }, [videoEnded]);

  const handleVideoEnded = () => {
    setHasStarted(true);
    setVideoEnded(true);
  };

  const handleTapeClick = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.volume = 1;
    const p = video.play();
    if (p && typeof p.then === 'function') {
      p.then(() => setHasStarted(true)).catch(() => {});
    }
  };

  const handleReplay = () => {
    const video = videoRef.current;
    setVideoEnded(false);
    setHasStarted(true);
    if (video) {
      video.currentTime = 0;
      video.muted = false;
      video.volume = 1;
      void video.play().catch(() => {});
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-surface="dark"
      className="relative z-20 flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip bg-forest px-6 pb-8 pt-20 text-ivory sm:pt-24 md:px-10 md:pb-12 md:pt-28 lg:px-14"
    >
      {/* Layered Deep Sea Teal atmospheric plane to bring tonal depth to the Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 58% 72% at 78% 46%, rgba(31, 77, 90, 0.56) 0%, rgba(15, 31, 43, 0) 68%), radial-gradient(ellipse 40% 48% at 12% 85%, rgba(94, 163, 163, 0.14) 0%, rgba(15, 31, 43, 0) 64%)',
        }}
      />

      {/* Main Asymmetric Hero Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-0">
        {/* Left / Primary Editorial Typography Column */}
        <motion.div
          style={{ y: headlineY }}
          className="relative z-20 order-2 flex flex-col justify-center space-y-5 sm:space-y-6 lg:order-1 lg:col-span-6 lg:space-y-7 lg:pr-10"
        >
          {/* Minimal Intro Metadata */}
          <motion.div
            initial={{ opacity: 1, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: ARCHITECTURAL_EASE }}
            className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.22em] text-stone-grey"
          >
            <span className="text-champagne">Portfolio</span>
            <span className="h-px w-8 bg-darkBorder" aria-hidden="true" />
            <span>{PROFILE.location}</span>
          </motion.div>

          {/* Clear, High-Contrast Display Name & Role */}
          <div className="space-y-5">
            <motion.h1
              initial={{ opacity: 1, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: ARCHITECTURAL_EASE }}
              className="font-display-serif text-[clamp(2.65rem,5.0vw,5.05rem)] font-semibold leading-[1.06] tracking-[-0.015em] text-white sm:whitespace-nowrap"
              style={{ textShadow: '0 2px 24px rgba(15, 31, 43, 0.65)' }}
            >
              Vasantharaj <span className="italic text-champagne">S.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 1, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: ARCHITECTURAL_EASE }}
              className="border-l-2 border-champagne pl-4"
            >
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-white md:text-[15px]">
                {PROFILE.role}
              </p>
              <p className="mt-0.5 font-mono text-[11px] tracking-[0.06em] text-ivory/80 md:text-[12px]">
                {PROFILE.specialization}
              </p>
            </motion.div>
          </div>

          {/* Concise Editorial Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: ARCHITECTURAL_EASE }}
            className="max-w-[470px] text-[15px] font-light leading-[1.78] text-ivory/85 md:text-[17px]"
          >
            {PROFILE.heroIntro}
          </motion.p>

          {/* Refined CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease: ARCHITECTURAL_EASE }}
            className="flex flex-wrap items-center gap-3 pt-1 sm:gap-5 sm:pt-2"
          >
            <MagneticButton>
              <a
                href="#projects"
                data-cursor="VIEW"
                className="group inline-flex items-center gap-2.5 bg-champagne px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-forest transition-colors duration-300 hover:bg-ivory sm:gap-3 sm:px-7 sm:py-3.5 sm:text-[12px] sm:tracking-[0.16em]"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="#contact"
                data-cursor="OPEN"
                className="group inline-flex items-center gap-2 border border-darkBorder bg-forest/55 px-4 py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-ivory transition-colors duration-300 hover:border-champagne hover:text-champagne sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-[12px] sm:tracking-[0.16em]"
              >
                <span>Let&apos;s Connect</span>
              </a>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Right Half: Clean Blended Intro Video (no control bar) → VR Crest Showcase */}
        <motion.div
          style={{ y: mediaY }}
          className="relative order-1 w-full lg:order-2 lg:col-span-6 lg:-mr-14 lg:h-[min(78vh,640px)]"
        >
          <div
            className={`relative w-full lg:aspect-auto lg:h-full ${
              videoEnded
                ? 'min-h-[460px] sm:min-h-[530px] lg:overflow-hidden'
                : 'aspect-[16/10] sm:aspect-[16/9]'
            }`}
          >
            {/* Layer 1: Blended Introduction Video (unmuted, full sound, zero controls overlay) */}
            <motion.div
              initial={false}
              animate={{ opacity: videoEnded ? 0 : 1, scale: videoEnded ? 1.03 : 1 }}
              transition={{ duration: 0.9, ease: ARCHITECTURAL_EASE }}
              className={`absolute inset-0 overflow-hidden ${videoEnded ? 'pointer-events-none' : ''}`}
              style={{
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.68) 14%, black 30%, black 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 14%, black 80%, transparent 100%)',
                WebkitMaskComposite: 'source-in',
                maskImage:
                  'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.68) 14%, black 30%, black 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 14%, black 80%, transparent 100%)',
                maskComposite: 'intersect',
              }}
            >
              <video
                ref={videoRef}
                src="/media/hero-intro.mp4"
                poster="/media/hero-intro-poster.jpg"
                autoPlay
                playsInline
                preload="auto"
                onLoadedData={() => startPlaybackRef.current?.()}
                onCanPlay={() => startPlaybackRef.current?.()}
                onPlaying={() => setHasStarted(true)}
                onEnded={handleVideoEnded}
                className="h-full w-full scale-[1.08] object-cover object-[48%_22%]"
                style={{
                  filter: 'contrast(1.05) brightness(0.92) saturate(0.88)',
                }}
                aria-label="Introduction video of Vasantharaj S."
              />

              {/* Abyss Navy edge unification washes */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, #0F1F2B 0%, rgba(15,31,43,0.52) 18%, rgba(15,31,43,0.06) 44%, rgba(15,31,43,0.08) 84%, rgba(15,31,43,0.88) 100%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(15,31,43,0.74) 0%, rgba(15,31,43,0.04) 22%, rgba(15,31,43,0.02) 70%, rgba(15,31,43,0.95) 100%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 mix-blend-soft-light"
                style={{
                  background:
                    'radial-gradient(ellipse at 52% 40%, rgba(94,163,163,0.22) 0%, rgba(31,77,90,0.38) 68%, rgba(15,31,43,0.58) 100%)',
                }}
              />
            </motion.div>

            {/* Tilted Editorial Censor Tape across the Nose & Mouth ("Tap Me") — triggers unmuted playback */}
            <AnimatePresence>
              {!hasStarted && !videoEnded && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
                  className="pointer-events-none absolute inset-x-0 top-[30%] z-30 flex justify-center sm:top-[31%] lg:top-[32%]"
                >
                  <button
                    type="button"
                    onClick={handleTapeClick}
                    data-cursor="PLAY"
                    aria-label="Tap to play introduction video with sound"
                    style={{
                      WebkitMaskImage:
                        'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 8%, black 22%, black 78%, rgba(0,0,0,0.55) 92%, transparent 100%)',
                      maskImage:
                        'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.55) 8%, black 22%, black 78%, rgba(0,0,0,0.55) 92%, transparent 100%)',
                    }}
                    className="tape-button pointer-events-auto relative w-[112%] shrink-0 -rotate-[2.8deg] overflow-hidden border-y-[1.5px] border-champagne/90 bg-[#0A151E] py-2 transition-colors duration-300 hover:border-champagne hover:bg-[#102230] sm:w-[108%] sm:py-2.5 lg:py-3"
                  >
                    <div className="tape-track items-center whitespace-nowrap">
                      {[0, 1].map((dup) => (
                        <div
                          key={dup}
                          aria-hidden={dup === 1 ? 'true' : undefined}
                          className="flex shrink-0 items-center gap-5 pr-5 sm:gap-7 sm:pr-7"
                        >
                          {TAPE_ITEMS.map((i) => (
                            <div key={i} className="flex shrink-0 items-center gap-5 sm:gap-7">
                              <span className="font-display-serif text-[18px] font-semibold italic leading-none tracking-[0.01em] text-champagne sm:text-[22px] lg:text-[26px]">
                                Tap Me
                              </span>
                              <TapeSpark />
                              <span className="tape-outline font-sans text-[13px] font-bold uppercase leading-none tracking-[0.06em] sm:text-[16px] lg:text-[19px]">
                                Play With Sound
                              </span>
                              <TapeSpark />
                              <span className="font-sans text-[14px] font-bold leading-none tracking-[-0.02em] text-ivory sm:text-[17px] lg:text-[20px]">
                                Hear My Intro
                              </span>
                              <TapeSpark />
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Layer 2: Modern VR Crest Showcase revealed smoothly once video ends */}
            <AnimatePresence>
              {videoEnded && (
                <div className="absolute inset-0 z-20 lg:pr-10">
                  <HeroEndState onReplay={handleReplay} />
                </div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Bottom Editorial Ledger & Scroll Invitation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.45 }}
        className="hero-ledger relative z-10 mx-auto mt-10 flex w-full max-w-[1440px] items-end justify-between border-t border-darkBorder/70 pt-5"
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-[10px] uppercase tracking-[0.2em] text-stone-grey">
          <span>B.Tech AI &amp; DS · 2023–2027</span>
          <span className="hidden sm:inline">ADIC · Frontend Lead</span>
          <span className="hidden md:inline">Selected Works · 06</span>
        </div>

        <a
          href="#about"
          className="group inline-flex shrink-0 items-center gap-3 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.22em] text-champagne transition-colors hover:text-ivory"
          aria-label="Scroll to About section"
        >
          <span className="hidden sm:inline">Scroll to Explore</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-darkBorder transition-colors group-hover:border-champagne"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
