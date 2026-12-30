import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Pause, Play, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import MagneticButton from '../ui/MagneticButton';
import HeroEndState from './HeroEndState';
import { ARCHITECTURAL_EASE } from '../../utils/motion';

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [videoEnded, setVideoEnded] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [progress, setProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const mediaY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoEnded) return;

    if (!isPlaying) {
      video.pause();
      return;
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }
  }, [isPlaying, videoEnded]);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused && !videoEnded) {
      setIsPlaying(true);
    }
  };

  const togglePlay = () => {
    if (videoEnded) {
      handleReplay();
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleVideoEnded = () => {
    setProgress(100);
    setIsPlaying(false);
    setVideoEnded(true);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress(Math.min((video.currentTime / video.duration) * 100, 100));
  };

  const handleReplay = () => {
    const video = videoRef.current;
    setProgress(0);
    setVideoEnded(false);
    setIsPlaying(true);
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => setIsPlaying(false));
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-surface="dark"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-forest px-6 pb-7 pt-20 text-ivory sm:pt-24 md:px-10 md:pb-12 md:pt-28 lg:px-14"
    >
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
              style={{ textShadow: '0 2px 24px rgba(23, 35, 31, 0.6)' }}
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
            className="flex flex-wrap items-center gap-5 pt-2"
          >
            <MagneticButton>
              <a
                href="#projects"
                data-cursor="VIEW"
                className="group inline-flex items-center gap-3 bg-champagne px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-forest transition-colors duration-300 hover:bg-ivory"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="#contact"
                data-cursor="OPEN"
                className="group inline-flex items-center gap-2.5 border border-darkBorder bg-forest/55 px-6 py-3.5 text-[12px] font-medium uppercase tracking-[0.16em] text-ivory transition-colors duration-300 hover:border-champagne hover:text-champagne"
              >
                <span>Let&apos;s Connect</span>
              </a>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Right Half: Seamless Blended Intro Video → Modern Architectural Identity Crest on Completion */}
        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.12, ease: ARCHITECTURAL_EASE }}
          style={{ y: mediaY }}
          className="relative order-1 w-full lg:order-2 lg:col-span-6 lg:-mr-14 lg:h-[min(78vh,640px)]"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9] lg:aspect-auto lg:h-full">
            {/* Layer 1: Blended Introduction Video (plays once, smoothly dissolves out on end) */}
            <motion.div
              animate={{ opacity: videoEnded ? 0 : 1, scale: videoEnded ? 1.03 : 1 }}
              transition={{ duration: 0.9, ease: ARCHITECTURAL_EASE }}
              className={`absolute inset-0 ${videoEnded ? 'pointer-events-none' : ''}`}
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
                muted={isMuted}
                playsInline
                preload="auto"
                onEnded={handleVideoEnded}
                onTimeUpdate={handleTimeUpdate}
                className="h-full w-full scale-[1.08] object-cover object-[48%_22%]"
                style={{
                  filter: 'contrast(1.05) brightness(0.9) saturate(0.86) sepia(0.06)',
                }}
                aria-label="Introduction video of Vasantharaj S."
              />

              {/* Deep Forest edge unification washes */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, #17231F 0%, rgba(23,35,31,0.5) 18%, rgba(23,35,31,0.06) 44%, rgba(23,35,31,0.08) 84%, rgba(23,35,31,0.85) 100%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(23,35,31,0.72) 0%, rgba(23,35,31,0.04) 22%, rgba(23,35,31,0.02) 70%, rgba(23,35,31,0.94) 100%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 mix-blend-soft-light"
                style={{
                  background:
                    'radial-gradient(ellipse at 52% 40%, rgba(214,198,165,0.2) 0%, rgba(52,72,60,0.34) 68%, rgba(23,35,31,0.55) 100%)',
                }}
              />
            </motion.div>

            {/* Layer 2: Modern Architectural Identity Showcase revealed smoothly once video ends */}
            <AnimatePresence>
              {videoEnded && (
                <div className="absolute inset-0 z-20 lg:pr-10">
                  <HeroEndState onReplay={handleReplay} />
                </div>
              )}
            </AnimatePresence>
          </div>

          {/* Minimal Playback, Audio, Progress & Skip Controls (only while video is active) */}
          <AnimatePresence>
            {!videoEnded && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.35 }}
                className="relative z-30 mt-3 flex justify-end lg:absolute lg:bottom-4 lg:right-14 lg:mt-0"
              >
                <div className="relative overflow-hidden border border-darkBorder/80 bg-forest/85 backdrop-blur-sm">
                  {/* Subtle playback progress hairline */}
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[1.5px] bg-champagne transition-[width] duration-200"
                    style={{ width: `${progress}%` }}
                  />
                  <div className="flex items-center gap-2.5 px-3 py-1.5">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? 'Pause intro video' : 'Play intro video'}
                      className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-ivory/90 transition-colors hover:text-champagne"
                    >
                      {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                      <span>{isPlaying ? 'Pause' : 'Play'}</span>
                    </button>
                    <span className="h-3 w-px bg-darkBorder" aria-hidden="true" />
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? 'Unmute intro video' : 'Mute intro video'}
                      className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-champagne transition-colors hover:text-ivory"
                    >
                      {isMuted ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
                      <span>{isMuted ? 'Sound Off' : 'Sound On'}</span>
                    </button>
                    <span className="h-3 w-px bg-darkBorder" aria-hidden="true" />
                    <button
                      type="button"
                      onClick={handleVideoEnded}
                      aria-label="Show identity overview"
                      className="inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-stone-grey transition-colors hover:text-ivory"
                    >
                      <Sparkles className="h-2.5 w-2.5" />
                      <span>Overview</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Bottom Editorial Ledger & Scroll Invitation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.45 }}
        className="relative z-10 mx-auto mt-10 flex w-full max-w-[1440px] items-end justify-between border-t border-darkBorder/70 pt-5"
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
