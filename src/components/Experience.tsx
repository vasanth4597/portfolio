import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, MapPin, Users, Shield, Sparkles } from 'lucide-react';
import Interactive3DCard from './3d/Interactive3DCard';

const innings = [
  {
    role: "Software Engineer Intern",
    company: "Mimber Academy",
    inningsBadge: "First-Class Pro Debut",
    duration: "June 2024 - July 2024",
    location: "Remote Placement",
    isCurrent: false,
    wicketNumber: "01",
    runsAchievements: [
      "Batting Execution: Engineered clean UI modules, responsive components, and fluid layout frameworks using React.js and modern styling systems.",
      "Partnership & Teamwork: Participated in daily standups, coordinated strategy with mentors, and actively reviewed sprint code commits.",
      "Match-Winning Workflow: Implemented Git version control pipelines, automated CI/CD configurations, and agile sprint delivery cycles."
    ]
  },
  {
    role: "Software Engineer (Developer)",
    company: "ADIC (AMCET Digital Innovation Cell)",
    inningsBadge: "Current Inning · On-Strike",
    duration: "July 2026 - Present",
    location: "On-Campus / Innovation Cell",
    isCurrent: true,
    wicketNumber: "02",
    runsAchievements: [
      "Institutional Solutions: Engineering campus digital platforms, web portals, and software tools using React.js and modern web architectures.",
      "System Development: Designing responsive full-stack interfaces, modular state management, and optimized backend integrations.",
      "Engineering Leadership: Collaborating on tech initiatives, technical reviews, and rapid prototype sprints for institutional automation."
    ]
  }
];

export default function Experience() {
  return (
    <section id="ball-5" className="py-28 relative z-10 px-6 max-w-7xl mx-auto">
      {/* Fallback anchor for legacy #experience links */}
      <span id="experience" className="absolute top-0" />

      {/* Section Header */}
      <div className="text-center space-y-4 mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
          <div className="w-3.5 h-3.5 rounded-full bg-red-500 cricket-ball-shadow flex items-center justify-center text-[8px] text-white font-black">
            5
          </div>
          <span>BALL 5 · CAREER INNINGS &amp; SCORECARD</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
          Career Innings &amp;{' '}
          <span className="bg-gradient-to-r from-yellow-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(16,185,129,0.3)]">
            Professional Scorecard
          </span>
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-yellow-400 via-emerald-400 to-cyan-400 mx-auto rounded-full" />
        <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto">
          Side-by-side match scorecard of active software engineering roles and industry placements.
        </p>
      </div>

      {/* Side-by-Side 50/50 Grid (Left Half & Right Half) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-6xl mx-auto">
        {innings.map((exp, idx) => {
          const isRightSide = idx === 1;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: isRightSide ? 35 : -35, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="h-full flex flex-col"
            >
              <Interactive3DCard
                maxTilt={8}
                glowColor={exp.isCurrent ? "rgba(251, 191, 36, 0.35)" : "rgba(16, 185, 129, 0.25)"}
                className={`glass-card p-6 md:p-8 rounded-2xl border relative flex flex-col justify-between h-full overflow-hidden ${
                  exp.isCurrent
                    ? 'border-yellow-400/40 shadow-[0_0_25px_rgba(251,191,36,0.15)] bg-slate-900/60'
                    : 'border-white/10 hover:border-emerald-500/30'
                }`}
              >
                {/* Background decorative pitch light */}
                <div
                  className={`absolute -top-20 ${
                    isRightSide ? '-right-20 bg-yellow-500/10' : '-left-20 bg-emerald-500/10'
                  } w-44 h-44 rounded-full blur-3xl pointer-events-none`}
                />

                <div className="space-y-6 relative z-10">
                  {/* Top Scorecard Badge Bar */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-red-500 to-rose-700 flex items-center justify-center text-[10px] font-mono font-bold text-white ring-1 ring-yellow-400/60 shadow-[0_0_8px_#ef4444]">
                        #{exp.wicketNumber}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-yellow-400">
                        {exp.isCurrent ? (
                          <Sparkles className="w-3.5 h-3.5 text-yellow-400 animate-pulse" />
                        ) : (
                          <Shield className="w-3.5 h-3.5 text-yellow-400" />
                        )}
                        <span>{exp.inningsBadge}</span>
                      </div>
                    </div>

                    <span className={`text-[10px] font-mono px-2.5 py-1 rounded-full border font-bold ${
                      exp.isCurrent
                        ? 'bg-yellow-400/15 text-yellow-300 border-yellow-400/40 animate-pulse shadow-[0_0_10px_rgba(251,191,36,0.3)]'
                        : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                    }`}>
                      {exp.isCurrent ? '● Active Innings' : 'Completed Inning'}
                    </span>
                  </div>

                  {/* Header & Role Info */}
                  <div className="space-y-2">
                    <h3 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
                      {exp.role}
                    </h3>
                    <h4 className="text-base font-bold text-emerald-300">
                      {exp.company}
                    </h4>
                  </div>

                  {/* Duration & Location details */}
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-mono text-slate-400 py-2 border-y border-white/5">
                    <span className="flex items-center gap-1.5 text-yellow-300">
                      <Calendar className="w-3.5 h-3.5 text-yellow-400" />
                      {exp.duration}
                    </span>
                    <span className="flex items-center gap-1.5 text-cyan-300">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      {exp.location}
                    </span>
                  </div>

                  {/* Runs / Achievements List */}
                  <div className="space-y-3">
                    <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-yellow-400" />
                      Innings Deliverables &amp; Impact
                    </span>
                    <div className="space-y-2.5">
                      {exp.runsAchievements.map((task, taskIdx) => (
                        <div key={taskIdx} className="flex items-start gap-2.5 text-xs md:text-sm text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{task}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer stadium status */}
                <div className="pt-6 mt-6 border-t border-white/10 relative z-10 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="text-slate-400">{isRightSide ? "Right Half · Current Placement" : "Left Half · Prior Internship"}</span>
                  <span className={exp.isCurrent ? "text-yellow-400 font-bold" : "text-emerald-400"}>
                    {exp.isCurrent ? "ON STRIKE ★" : "MATCH RECORD ✓"}
                  </span>
                </div>
              </Interactive3DCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

