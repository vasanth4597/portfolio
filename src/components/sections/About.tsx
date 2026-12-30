import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, Compass, Layers } from 'lucide-react';
import portraitImg from '../../assets/vasantharaj_transparent.png';
import { VERIFIED_CODING_MILESTONE } from '../../data/certifications';
import { PROFILE } from '../../data/portfolioData';
import { ARCHITECTURAL_EASE } from '../../utils/motion';
import { EditorialLabel, MaskedReveal } from '../ui/RevealLine';

export default function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ['6%', '-6%']);
  const pullQuoteX = useTransform(scrollYProgress, [0, 1], ['-2%', '2%']);

  return (
    <section
      id="about"
      ref={sectionRef}
      data-surface="light"
      className="relative overflow-hidden bg-ivory px-6 py-24 text-charcoal md:px-10 md:py-32 lg:px-14 lg:py-40"
    >
      {/* Quiet architectural top divider */}
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6 border-b border-stone-border pb-6 md:mb-20">
          <EditorialLabel index="01" tone="light">
            About &amp; Perspective
          </EditorialLabel>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-mutedLabel">
            Editorial Monograph · {PROFILE.location}
          </span>
        </div>

        {/* Main Asymmetric Editorial Composition */}
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Oversized Serif Statement + Narrative */}
          <div className="space-y-10 lg:col-span-7">
            <div className="space-y-3">
              <MaskedReveal as="h2" className="pb-2 -mb-1">
                <span className="block font-display-serif text-[clamp(2.6rem,5.4vw,4.9rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal">
                  Designing software where{' '}
                  <em className="font-normal italic text-forest-muted">quiet intelligence</em>
                </span>
              </MaskedReveal>
              <MaskedReveal delay={0.08} className="pb-3 -mb-2">
                <span className="block font-display-serif text-[clamp(2.6rem,5.4vw,4.9rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal">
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
                  className="text-[15px] font-light leading-[1.82] text-mutedText"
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
              className="border-l-2 border-forest-muted pl-6 py-2 md:pl-8"
            >
              <p className="font-display-serif text-[clamp(1.65rem,2.8vw,2.35rem)] font-normal italic leading-[1.3] text-charcoal">
                &ldquo;{PROFILE.philosophy}&rdquo;
              </p>
              <footer className="mt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-mutedLabel">
                Development Philosophy — {PROFILE.name}
              </footer>
            </motion.blockquote>

            {/* Education & Direction Architectural Rows (NO generic cards) */}
            <div className="divide-y divide-stone-border border-y border-stone-border pt-1">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.65, ease: ARCHITECTURAL_EASE }}
                className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12"
              >
                <div className="flex items-center gap-2.5 sm:col-span-4">
                  <GraduationCap className="h-4 w-4 shrink-0 text-forest-muted" strokeWidth={1.6} />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-mutedLabel">
                    Education
                  </span>
                </div>
                <div className="space-y-1 sm:col-span-8">
                  <h3 className="text-[16px] font-semibold text-charcoal">
                    {PROFILE.education.degree}
                  </h3>
                  <p className="text-[14px] font-light text-mutedText">
                    {PROFILE.education.institution}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1 font-mono text-[11px] text-forest-muted">
                    <span>{PROFILE.education.period}</span>
                    <span className="h-1 w-1 rounded-full bg-stone-grey" aria-hidden="true" />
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
                  <Compass className="h-4 w-4 shrink-0 text-forest-muted" strokeWidth={1.6} />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-mutedLabel">
                    Direction
                  </span>
                </div>
                <p className="text-[14px] font-light leading-[1.72] text-mutedText sm:col-span-8">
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
                  <Layers className="h-4 w-4 shrink-0 text-forest-muted" strokeWidth={1.6} />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-mutedLabel">
                    Focus Areas
                  </span>
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-light text-charcoal sm:col-span-8">
                  <span>Artificial Intelligence</span>
                  <span className="text-stone-grey">/</span>
                  <span>Generative AI</span>
                  <span className="text-stone-grey">/</span>
                  <span>Full-Stack Architecture</span>
                  <span className="text-stone-grey">/</span>
                  <span>Data Science</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Thoughtfully Framed Real Studio Portrait + Quiet Metric Ledger */}
          <div className="flex flex-col space-y-8 lg:col-span-5 lg:pl-6">
            <motion.figure
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.9, ease: ARCHITECTURAL_EASE }}
              className="relative"
            >
              {/* Warm Stone Architectural Mat */}
              <div className="relative overflow-hidden bg-stone-warm pt-10 px-6 md:px-8 border border-stone-border">
                {/* Subtle interior arch line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-6 right-6 top-6 bottom-0 rounded-t-full border-t border-x border-charcoal/10"
                />

                {/* Real Studio Photograph with subtle scroll parallax */}
                <motion.div
                  style={{ y: portraitY }}
                  className="relative mx-auto aspect-[4/5] w-full max-w-[360px] overflow-hidden"
                >
                  <img
                    src={portraitImg}
                    alt="Portrait of Vasantharaj S."
                    loading="lazy"
                    className="editorial-portrait h-full w-full object-contain object-bottom"
                  />
                </motion.div>

                {/* Minimal corner registration mark */}
                <span
                  aria-hidden="true"
                  className="absolute right-4 top-4 font-mono text-[9px] uppercase tracking-[0.22em] text-mutedLabel"
                >
                  Fig. 01
                </span>
              </div>

              <figcaption className="mt-3 flex items-center justify-between border-b border-stone-border pb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-mutedLabel">
                <span>Vasantharaj S.</span>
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
                  className="border-t border-stone-border pt-3.5"
                >
                  <div className="font-display-serif tabular-nums-lining text-[42px] font-light leading-none text-forest md:text-[48px]">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-[12px] font-medium text-charcoal">{stat.label}</div>
                  <div className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-mutedLabel">
                    {stat.note}
                  </div>
                </motion.div>
              ))}
            </div>

            <p className="border-t border-stone-border pt-4 font-mono text-[10px] leading-relaxed tracking-[0.06em] text-mutedLabel">
              Problem-solving milestone:{' '}
              <a
                href={VERIFIED_CODING_MILESTONE.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-forest-muted/40 text-forest-muted hover:text-charcoal"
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
