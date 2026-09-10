import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, LayoutTemplate, BrainCircuit, Layers, Flame } from 'lucide-react';
import Interactive3DCard from './3d/Interactive3DCard';
import { audio } from '../utils/audioFX';

const skillCategories = [
  { id: 'all', label: 'All Match Stats', icon: Layers },
  { id: 'batting', label: 'Batting (Frontend & UI)', icon: LayoutTemplate },
  { id: 'bowling', label: 'Bowling (AI & Data)', icon: BrainCircuit },
  { id: 'all-rounder', label: 'All-Rounder (Core CS & Languages)', icon: Code2 },
];

interface CricketSkillItem {
  name: string;
  cricketRole: string; // e.g. "Batting Technique", "Bowling Line & Length", "Match Intelligence"
  category: 'batting' | 'bowling' | 'all-rounder';
  strikeRate: number; // 0 - 100 percentage
  badgeColor: string;
  desc: string;
  shotTags: string[];
}

const skillsList: CricketSkillItem[] = [
  // All-Rounder & Languages
  {
    name: 'Java',
    cricketRole: 'Batting Technique (Core Defense & Power)',
    category: 'all-rounder',
    strikeRate: 92,
    badgeColor: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
    desc: 'Deep object-oriented architecture, Collections framework, multithreading resilience, and memory-efficient algorithmic implementations.',
    shotTags: ['OOP Architecture', 'Collections', 'Multithreading', 'Generics']
  },
  {
    name: 'Data Structures & Algorithms',
    cricketRole: 'Pitch Reading & Match Tactics',
    category: 'all-rounder',
    strikeRate: 90,
    badgeColor: 'text-rose-400 bg-rose-400/10 border-rose-400/30',
    desc: 'Dynamic Programming, Trees, Graph traversals, Two-Pointers, Sliding Windows, and asymptotic time-space runtime optimizations.',
    shotTags: ['DP & Recursion', 'Trees/Graphs', 'Big-O Optimization', '200+ Solved']
  },
  {
    name: 'Object-Oriented Programming (OOP)',
    cricketRole: 'Defensive Wall & Foundation',
    category: 'all-rounder',
    strikeRate: 92,
    badgeColor: 'text-pink-400 bg-pink-400/10 border-pink-400/30',
    desc: 'Encapsulation, Inheritance, Polymorphism, Abstraction, Design Patterns, and decoupled maintainable software architecture.',
    shotTags: ['Inheritance', 'Polymorphism', 'Encapsulation', 'SOLID Principles']
  },
  {
    name: 'SQL & Database Systems',
    cricketRole: 'Wicket-to-Wicket Field Placement',
    category: 'all-rounder',
    strikeRate: 86,
    badgeColor: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30',
    desc: 'Relational schema modeling, ACID transactions, complex joins, subqueries, grouping aggregations, and query indexing optimizations.',
    shotTags: ['PostgreSQL/MySQL', 'Schema Design', 'ACID Rules', 'Normalization']
  },
  // Batting (Frontend)
  {
    name: 'React.js & Three.js',
    cricketRole: 'Strike Rotation & Boundary Hitting',
    category: 'batting',
    strikeRate: 90,
    badgeColor: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/30',
    desc: 'Modern SPA development, component architecture, custom hooks, context state management, and 3D WebGL canvas scene rendering.',
    shotTags: ['React Hooks', 'Context API', 'Three.js 3D', 'Virtual DOM']
  },
  {
    name: 'Tailwind CSS & Framer Motion',
    cricketRole: 'Field Agility & Reflexes',
    category: 'batting',
    strikeRate: 94,
    badgeColor: 'text-teal-400 bg-teal-400/10 border-teal-400/30',
    desc: 'Utility-first styling systems, responsive multi-device layouts, dark/light theme switching, micro-interactions, and glassmorphism styling.',
    shotTags: ['Framer Motion', 'Glassmorphism', 'Responsive Layouts', 'Smooth UI']
  },
  {
    name: 'JavaScript (ES6+)',
    cricketRole: 'Powerplay Acceleration & Timing',
    category: 'batting',
    strikeRate: 88,
    badgeColor: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30',
    desc: 'Asynchronous event loops, Web Audio API, Promises, async/await, DOM manipulations, closures, and modern ESNext features.',
    shotTags: ['Web Audio', 'Async/Await', 'DOM APIs', 'Event Loop']
  },
  // Bowling (AI & Data Science)
  {
    name: 'Python',
    cricketRole: 'Line & Length Bowling Precision',
    category: 'bowling',
    strikeRate: 88,
    badgeColor: 'text-sky-400 bg-sky-400/10 border-sky-400/30',
    desc: 'Data analysis scripting, NumPy numerical arrays, Pandas DataFrames, Scikit-learn models, and automated engineering pipelines.',
    shotTags: ['NumPy', 'Pandas', 'Scikit-learn', 'Automation']
  },
  {
    name: 'Generative AI & LLMs',
    cricketRole: 'Match Intelligence & Decision Engine',
    category: 'bowling',
    strikeRate: 89,
    badgeColor: 'text-purple-400 bg-purple-400/10 border-purple-400/30',
    desc: 'Large Language Model integrations, structured prompt engineering, Retrieval-Augmented Generation (RAG) pipelines, and Gemini API solutions.',
    shotTags: ['Prompt Engineering', 'RAG Pipelines', 'Gemini API', 'LLM Agents']
  },
  {
    name: 'Machine Learning Foundations',
    cricketRole: 'Bowling Variations & Seam Delivery',
    category: 'bowling',
    strikeRate: 82,
    badgeColor: 'text-indigo-400 bg-indigo-400/10 border-indigo-400/30',
    desc: 'Supervised and unsupervised learning, linear & logistic regression, classification trees, and model evaluation metrics.',
    shotTags: ['Classification', 'Regression', 'Feature Engineering', 'Model Tuning']
  },
  {
    name: 'Data Analytics & EDA',
    cricketRole: 'Wagon Wheel Match Analytics',
    category: 'bowling',
    strikeRate: 86,
    badgeColor: 'text-blue-400 bg-blue-400/10 border-blue-400/30',
    desc: 'Exploratory Data Analysis (EDA), statistical pattern recognition, feature distribution analysis, and business intelligence reporting.',
    shotTags: ['Exploratory Analysis', 'Data Cleaning', 'Visualization', 'Inference']
  }
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = activeCategory === 'all'
    ? skillsList
    : skillsList.filter((s) => s.category === activeCategory);

  const handleTabChange = (id: string) => {
    audio.playClick();
    setActiveCategory(id);
  };

  return (
    <section id="ball-3" className="py-28 relative z-10 px-6 max-w-7xl mx-auto">
      {/* Fallback anchor for legacy #skills links */}
      <span id="skills" className="absolute top-0" />

      {/* Section Header */}
      <div className="text-center space-y-4 mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
          <div className="w-3.5 h-3.5 rounded-full bg-red-500 cricket-ball-shadow flex items-center justify-center text-[8px] text-white font-black">
            3
          </div>
          <span>BALL 3 · BATTING &amp; BOWLING TECHNICAL STATS</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
          Batting &amp; Bowling{' '}
          <span className="bg-gradient-to-r from-yellow-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(16,185,129,0.3)]">
            Match Statistics
          </span>
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-yellow-400 via-emerald-400 to-cyan-400 mx-auto rounded-full" />
        <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto">
          Quantitative assessment of engineering strike rates, bowling accuracy, and all-rounder game intelligence.
        </p>
      </div>

      {/* Cricket Category Filter Tabs */}
      <div className="flex flex-wrap justify-center items-center gap-2.5 mb-12">
        {skillCategories.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => handleTabChange(cat.id)}
              onMouseEnter={() => audio.playHover()}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-red-600/40 via-yellow-500/30 to-emerald-600/30 border border-yellow-400 text-white shadow-[0_0_20px_rgba(251,191,36,0.25)] scale-[1.03]'
                  : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              <Icon className="w-4 h-4 text-yellow-400" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* 3D Skills Broadcast Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence>
          {filteredSkills.map((skill, index) => (
            <motion.div
              layout
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
            >
              <Interactive3DCard
                maxTilt={10}
                glowColor="rgba(16, 185, 129, 0.2)"
                className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col justify-between h-full space-y-4"
              >
                <div className="space-y-3">
                  {/* Skill Name & Cricket Role Badge */}
                  <div className="space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-extrabold text-lg text-white group-hover:text-yellow-300 transition-colors">
                        {skill.name}
                      </h3>
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border shrink-0 ${skill.badgeColor}`}
                      >
                        {skill.strikeRate}% S/R
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-400">
                      <Flame className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
                      <span className="truncate">{skill.cricketRole}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-400 text-xs leading-relaxed font-normal">
                    {skill.desc}
                  </p>
                </div>

                {/* Animated Strike Rate Gauge */}
                <div className="space-y-2 pt-2 border-t border-white/5">
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                    <span>Control &amp; Execution Accuracy</span>
                    <span className="text-yellow-400 font-bold">{skill.strikeRate}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.strikeRate}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-red-500 via-yellow-400 to-emerald-400 shadow-[0_0_8px_#f59e0b]"
                    />
                  </div>
                </div>

                {/* Tactical Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {skill.shotTags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-mono bg-white/5 text-slate-300 px-2 py-0.5 rounded border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Interactive3DCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

