import { motion } from 'framer-motion';
import { Award, FolderGit2, Calendar, GraduationCap, Briefcase, Zap, Shield, Target } from 'lucide-react';
import Interactive3DCard from './3d/Interactive3DCard';

const playerStats = [
  { label: 'Season Strike Rate', value: '8.21', subtext: '/ 10 CGPA', icon: Award, color: 'text-yellow-400', glow: 'rgba(251, 191, 36, 0.3)' },
  { label: 'Match Winning Builds', value: '3+', subtext: 'Live Deployed', icon: FolderGit2, color: 'text-emerald-400', glow: 'rgba(16, 185, 129, 0.3)' },
  { label: 'Pro Internship Debut', value: '1', subtext: 'Mimber Academy', icon: Briefcase, color: 'text-cyan-400', glow: 'rgba(0, 255, 209, 0.3)' },
  { label: 'Core Player Specialty', value: 'AI & DS', subtext: 'B.Tech Specialization', icon: GraduationCap, color: 'text-rose-400', glow: 'rgba(244, 63, 94, 0.3)' },
];

export default function About() {
  return (
    <section id="ball-2" className="py-28 relative z-10 px-6 max-w-7xl mx-auto">
      {/* Fallback anchor for legacy #about links */}
      <span id="about" className="absolute top-0" />

      {/* Section Header */}
      <div className="text-center space-y-4 mb-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-300 text-xs font-mono font-bold">
          <div className="w-3.5 h-3.5 rounded-full bg-red-500 cricket-ball-shadow flex items-center justify-center text-[8px] text-white font-black">
            2
          </div>
          <span>BALL 2 · OFFICIAL PLAYER PROFILE CARD</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
          Player Profile &{' '}
          <span className="bg-gradient-to-r from-yellow-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(16,185,129,0.3)]">
            Player Card
          </span>
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-yellow-400 via-emerald-400 to-cyan-400 mx-auto rounded-full" />
        <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto">
          Official engineering player dossier detailing technical attributes, match fitness, and academic pedigree.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Player Bio & Academic Franchise */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Main Player Profile Dossier Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Interactive3DCard
              maxTilt={8}
              glowColor="rgba(251, 191, 36, 0.2)"
              className="glass-card p-8 rounded-2xl border border-white/10 space-y-6 relative overflow-hidden"
            >
              {/* Broadcast Player Banner Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-gradient-to-br from-red-500 to-rose-700 text-white shadow-lg">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-yellow-400 uppercase tracking-widest block">
                      Player Classification
                    </span>
                    <h3 className="text-xl md:text-2xl font-black text-white">
                      All-Rounder <span className="text-emerald-400 font-normal text-base">(Full-Stack &amp; AI)</span>
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-mono font-bold text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>IN-FORM &amp; MATCH-READY</span>
                </div>
              </div>

              {/* Bio Details */}
              <div className="space-y-4 text-slate-300 text-sm md:text-base leading-relaxed font-normal">
                <p>
                  High-caliber Artificial Intelligence &amp; Data Science undergraduate playing on the front foot. Passionate about software engineering, Generative AI pipelines, and executing complex algorithmic game plans with high precision.
                </p>
                <p className="text-slate-400">
                  Combining disciplined batting fundamentals (clean OOP architecture, React.js, and scalable full-stack development) with sharp bowling variations (LLM agents, RAG architectures, and data analysis) to deliver match-winning digital products.
                </p>
              </div>

              {/* Player Attributes Matrix */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block flex items-center gap-1.5">
                    <Zap className="w-3 h-3 text-yellow-400" />
                    Batting Technique
                  </span>
                  <span className="text-xs font-semibold text-white">
                    Clean Architecture, React SPA, Java OOP
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-slate-400 font-bold block flex items-center gap-1.5">
                    <Target className="w-3 h-3 text-emerald-400" />
                    Bowling Accuracy
                  </span>
                  <span className="text-xs font-semibold text-white">
                    Generative AI, DSA, Data Pipelines
                  </span>
                </div>
              </div>
            </Interactive3DCard>
          </motion.div>

          {/* Academic Franchise / Credentials Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <Interactive3DCard
              maxTilt={8}
              glowColor="rgba(16, 185, 129, 0.2)"
              className="glass-card p-8 rounded-2xl border border-white/10 space-y-5"
            >
              <h3 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                Academic Franchise &amp; Training Ground
              </h3>

              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-4">
                  <div>
                    <h4 className="font-bold text-white text-base md:text-lg">
                      B.Tech in Artificial Intelligence &amp; Data Science
                    </h4>
                    <p className="text-slate-400 text-sm">
                      Annai Mira College of Engineering and Technology
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono font-semibold px-3 py-1 rounded-full bg-yellow-400/10 text-yellow-300 border border-yellow-400/30 self-start sm:self-center">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>2023 - 2027 Season</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <div className="p-2.5 rounded-xl bg-yellow-400/10 border border-yellow-400/30 text-yellow-300">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-slate-400">Match Strike Rate</p>
                    <p className="font-bold text-white text-sm md:text-base">
                      Cumulative Academic CGPA: <span className="text-yellow-300 font-mono font-black text-lg">8.21 / 10</span>
                    </p>
                  </div>
                </div>
              </div>
            </Interactive3DCard>
          </motion.div>

        </div>

        {/* Right Column: 3D Player Stats & Key Highlights Grid */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          {playerStats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Interactive3DCard
                  maxTilt={14}
                  glowColor={stat.glow}
                  className="glass-card p-6 rounded-2xl border border-white/10 flex flex-col justify-between h-[190px]"
                >
                  <div className="flex justify-between items-center">
                    <div className={`p-2.5 rounded-xl bg-white/5 border border-white/10 ${stat.color} shadow-md`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[9px] font-mono uppercase text-slate-500 font-bold">
                      STAT #{idx + 1}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-2xl md:text-3xl font-extrabold text-white flex items-baseline gap-1 font-mono">
                      {stat.value}
                      <span className="text-xs font-normal text-slate-400 font-sans">{stat.subtext}</span>
                    </div>
                    <p className="text-xs font-medium text-slate-300">
                      {stat.label}
                    </p>
                  </div>
                </Interactive3DCard>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

