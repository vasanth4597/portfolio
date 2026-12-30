import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import { EXPERIENCES } from '../../data/portfolioData';
import { ARCHITECTURAL_EASE } from '../../utils/motion';
import { EditorialLabel, MaskedReveal } from '../ui/RevealLine';

export default function Experience() {
  const [expandedId, setExpandedId] = useState<string>('adic');
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="experience"
      data-surface="light"
      className="relative bg-ivory px-6 py-24 text-charcoal md:px-10 md:py-32 lg:px-14 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="mb-16 flex flex-col justify-between gap-8 border-b border-stone-border pb-8 lg:mb-24 lg:flex-row lg:items-end">
          <div className="space-y-5">
            <EditorialLabel index="04" tone="light">
              Professional Experience
            </EditorialLabel>
            <MaskedReveal as="h2" className="pb-3 -mb-2">
              <span className="font-display-serif text-[clamp(2.5rem,5.2vw,4.7rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal">
                Applied work &amp;{' '}
                <em className="italic text-forest-muted">leadership.</em>
              </span>
            </MaskedReveal>
          </div>
          <p className="max-w-sm text-[14px] font-light leading-[1.78] text-mutedText">
            Internships, institutional development leadership, and hands-on assignments. Select
            any chapter to inspect deliverables and outcomes.
          </p>
        </div>

        {/* Architectural Vertical Progress Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Background static guide rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[15px] top-0 w-px bg-stone-border md:left-[23px]"
          />
          {/* Animated scroll progress line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: '50% 0%' }}
            className="absolute bottom-0 left-[15px] top-0 w-[1.5px] bg-forest md:left-[23px]"
          />

          <div className="divide-y divide-stone-border border-y border-stone-border">
            {EXPERIENCES.map((exp, idx) => {
              const isOpen = expandedId === exp.id;
              return (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ delay: idx * 0.06, duration: 0.65, ease: ARCHITECTURAL_EASE }}
                  className="relative pl-11 md:pl-16"
                >
                  {/* Refined circular timeline marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-[10px] top-10 h-[11px] w-[11px] rounded-full border transition-all duration-300 md:left-[18px] md:top-11 ${
                      isOpen
                        ? 'scale-125 border-forest bg-forest ring-4 ring-stone-warm'
                        : 'border-forest-muted/60 bg-ivory'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => toggle(exp.id)}
                    aria-expanded={isOpen}
                    aria-controls={`exp-panel-${exp.id}`}
                    className="group grid w-full grid-cols-1 items-baseline gap-3 py-8 text-left md:grid-cols-12 md:gap-6 md:py-10"
                  >
                    {/* Index & Organization */}
                    <div className="flex items-baseline gap-4 md:col-span-4">
                      <span className="font-mono text-[11px] text-forest-muted">
                        {exp.index}
                      </span>
                      <div>
                        <h3 className="font-display-serif text-[clamp(1.9rem,3vw,2.75rem)] font-normal leading-none text-charcoal transition-colors group-hover:text-forest-muted">
                          {exp.organization}
                        </h3>
                        <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-mutedLabel">
                          {exp.type}
                        </p>
                      </div>
                    </div>

                    {/* Role & Status */}
                    <div className="md:col-span-5">
                      <p className="text-[15px] font-medium text-charcoal md:text-[16px]">
                        {exp.role}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-mutedText">
                        {exp.period} · {exp.location}
                      </p>
                    </div>

                    {/* Right toggle indicator */}
                    <div className="flex items-center justify-between md:col-span-3 md:justify-end md:gap-4">
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                          exp.statusLabel === 'Current Role'
                            ? 'text-forest-muted font-medium'
                            : 'text-mutedLabel'
                        }`}
                      >
                        {exp.statusLabel}
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-stone-border text-charcoal transition-colors group-hover:border-forest group-hover:bg-forest group-hover:text-ivory">
                        {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      </span>
                    </div>
                  </button>

                  {/* Expandable Description Panel */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`exp-panel-${exp.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 gap-8 pb-10 pt-2 md:grid-cols-12 md:gap-6">
                          <div className="space-y-4 md:col-span-4">
                            <p className="text-[14px] font-light leading-[1.8] text-mutedText">
                              {exp.summary}
                            </p>
                            {(exp.link || exp.secondaryLink) && (
                              <div className="flex flex-wrap gap-4 pt-1">
                                {exp.link && (
                                  <a
                                    href={exp.link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 border-b border-forest pb-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-forest hover:text-forest-muted"
                                  >
                                    <span>{exp.link.label}</span>
                                    <ArrowUpRight className="h-3 w-3" />
                                  </a>
                                )}
                                {exp.secondaryLink && (
                                  <a
                                    href={exp.secondaryLink.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 border-b border-charcoal/30 pb-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-mutedText hover:text-charcoal"
                                  >
                                    <span>{exp.secondaryLink.label}</span>
                                    <ArrowUpRight className="h-3 w-3" />
                                  </a>
                                )}
                              </div>
                            )}
                          </div>

                          <div className="space-y-4 md:col-span-5">
                            <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-mutedLabel">
                              Key Contributions
                            </span>
                            <ul className="space-y-2.5 text-[14px] font-light leading-[1.7] text-charcoal/88">
                              {exp.highlights.map((item) => (
                                <li key={item} className="flex items-start gap-3">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-px w-4 shrink-0 bg-forest-muted"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="space-y-3 md:col-span-3 md:pl-4">
                            <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-mutedLabel">
                              Stack
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {exp.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="border border-stone-border bg-stone-warm/50 px-2.5 py-1 font-mono text-[10px] text-charcoal"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
