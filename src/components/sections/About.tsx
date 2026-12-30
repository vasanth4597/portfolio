import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, Compass, Layers } from 'lucide-react';
import portraitImg from '../../assets/vasantharaj_transparent.png';
import { VERIFIED_CODING_MILESTONE } from '../../data/certifications';
import { PROFILE } from '../../data/portfolioData';
import { ARCHITECTURAL_EASE } from '../../utils/motion';
import { MaskedReveal } from '../ui/RevealLine';

export default function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const portraitScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.05]);
  const portraitY = useTransform(scrollYProgress, [0, 1], ['2%', '-1%']);
  const pullQuoteX = useTransform(scrollYProgress, [0, 1], ['-2%', '2%']);

  return (
    <section
      id="about"
      ref={sectionRef}
      data-surface="light"
      className="relative overflow-hidden bg-[#F6F1EA] px-6 py-24 text-[#241E1A] md:px-10 md:py-32 lg:px-14 lg:py-40"
    >
      {/* Warm Alabaster & Terracotta Espresso chapter */}
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-[#D8C9BA] pb-6 md:mb-20">
          <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#6B5A4E]">
            <span className="font-medium text-[#8B4F39]">01</span>
            <span className="h-px w-8 bg-[#8B4F39]/40" aria-hidden="true" />
            <span>About &amp; Perspective</span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#6B5A4E]">
            Editorial Monograph · {PROFILE.location}
          </span>
        </div>

        {/* Main Asymmetric Editorial Composition */}
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Oversized Serif Statement + Narrative */}
          <div className="space-y-10 lg:col-span-7">
            <div className="space-y-3">
              <MaskedReveal as="h2" className="pb-2 -mb-1">
                <span className="block font-display-serif text-[clamp(2.6rem,5.4vw,4.9rem)] font-light leading-[1.02] tracking-[-0.02em] text-[#241E1A]">
                  Designing software where{' '}
                  <em className="font-normal italic text-[#8B4F39]">quiet intelligence</em>
                </span>
              </MaskedReveal>
              <MaskedReveal delay={0.08} className="pb-3 -mb-2">
                <span className="block font-display-serif text-[clamp(2.6rem,5.4vw,4.9rem)] font-light leading-[1.02] tracking-[-0.02em] text-[#241E1A]">
                  meets lasting craft.
                </span>
              </MaskedReveal>
            </div>

            <div className="grid grid-cols-1 gap-6 pt-2 md:grid-cols-2 md:gap-10">
              {PROFILE.aboutNarrative.map((para, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.75, delay: i * 0.1, ease: ARCHITECTURAL_EASE }}
                  className="text-[15px] font-light leading-[1.82] text-[#5F534A]"
                >
                  {para}
                </motion.p>
              ))}
            </div>

            {/* Philosophy Pull-Quote */}
            <motion.blockquote
              style={{ x: pullQuoteX }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.85, ease: ARCHITECTURAL_EASE }}
              className="border-l-[3px] border-[#8B4F39] bg-[#E8DCD0]/65 py-4 pl-6 pr-5 md:pl-8"
            >
              <p className="font-display-serif text-[clamp(1.65rem,2.8vw,2.35rem)] font-normal italic leading-[1.3] text-[#241E1A]">
                &ldquo;{PROFILE.philosophy}&rdquo;
              </p>
              <footer className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#6B5A4E]">
                Development Philosophy — {PROFILE.name}
              </footer>
            </motion.blockquote>

            {/* Education & Direction Architectural Rows */}
            <div className="divide-y divide-[#D8C9BA] border-y border-[#D8C9BA] pt-1">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.65, ease: ARCHITECTURAL_EASE }}
                className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12"
              >
                <div className="flex items-center gap-2.5 sm:col-span-4">
                  <GraduationCap className="h-4 w-4 shrink-0 text-[#8B4F39]" strokeWidth={1.6} />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6B5A4E]">
                    Education
                  </span>
                </div>
                <div className="space-y-1 sm:col-span-8">
                  <h3 className="text-[16px] font-semibold text-[#241E1A]">
                    {PROFILE.education.degree}
                  </h3>
                  <p className="text-[14px] font-light text-[#5F534A]">
                    {PROFILE.education.institution}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1 font-mono text-[11px] text-[#8B4F39]">
                    <span>{PROFILE.education.period}</span>
                    <span className="h-1 w-1 rounded-full bg-[#C4A893]" aria-hidden="true" />
                    <span className="tabular-nums-lining">CGPA {PROFILE.education.cgpa}</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.65, delay: 0.08, ease: ARCHITECTURAL_EASE }}
                className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12"
              >
                <div className="flex items-center gap-2.5 sm:col-span-4">
                  <Compass className="h-4 w-4 shrink-0 text-[#8B4F39]" strokeWidth={1.6} />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6B5A4E]">
                    Direction
                  </span>
                </div>
                <p className="text-[14px] font-light leading-[1.72] text-[#5F534A] sm:col-span-8">
                  {PROFILE.direction}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.65, delay: 0.14, ease: ARCHITECTURAL_EASE }}
                className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12"
              >
                <div className="flex items-center gap-2.5 sm:col-span-4">
                  <Layers className="h-4 w-4 shrink-0 text-[#8B4F39]" strokeWidth={1.6} />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6B5A4E]">
                    Focus Areas
                  </span>
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-light text-[#241E1A] sm:col-span-8">
                  <span>Artificial Intelligence</span>
                  <span className="text-[#B89D8A]">/</span>
                  <span>Generative AI</span>
                  <span className="text-[#B89D8A]">/</span>
                  <span>Full-Stack Architecture</span>
                  <span className="text-[#B89D8A]">/</span>
                  <span>Data Science</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Seamless Editorial Studio Portrait Merged Into Warm Alabaster */}
          <div className="flex flex-col space-y-8 lg:col-span-5 lg:pl-4">
            <motion.figure
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.9, ease: ARCHITECTURAL_EASE }}
              className="relative"
            >
              <div className="relative overflow-hidden border-b border-[#D8C9BA] pt-6">
                {/* Soft Sand Linen atmospheric bloom directly behind the shoulders */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 top-8"
                  style={{
                    background:
                      'radial-gradient(ellipse 68% 72% at 50% 62%, rgba(232, 220, 208, 0.95) 0%, rgba(232, 220, 208, 0.45) 48%, rgba(246, 241, 234, 0) 78%)',
                  }}
                />

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[12%] -translate-x-1/2 select-none font-display-serif text-[clamp(9rem,16vw,14rem)] font-light italic leading-none text-[#8B4F39]/[0.06]"
                >
                  V.
                </span>

                <div className="relative z-10 flex items-center justify-between px-1 pb-2 font-mono text-[9px] uppercase tracking-[0.22em] text-[#6B5A4E]">
                  <span>Portrait · Studio</span>
                  <span>Fig. 01</span>
                </div>

                <motion.div
                  style={{ scale: portraitScale, y: portraitY }}
                  className="relative z-10 mx-auto w-full max-w-[440px] origin-bottom"
                  data-cursor="VIEW"
                >
                  <img
                    src={portraitImg}
                    alt="Portrait of Vasantharaj S."
                    loading="lazy"
                    className="block h-auto w-full object-contain object-bottom"
                    style={{
                      filter: 'contrast(1.03) saturate(0.92) sepia(0.05)',
                      WebkitMaskImage:
                        'linear-gradient(to bottom, black 0%, black 76%, transparent 99%), linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)',
                      WebkitMaskComposite: 'source-in',
                      maskImage:
                        'linear-gradient(to bottom, black 0%, black 76%, transparent 99%), linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)',
                      maskComposite: 'intersect',
                    }}
                  />
                </motion.div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(246,241,234,0) 0%, rgba(246,241,234,0.74) 68%, #F6F1EA 100%)',
                  }}
                />
              </div>

              <figcaption className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B5A4E]">
                <span className="font-medium text-[#241E1A]">Vasantharaj S.</span>
                <span>{PROFILE.role}</span>
              </figcaption>
            </motion.figure>

            {/* Verified Editorial Ledger Figures */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-6 pt-2">
              {PROFILE.verifiedStats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.65, delay: idx * 0.06, ease: ARCHITECTURAL_EASE }}
                  className="border-t-2 border-[#8B4F39] pt-3.5"
                >
                  <div className="font-display-serif tabular-nums-lining text-[42px] font-light leading-none text-[#241E1A] md:text-[48px]">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-[12px] font-medium text-[#241E1A]">{stat.label}</div>
                  <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B5A4E]">
                    {stat.note}
                  </div>
                </motion.div>
              ))}
            </div>

            <p className="border-t border-[#D8C9BA] pt-4 font-mono text-[10px] leading-relaxed tracking-[0.06em] text-[#6B5A4E]">
              Problem-solving milestone:{' '}
              <a
                href={VERIFIED_CODING_MILESTONE.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-[#8B4F39]/50 text-[#8B4F39] hover:text-[#241E1A]"
              >
                {VERIFIED_CODING_MILESTONE.platform} {VERIFIED_CODING_MILESTONE.handle}
              </a>{' '}
              — {VERIFIED_CODING_MILESTONE.longestPotdStreak}-day longest POTD streak (
              {VERIFIED_CODING_MILESTONE.problemsSolved} problems solved on profile).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
