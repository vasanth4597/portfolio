import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

type Segment =
  | { kind: 'serif'; text: string }
  | { kind: 'outline'; text: string }
  | { kind: 'solid'; text: string };

const SEGMENTS: Segment[] = [
  { kind: 'serif', text: 'Intelligent Systems' },
  { kind: 'outline', text: 'AI & DATA SCIENCE' },
  { kind: 'solid', text: '06 Shipped Works' },
  { kind: 'serif', text: 'Thoughtful Craft' },
  { kind: 'outline', text: 'FULL-STACK PRODUCT' },
  { kind: 'solid', text: '09 Verified Certs' },
];

function CompassMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0 text-[#111419] sm:h-4 sm:w-4"
      fill="none"
    >
      <path
        d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <circle cx="12" cy="12" r="1.8" fill="currentColor" />
    </svg>
  );
}

export default function EditorialRibbon() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start end', 'end start'],
  });

  // Gentle horizontal drift bridging Botanical Moss -> Gallery Obsidian
  const driftX = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);

  return (
    <div
      ref={wrapperRef}
      aria-label="Core engineering disciplines and highlights"
      className="relative z-20 overflow-x-clip"
      style={{
        background: 'linear-gradient(180deg, #1D2B26 0%, #1D2B26 50%, #111419 50%, #111419 100%)',
      }}
    >
      <div
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 5%, black 16%, black 84%, rgba(0,0,0,0.5) 95%, transparent 100%)',
          maskImage:
            'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.5) 5%, black 16%, black 84%, rgba(0,0,0,0.5) 95%, transparent 100%)',
        }}
        className="ribbon-front-group relative w-full overflow-hidden border-y-[1.5px] border-[#111419]/85 bg-[#C8A97E] py-1 transition-colors duration-300 hover:border-[#111419]"
      >
        {/* Crisp inset double-hairline frame */}
        <div className="border-y border-[#111419]/25 py-3 sm:py-3.5">
          <motion.div style={{ x: driftX }} className="flex w-full justify-start">
            <div className="ribbon-front-track flex items-center whitespace-nowrap">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  aria-hidden={dup === 1 ? 'true' : undefined}
                  className="flex shrink-0 items-center gap-7 pr-7 sm:gap-10 sm:pr-10"
                >
                  {[0, 1].map((rep) =>
                    SEGMENTS.map((seg, i) => (
                      <div
                        key={`${dup}-${rep}-${i}`}
                        className="flex shrink-0 items-center gap-7 sm:gap-10"
                      >
                        {seg.kind === 'serif' && (
                          <span className="font-display-serif text-[23px] font-semibold italic leading-none tracking-[0.01em] text-[#111419] sm:text-[29px] md:text-[32px]">
                            {seg.text}
                          </span>
                        )}
                        {seg.kind === 'outline' && (
                          <span className="ribbon-outline-gold font-sans text-[14px] font-extrabold uppercase leading-none tracking-[0.1em] sm:text-[17px] md:text-[20px]">
                            {seg.text}
                          </span>
                        )}
                        {seg.kind === 'solid' && (
                          <span className="font-sans text-[15px] font-bold uppercase leading-none tracking-[0.05em] text-[#F3F0E8] sm:text-[18px] md:text-[21px]">
                            {seg.text}
                          </span>
                        )}
                        <CompassMark />
                      </div>
                    ))
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
