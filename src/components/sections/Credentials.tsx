import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  Printer,
  X,
} from 'lucide-react';
import {
  CERTIFICATION_CATEGORIES,
  CERTIFICATIONS,
  type CertificationCategory,
  type CertificationRecord,
} from '../../data/certifications';
import { EXPERIENCES, PROFILE, PROJECTS } from '../../data/portfolioData';
import { ARCHITECTURAL_EASE } from '../../utils/motion';
import { EditorialLabel, MaskedReveal } from '../ui/RevealLine';

function CertificatePreviewFrame({ cert }: { cert: CertificationRecord }) {
  if (cert.previewKind === 'badge') {
    return (
      <div className="relative flex aspect-[16/11] w-full items-center justify-center overflow-hidden border border-charcoal/12 bg-white p-6 transition-colors duration-500 group-hover:border-forest/40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-full border border-stone-border/60"
        />
        <img
          src={cert.previewImage}
          alt={`Official ${cert.title} badge issued by ${cert.issuer}`}
          loading="lazy"
          className="relative z-10 h-full max-h-[185px] w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/11] w-full overflow-hidden border border-charcoal/12 bg-white p-2 transition-colors duration-500 group-hover:border-forest/40">
      <img
        src={cert.previewImage}
        alt={`Official ${cert.title} certificate issued by ${cert.issuer}`}
        loading="lazy"
        className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.025]"
      />
    </div>
  );
}

function FeaturedCard({
  cert,
  onOpen,
}: {
  cert: CertificationRecord;
  onOpen: (cert: CertificationRecord) => void;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      viewport={{ once: true, amount: 0 }}
      transition={{ duration: 0.42, ease: ARCHITECTURAL_EASE }}
      className="group flex flex-col justify-between border border-forest/25 bg-ivory p-5 transition-colors duration-300 hover:border-forest"
    >
      <div>
        <button
          type="button"
          onClick={() => onOpen(cert)}
          data-cursor="VIEW"
          aria-label={`View full certificate: ${cert.title}`}
          className="block w-full text-left focus-visible:outline-forest"
        >
          <CertificatePreviewFrame cert={cert} />
        </button>

        <div className="mt-5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em]">
            <span className="font-medium text-forest-muted">
              {cert.index} · {cert.issuer}
              {cert.platform === 'Forage' || cert.platform === 'HP Foundation'
                ? ` · ${cert.platform}`
                : ''}
            </span>
            <span className="inline-flex items-center gap-1 border border-forest-muted/40 bg-stone-warm/35 px-2 py-0.5 text-[9px] text-forest-muted">
              <CheckCircle2 className="h-2.5 w-2.5" />
              <span>Verified</span>
            </span>
          </div>

          <h3 className="font-display-serif text-[25px] font-normal leading-snug text-charcoal">
            {cert.title}
          </h3>

          <p className="font-mono text-[10px] text-mutedText">
            Issued {cert.issueDate}
            {cert.credentialId ? ` · ID ${cert.credentialId}` : ''}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-charcoal/12 pt-4">
        <button
          type="button"
          onClick={() => onOpen(cert)}
          data-cursor="VIEW"
          className="inline-flex items-center gap-2 bg-forest px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-forest-muted"
        >
          <Eye className="h-3.5 w-3.5 text-champagne" />
          <span>View Certificate</span>
        </button>

        {cert.credentialUrl ? (
          <a
            href={cert.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 border-b border-charcoal/30 pb-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-forest-muted hover:border-forest hover:text-charcoal"
          >
            <span>Verify</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        ) : (
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-mutedLabel">
            Original Verified
          </span>
        )}
      </div>
    </motion.article>
  );
}

export default function Credentials() {
  const [activeCategory, setActiveCategory] = useState<'All' | CertificationCategory>('All');
  const [selectedCert, setSelectedCert] = useState<CertificationRecord | null>(null);
  const [viewMode, setViewMode] = useState<'image' | 'pdf'>('image');
  const [resumeOpen, setResumeOpen] = useState(false);

  const isAll = activeCategory === 'All';
  const topRowOne = CERTIFICATIONS.slice(0, 3); // 01 NVIDIA, 02 Google, 03 Yuva AI for All
  const lowerGridCerts = isAll
    ? CERTIFICATIONS.slice(3) // 04 Mastercard, 05 HP LIFE, 06 Tata, 07 Vista, 08 Deloitte, 09 Wells Fargo
    : CERTIFICATIONS.filter((c) => c.category === activeCategory);

  useEffect(() => {
    if (!selectedCert && !resumeOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
        setResumeOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedCert, resumeOpen]);

  const openCertificate = (cert: CertificationRecord) => {
    setViewMode('image');
    setSelectedCert(cert);
  };

  const isPdfFile = (file: string | null) => Boolean(file && file.toLowerCase().endsWith('.pdf'));

  return (
    <section
      id="credentials"
      data-surface="light"
      className="relative border-t border-stone-border bg-stone-warm px-6 py-24 text-charcoal md:px-10 md:py-32 lg:px-14 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-8 border-b border-charcoal/15 pb-8 lg:mb-16 lg:flex-row lg:items-end">
          <div className="space-y-5">
            <EditorialLabel index="05" tone="light">
              Verified Certifications
            </EditorialLabel>
            <MaskedReveal as="h2" className="pb-3 -mb-2">
              <span className="font-display-serif text-[clamp(2.4rem,4.9vw,4.4rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal">
                Verified credentials &amp;{' '}
                <em className="italic text-forest-muted">official certificates.</em>
              </span>
            </MaskedReveal>
          </div>

          <button
            type="button"
            onClick={() => setResumeOpen(true)}
            data-cursor="OPEN"
            className="group inline-flex w-fit shrink-0 items-center gap-3 whitespace-nowrap border border-forest bg-forest px-6 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-forest-muted"
          >
            <FileText className="h-3.5 w-3.5 text-champagne" />
            <span>Open Curriculum Vitae</span>
          </button>
        </div>

        {/* Category Filter Tabs at Top — One Unified Gallery Below */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter verified certifications by category"
          >
            {CERTIFICATION_CATEGORIES.map((category) => {
              const count =
                category === 'All'
                  ? CERTIFICATIONS.length
                  : CERTIFICATIONS.filter((c) => c.category === category).length;
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.15em] transition-colors duration-300 ${
                    isActive
                      ? 'border-forest bg-forest text-ivory'
                      : 'border-charcoal/20 bg-ivory/40 text-charcoal hover:border-forest'
                  }`}
                >
                  <span>{category}</span>
                  <span className={`ml-2 ${isActive ? 'text-champagne' : 'text-mutedLabel'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mutedLabel">
            {CERTIFICATIONS.length} Verified · All Original Documents
          </p>
        </div>

        {/* Unified Seamless Gallery: 01–03 (3-col) then 04–09 directly underneath (2-col) */}
        <div className="space-y-6 lg:space-y-7">
          {isAll && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-7">
              {topRowOne.map((cert) => (
                <FeaturedCard key={cert.id} cert={cert} onOpen={openCertificate} />
              ))}
            </div>
          )}

          <motion.div
            layout
            className={`grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7 ${
              !isAll && lowerGridCerts.length >= 3 ? 'lg:grid-cols-3' : ''
            }`}
          >
            <AnimatePresence>
              {lowerGridCerts.map((cert) => (
                <FeaturedCard key={cert.id} cert={cert} onOpen={openCertificate} />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.16em] text-mutedLabel">
          All nine certificates display authentic unaltered issuer documents or badges. Coding streaks and practice milestones are intentionally kept separate from formal certifications.
        </p>
      </div>

      {/* Original Certificate Lightbox / PDF Viewer Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div
            className="fixed inset-0 z-[75] flex items-center justify-center p-3 sm:p-6 no-print"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-forest-deep/85 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.38, ease: ARCHITECTURAL_EASE }}
              className="relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-stone-border bg-ivory text-charcoal shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-border bg-stone-warm/60 px-5 py-4 sm:px-7">
                <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-forest-muted">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{selectedCert.verifiedSource}</span>
                </div>

                <div className="flex items-center gap-2">
                  {isPdfFile(selectedCert.certificateFile) && (
                    <div className="mr-2 inline-flex border border-charcoal/20 bg-ivory">
                      <button
                        type="button"
                        onClick={() => setViewMode('image')}
                        className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                          viewMode === 'image'
                            ? 'bg-forest text-ivory'
                            : 'text-charcoal hover:bg-stone-warm'
                        }`}
                      >
                        Preview
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewMode('pdf')}
                        className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                          viewMode === 'pdf'
                            ? 'bg-forest text-ivory'
                            : 'text-charcoal hover:bg-stone-warm'
                        }`}
                      >
                        PDF
                      </button>
                    </div>
                  )}

                  {selectedCert.certificateFile && (
                    <a
                      href={selectedCert.certificateFile}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden items-center gap-1.5 border border-charcoal/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-charcoal hover:border-forest sm:inline-flex"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{isPdfFile(selectedCert.certificateFile) ? 'Open PDF' : 'Full Image'}</span>
                    </a>
                  )}

                  {selectedCert.credentialUrl && (
                    <a
                      href={selectedCert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-forest px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ivory hover:bg-forest-muted"
                    >
                      <span>Verify</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-champagne" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close certificate preview"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-stone-border text-charcoal hover:border-forest hover:bg-forest hover:text-ivory"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-8 overflow-y-auto p-5 sm:p-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  {viewMode === 'pdf' && isPdfFile(selectedCert.certificateFile) && selectedCert.certificateFile ? (
                    <div className="aspect-[16/11] w-full overflow-hidden border border-stone-border bg-white lg:aspect-auto lg:h-[500px]">
                      <iframe
                        src={selectedCert.certificateFile}
                        title={`${selectedCert.title} PDF`}
                        className="h-full w-full"
                      />
                    </div>
                  ) : selectedCert.previewKind === 'badge' ? (
                    <div className="flex min-h-[300px] items-center justify-center border border-stone-border bg-white p-10 lg:min-h-[420px]">
                      <img
                        src={selectedCert.previewImage}
                        alt={`Official ${selectedCert.title} badge`}
                        className="max-h-[320px] w-auto object-contain"
                      />
                    </div>
                  ) : (
                    <div className="overflow-hidden border border-stone-border bg-white">
                      <img
                        src={selectedCert.previewImage}
                        alt={`Official ${selectedCert.title} certificate`}
                        className="h-auto w-full object-contain"
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-6 lg:col-span-5">
                  <div className="space-y-2 border-b border-stone-border pb-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-forest-muted">
                      {selectedCert.category}
                    </span>
                    <h3
                      id="cert-modal-title"
                      className="font-display-serif text-[30px] font-normal leading-tight text-charcoal"
                    >
                      {selectedCert.title}
                    </h3>
                    <p className="font-mono text-[11px] text-mutedText">
                      {selectedCert.issuer} · {selectedCert.platform}
                    </p>
                  </div>

                  <dl className="space-y-2.5 text-[12px]">
                    <div className="flex justify-between gap-4 border-b border-stone-border/70 pb-2">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-mutedLabel">
                        Recipient
                      </dt>
                      <dd className="text-right font-medium text-charcoal">
                        {selectedCert.recipient}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-stone-border/70 pb-2">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-mutedLabel">
                        Issue Date
                      </dt>
                      <dd className="text-right font-mono text-[11px] text-charcoal">
                        {selectedCert.issueDate}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-stone-border/70 pb-2">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-mutedLabel">
                        Expiry Date
                      </dt>
                      <dd className="text-right font-mono text-[11px] text-mutedText">
                        {selectedCert.expiryDate ?? 'Does not expire'}
                      </dd>
                    </div>
                    {selectedCert.credentialId && (
                      <div className="border-b border-stone-border/70 pb-2">
                        <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-mutedLabel">
                          Credential / Serial No.
                        </dt>
                        <dd className="mt-1 break-all font-mono text-[11px] text-forest">
                          {selectedCert.credentialId}
                        </dd>
                      </div>
                    )}
                    {selectedCert.userVerificationCode && (
                      <div className="border-b border-stone-border/70 pb-2">
                        <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-mutedLabel">
                          User Verification Code
                        </dt>
                        <dd className="mt-1 break-all font-mono text-[11px] text-charcoal">
                          {selectedCert.userVerificationCode}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="space-y-2.5">
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-mutedLabel">
                      {selectedCert.completedItemsLabel}
                    </h4>
                    <ul className="space-y-1.5 text-[13px] font-light text-charcoal/90">
                      {selectedCert.completedItems.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-forest-muted" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedCert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="border border-stone-border bg-stone-warm/60 px-2.5 py-1 font-mono text-[10px] text-charcoal"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Clean Printable Curriculum Vitae Modal */}
      <AnimatePresence>
        {resumeOpen && (
          <div
            className="fixed inset-0 z-[75] flex items-center justify-center p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Curriculum Vitae preview"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setResumeOpen(false)}
              className="absolute inset-0 bg-forest-deep/85 backdrop-blur-sm no-print"
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
              className="relative z-10 max-h-[92vh] w-full max-w-4xl overflow-y-auto bg-white text-charcoal shadow-2xl"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-stone-border bg-ivory px-6 py-4 no-print">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-forest-muted">
                  Curriculum Vitae · A4 Print Edition
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 bg-forest px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory hover:bg-forest-muted"
                  >
                    <Printer className="h-3.5 w-3.5 text-champagne" />
                    <span>Print / Save PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setResumeOpen(false)}
                    aria-label="Close Curriculum Vitae"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-stone-border text-charcoal hover:border-forest"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div id="resume-printable-sheet" className="space-y-7 p-8 sm:p-12">
                <header className="flex flex-col justify-between gap-4 border-b border-charcoal pb-6 sm:flex-row sm:items-end">
                  <div>
                    <h2 className="font-display-serif text-4xl font-semibold tracking-tight text-forest">
                      {PROFILE.name}
                    </h2>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-mutedText">
                      {PROFILE.role} · {PROFILE.specialization}
                    </p>
                  </div>
                  <div className="space-y-0.5 text-left font-mono text-[10px] text-mutedText sm:text-right">
                    <div>{PROFILE.email}</div>
                    <div>{PROFILE.phone}</div>
                    <div>{PROFILE.location}</div>
                    <div>github.com/vasanth4597</div>
                  </div>
                </header>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                  <div className="space-y-6 md:col-span-7">
                    <div>
                      <h3 className="mb-2 border-b border-stone-border pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-forest-muted">
                        Education
                      </h3>
                      <div className="flex justify-between gap-2 text-sm font-semibold text-charcoal">
                        <span>{PROFILE.education.degree}</span>
                        <span className="font-mono text-xs font-normal text-mutedText">
                          {PROFILE.education.period}
                        </span>
                      </div>
                      <p className="text-xs text-mutedText">{PROFILE.education.institution}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-forest">
                        CGPA: {PROFILE.education.cgpa}
                      </p>
                    </div>

                    <div>
                      <h3 className="mb-3 border-b border-stone-border pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-forest-muted">
                        Experience
                      </h3>
                      <div className="space-y-4">
                        {EXPERIENCES.map((e) => (
                          <div key={e.id}>
                            <div className="flex flex-wrap justify-between gap-1 text-xs font-semibold text-charcoal">
                              <span>
                                {e.role} — {e.organization}
                              </span>
                              <span className="font-mono text-[10px] font-normal text-mutedText">
                                {e.period}
                              </span>
                            </div>
                            <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[11px] text-mutedText">
                              {e.highlights.slice(0, 2).map((h) => (
                                <li key={h}>{h}</li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6 md:col-span-5">
                    <div>
                      <h3 className="mb-2 border-b border-stone-border pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-forest-muted">
                        Core Stack
                      </h3>
                      <div className="space-y-1.5 text-[11px] text-mutedText">
                        <p><strong className="text-charcoal">Languages:</strong> Java, Python, JavaScript</p>
                        <p><strong className="text-charcoal">Frontend:</strong> HTML, CSS, React.js</p>
                        <p><strong className="text-charcoal">Backend &amp; DB:</strong> REST APIs, SQL, Supabase</p>
                        <p><strong className="text-charcoal">AI &amp; Data:</strong> Artificial Intelligence, Generative AI, Data Science</p>
                        <p><strong className="text-charcoal">Tools:</strong> Git, GitHub, VS Code, AI dev tools</p>
                      </div>
                    </div>

                    <div>
                      <h3 className="mb-2 border-b border-stone-border pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-forest-muted">
                        Selected Projects
                      </h3>
                      <ul className="space-y-2 text-[11px] text-mutedText">
                        {PROJECTS.slice(0, 4).map((p) => (
                          <li key={p.id}>
                            <strong className="text-charcoal">{p.title}</strong> —{' '}
                            {p.technologies.slice(0, 3).join(', ')}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="mb-2 border-b border-stone-border pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-forest-muted">
                        Verified Certifications (9)
                      </h3>
                      <ul className="space-y-1.5 text-[10.5px] text-mutedText">
                        {CERTIFICATIONS.map((c) => (
                          <li key={c.id}>
                            <strong className="text-charcoal">{c.issuer}</strong> — {c.title}{' '}
                            <span className="font-mono text-[9px]">({c.issueDate})</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
