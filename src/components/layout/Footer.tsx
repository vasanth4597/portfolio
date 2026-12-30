import { ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { NAV_ITEMS, PROFILE } from '../../data/portfolioData';
import MagneticButton from '../ui/MagneticButton';
import vrLogo from '../../assets/vr-logo.png';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-darkBorder bg-forest px-6 pb-12 pt-14 text-ivory md:px-10 lg:px-14 no-print">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 items-start gap-10 pb-12 md:grid-cols-12">
          {/* Identity */}
          <div className="flex items-start gap-4 md:col-span-5">
            <img
              src={vrLogo}
              alt="VR monogram logo"
              className="mt-0.5 h-12 w-12 shrink-0 object-contain"
            />
            <div className="space-y-2">
              <div className="font-display-serif text-[34px] font-semibold leading-none text-white md:text-[38px]">
                {PROFILE.name}
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-champagne">
                {PROFILE.role}
              </p>
              <p className="pt-1 text-[13px] font-light text-stone-grey">
                {PROFILE.specialization} · {PROFILE.location}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-7 gap-y-3 md:col-span-5 md:pt-2"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone-grey transition-colors hover:text-ivory"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Back to Top sculptural control */}
          <div className="flex md:col-span-2 md:justify-end">
            <MagneticButton>
              <button
                type="button"
                onClick={scrollToTop}
                data-cursor="TOP"
                aria-label="Back to top"
                className="group inline-flex h-14 w-14 flex-col items-center justify-center rounded-full border border-darkBorder text-ivory transition-colors duration-300 hover:border-champagne hover:bg-champagne hover:text-forest"
              >
                <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
              </button>
            </MagneticButton>
          </div>
        </div>

        {/* Bottom hairline bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-darkBorder/80 pt-7 sm:flex-row sm:items-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-grey">
            &copy; {year} {PROFILE.name}
          </p>

          <div className="flex items-center gap-6 font-mono text-[10px] uppercase tracking-[0.18em] text-stone-grey">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-champagne"
            >
              <FaLinkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-champagne"
            >
              <FaGithub className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="transition-colors hover:text-champagne"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
