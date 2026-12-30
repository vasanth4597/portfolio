import { useState } from 'react';
import { motion } from 'framer-motion';
import { PAINT_SWATCHES } from '../../data/portfolioData';
import { ARCHITECTURAL_EASE } from '../../utils/motion';

/**
 * Architectural system schematics & interactive visual studies.
 * None of these pretend to be fabricated application screenshots—
 * each is labeled transparently as a System Study / Concept Plane.
 */

export function AtsDiagnosticPlate() {
  const criteria = [
    { label: 'Document Parsing', detail: 'PDF & DOCX · unpdf / mammoth' },
    { label: 'Keyword Alignment', detail: 'Role-specific gap extraction' },
    { label: 'Structural Audit', detail: '100+ ATS evaluation checks' },
    { label: 'Interactive Builder', detail: 'Drag-and-drop refinement' },
    { label: 'Export Pipeline', detail: 'DOCX & PDF generation' },
  ];

  return (
    <div className="relative overflow-hidden border border-darkBorder bg-forest-deep p-6 sm:p-9">
      {/* Subtle architectural frame header */}
      <div className="mb-8 flex items-center justify-between border-b border-darkBorder pb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-stone-grey">
        <span>System Study · 01</span>
        <span className="text-champagne">ATS Evaluation Pipeline</span>
      </div>

      {/* Concentric typographic ring + stage ledger */}
      <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-12">
        <div className="flex flex-col items-center justify-center sm:col-span-5">
          <div className="relative flex h-44 w-44 items-center justify-center">
            <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
              <circle
                cx="100"
                cy="100"
                r="88"
                fill="none"
                stroke="#25404E"
                strokeWidth="1"
                strokeDasharray="3 6"
              />
              <motion.circle
                cx="100"
                cy="100"
                r="74"
                fill="none"
                stroke="#5EA3A3"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="465"
                initial={{ strokeDashoffset: 465 }}
                whileInView={{ strokeDashoffset: 80 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 1.5, ease: ARCHITECTURAL_EASE }}
                transform="rotate(-90 100 100)"
              />
              <circle
                cx="100"
                cy="100"
                r="52"
                fill="none"
                stroke="#1F4D5A"
                strokeWidth="1"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-display-serif text-[42px] font-light leading-none text-ivory">
                100+
              </span>
              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-champagne">
                Criteria
              </span>
            </div>
          </div>
          <span className="mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-stone-grey">
            V2 Engine Architecture
          </span>
        </div>

        <ol className="divide-y divide-darkBorder/80 border-t border-darkBorder/80 sm:col-span-7 sm:border-t-0">
          {criteria.map((c, idx) => (
            <motion.li
              key={c.label}
              initial={{ opacity: 0, x: 14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ delay: idx * 0.07, duration: 0.55, ease: ARCHITECTURAL_EASE }}
              className="flex items-baseline justify-between gap-4 py-3"
            >
              <div>
                <div className="text-[13px] font-medium text-ivory">{c.label}</div>
                <div className="mt-0.5 font-mono text-[10px] text-stone-grey">{c.detail}</div>
              </div>
              <span className="font-mono text-[10px] text-champagne">0{idx + 1}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function FitnessArchitecturePlate() {
  const modules = [
    { layer: 'Client Layer', title: 'Expo / React Native Web', items: ['DashboardScreen', 'ExerciseDetailScreen', 'Login / Register'] },
    { layer: 'State Store', title: 'Zustand + TypeScript', items: ['Auth Session', 'Workout Flow', 'Typed Config'] },
    { layer: 'API Service', title: 'NestJS 11 REST Backend', items: ['JWT & Passport', 'bcrypt Hashing', 'Modular Routes'] },
    { layer: 'Persistence', title: 'TypeORM + Docker', items: ['PostgreSQL', 'SQLite Dev DB', 'Compose Stack'] },
  ];

  return (
    <div className="relative overflow-hidden border border-ivory/15 bg-forest-muted p-6 sm:p-9">
      <div className="mb-8 flex items-center justify-between border-b border-ivory/15 pb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory/75">
        <span>System Study · 02</span>
        <span className="text-champagne">Cross-Platform Stack</span>
      </div>

      {/* Layered architectural elevation frames */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {modules.map((mod, idx) => (
          <motion.div
            key={mod.layer}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ delay: idx * 0.08, duration: 0.6, ease: ARCHITECTURAL_EASE }}
            className="flex flex-col justify-between border border-ivory/15 bg-forest/55 p-5 transition-colors duration-300 hover:border-champagne/50"
          >
            <div>
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-champagne">
                0{idx + 1} · {mod.layer}
              </span>
              <h4 className="mt-2 font-display-serif text-[22px] font-normal leading-snug text-ivory">
                {mod.title}
              </h4>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 border-t border-ivory/10 pt-3 font-mono text-[10px] text-stone-grey">
              {mod.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function ShoppingSpreadPlate() {
  const rows = [
    { attribute: 'Listing Source', colA: 'Storefront A', colB: 'Storefront B', colC: 'Storefront C' },
    { attribute: 'Price Signal', colA: 'Parsed Live', colB: 'Parsed Live', colC: 'Baseline' },
    { attribute: 'Specifications', colA: 'Normalized', colB: 'Normalized', colC: 'Normalized' },
    { attribute: 'Insight Layer', colA: 'Best Match', colB: 'Delta Tracked', colC: 'Spec Parity' },
  ];

  return (
    <div className="overflow-hidden border border-charcoal/15 bg-ivory/75 p-5 sm:p-8 text-charcoal">
      <div className="mb-6 flex items-center justify-between border-b border-charcoal/15 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-mutedLabel">
        <span>Comparison Schematic · 03</span>
        <span>Multi-Store Normalization</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-left">
          <thead>
            <tr className="border-b border-charcoal/20 font-mono text-[10px] uppercase tracking-[0.18em] text-mutedLabel">
              <th className="py-3 pr-4 font-normal">Dimension</th>
              <th className="py-3 px-3 font-medium text-forest">Channel 01</th>
              <th className="py-3 px-3 font-normal">Channel 02</th>
              <th className="py-3 pl-3 font-normal">Channel 03</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-charcoal/10 text-[13px]">
            {rows.map((row) => (
              <tr key={row.attribute}>
                <td className="py-3.5 pr-4 font-medium text-charcoal">{row.attribute}</td>
                <td className="py-3.5 px-3 font-mono text-[11px] font-medium text-forest-muted bg-stone-warm/50">
                  {row.colA}
                </td>
                <td className="py-3.5 px-3 font-mono text-[11px] text-mutedText">{row.colB}</td>
                <td className="py-3.5 pl-3 font-mono text-[11px] text-mutedText">{row.colC}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.16em] text-mutedLabel">
        Conceptual schema view — no simulated storefront prices displayed.
      </p>
    </div>
  );
}

export function FacultyArchivePlate() {
  const columns = [
    {
      index: 'I',
      title: 'Relational Schema',
      note: 'Normalized departmental profiles, academic credentials, designations, and research domains organized in SQL / Supabase.',
      entities: ['Departments', 'Faculty Profiles', 'Publications', 'Availability'],
    },
    {
      index: 'II',
      title: 'Directory Interface',
      note: 'Structured administrative ledger enabling rapid departmental filtering, profile maintenance, and clean data verification.',
      entities: ['Department Filter', 'Profile View', 'Role Control', 'Record Audit'],
    },
    {
      index: 'III',
      title: 'Intelligent Lookup',
      note: 'AI-assisted retrieval layer turning natural academic queries into structured lookups across faculty expertise and records.',
      entities: ['Prompt Parsing', 'Topic Matching', 'Contextual Q&A', 'Source Link'],
    },
  ];

  return (
    <div className="grid grid-cols-1 divide-y divide-darkBorder border border-darkBorder bg-forest-deep md:grid-cols-3 md:divide-x md:divide-y-0">
      {columns.map((col, idx) => (
        <motion.div
          key={col.title}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ delay: idx * 0.09, duration: 0.65, ease: ARCHITECTURAL_EASE }}
          className="flex flex-col justify-between p-7 lg:p-9"
        >
          <div className="space-y-4">
            <span className="font-display-serif text-[32px] font-light italic text-champagne">
              {col.index}.
            </span>
            <h4 className="font-display-serif text-[25px] font-normal text-ivory">
              {col.title}
            </h4>
            <p className="text-[13px] font-light leading-[1.75] text-stone-grey">{col.note}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2 border-t border-darkBorder pt-4 font-mono text-[9px] uppercase tracking-[0.16em] text-ivory/75">
            {col.entities.map((e) => (
              <span key={e} className="border border-darkBorder px-2 py-1">
                {e}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function BusRoutePanorama() {
  return (
    <div className="relative overflow-hidden border border-darkBorder bg-forest-soft">
      {/* Top Map Caption Bar */}
      <div className="flex items-center justify-between border-b border-darkBorder/80 px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-stone-grey">
        <span>Geospatial Route Study · 05</span>
        <span className="text-champagne">Leaflet / React-Leaflet Fleet View</span>
      </div>

      {/* Minimalist Architectural Vector Campus Route Map */}
      <div className="relative h-[260px] w-full sm:h-[310px] md:h-[340px]">
        <svg
          viewBox="0 0 1200 340"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Abstract architectural route map illustrating campus bus tracking corridors"
        >
          {/* Subtle architectural survey grid */}
          <defs>
            <pattern id="campusGrid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="#25404E"
                strokeWidth="0.6"
                strokeOpacity="0.6"
              />
            </pattern>
          </defs>
          <rect width="1200" height="340" fill="url(#campusGrid)" />

          {/* Secondary muted corridors */}
          <path
            d="M 0 260 C 240 245, 360 120, 620 140 C 860 158, 980 65, 1200 95"
            fill="none"
            stroke="#1F4D5A"
            strokeWidth="2"
          />
          <path
            d="M 110 0 C 170 110, 320 205, 580 230 C 820 252, 980 220, 1200 255"
            fill="none"
            stroke="#25404E"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />

          {/* Primary champagne transit corridor */}
          <motion.path
            id="route-corridor"
            d="M 70 255 C 240 255, 310 105, 535 125 C 740 143, 825 225, 1125 110"
            fill="none"
            stroke="#5EA3A3"
            strokeWidth="2.2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 1.8, ease: ARCHITECTURAL_EASE }}
          />

          {/* Architectural Waypoint Stops */}
          {[
            { x: 70, y: 255, label: 'Origin Depot' },
            { x: 350, y: 152, label: 'North Gate' },
            { x: 535, y: 125, label: 'Main Block' },
            { x: 830, y: 185, label: 'East Junction' },
            { x: 1125, y: 110, label: 'Campus Hub' },
          ].map((stop) => (
            <g key={stop.label} transform={`translate(${stop.x}, ${stop.y})`}>
              <circle r="11" fill="#0F1F2B" stroke="#5EA3A3" strokeOpacity="0.45" strokeWidth="1" />
              <circle r="3.5" fill="#5EA3A3" />
              <text
                y={stop.y > 200 ? 28 : -20}
                textAnchor="middle"
                className="fill-[#F4FBFA] font-mono text-[10px] uppercase tracking-[0.14em]"
                fillOpacity="0.82"
              >
                {stop.label}
              </text>
            </g>
          ))}

          {/* Quiet animated beacon marker traveling along route */}
          <circle r="6" fill="#F4FBFA">
            <animateMotion
              dur="11s"
              repeatCount="indefinite"
              path="M 70 255 C 240 255, 310 105, 535 125 C 740 143, 825 225, 1125 110"
            />
          </circle>
          <circle r="14" fill="none" stroke="#5EA3A3" strokeWidth="1" strokeOpacity="0.65">
            <animateMotion
              dur="11s"
              repeatCount="indefinite"
              path="M 70 255 C 240 255, 310 105, 535 125 C 740 143, 825 225, 1125 110"
            />
            <animate attributeName="r" values="8;20;8" dur="2.4s" repeatCount="indefinite" />
            <animate attributeName="stroke-opacity" values="0.8;0.1;0.8" dur="2.4s" repeatCount="indefinite" />
          </circle>
        </svg>

        {/* Bottom inline module tags */}
        <div className="pointer-events-none absolute bottom-4 left-6 flex flex-wrap gap-3 font-mono text-[9px] uppercase tracking-[0.18em] text-ivory/80">
          <span className="border border-darkBorder bg-forest/80 px-2.5 py-1">Dashboard.jsx</span>
          <span className="border border-darkBorder bg-forest/80 px-2.5 py-1">BusesPage.jsx</span>
          <span className="border border-darkBorder bg-forest/80 px-2.5 py-1">Profile.jsx</span>
        </div>
      </div>
    </div>
  );
}

export function WallPaintStudioPlate() {
  const [selectedIdx, setSelectedIdx] = useState(2); // Default Warm Stone daylight
  const active = PAINT_SWATCHES[selectedIdx];
  const isLightWall =
    active.name === 'Warm Stone' || active.name === 'Soft Ivory' || active.name === 'Champagne';

  return (
    <div className="overflow-hidden border border-darkBorder bg-forest-deep">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-darkBorder px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-stone-grey">
        <span>Interactive Concept Study · 06</span>
        <span className="text-champagne">Select Swatch to Shift Wall Plane</span>
      </div>

      {/* Architectural Room Wall Surface Preview */}
      <div
        style={{ backgroundColor: active.wallBg }}
        className="relative flex min-h-[290px] flex-col justify-between overflow-hidden p-7 transition-colors duration-700 ease-out sm:min-h-[340px] sm:p-10"
      >
        {/* Daylight cast shadow plane across architectural corner */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(125deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 42%, rgba(0,0,0,0.22) 100%)',
          }}
        />
        {/* Subtle vertical architectural arch relief */}
        <div
          aria-hidden="true"
          style={{ borderColor: active.trim }}
          className="pointer-events-none absolute right-[10%] top-[14%] bottom-0 w-36 rounded-t-full border-x border-t opacity-40 transition-colors duration-700 sm:w-48"
        />

        {/* Room label */}
        <div className="relative z-10 flex items-baseline justify-between gap-4">
          <span
            className={`font-mono text-[10px] uppercase tracking-[0.22em] transition-colors duration-500 ${
              isLightWall ? 'text-charcoal/80' : 'text-ivory/80'
            }`}
          >
            Matte Finish Study
          </span>
          <span
            className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-500 ${
              isLightWall ? 'text-charcoal' : 'text-champagne'
            }`}
          >
            {active.hex}
          </span>
        </div>

        {/* Active tone editorial title + trim bar */}
        <div className="relative z-10 mt-auto space-y-3 pt-16">
          <h4
            className={`font-display-serif text-[clamp(2rem,4vw,3.4rem)] font-light leading-none transition-colors duration-500 ${
              isLightWall ? 'text-charcoal' : 'text-ivory'
            }`}
          >
            {active.name}
          </h4>
          <p
            className={`text-[13px] font-light transition-colors duration-500 ${
              isLightWall ? 'text-charcoal/80' : 'text-ivory/80'
            }`}
          >
            {active.mood}
          </p>
        </div>

        {/* Architectural baseboard trim */}
        <div
          aria-hidden="true"
          style={{ backgroundColor: active.trim }}
          className="absolute bottom-0 left-0 right-0 h-3 opacity-85 transition-colors duration-700"
        />
      </div>

      {/* Tactile Swatch Controls */}
      <div className="grid grid-cols-3 divide-x divide-y divide-darkBorder border-t border-darkBorder sm:grid-cols-6 sm:divide-y-0">
        {PAINT_SWATCHES.map((swatch, idx) => {
          const isSelected = idx === selectedIdx;
          return (
            <button
              key={swatch.name}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              aria-pressed={isSelected}
              className={`group flex flex-col items-start gap-2.5 px-4 py-3.5 text-left transition-colors duration-300 ${
                isSelected ? 'bg-forest-soft' : 'bg-forest-deep hover:bg-forest-soft/60'
              }`}
            >
              <span
                style={{ backgroundColor: swatch.hex }}
                className={`h-5 w-5 rounded-full border transition-transform duration-300 group-hover:scale-110 ${
                  isSelected ? 'border-champagne ring-1 ring-champagne/60 ring-offset-2 ring-offset-forest-soft' : 'border-ivory/25'
                }`}
              />
              <div>
                <div className="text-[11px] font-medium text-ivory">{swatch.name}</div>
                <div className="font-mono text-[9px] text-stone-grey">{swatch.hex}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
