import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Sparkles, Trophy, ArrowRight, Shield } from 'lucide-react';
import confetti from 'canvas-confetti';
import { audio } from '../utils/audioFX';
import posterImg from '../assets/hero_poster.jpg';

const bootLogs = [
  "STADIUM_INIT: Powering floodlights & pitch telemetry...",
  "MATCH_SETUP: Initializing 6 Balls · 1 Innings · Career Over...",
  "BATTER_PROFILE: Loading Vasantharaj S (Strike Rate 8.21* CGPA)...",
  "TACTICS_LOAD: Aligning Algorithmic Models & Java / Python Pipelines...",
  "HIGHLIGHTS_SYNC: Linking Player of the Match production builds...",
  "STATUS_READY: Umpire signal given. Welcome to the Innings."
];

const ballNavigation = [
  { num: 1, name: 'Home', href: '#ball-1' },
  { num: 2, name: 'About', href: '#ball-2' },
  { num: 3, name: 'Skills', href: '#ball-3' },
  { num: 4, name: 'Projects', href: '#ball-4' },
  { num: 5, name: 'Experience', href: '#ball-5' },
  { num: 6, name: 'Contact', href: '#ball-6' },
];

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setIsReady(true);
          return 100;
        }
        const increment = Math.floor(Math.random() * 9) + 5;
        return Math.min(prev + increment, 100);
      });
    }, 90);

    return () => clearInterval(progressInterval);
  }, []);

  useEffect(() => {
    const step = Math.floor(100 / bootLogs.length);
    const currentStep = Math.floor(progress / step);
    setLogIndex(Math.min(currentStep, bootLogs.length - 1));
  }, [progress]);

  const handleEnter = (targetHash?: string) => {
    audio.playSuccess();
    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#ef4444', '#10b981', '#f59e0b', '#00f0ff', '#bd00ff'],
    });
    onComplete();
    if (targetHash) {
      setTimeout(() => {
        const el = document.querySelector(targetHash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{
          opacity: 0,
          scale: 1.05,
          filter: 'blur(10px)',
          transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
        }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030014] text-white p-4 sm:p-6 overflow-y-auto selection:bg-emerald-500/30"
      >
        {/* Stadium Floodlight Ambiance Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-32 left-1/4 w-[500px] h-[500px] bg-emerald-500/15 rounded-full blur-[140px] animate-pulse" />
          <div className="absolute -top-32 right-1/4 w-[500px] h-[500px] bg-yellow-500/15 rounded-full blur-[140px] animate-pulse" />
          <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-red-500/10 rounded-full blur-[160px]" />
          
          {/* Subtle Stadium Pitch Grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(16,185,129,1) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,1) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        {/* Content Box */}
        <div className="w-full max-w-4xl relative z-10 my-auto flex flex-col items-center text-center space-y-5 py-4">
          
          {/* Match Premiere Live Broadcast Badge */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-yellow-400/40 bg-gradient-to-r from-red-500/20 via-yellow-500/15 to-emerald-500/15 backdrop-blur-md text-yellow-300 text-xs font-mono font-bold tracking-wide shadow-[0_0_20px_rgba(251,191,36,0.25)]"
          >
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            <span className="text-red-400 font-extrabold uppercase">● LIVE MATCH DAY BROADCAST</span>
            <span className="text-slate-400">|</span>
            <span className="text-emerald-300 flex items-center gap-1 font-semibold">
              <Trophy className="w-3.5 h-3.5 text-yellow-400" />
              6 BALLS · 1 INNINGS · MY CAREER
            </span>
          </motion.div>

          {/* Master Poster Hologram Showcase Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative w-full max-w-3xl rounded-2xl overflow-hidden group shadow-[0_0_50px_rgba(16,185,129,0.25),0_0_80px_rgba(251,191,36,0.15)] border-2 border-yellow-400/40"
          >
            {/* Glowing boundary line seam */}
            <div className="absolute inset-0 border border-emerald-400/30 rounded-2xl pointer-events-none z-20" />

            {/* Poster Image with responsive aspect ratio */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-slate-950">
              <img
                src={posterImg}
                alt="Vasantharaj S - 6 Balls 1 Innings Career Over"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
              />

              {/* Dynamic Lens Flare / Floodlight Sheen Overlay */}
              <div
                className="absolute inset-0 pointer-events-none opacity-40 mix-blend-screen"
                style={{
                  background:
                    'radial-gradient(circle at 50% 20%, rgba(255,255,255,0.3) 0%, rgba(251,191,36,0.15) 30%, transparent 70%)',
                }}
              />

              {/* Subtle Vignette Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

              {/* Poster Top Bar */}
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/15 text-[11px] font-mono text-yellow-300 font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-400 animate-pulse" />
                  <span>OFFICIAL CAREER SCORECARD</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-black/60 backdrop-blur-md border border-white/15 text-[11px] font-mono text-emerald-300 font-bold">
                  <Shield className="w-3.5 h-3.5 text-emerald-400" />
                  <span>BATTER ON STRIKE</span>
                </div>
              </div>

              {/* Poster Bottom Overlay Interactive Jump Strip */}
              <div className="absolute bottom-3 left-3 right-3 hidden sm:flex items-center justify-between px-3 py-2 rounded-xl bg-black/75 backdrop-blur-md border border-white/15 z-10">
                <span className="text-[11px] font-mono font-bold text-slate-300">
                  ⚡ SELECT ANY BALL TO JUMP DIRECTLY:
                </span>
                <div className="flex items-center gap-2">
                  {ballNavigation.map((b) => (
                    <button
                      key={b.num}
                      onClick={() => handleEnter(b.href)}
                      className="px-2 py-0.5 rounded-lg bg-red-600/80 hover:bg-emerald-500 text-white font-mono text-[10px] font-extrabold transition-all duration-200 hover:scale-110 flex items-center gap-1 shadow-[0_0_8px_rgba(239,68,68,0.5)]"
                      title={`Jump to Ball ${b.num}: ${b.name}`}
                    >
                      <span>🏏 B{b.num}</span>
                      <span className="hidden md:inline text-[9px] opacity-80">{b.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Telemetry Log & Progress Bar Section */}
          <div className="w-full max-w-xl space-y-3 pt-1">
            
            {/* Live Terminal Log Line */}
            <div className="flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2 text-emerald-400 text-left truncate">
                <span className="text-yellow-400 font-bold">&gt;</span>
                <span className="truncate">{bootLogs[logIndex]}</span>
                <span className="typing-caret h-3 w-1 bg-yellow-400 inline-block animate-pulse shrink-0" />
              </div>
              <span className="text-yellow-400 font-mono font-bold shrink-0 ml-2">
                {progress}%
              </span>
            </div>

            {/* Glowing Neon Progress Bar */}
            <div className="w-full h-2 bg-slate-900/80 border border-white/10 rounded-full overflow-hidden p-[1px] shadow-inner">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-red-500 via-yellow-400 to-emerald-400 shadow-[0_0_12px_#10b981]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>

            {/* Action Buttons: Enter Stadium / Start Innings */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => handleEnter('#ball-1')}
                onMouseEnter={() => audio.playHover()}
                className={`inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl font-mono font-extrabold text-sm transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-xl ${
                  isReady
                    ? 'bg-gradient-to-r from-yellow-400 via-emerald-400 to-cyan-400 text-slate-950 shadow-[0_0_30px_rgba(16,185,129,0.5)] animate-pulse'
                    : 'bg-gradient-to-r from-red-600 via-yellow-500 to-emerald-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.4)]'
                }`}
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{isReady ? 'ENTER STADIUM · START INNINGS' : 'STEP ONTO PITCH (FAST PASS)'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
}
