import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Volume2, VolumeX, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { audio } from '../utils/audioFX';

export interface NavBall {
  id: string;
  ballNum: number;
  ballLabel: string;
  sectionTitle: string;
  href: string;
  cricketTheme: string;
}

export const cricketBalls: NavBall[] = [
  { id: 'ball-1', ballNum: 1, ballLabel: 'BALL 1', sectionTitle: 'Powerplay', href: '#ball-1', cricketTheme: 'Intro & Hero' },
  { id: 'ball-2', ballNum: 2, ballLabel: 'BALL 2', sectionTitle: 'Player Card', href: '#ball-2', cricketTheme: 'Profile & Bio' },
  { id: 'ball-3', ballNum: 3, ballLabel: 'BALL 3', sectionTitle: 'Skill Stats', href: '#ball-3', cricketTheme: 'Batting & Bowling' },
  { id: 'ball-4', ballNum: 4, ballLabel: 'BALL 4', sectionTitle: 'Match Highlights', href: '#ball-4', cricketTheme: 'Projects & Builds' },
  { id: 'ball-5', ballNum: 5, ballLabel: 'BALL 5', sectionTitle: 'Career Innings', href: '#ball-5', cricketTheme: 'Scorecard & Experience' },
  { id: 'ball-6', ballNum: 6, ballLabel: 'BALL 6', sectionTitle: 'Final Over', href: '#ball-6', cricketTheme: 'Transmission & Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [isMuted, setIsMuted] = useState(false);
  const [activeBall, setActiveBall] = useState<number>(1);

  useEffect(() => {
    // Initial theme set
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setTheme('light');
      document.documentElement.classList.remove('dark');
    } else {
      setTheme('dark');
      document.documentElement.classList.add('dark');
    }

    setIsMuted(audio.getIsMuted());

    // Boot sound on first user interaction
    const handleFirstInteraction = () => {
      audio.playBoot();
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };
    window.addEventListener('click', handleFirstInteraction, { once: true });
    window.addEventListener('keydown', handleFirstInteraction, { once: true });
    window.addEventListener('touchstart', handleFirstInteraction, { once: true, passive: true });

    // Active ball tracking via IntersectionObserver on section IDs
    const sectionElements = cricketBalls.map(ball => document.getElementById(ball.id));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const foundBall = cricketBalls.find((b) => b.id === entry.target.id);
            if (foundBall) {
              setActiveBall(foundBall.ballNum);
              audio.playWhoosh();
            }
          }
        });
      },
      { threshold: 0.25, rootMargin: '-80px 0px -40% 0px' }
    );

    sectionElements.forEach((el) => {
      if (el) observer.observe(el);
    });

    // Scroll progress tick
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) setScrollProgress((window.scrollY / totalHeight) * 100);
      setIsScrolled(window.scrollY > 20);

      const delta = Math.abs(window.scrollY - lastScrollY);
      if (delta > 140) {
        audio.playScrollTick();
        lastScrollY = window.scrollY;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const toggleTheme = () => {
    audio.playClick();
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    if (nextTheme === 'light') {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  };

  const toggleSound = () => {
    const muted = audio.toggleMute();
    setIsMuted(muted);
  };

  const handleBallClick = (ballNum: number) => {
    audio.playClick();
    setActiveBall(ballNum);
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'glass-nav py-2 shadow-2xl backdrop-blur-xl' : 'bg-transparent py-3'
      }`}
    >
      {/* 3D Match Progress Pitch Line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-white/5 z-50 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-emerald-400 via-yellow-400 to-red-500 shadow-[0_0_12px_#10b981]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Broadcast Scoreboard Header Banner (Desktop & Tablet) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-1.5 hidden md:flex items-center justify-between text-[11px] font-mono border-b border-white/5 pb-1.5 text-slate-400">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-2.5 py-0.5 rounded-full font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="tracking-widest uppercase">MATCH INNINGS 01</span>
          </div>
          <span className="text-white font-bold">BATTER: <span className="text-yellow-400">VASANTHARAJ S*</span></span>
          <span className="text-slate-500">|</span>
          <span>STRIKE RATE (CGPA): <strong className="text-emerald-400">8.21</strong></span>
          <span className="text-slate-500">|</span>
          <span>BUILDS: <strong className="text-cyan-400">3+ LIVE</strong></span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded border border-white/10 text-slate-300">
            <span className="text-yellow-400 font-bold">CURRENT BALL:</span>
            <span className="font-extrabold text-white">[{activeBall} / 6]</span>
            <span className="text-emerald-400 ml-1 font-bold">({cricketBalls[activeBall - 1]?.sectionTitle})</span>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-emerald-400/90 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-bold">
            <ShieldCheck className="w-3 h-3" />
            <span>HIRING READY</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo / Player Holographic Tag */}
        <a
          href="#ball-1"
          onClick={() => handleBallClick(1)}
          className="flex items-center space-x-2.5 text-slate-900 dark:text-white group shrink-0"
        >
          {/* Cricket Ball Logo Icon with Seam */}
          <div className="relative w-9 h-9 rounded-full bg-gradient-to-br from-red-500 via-red-600 to-rose-900 border border-red-400/50 shadow-[0_0_15px_rgba(239,68,68,0.5)] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <div className="absolute inset-x-0 h-[1.5px] bg-white/70 rotate-45" />
            <span className="text-xs font-black text-white z-10 font-mono tracking-tighter">6B</span>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-base md:text-lg tracking-tight bg-gradient-to-r from-yellow-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent group-hover:opacity-90">
              VASANTHARAJ
            </span>
            <span className="text-[8px] md:text-[9px] font-mono text-emerald-400/90 tracking-widest uppercase">
              1 Over · 6 Balls · Career Innings
            </span>
          </div>
        </a>

        {/* Desktop 6-Ball Cricket Navigation Bar */}
        <nav className="hidden lg:flex items-center space-x-1.5 xl:space-x-2 bg-slate-950/80 px-3 py-1.5 rounded-2xl border border-white/10 shadow-inner">
          {cricketBalls.map((ball) => {
            const isActive = activeBall === ball.ballNum;
            return (
              <a
                key={ball.id}
                href={ball.href}
                onMouseEnter={() => audio.playHover()}
                onClick={() => handleBallClick(ball.ballNum)}
                className={`relative flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-300 group ${
                  isActive
                    ? 'bg-gradient-to-r from-red-600/30 via-emerald-600/20 to-yellow-500/20 border border-yellow-400/50 text-white shadow-[0_0_15px_rgba(251,191,36,0.25)]'
                    : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                {/* Cricket Ball Circle Indicator */}
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black font-mono transition-all duration-300 relative overflow-hidden shrink-0 ${
                    isActive
                      ? 'bg-gradient-to-br from-red-500 to-rose-700 text-white scale-110 cricket-ball-shadow ring-2 ring-yellow-400'
                      : 'bg-white/10 text-slate-400 group-hover:bg-red-500/80 group-hover:text-white'
                  }`}
                >
                  <span className="relative z-10">{ball.ballNum}</span>
                  {/* Seam line */}
                  <div className="absolute inset-0 border-t border-dashed border-white/40 rotate-45 pointer-events-none" />
                </div>

                <div className="flex flex-col text-left">
                  <span className={`text-[10px] font-mono tracking-wider ${isActive ? 'text-yellow-400 font-bold' : 'text-slate-400'}`}>
                    {ball.ballLabel}
                  </span>
                  <span className="text-xs font-bold leading-none">
                    {ball.sectionTitle}
                  </span>
                </div>

                {isActive && (
                  <motion.div
                    layoutId="activeBallIndicator"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-yellow-400 rounded-full shadow-[0_0_8px_#facc15]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Action Utilities (Audio, Theme, Mobile toggle) */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Audio FX Toggle Button */}
          <button
            onClick={toggleSound}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border transition-all duration-300 text-xs font-semibold ${
              !isMuted
                ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.2)]'
                : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
            }`}
            title={isMuted ? 'Unmute Stadium Audio FX' : 'Mute Sound Effects'}
          >
            {!isMuted ? (
              <>
                <Volume2 className="w-3.5 h-3.5" />
                <span className="hidden sm:flex gap-0.5 items-end h-2.5">
                  <span className="w-0.5 h-full bg-emerald-400 animate-pulse" />
                  <span className="w-0.5 h-2 bg-emerald-400 animate-pulse delay-75" />
                  <span className="w-0.5 h-3 bg-emerald-400 animate-pulse delay-150" />
                </span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span className="hidden sm:inline text-[10px]">Muted</span>
              </>
            )}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-yellow-400 dark:hover:text-yellow-400 hover:border-yellow-400/50 transition-all duration-300 focus:outline-none"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-800 dark:text-white focus:outline-none"
            aria-label="Toggle 6-Ball Over Menu"
          >
            {isOpen ? <X className="w-5 h-5 text-yellow-400" /> : <Menu className="w-5 h-5 text-emerald-400" />}
          </button>
        </div>
      </div>

      {/* Mobile 6-Ball Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass-nav border-t border-slate-200 dark:border-white/10 overflow-hidden mt-2 bg-slate-950/95"
          >
            {/* Mobile Scoreboard Bar */}
            <div className="p-3 bg-white/5 border-b border-white/5 text-[11px] font-mono flex items-center justify-between text-slate-300">
              <span className="text-yellow-400 font-bold">INNINGS: 01</span>
              <span>SCORE: <strong className="text-emerald-400">8.21* CGPA</strong></span>
              <span className="text-cyan-400 font-bold">BALL [{activeBall}/6]</span>
            </div>

            <div className="px-4 py-3 grid grid-cols-2 gap-2">
              {cricketBalls.map((ball) => {
                const isActive = activeBall === ball.ballNum;
                return (
                  <a
                    key={ball.id}
                    href={ball.href}
                    onClick={() => handleBallClick(ball.ballNum)}
                    className={`flex items-center gap-2 p-2.5 rounded-xl border transition-all text-xs ${
                      isActive
                        ? 'bg-gradient-to-r from-red-600/30 to-emerald-600/20 border-yellow-400/50 text-white font-bold'
                        : 'bg-white/5 border-white/5 text-slate-300 hover:text-white'
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 ${
                      isActive ? 'bg-red-500 text-white shadow-[0_0_8px_#ef4444]' : 'bg-white/10 text-slate-400'
                    }`}>
                      {ball.ballNum}
                    </div>
                    <div className="flex flex-col truncate">
                      <span className="text-[9px] font-mono text-yellow-400 uppercase">{ball.ballLabel}</span>
                      <span className="truncate">{ball.sectionTitle}</span>
                    </div>
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

