import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import { EXPERIENCES } from '../../data/portfolioData';
import { ARCHITECTURAL_EASE } from '../../utils/motion';
import { MaskedReveal } from '../ui/RevealLine';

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
      className="relative bg-[#F4F0F1] px-6 py-24 text-[#1F181B] md:px-10 md:py-32 lg:px-14 lg:py-40"
    >
      {/* Editorial Pearl & Deep Burgundy Wine chapter */}
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-16 flex flex-col justify-between gap-8 border-b border-[#DACDD1] pb-8 lg:mb-24 lg:flex-row lg:items-end">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#69535A]">
              <span className="font-medium text-[#5D2A3A]">04</span>
              <span className="h-px w-8 bg-[#5D2A3A]/40" aria-hidden="true" />
              <span>Professional Experience</span>
            </div>
            <MaskedReveal as="h2" className="pb-3 -mb-2">
              <span className="font-display-serif text-[clamp(2.5rem,5.2vw,4.7rem)] font-light leading-[1.02] tracking-[-0.02em] text-[#1F181B]">
                Applied work &amp;{' '}
                <em className="italic text-[#5D2A3A]">leadership.</em>
              </span>
            </MaskedReveal>
          </div>
          <p className="max-w-sm text-[14px] font-light leading-[1.78] text-[#69535A]">
            Internships, institutional development leadership, and hands-on assignments. Select
            any chapter to inspect deliverables and outcomes.
          </p>
        </div>

        {/* Architectural Vertical Progress Timeline */}
        <div ref={timelineRef} className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[15px] top-0 w-px bg-[#DACDD1] md:left-[23px]"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: '50% 0%' }}
            className="absolute bottom-0 left-[15px] top-0 w-[2px] bg-[#5D2A3A] md:left-[23px]"
          />

          <div className="divide-y divide-[#DACDD1] border-y border-[#DACDD1]">
            {EXPERIENCES.map((exp, idx) => {
              const isOpen = expandedId === exp.id;
              return (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ delay: idx * 0.06, duration: 0.65, ease: ARCHITECTURAL_EASE }}
                  className={`relative pl-11 transition-colors duration-300 md:pl-16 ${
                    isOpen ? 'bg-[#ECE2E5]/70' : ''
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-[10px] top-10 h-[11px] w-[11px] rounded-full border transition-all duration-300 md:left-[18px] md:top-11 ${
                      isOpen
                        ? 'scale-125 border-[#5D2A3A] bg-[#5D2A3A] ring-4 ring-[#ECE2E5]'
                        : 'border-[#9A6374] bg-[#F4F0F1]'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => toggle(exp.id)}
                    aria-expanded={isOpen}
                    aria-controls={`exp-panel-${exp.id}`}
                    className="group grid w-full grid-cols-1 items-baseline gap-3 py-8 text-left md:grid-cols-12 md:gap-6 md:py-10"
                  >
                    <div className="flex items-baseline gap-4 md:col-span-4">
                      <span className="font-mono text-[11px] text-[#5D2A3A]">
                        {exp.index}
                      </span>
                      <div>
                        <h3 className="font-display-serif text-[clamp(1.9rem,3vw,2.75rem)] font-normal leading-none text-[#1F181B] transition-colors group-hover:text-[#5D2A3A]">
                          {exp.organization}
                        </h3>
                        <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#69535A]">
                          {exp.type}
                        </p>
                      </div>
                    </div>

                    <div className="md:col-span-5">
                      <p className="text-[15px] font-medium text-[#1F181B] md:text-[16px]">
                        {exp.role}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[#69535A]">
                        {exp.period} · {exp.location}
                      </p>
                    </div>

                    <div className="flex items-center justify-between md:col-span-3 md:justify-end md:gap-4">
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                          exp.statusLabel === 'Current Role'
                            ? 'font-medium text-[#5D2A3A]'
                            : 'text-[#69535A]'
                        }`}
                      >
                        {exp.statusLabel}
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DACDD1] text-[#1F181B] transition-colors group-hover:border-[#5D2A3A] group-hover:bg-[#5D2A3A] group-hover:text-[#F4F0F1]">
                        {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      </span>
                    </div>
                  </button>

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
                            <p className="text-[14px] font-light leading-[1.8] text-[#5B474D]">
                              {exp.summary}
                            </p>
                            {(exp.link || exp.secondaryLink) && (
                              <div className="flex flex-wrap gap-4 pt-1">
                                {exp.link && (
                                  <a
                                    href={exp.link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 border-b border-[#5D2A3A] pb-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#5D2A3A] hover:text-[#1F181B]"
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
                                    className="inline-flex items-center gap-1.5 border-b border-[#1F181B]/30 pb-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#69535A] hover:text-[#1F181B]"
                                  >
                                    <span>{exp.secondaryLink.label}</span>
                                    <ArrowUpRight className="h-3 w-3" />
                                  </a>
                                )}
                              </div>
                            )}
                          </div>

                          <div className="space-y-4 md:col-span-5">
                            <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#69535A]">
                              Key Contributions
                            </span>
                            <ul className="space-y-2.5 text-[14px] font-light leading-[1.7] text-[#1F181B]/90">
                              {exp.highlights.map((item) => (
                                <li key={item} className="flex items-start gap-3">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 h-px w-4 shrink-0 bg-[#5D2A3A]"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="space-y-3 md:col-span-3 md:pl-4">
                            <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#69535A]">
                              Stack
                            </span>
                            <div className="flex flex-wrap gap-2">
                              {exp.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="border border-[#DACDD1] bg-[#F4F0F1] px-2.5 py-1 font-mono text-[10px] text-[#1F181B]"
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
