import { motion } from 'framer-motion';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { ARCHITECTURAL_EASE } from '../../utils/motion';

interface HeroEndStateProps {
  onReplay: () => void;
}

const DISCIPLINES = [
  { label: 'AI & GenAI', sub: 'Models · Prompts', pos: 'left-2 top-[16%] sm:left-4' },
  { label: 'Full-Stack', sub: 'React · APIs · SQL', pos: 'right-2 top-[22%] sm:right-4 text-right' },
  { label: 'Data Science', sub: 'Python · Analytics', pos: 'left-2 bottom-[28%] sm:left-4' },
  { label: 'Core CS', sub: 'Java · Algorithms', pos: 'right-2 bottom-[24%] sm:right-4 text-right' },
];

const SNAPSHOT = [
  { value: '09', label: 'Verified Certs' },
  { value: '13', label: 'GitHub Repos' },
  { value: '8.21', label: 'CGPA · AI & DS' },
];

export default function HeroEndState({ onReplay }: HeroEndStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.85, ease: ARCHITECTURAL_EASE }}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden px-5 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-8"
    >
      {/* Subtle architectural tonal halo matching Deep Forest & Warm Stone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(52, 72, 60, 0.55) 0%, rgba(23, 35, 31, 0.15) 54%, rgba(23, 35, 31, 0) 76%)',
        }}
      />

      {/* Top minimal status strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.22em] text-stone-grey">
        <span className="inline-flex items-center gap-2 text-champagne">
          <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
          <span>Introduction Complete</span>
        </span>
        <span className="hidden sm:inline">Vellore · India</span>
      </div>

      {/* Center Kinetic Architectural Crest & Discipline Constellation */}
      <div className="relative z-10 my-auto flex flex-1 items-center justify-center py-4 sm:py-6">
        <div className="relative flex h-[230px] w-[230px] items-center justify-center sm:h-[300px] sm:w-[300px] lg:h-[330px] lg:w-[330px]">
          {/* Outer slow-rotating compass ring */}
          <motion.svg
            viewBox="0 0 360 360"
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 72, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <circle
              cx="180"
              cy="180"
              r="168"
              fill="none"
              stroke="#39443D"
              strokeWidth="1"
            />
            <circle
              cx="180"
              cy="180"
              r="158"
              fill="none"
              stroke="#D6C6A5"
              strokeWidth="0.9"
              strokeOpacity="0.45"
              strokeDasharray="2 12"
            />
            <circle cx="180" cy="12" r="3.2" fill="#D6C6A5" />
            <circle cx="348" cy="180" r="2.2" fill="#F0EEE7" fillOpacity="0.7" />
            <circle cx="180" cy="348" r="2.2" fill="#D6C6A5" fillOpacity="0.55" />
          </motion.svg>

          {/* Inner counter-rotating meridian ellipses */}
          <motion.svg
            viewBox="0 0 360 360"
            aria-hidden="true"
            animate={{ rotate: -360 }}
            transition={{ duration: 96, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <ellipse
              cx="180"
              cy="180"
              rx="142"
              ry="72"
              transform="rotate(-28 180 180)"
              fill="none"
              stroke="#D6C6A5"
              strokeOpacity="0.32"
              strokeWidth="0.9"
            />
            <ellipse
              cx="180"
              cy="180"
              rx="132"
              ry="92"
              transform="rotate(34 180 180)"
              fill="none"
              stroke="#A49B89"
              strokeOpacity="0.22"
              strokeWidth="0.8"
            />
          </motion.svg>

          {/* Central Glass-Stone Monogram Medallion */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12, ease: ARCHITECTURAL_EASE }}
            className="relative flex h-[126px] w-[126px] flex-col items-center justify-center rounded-full border border-champagne/40 bg-forest-muted/55 shadow-2xl backdrop-blur-md sm:h-[156px] sm:w-[156px]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-full border border-ivory/10"
            />
            <span className="font-display-serif text-[46px] font-light italic leading-none tracking-[-0.04em] text-champagne sm:text-[58px]">
              VS
            </span>
            <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.26em] text-ivory/75 sm:text-[9px]">
              AI · Full-Stack
            </span>
          </motion.div>
        </div>

        {/* Quiet Floating Discipline Annotations (Desktop & Tablet) */}
        <div className="pointer-events-none absolute inset-0 hidden sm:block">
          {DISCIPLINES.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + idx * 0.08, duration: 0.55, ease: ARCHITECTURAL_EASE }}
              className={`absolute ${item.pos}`}
            >
              <div className="border-t border-champagne/35 pt-1.5">
                <p className="font-display-serif text-[18px] font-normal leading-none text-ivory">
                  {item.label}
                </p>
                <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.16em] text-stone-grey">
                  {item.sub}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Verified Snapshot & Direct Replay / Explore Bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.65, ease: ARCHITECTURAL_EASE }}
        className="relative z-10 space-y-4 border-t border-darkBorder/80 pt-4"
      >
        <div className="grid grid-cols-3 divide-x divide-darkBorder/70">
          {SNAPSHOT.map((s) => (
            <div key={s.label} className="px-2 first:pl-0 last:pr-0 text-center sm:text-left sm:px-4">
              <div className="font-display-serif tabular-nums-lining text-[28px] font-normal leading-none text-white sm:text-[32px]">
                {s.value}
              </div>
              <div className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.16em] text-stone-grey sm:text-[9px]">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-2 border border-darkBorder bg-forest/80 px-4 py-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-ivory transition-colors hover:border-champagne hover:text-champagne"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Replay Intro</span>
          </button>

          <a
            href="#credentials"
            className="inline-flex items-center gap-1.5 border-b border-champagne/45 pb-0.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-champagne transition-colors hover:border-ivory hover:text-ivory"
          >
            <span>View Credentials</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
