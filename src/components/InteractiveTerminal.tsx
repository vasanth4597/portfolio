import { useState, useRef, useEffect, type KeyboardEvent } from 'react';
import { Maximize2, Minimize2, CornerDownLeft, Shield } from 'lucide-react';
import confetti from 'canvas-confetti';
import { audio } from '../utils/audioFX';

interface OutputLine {
  text: string;
  type: 'cmd' | 'output' | 'success' | 'warning' | 'info' | 'ascii';
}

const initialHistory: OutputLine[] = [
  { text: '======================================================================', type: 'ascii' },
  { text: '  🏏 VASANTHARAJ.OS // DUGOUT STRATEGY & TELEMETRY TERMINAL v4.2', type: 'ascii' },
  { text: '  Match Inning 01 · Type "help" or "score" to inspect match telemetry.', type: 'info' },
  { text: '======================================================================', type: 'ascii' },
];

export default function InteractiveTerminal() {
  const [history, setHistory] = useState<OutputLine[]>(initialHistory);
  const [inputVal, setInputVal] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    audio.playClick();

    const newHistory: OutputLine[] = [...history, { text: `$ ${rawCmd}`, type: 'cmd' }];

    if (!cmd) {
      setHistory(newHistory);
      return;
    }

    switch (cmd) {
      case 'help':
        newHistory.push(
          { text: 'AVAILABLE STRATEGY COMMANDS:', type: 'info' },
          { text: '  score        - Print current match scorecard & career strike rate', type: 'output' },
          { text: '  about        - View professional player profile & background', type: 'output' },
          { text: '  skills       - Inspect batting technique & bowling stats', type: 'output' },
          { text: '  projects     - View Player of the Match highlights & builds', type: 'output' },
          { text: '  experience   - Display engineering internship innings', type: 'output' },
          { text: '  cgpa         - Check academic strike rate (8.21 / 10)', type: 'output' },
          { text: '  socials      - Print GitHub, LinkedIn, and Email channels', type: 'output' },
          { text: '  clear        - Clear console output', type: 'output' },
          { text: '  sudo hire    - Execute match-winning engineering draft contract 🎉', type: 'success' }
        );
        break;

      case 'score':
      case 'scorecard':
        newHistory.push(
          { text: '🏏 LIVE MATCH SCORECARD — VASANTHARAJ S (INNINGS 01)', type: 'info' },
          { text: '  Status:        NOT OUT (In-Form & Match-Ready)', type: 'success' },
          { text: '  Strike Rate:   8.21 CGPA / 10.0', type: 'output' },
          { text: '  Live Builds:   3+ Production Platforms', type: 'output' },
          { text: '  DSA Solved:    200+ Algorithmic Challenges (O(N) optimal)', type: 'output' },
          { text: '  Partnerships:  Software Engineer Intern @ Mimber Academy', type: 'output' }
        );
        break;

      case 'about':
        newHistory.push(
          { text: 'Vasantharaj S - B.Tech AI & Data Science Student (2023 - 2027)', type: 'info' },
          { text: 'Academic Franchise: Annai Mira College of Engineering and Technology', type: 'output' },
          { text: 'Player Specialty: All-Rounder combining Java OOP & clean full-stack architecture with Generative AI & ML pipelines.', type: 'output' }
        );
        break;

      case 'skills':
        newHistory.push(
          { text: 'BATTING:     Java (92% Tech), React.js & Three.js (90% S/R), Tailwind & Motion (94% Agility)', type: 'output' },
          { text: 'BOWLING:     Python (88% Accuracy), Generative AI & RAG (89% Intelligence), ML Models (82%)', type: 'output' },
          { text: 'FIELDING:    SQL & Database Systems (86%), EDA & Analytics (86%), System Architecture (90%)', type: 'output' }
        );
        break;

      case 'projects':
        newHistory.push(
          { text: '1. ATS Resume Analyzer  -> [POTM Winner] AI resume keyword matching (React, Gemini AI)', type: 'info' },
          { text: '2. Fitness Tracker      -> [Run Chase] Realtime caloric & workout habits telemetry', type: 'info' },
          { text: '3. Price Comparison Hub -> [Strategic Knock] Cross-store e-commerce web scraper', type: 'info' }
        );
        break;

      case 'experience':
        newHistory.push(
          { text: '1. ROLE:    Software Engineer (Developer) [Active Inning]', type: 'info' },
          { text: '   TEAM:    ADIC (AMCET Digital Innovation Cell) | July 2026 - Present', type: 'output' },
          { text: '   INNINGS: Engineering institutional web applications & tools with React', type: 'output' },
          { text: '2. ROLE:    Software Engineer Intern (First-Class Pro Debut)', type: 'info' },
          { text: '   TEAM:    Mimber Academy (Remote) | June 2024 - July 2024', type: 'output' },
          { text: '   INNINGS: Built responsive UI modules, conducted sprint reviews, applied Git CI/CD', type: 'output' }
        );
        break;

      case 'cgpa':
        newHistory.push({
          text: '★ Season Strike Rate: 8.21 / 10 CGPA (Consistent academic performance throughout all semesters)',
          type: 'success',
        });
        break;

      case 'socials':
        newHistory.push(
          { text: 'GitHub:   https://github.com/vasanth4597', type: 'output' },
          { text: 'LinkedIn: https://www.linkedin.com/in/vasantharaj-s45', type: 'output' },
          { text: 'Email:    vasanth.ai1931@gmail.com', type: 'output' }
        );
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      case 'sudo hire':
      case 'hire':
        audio.playSuccess();
        confetti({
          particleCount: 160,
          spread: 90,
          origin: { y: 0.6 },
          colors: ['#ef4444', '#10b981', '#f59e0b', '#00ffd1', '#bd00ff'],
        });
        newHistory.push(
          { text: '🏆 MATCH-WINNING CONTRACT INITIATED: SIGNING BONUS ACTIVATED 🏆', type: 'success' },
          { text: 'Outstanding decision! You just added an in-form all-rounder engineer to your starting XI.', type: 'success' },
          { text: 'Direct transmission: vasanth.ai1931@gmail.com | Status: Match-Ready for Opportunities', type: 'info' }
        );
        break;

      default:
        newHistory.push({
          text: `Command not recognized: "${rawCmd}". Type "help" or "score" for available commands.`,
          type: 'warning',
        });
    }

    setHistory(newHistory);
    setInputVal('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    audio.playKey();
    if (e.key === 'Enter') {
      executeCommand(inputVal);
    }
  };

  return (
    <div
      className={`glass-card rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-2xl transition-all duration-300 font-mono ${
        isExpanded ? 'h-[500px]' : 'h-[360px]'
      }`}
    >
      {/* Terminal Title Bar */}
      <div className="bg-slate-900/95 px-4 py-3 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80 hover:opacity-100 transition-opacity" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:opacity-100 transition-opacity" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/80 hover:opacity-100 transition-opacity" />
          <div className="flex items-center gap-1.5 ml-2 text-xs text-slate-300 font-semibold">
            <Shield className="w-3.5 h-3.5 text-yellow-400" />
            <span className="text-yellow-300">vasantharaj@dugout-strategy:~$</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            title={isExpanded ? 'Contract Terminal' : 'Expand Terminal'}
          >
            {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Quick Action Chips Bar */}
      <div className="bg-slate-950/60 px-4 py-2 border-b border-white/5 flex items-center gap-1.5 overflow-x-auto no-scrollbar text-xs">
        <span className="text-[10px] text-yellow-400 uppercase tracking-wider font-bold shrink-0 mr-1">Tactic:</span>
        {['help', 'score', 'about', 'skills', 'projects', 'sudo hire'].map((quickCmd) => (
          <button
            key={quickCmd}
            onClick={() => executeCommand(quickCmd)}
            className={`shrink-0 px-2 py-0.5 rounded-md text-[11px] font-semibold transition-all ${
              quickCmd === 'sudo hire'
                ? 'bg-gradient-to-r from-red-500 to-yellow-400 text-slate-950 font-bold shadow-sm hover:scale-105'
                : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-yellow-300 border border-white/5'
            }`}
          >
            {quickCmd}
          </button>
        ))}
      </div>

      {/* Terminal Screen / Output Body */}
      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className="p-4 overflow-y-auto space-y-1.5 text-xs h-[calc(100%-88px)] bg-slate-950/80"
      >
        {history.map((line, idx) => {
          let style = 'text-slate-300';
          if (line.type === 'cmd') style = 'text-yellow-300 font-bold';
          if (line.type === 'success') style = 'text-emerald-400 font-bold';
          if (line.type === 'warning') style = 'text-amber-400';
          if (line.type === 'info') style = 'text-cyan-300 font-semibold';
          if (line.type === 'ascii') style = 'text-slate-500';

          return (
            <div key={idx} className={`leading-relaxed break-words ${style}`}>
              {line.text}
            </div>
          );
        })}

        {/* Active Input Line */}
        <div className="flex items-center gap-2 pt-1 text-slate-100">
          <span className="text-yellow-400 font-bold">$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type strategy command (e.g. 'score' or 'sudo hire')..."
            className="flex-1 bg-transparent border-none outline-none text-xs text-white font-mono placeholder:text-slate-600 focus:ring-0"
            autoFocus
          />
          <button
            onClick={() => executeCommand(inputVal)}
            className="text-slate-500 hover:text-yellow-400 p-1"
            title="Execute command"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

