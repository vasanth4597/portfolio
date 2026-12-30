import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Plus, Lock } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { PROJECTS, type ProjectItem } from '../../data/portfolioData';
import { ARCHITECTURAL_EASE } from '../../utils/motion';
import { EditorialLabel, MaskedReveal } from '../ui/RevealLine';
import ProjectDrawer from '../ui/ProjectDrawer';
import {
  AtsDiagnosticPlate,
  FitnessArchitecturePlate,
  ShoppingSpreadPlate,
  FacultyArchivePlate,
  BusRoutePanorama,
  WallPaintStudioPlate,
} from './ProjectVisuals';

function ProjectActionBar({
  project,
  onOpen,
  tone = 'dark',
}: {
  project: ProjectItem;
  onOpen: (p: ProjectItem) => void;
  tone?: 'dark' | 'light';
}) {
  const linkColor =
    tone === 'dark'
      ? 'text-stone-grey hover:text-champagne'
      : 'text-mutedText hover:text-forest';
  const primaryBtn =
    tone === 'dark'
      ? 'border-champagne/45 text-champagne hover:bg-champagne hover:text-forest'
      : 'border-forest bg-forest text-ivory hover:bg-forest-muted';

  return (
    <div className="flex flex-wrap items-center gap-4 pt-2">
      <button
        type="button"
        onClick={() => onOpen(project)}
        data-cursor="OPEN"
        className={`group inline-flex items-center gap-2.5 border px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors duration-300 ${primaryBtn}`}
      >
        <Plus className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-90" />
        <span>Case Study</span>
      </button>

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${linkColor}`}
        >
          <span>Live Demo</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      )}

      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${linkColor}`}
        >
          <FaGithub className="h-3.5 w-3.5" />
          <span>Repository</span>
        </a>
      )}

      {!project.liveUrl && !project.githubUrl && (
        <span
          className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] ${
            tone === 'dark' ? 'text-stone-grey/75' : 'text-mutedLabel'
          }`}
        >
          <Lock className="h-3 w-3" />
          <span>Private / Concept Study</span>
        </span>
      )}
    </div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 95%', 'end 10%'],
  });
  const railX = useTransform(scrollYProgress, [0, 1], ['0%', '-5%']);

  const [p1, p2, p3, p4, p5, p6] = PROJECTS;

  return (
    <section
      id="projects"
      data-surface="dark"
      className="relative overflow-x-clip bg-forest text-ivory"
    >
      {/* Exhibition Header */}
      <div className="mx-auto max-w-[1440px] px-6 pb-14 pt-24 md:px-10 md:pb-20 md:pt-32 lg:px-14 lg:pt-40">
        <div className="flex flex-col justify-between gap-8 border-b border-darkBorder pb-10 lg:flex-row lg:items-end">
          <div className="space-y-5">
            <EditorialLabel index="03" tone="dark">
              Selected Works · Exhibition 01–06
            </EditorialLabel>
            <MaskedReveal as="h2" className="pb-3 -mb-2">
              <span className="font-display-serif text-[clamp(2.8rem,6vw,5.4rem)] font-light leading-[0.98] tracking-[-0.025em] text-ivory">
                Product studies &amp;{' '}
                <em className="italic text-champagne">built systems.</em>
              </span>
            </MaskedReveal>
          </div>
          <p className="max-w-sm text-[14px] font-light leading-[1.78] text-stone-grey">
            Six works curated as individual exhibition plates—each pairing authentic engineering
            detail with verified links and transparent availability.
          </p>
        </div>
      </div>

      {/* Controlled Horizontal Project Index Reel (Scroll-linked drift on desktop, clean touch-scroll on mobile) */}
      <div
        ref={railRef}
        className="w-full overflow-x-auto no-scrollbar border-y border-darkBorder bg-forest-deep py-6 lg:overflow-hidden"
      >
        <div className="flex w-max items-center gap-6 px-6 md:gap-10 md:px-10 lg:hidden">
          {PROJECTS.map((item) => (
            <a
              key={item.id}
              href={`#project-${item.id}`}
              className="group flex min-w-[240px] items-baseline gap-4 border-r border-darkBorder/80 pr-6"
            >
              <span className="font-mono text-[11px] text-champagne">{item.index}</span>
              <div className="min-w-0">
                <div className="font-display-serif text-[22px] font-light text-ivory transition-colors group-hover:text-champagne">
                  {item.title}
                </div>
                <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-stone-grey">
                  {item.category}
                </div>
              </div>
            </a>
          ))}
        </div>
        <motion.div
          style={{ x: railX }}
          className="hidden w-max items-center gap-10 px-14 lg:flex"
        >
          {PROJECTS.map((item) => (
            <a
              key={item.id}
              href={`#project-${item.id}`}
              data-cursor="VIEW"
              className="group flex min-w-[320px] items-baseline gap-4 border-r border-darkBorder/80 pr-10"
            >
              <span className="font-mono text-[11px] text-champagne">{item.index}</span>
              <div className="min-w-0">
                <div className="font-display-serif text-[23px] font-light text-ivory transition-colors group-hover:text-champagne">
                  {item.title}
                </div>
                <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-stone-grey">
                  {item.category}
                </div>
              </div>
            </a>
          ))}
        </motion.div>
      </div>

      {/* SIX DISTINCT EXHIBITION PLATES */}
      <div className="mx-auto max-w-[1440px] space-y-24 px-6 py-24 md:space-y-32 md:px-10 md:py-32 lg:space-y-40 lg:px-14">
        {/* PLATE 01: Asymmetric Split — Diagnostic Right */}
        <article
          id={`project-${p1.id}`}
          className="grid grid-cols-1 items-center gap-10 border-b border-darkBorder/70 pb-20 lg:grid-cols-12 lg:gap-14 lg:pb-28"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.75, ease: ARCHITECTURAL_EASE }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-stone-grey">
              <span className="text-champagne">{p1.index}</span>
              <span className="h-px w-6 bg-darkBorder" />
              <span>{p1.category}</span>
            </div>
            <h3 className="font-display-serif text-[clamp(2.3rem,4.5vw,3.9rem)] font-light leading-[0.98] text-ivory">
              {p1.title}
            </h3>
            <p className="text-[15px] font-light leading-[1.8] text-ivory/78">{p1.description}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[10px] text-stone-grey">
              {p1.technologies.slice(0, 5).map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <ProjectActionBar project={p1} onOpen={setSelected} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.85, delay: 0.1, ease: ARCHITECTURAL_EASE }}
            className="lg:col-span-7"
          >
            <AtsDiagnosticPlate />
          </motion.div>
        </article>

        {/* PLATE 02: Reversed Composition — Muted Forest Elevation Left */}
        <article
          id={`project-${p2.id}`}
          className="grid grid-cols-1 items-center gap-10 border-b border-darkBorder/70 pb-20 lg:grid-cols-12 lg:gap-14 lg:pb-28"
        >
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.85, ease: ARCHITECTURAL_EASE }}
            className="order-2 lg:order-1 lg:col-span-7"
          >
            <FitnessArchitecturePlate />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.75, delay: 0.1, ease: ARCHITECTURAL_EASE }}
            className="order-1 space-y-6 lg:order-2 lg:col-span-5"
          >
            <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-stone-grey">
              <span className="text-champagne">{p2.index}</span>
              <span className="h-px w-6 bg-darkBorder" />
              <span>{p2.category}</span>
            </div>
            <h3 className="font-display-serif text-[clamp(2.3rem,4.5vw,3.9rem)] font-light leading-[0.98] text-ivory">
              {p2.title}
            </h3>
            <p className="text-[15px] font-light leading-[1.8] text-ivory/78">{p2.description}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[10px] text-stone-grey">
              {p2.technologies.slice(0, 6).map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <ProjectActionBar project={p2} onOpen={setSelected} />
          </motion.div>
        </article>

        {/* PLATE 03: Warm Stone Contrasting Magazine Spread */}
        <article
          id={`project-${p3.id}`}
          data-surface="light"
          className="bg-stone-warm p-7 text-charcoal sm:p-10 md:p-14"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-mutedLabel">
                <span className="font-medium text-forest-muted">{p3.index}</span>
                <span className="h-px w-6 bg-charcoal/25" />
                <span>{p3.category}</span>
              </div>
              <h3 className="font-display-serif text-[clamp(2.2rem,4.3vw,3.7rem)] font-light leading-[0.98] text-charcoal">
                {p3.title}
              </h3>
              <p className="text-[15px] font-light leading-[1.8] text-mutedText">
                {p3.description}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[10px] text-forest-muted">
                {p3.technologies.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <ProjectActionBar project={p3} onOpen={setSelected} tone="light" />
            </div>

            <div className="lg:col-span-7">
              <ShoppingSpreadPlate />
            </div>
          </div>
        </article>

        {/* PLATE 04: Centered Architectural Archive Triptych */}
        <article
          id={`project-${p4.id}`}
          className="space-y-10 border-b border-darkBorder/70 pb-20 lg:pb-28"
        >
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-stone-grey">
                <span className="text-champagne">{p4.index}</span>
                <span className="h-px w-6 bg-darkBorder" />
                <span>{p4.category}</span>
              </div>
              <h3 className="font-display-serif text-[clamp(2.3rem,4.8vw,4.1rem)] font-light leading-[0.98] text-ivory">
                {p4.title}
              </h3>
            </div>
            <div className="space-y-5 lg:col-span-5">
              <p className="text-[15px] font-light leading-[1.78] text-ivory/78">
                {p4.description}
              </p>
              <ProjectActionBar project={p4} onOpen={setSelected} />
            </div>
          </div>

          <FacultyArchivePlate />
        </article>

        {/* PLATE 05: Full-Width Panoramic Route Map */}
        <article
          id={`project-${p5.id}`}
          className="space-y-9 border-b border-darkBorder/70 pb-20 lg:pb-28"
        >
          <BusRoutePanorama />

          <div className="grid grid-cols-1 items-start gap-8 pt-2 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-stone-grey">
                <span className="text-champagne">{p5.index}</span>
                <span className="h-px w-6 bg-darkBorder" />
                <span>{p5.category}</span>
              </div>
              <h3 className="font-display-serif text-[clamp(2.2rem,4.2vw,3.6rem)] font-light leading-[0.98] text-ivory">
                {p5.title}
              </h3>
            </div>

            <div className="space-y-5 lg:col-span-7">
              <p className="max-w-2xl text-[15px] font-light leading-[1.8] text-ivory/78">
                {p5.description}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-6 border-t border-darkBorder pt-5">
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[10px] text-stone-grey">
                  {p5.technologies.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <ProjectActionBar project={p5} onOpen={setSelected} />
              </div>
            </div>
          </div>
        </article>

        {/* PLATE 06: Interactive Wall Paint Swatch Studio */}
        <article
          id={`project-${p6.id}`}
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
        >
          <div className="space-y-6 lg:col-span-5">
            <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.2em] text-stone-grey">
              <span className="text-champagne">{p6.index}</span>
              <span className="h-px w-6 bg-darkBorder" />
              <span>{p6.category}</span>
            </div>
            <h3 className="font-display-serif text-[clamp(2.3rem,4.5vw,3.9rem)] font-light leading-[0.98] text-ivory">
              {p6.title}
            </h3>
            <p className="text-[15px] font-light leading-[1.8] text-ivory/78">{p6.description}</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-champagne">
              Try the live surface swatches →
            </p>
            <ProjectActionBar project={p6} onOpen={setSelected} />
          </div>

          <div className="lg:col-span-7">
            <WallPaintStudioPlate />
          </div>
        </article>
      </div>

      {/* Interactive Case Study Overlay Drawer */}
      <ProjectDrawer
        project={selected}
        onClose={() => setSelected(null)}
        onSelectProject={(p) => setSelected(p)}
        allProjects={PROJECTS}
      />
    </section>
  );
}
