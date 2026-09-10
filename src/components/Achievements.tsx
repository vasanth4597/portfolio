import { motion } from 'framer-motion';
import { Code2, GraduationCap, Flame, Sparkles, Trophy } from 'lucide-react';
import Interactive3DCard from './3d/Interactive3DCard';

const careerMilestones = [
  {
    title: "8.21 Academic Strike Rate",
    milestoneType: "Season Century Knock",
    desc: "Maintained a high-scoring 8.21 CGPA across rigorous semesters in Artificial Intelligence, Data Science, and Computer Science theory.",
    icon: GraduationCap,
    gradient: "from-yellow-500 via-amber-500 to-emerald-500",
    glow: "rgba(251, 191, 36, 0.3)"
  },
  {
    title: "3+ Match-Winning Builds",
    milestoneType: "Production Deliveries",
    desc: "Successfully built and deployed live platforms: ATS Resume Analyzer (AI POTM), Fitness Tracker Analytics, and Price Scraper Engine.",
    icon: Code2,
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    glow: "rgba(16, 185, 129, 0.3)"
  },
  {
    title: "200+ Algorithmic Wickets",
    milestoneType: "DSA & Problem Solving",
    desc: "Consistent competitive programming practice solving complex Dynamic Programming, Graphs, and asymptotic time-space challenges.",
    icon: Flame,
    gradient: "from-red-500 via-rose-500 to-yellow-500",
    glow: "rgba(239, 68, 68, 0.3)"
  },
  {
    title: "AI & GenAI Masterclass",
    milestoneType: "Tactical Specialization",
    desc: "Mastered LLM prompt architectures, Retrieval-Augmented Generation (RAG) pipelines, Gemini API integrations, and Python data science.",
    icon: Sparkles,
    gradient: "from-purple-500 via-indigo-500 to-cyan-500",
    glow: "rgba(168, 85, 247, 0.3)"
  }
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative z-10 px-6 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center space-y-4 mb-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-300 text-xs font-mono font-bold">
          <Trophy className="w-3.5 h-3.5 text-yellow-400" />
          <span>CAREER MILESTONES &amp; TROPHY HONORS</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
          Key Milestones &amp;{' '}
          <span className="bg-gradient-to-r from-yellow-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(251,191,36,0.3)]">
            Match Highlights
          </span>
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-yellow-400 via-emerald-400 to-cyan-400 mx-auto rounded-full" />
        <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto">
          Distinguished engineering milestones, high batting averages, and disciplined problem-solving achievements.
        </p>
      </div>

      {/* 3D Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {careerMilestones.map((ach, index) => {
          const Icon = ach.icon;
          return (
            <motion.div
              key={ach.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Interactive3DCard
                maxTilt={10}
                glowColor={ach.glow}
                className="glass-card p-6 md:p-8 rounded-2xl flex flex-col sm:flex-row gap-5 items-start border border-white/10 h-full relative overflow-hidden"
              >
                {/* Animated Icon Frame */}
                <div className={`p-4 rounded-xl bg-gradient-to-br ${ach.gradient} text-white shrink-0 shadow-lg`}>
                  <Icon className="w-6 h-6 animate-pulse-slow" />
                </div>

                {/* Text content */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-yellow-400 uppercase tracking-wider bg-white/5 px-2 py-0.5 rounded border border-white/5">
                      {ach.milestoneType}
                    </span>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-white">
                    {ach.title}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-400 leading-relaxed font-normal">
                    {ach.desc}
                  </p>
                </div>
              </Interactive3DCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

