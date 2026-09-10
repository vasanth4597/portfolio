import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowRight, Download, Award, Code2, Cpu, Zap, Trophy, Play, Image as ImageIcon, X, Sparkles, Shield } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import confetti from 'canvas-confetti';
import { audio } from '../utils/audioFX';
import profilePhoto from '../assets/vasantharaj_transparent.png';
import posterImg from '../assets/hero_poster.jpg';

const roles = [
  'Algorithmic Problem Solver',
  'Software Engineer',
  'Full-Stack Developer',
  'AI & Data Science Specialist',
  'Generative AI Builder',
];

const ballNavigation = [
  { num: 1, name: 'Home', href: '#ball-1' },
  { num: 2, name: 'About', href: '#ball-2' },
  { num: 3, name: 'Skills', href: '#ball-3' },
  { num: 4, name: 'Projects', href: '#ball-4' },
  { num: 5, name: 'Experience', href: '#ball-5' },
  { num: 6, name: 'Contact', href: '#ball-6' },
];

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPosterOpen, setIsPosterOpen] = useState(false);

  useEffect(() => {
    const full = roles[roleIndex];
    let t: number;
    if (isDeleting) t = window.setTimeout(() => setTypedText(full.slice(0, typedText.length - 1)), 35);
    else t = window.setTimeout(() => setTypedText(full.slice(0, typedText.length + 1)), 70);
    if (!isDeleting && typedText === full) t = window.setTimeout(() => setIsDeleting(true), 1600);
    if (isDeleting && typedText === '') { setIsDeleting(false); setRoleIndex(p => (p + 1) % roles.length); }
    return () => clearTimeout(t);
  }, [typedText, isDeleting, roleIndex]);

  const triggerConfetti = () => {
    audio.playSuccess();
    confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 }, colors: ['#ef4444', '#10b981', '#f59e0b', '#00f0ff', '#bd00ff'] });
  };

  const openPoster = () => {
    audio.playClick();
    setIsPosterOpen(true);
  };

  return (
    <section
      id="ball-1"
      className="relative min-h-screen flex items-center overflow-hidden pt-36 pb-20 px-6 z-10"
    >
      {/* Fallback anchor for legacy #home links */}
      <span id="home" className="absolute top-0" />

      {/* Cricket Stadium Floodlight Aura & Pitch Grid */}
      <div className="absolute inset-0 pointer-events-none stadium-glow opacity-80" />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(16,185,129,1) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,1) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* Stadium Floodlight Cones */}
      <div className="absolute -top-20 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -top-20 right-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
        
        {/* LEFT / MAIN COLUMN: Cricket Powerplay Hero Content */}
        <div className="lg:col-span-7 space-y-6 text-left z-20">

          {/* Ball 1 Powerplay Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-yellow-400/40 bg-gradient-to-r from-red-500/20 via-yellow-500/15 to-emerald-500/15 backdrop-blur-md text-yellow-300 text-xs font-mono font-bold tracking-wide shadow-[0_0_15px_rgba(251,191,36,0.2)]"
          >
            <div className="w-4 h-4 rounded-full bg-red-500 cricket-ball-shadow flex items-center justify-center text-[9px] text-white font-black">
              1
            </div>
            <span>BALL 1 · POWERPLAY INNINGS</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-emerald-400 font-semibold">ON STRIKE</span>
          </motion.div>

          {/* Headline Section */}
          <div className="space-y-1">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-xs md:text-sm font-mono text-emerald-400 font-bold uppercase tracking-[0.28em] flex items-center gap-2"
            >
              <Trophy className="w-4 h-4 text-yellow-400" />
              <span>6 Balls · 1 Innings · Professional Career</span>
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.05]"
            >
              <span className="block text-white">Hi, I'm</span>
              <span
                className="block bg-gradient-to-r from-yellow-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(16,185,129,0.35)]"
              >
                VASANTHARAJ
              </span>
            </motion.h1>
          </div>

          {/* Typewriter Role */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex items-center gap-2.5 text-xl sm:text-2xl md:text-3xl font-semibold text-slate-200 h-9"
          >
            <Zap className="w-5 h-5 text-yellow-400 flex-shrink-0 animate-pulse" />
            <span
              style={{
                background: 'linear-gradient(90deg, #fbbf24, #10b981, #00ffd1)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
              className="font-bold"
            >
              {typedText}
            </span>
            <span className="typing-caret w-0.5 h-6 bg-yellow-400 inline-block" />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-slate-300 text-sm md:text-base leading-relaxed max-w-xl font-normal"
          >
            AI &amp; Data Science undergraduate stepping up to the crease with proven mastery in Java, Algorithmic Problem Solving, Generative AI pipelines, and modern full-stack development. Building high-performance, match-winning software solutions.
          </motion.p>

          {/* Cricket Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            {/* Start Innings CTA */}
            <a
              href="#ball-2"
              onMouseEnter={() => audio.playHover()}
              onClick={() => audio.playClick()}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-slate-950 transition-all duration-300 hover:scale-105 focus:outline-none shadow-lg"
              style={{
                background: 'linear-gradient(135deg, #fbbf24, #10b981, #00ffd1)',
                boxShadow: '0 0 30px rgba(16,185,129,0.35), 0 4px 20px rgba(251,191,36,0.2)',
              }}
            >
              <Play className="w-4 h-4 fill-slate-950" />
              Start Innings (Ball 2)
            </a>

            {/* Match Highlights CTA */}
            <a
              href="#ball-4"
              onMouseEnter={() => audio.playHover()}
              onClick={() => audio.playClick()}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm text-white border border-white/20 bg-slate-900/80 hover:border-emerald-400/50 hover:bg-emerald-500/10 hover:scale-105 backdrop-blur-md transition-all duration-300 shadow-lg"
            >
              Match Highlights
              <ArrowRight className="w-4 h-4 text-emerald-400" />
            </a>

            {/* View Official Match Poster CTA */}
            <button
              onClick={openPoster}
              onMouseEnter={() => audio.playHover()}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm text-yellow-300 border border-yellow-400/40 bg-yellow-500/10 hover:bg-yellow-500/20 hover:scale-105 backdrop-blur-md transition-all duration-300 shadow-[0_0_15px_rgba(251,191,36,0.15)]"
            >
              <ImageIcon className="w-4 h-4 text-yellow-400" />
              <span>Official Poster</span>
            </button>

            {/* Match Sheet / Resume Download */}
            <a
              href="#resume"
              onClick={triggerConfetti}
              onMouseEnter={() => audio.playHover()}
              className="inline-flex items-center gap-2 px-4 py-3.5 text-slate-300 hover:text-yellow-400 font-semibold text-sm transition-colors duration-200"
            >
              <Download className="w-4 h-4 text-yellow-400 animate-bounce" />
              CV Sheet
            </a>
          </motion.div>

          {/* Social Links & Match Scoreboard Telemetry */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="flex flex-wrap items-center gap-5 pt-4 border-t border-white/10"
          >
            <div className="flex items-center space-x-3">
              {[
                { href: 'https://github.com/vasanth4597', Icon: FaGithub, label: 'GitHub Profile', hover: 'hover:text-emerald-400 hover:border-emerald-400/40' },
                { href: 'https://www.linkedin.com/in/vasantharaj-s45', Icon: FaLinkedin, label: 'LinkedIn Profile', hover: 'hover:text-yellow-400 hover:border-yellow-400/40' },
                { href: 'mailto:vasanth.ai1931@gmail.com', Icon: Mail, label: 'Email Address', hover: 'hover:text-cyan-400 hover:border-cyan-400/40' },
              ].map(({ href, Icon, label, hover }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  onMouseEnter={() => audio.playHover()}
                  aria-label={label}
                  className={`p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:scale-110 transition-all duration-200 ${hover}`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            {/* Cricket Scoreboard Mini HUD */}
            <div className="flex items-center gap-2.5 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-emerald-500/20">
                <Award className="w-3.5 h-3.5 text-emerald-400" />
                <span>Strike Rate: <strong className="text-white font-bold">8.21* CGPA</strong></span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-yellow-500/20">
                <Code2 className="w-3.5 h-3.5 text-yellow-400" />
                <span>Innings: <strong className="text-white font-bold">3+ Builds</strong></span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-cyan-500/20">
                <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                <span>DSA Deliveries: <strong className="text-white font-bold">200+ Solved</strong></span>
              </div>
            </div>
          </motion.div>

        </div>

        {/* RIGHT COLUMN: Player Frameless Portrait with Stadium Aura */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: 'easeOut' }}
          className="lg:col-span-5 relative flex items-center justify-center lg:justify-end z-10"
        >
          {/* Stadium Atmospheric Glow Aura */}
          <div
            className="absolute pointer-events-none"
            style={{
              width: '130%',
              height: '130%',
              background:
                'radial-gradient(ellipse at 50% 45%, rgba(16, 185, 129, 0.18) 0%, rgba(251, 191, 36, 0.12) 40%, rgba(239, 68, 68, 0.08) 65%, transparent 80%)',
              filter: 'blur(45px)',
              zIndex: 0,
            }}
          />

          {/* Portrait Container */}
          <div
            className="relative w-full max-w-[420px] lg:max-w-[480px] flex items-end justify-center group"
            style={{ zIndex: 1 }}
          >
            {/* Clickable Floating Poster Preview Pill */}
            <button
              onClick={openPoster}
              className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-yellow-400/40 text-yellow-300 text-xs font-mono font-bold shadow-[0_0_15px_rgba(251,191,36,0.3)] hover:scale-105 transition-transform duration-200"
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-400 animate-pulse" />
              <span>🏏 View Match Day Poster</span>
            </button>

            <img
              src={profilePhoto}
              alt="Vasantharaj S"
              draggable={false}
              className="w-full h-auto max-h-[540px] md:max-h-[580px] object-contain object-bottom select-none drop-shadow-[0_15px_40px_rgba(0,0,0,0.85)]"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to bottom, black 0%, black 62%, rgba(0,0,0,0.7) 78%, rgba(0,0,0,0.2) 90%, transparent 100%), linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
                WebkitMaskComposite: 'source-in',
                maskImage:
                  'linear-gradient(to bottom, black 0%, black 62%, rgba(0,0,0,0.7) 78%, rgba(0,0,0,0.2) 90%, transparent 100%), linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
                maskComposite: 'intersect',
                filter: 'brightness(1.02) contrast(1.03) saturate(1.03)',
              }}
            />

            {/* Pitch Ground Bloom */}
            <div
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 pointer-events-none w-4/5 h-16 rounded-full"
              style={{
                background:
                  'radial-gradient(ellipse, rgba(16, 185, 129, 0.25) 0%, rgba(251, 191, 36, 0.12) 50%, transparent 80%)',
                filter: 'blur(22px)',
                zIndex: 2,
              }}
            />
          </div>
        </motion.div>

      </div>

      {/* FULL-RESOLUTION STADIUM POSTER LIGHTBOX MODAL */}
      <AnimatePresence>
        {isPosterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-xl"
            onClick={() => setIsPosterOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative max-w-4xl w-full bg-slate-950 border-2 border-yellow-400/50 rounded-3xl overflow-hidden shadow-[0_0_80px_rgba(251,191,36,0.3)]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-900/90 backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-yellow-300">
                  <div className="w-4 h-4 rounded-full bg-red-500 cricket-ball-shadow flex items-center justify-center text-[9px] text-white font-black">
                    🏏
                  </div>
                  <span>OFFICIAL CAREER MATCH POSTER · VASANTHARAJ S</span>
                </div>
                <button
                  onClick={() => setIsPosterOpen(false)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-red-500/20 hover:text-red-400 text-slate-300 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Poster Image Container */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                <img
                  src={posterImg}
                  alt="Vasantharaj - 6 Balls 6 Sections Infinite Possibilities"
                  className="w-full h-full object-contain object-center"
                />

                {/* Subtle Lens Flare */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-30 mix-blend-screen"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 30%, rgba(255,255,255,0.4) 0%, rgba(251,191,36,0.2) 30%, transparent 70%)',
                  }}
                />
              </div>

              {/* Modal Bottom Jump Navigation Bar */}
              <div className="p-4 sm:p-5 border-t border-white/10 bg-slate-900/90 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  <span>JUMP DIRECTLY TO ANY BALL:</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {ballNavigation.map((b) => (
                    <a
                      key={b.num}
                      href={b.href}
                      onClick={() => setIsPosterOpen(false)}
                      className="px-3 py-1.5 rounded-lg bg-red-600/90 hover:bg-emerald-500 text-white font-mono text-xs font-bold transition-all duration-200 hover:scale-105 shadow-[0_0_10px_rgba(239,68,68,0.4)]"
                    >
                      Ball {b.num}: {b.name}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

