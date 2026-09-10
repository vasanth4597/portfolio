import { Trophy, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { audio } from '../utils/audioFX';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#030014]/90 backdrop-blur-xl py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Branding logo */}
        <div className="flex items-center space-x-3">
          <div className="relative w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-rose-700 border border-red-400/50 shadow-[0_0_12px_rgba(239,68,68,0.5)] flex items-center justify-center">
            <Trophy className="w-4 h-4 text-yellow-300" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-base tracking-tight bg-gradient-to-r from-yellow-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent">
              VASANTHARAJ S
            </span>
            <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-widest">
              6 Balls · 1 Innings · Career
            </span>
          </div>
        </div>

        {/* Info */}
        <p className="text-xs font-mono text-slate-400 text-center md:text-left flex items-center gap-1.5">
          <span>&copy; {currentYear} Vasantharaj S. Software Engineer &amp; AI Specialist · Match-Ready.</span>
        </p>

        {/* Quick Socials */}
        <div className="flex items-center space-x-3">
          <a
            href="https://github.com/vasanth4597"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => audio.playHover()}
            className="p-2.5 rounded-xl border border-white/10 text-slate-400 hover:text-yellow-400 hover:border-yellow-400/40 hover:scale-110 transition-all duration-200"
            aria-label="GitHub"
          >
            <FaGithub className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/vasantharaj-s45"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => audio.playHover()}
            className="p-2.5 rounded-xl border border-white/10 text-slate-400 hover:text-emerald-400 hover:border-emerald-400/40 hover:scale-110 transition-all duration-200"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="w-4 h-4" />
          </a>
          <a
            href="mailto:vasanth.ai1931@gmail.com"
            onMouseEnter={() => audio.playHover()}
            className="p-2.5 rounded-xl border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/40 hover:scale-110 transition-all duration-200"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

