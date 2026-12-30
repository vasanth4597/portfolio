import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EXPERTISE_DOMAINS, type ExpertiseDomain } from '../../data/portfolioData';
import { ARCHITECTURAL_EASE } from '../../utils/motion';
import { EditorialLabel, MaskedReveal } from '../ui/RevealLine';

// Build unique undirected edges between domains from data graph
const ECOSYSTEM_EDGES: Array<{ from: ExpertiseDomain; to: ExpertiseDomain; key: string }> = (() => {
  const seen = new Set<string>();
  const edges: Array<{ from: ExpertiseDomain; to: ExpertiseDomain; key: string }> = [];
  for (const domain of EXPERTISE_DOMAINS) {
    for (const targetId of domain.connectedTo) {
      const target = EXPERTISE_DOMAINS.find((d) => d.id === targetId);
      if (!target) continue;
      const key = [domain.id, target.id].sort().join('--');
      if (seen.has(key)) continue;
      seen.add(key);
      edges.push({ from: domain, to: target, key });
    }
  }
  return edges;
})();

export default function Expertise() {
  const [activeId, setActiveId] = useState<string>('ai-data');
  const activeDomain =
    EXPERTISE_DOMAINS.find((d) => d.id === activeId) ?? EXPERTISE_DOMAINS[0];

  const isConnected = (id: string) =>
    id === activeDomain.id || activeDomain.connectedTo.includes(id);

  return (
    <section
      id="expertise"
      data-surface="light"
      className="relative overflow-hidden border-t border-stone-border bg-stone-warm px-6 py-24 text-charcoal md:px-10 md:py-32 lg:px-14 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-8 border-b border-charcoal/15 pb-8 lg:mb-20 lg:flex-row lg:items-end">
          <div className="space-y-5">
            <EditorialLabel index="02" tone="light">
              Technical Ecosystem
            </EditorialLabel>
            <MaskedReveal as="h2" className="pb-3 -mb-2">
              <span className="font-display-serif text-[clamp(2.5rem,5.2vw,4.7rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal">
                Disciplines built as one{' '}
                <em className="italic text-forest-muted">connected system.</em>
              </span>
            </MaskedReveal>
          </div>
          <p className="max-w-sm text-[14px] font-light leading-[1.75] text-mutedText">
            Select any domain in the architectural constellation to explore the technologies and
            how each layer reinforces the next—no arbitrary scores or progress bars.
          </p>
        </div>

        {/* Interactive Ecosystem Split Layout */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left / Center: Interactive Architectural Constellation Map (SVG) */}
          <div className="lg:col-span-7">
            <div className="relative w-full overflow-hidden border border-charcoal/15 bg-ivory/55 p-3 sm:p-5">
              {/* Corner coordinates */}
              <div className="mb-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.22em] text-mutedLabel">
                <span>Ecosystem Topology · 06 Nodes</span>
                <span className="hidden sm:inline">Hover or Select Node</span>
              </div>

              <svg
                viewBox="0 0 1000 560"
                className="h-auto w-full select-none"
                role="img"
                aria-label="Interactive diagram showing connections between Programming, Frontend, Backend, Database, AI and Data, and Development Tools"
              >
                {/* Quiet architectural drafting circles */}
                <circle
                  cx="485"
                  cy="285"
                  r="235"
                  fill="none"
                  stroke="#D1C9BA"
                  strokeWidth="1"
                  strokeDasharray="4 8"
                />
                <circle
                  cx="485"
                  cy="285"
                  r="138"
                  fill="none"
                  stroke="#D1C9BA"
                  strokeWidth="0.8"
                  strokeOpacity="0.7"
                />

                {/* Crosshair axis */}
                <line
                  x1="485"
                  y1="28"
                  x2="485"
                  y2="540"
                  stroke="#D1C9BA"
                  strokeWidth="0.7"
                  strokeOpacity="0.45"
                />
                <line
                  x1="70"
                  y1="285"
                  x2="925"
                  y2="285"
                  stroke="#D1C9BA"
                  strokeWidth="0.7"
                  strokeOpacity="0.45"
                />

                {/* Center anchor wordmark */}
                <text
                  x="485"
                  y="289"
                  textAnchor="middle"
                  className="fill-[#77796F] font-mono text-[10px] uppercase tracking-[0.28em]"
                >
                  AI-Native Stack
                </text>

                {/* Interconnected Edges */}
                {ECOSYSTEM_EDGES.map(({ from, to, key }) => {
                  const highlighted =
                    from.id === activeDomain.id || to.id === activeDomain.id;
                  return (
                    <motion.line
                      key={key}
                      x1={from.node.x}
                      y1={from.node.y}
                      x2={to.node.x}
                      y2={to.node.y}
                      stroke={highlighted ? '#17231F' : '#A49B89'}
                      strokeWidth={highlighted ? 1.8 : 0.9}
                      strokeOpacity={highlighted ? 0.85 : 0.35}
                      initial={false}
                      animate={{
                        strokeOpacity: highlighted ? 0.85 : 0.3,
                        strokeWidth: highlighted ? 1.8 : 0.9,
                      }}
                      transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
                    />
                  );
                })}

                {/* Interactive Domain Nodes */}
                {EXPERTISE_DOMAINS.map((domain) => {
                  const isActive = domain.id === activeDomain.id;
                  const related = isConnected(domain.id);
                  return (
                    <g
                      key={domain.id}
                      transform={`translate(${domain.node.x}, ${domain.node.y})`}
                      onClick={() => setActiveId(domain.id)}
                      onMouseEnter={() => setActiveId(domain.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveId(domain.id);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Inspect ${domain.title} technologies`}
                      aria-pressed={isActive}
                      data-cursor="OPEN"
                      className="cursor-pointer outline-none focus-visible:opacity-100"
                    >
                      {/* Outer active halo */}
                      <motion.circle
                        r={isActive ? 60 : 48}
                        fill={isActive ? '#17231F' : 'rgba(240,238,231,0.94)'}
                        stroke={isActive ? '#17231F' : related ? '#34483C' : '#A49B89'}
                        strokeWidth={isActive ? 1.8 : 1}
                        initial={false}
                        animate={{
                          scale: isActive ? 1.05 : related ? 1 : 0.95,
                          opacity: related ? 1 : 0.62,
                        }}
                        transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
                      />

                      {/* Concentric tick ring for active node */}
                      {isActive && (
                        <circle
                          r={69}
                          fill="none"
                          stroke="#34483C"
                          strokeOpacity="0.45"
                          strokeWidth="1"
                          strokeDasharray="3 5"
                        />
                      )}

                      {/* Index Numeral */}
                      <text
                        y={isActive ? -11 : -8}
                        textAnchor="middle"
                        className={`font-mono text-[10px] tracking-[0.18em] transition-colors ${
                          isActive ? 'fill-[#D6C6A5]' : 'fill-[#77796F]'
                        }`}
                      >
                        {domain.index}
                      </text>

                      {/* Node Title */}
                      <text
                        y={isActive ? 9 : 8}
                        textAnchor="middle"
                        className={`font-serif transition-colors ${
                          isActive ? 'fill-[#F0EEE7] text-[15px] font-medium' : 'fill-[#242622] text-[13px] font-medium'
                        }`}
                      >
                        {domain.shortLabel}
                      </text>

                      {/* Subtitle below circle */}
                      <text
                        y={isActive ? 88 : 69}
                        textAnchor="middle"
                        className={`font-sans text-[10.5px] font-medium uppercase tracking-[0.14em] transition-colors ${
                          isActive ? 'fill-[#17231F]' : 'fill-[#595B52]'
                        }`}
                      >
                        {domain.title}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Tactile Horizontal Category Index for quick keyboard / mobile selection */}
            <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Expertise domains">
              {EXPERTISE_DOMAINS.map((domain) => {
                const isActive = domain.id === activeDomain.id;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(domain.id)}
                    className={`border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-300 ${
                      isActive
                        ? 'border-forest bg-forest text-ivory'
                        : 'border-charcoal/20 bg-transparent text-charcoal hover:border-forest'
                    }`}
                  >
                    <span className={isActive ? 'text-champagne mr-1.5' : 'text-mutedLabel mr-1.5'}>
                      {domain.index}
                    </span>
                    {domain.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Editorial Domain Dossier */}
          <div className="lg:col-span-5 lg:pl-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDomain.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.42, ease: ARCHITECTURAL_EASE }}
                className="space-y-7 border-l border-charcoal/20 pl-6 md:pl-8"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-forest-muted">
                    Domain {activeDomain.index} / 06
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mutedLabel">
                    {activeDomain.shortLabel}
                  </span>
                </div>

                <div>
                  <h3 className="font-display-serif text-[clamp(2.2rem,3.6vw,3.3rem)] font-normal leading-tight text-charcoal">
                    {activeDomain.title}
                  </h3>
                  <p className="mt-4 text-[15px] font-light leading-[1.8] text-mutedText">
                    {activeDomain.summary}
                  </p>
                </div>

                {/* Technology Clusters — clean typographic list, NO percentages */}
                <div className="space-y-3 border-t border-charcoal/15 pt-5">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-mutedLabel">
                    Core Technologies
                  </span>
                  <ul className="divide-y divide-charcoal/12">
                    {activeDomain.technologies.map((tech, idx) => (
                      <li
                        key={tech}
                        className="flex items-center justify-between py-3 text-[16px] font-normal text-charcoal"
                      >
                        <span className="font-display-serif text-[22px] font-normal">{tech}</span>
                        <span className="font-mono text-[10px] text-mutedLabel">0{idx + 1}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Application note */}
                <div className="border-t border-charcoal/15 pt-5">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-mutedLabel">
                    In Practice
                  </span>
                  <p className="mt-2 text-[14px] font-light leading-[1.72] text-charcoal/85">
                    {activeDomain.application}
                  </p>
                </div>

                {/* Connected domains */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-mutedLabel">
                  <span>Links with:</span>
                  {activeDomain.connectedTo.map((connId) => {
                    const target = EXPERTISE_DOMAINS.find((d) => d.id === connId);
                    if (!target) return null;
                    return (
                      <button
                        key={connId}
                        type="button"
                        onClick={() => setActiveId(connId)}
                        className="border-b border-forest-muted/40 pb-0.5 text-forest-muted transition-colors hover:border-charcoal hover:text-charcoal"
                      >
                        {target.title}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
