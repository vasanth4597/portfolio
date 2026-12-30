import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { PROFILE } from '../../data/portfolioData';
import MagneticButton from '../ui/MagneticButton';
import { ARCHITECTURAL_EASE } from '../../utils/motion';
import { EditorialLabel, MaskedReveal } from '../ui/RevealLine';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setNotice(`Copy manually: ${PROFILE.email}`);
    }
  };

  const handleComposeMailto = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setNotice('Please share your name and a brief note before composing the email.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Hi Vasantharaj,\n\n${message.trim()}\n\n— ${name.trim()}${email.trim() ? `\nReply to: ${email.trim()}` : ''}`
    );

    setNotice('Opening your email client with this message pre-filled.');
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      data-surface="dark"
      className="relative overflow-hidden bg-forest-muted px-6 pb-20 pt-24 text-ivory md:px-10 md:pb-24 md:pt-32 lg:px-14 lg:pt-40"
    >
      {/* Deep Abyss Navy architectural tonal plane */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 82% 24%, rgba(15, 31, 43, 0.58) 0%, rgba(31, 77, 90, 0) 58%), radial-gradient(circle at 18% 82%, rgba(94, 163, 163, 0.24) 0%, rgba(31, 77, 90, 0) 50%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px]">
        <div className="mb-14 flex items-center justify-between border-b border-ivory/20 pb-6">
          <EditorialLabel index="06" tone="teal">
            Contact &amp; Collaboration
          </EditorialLabel>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-stone-warm/80 sm:inline">
            Available for Internships &amp; Collaborations
          </span>
        </div>

        {/* Monumental Closing Headline */}
        <div className="mb-16 max-w-5xl space-y-6 md:mb-24">
          <MaskedReveal as="h2" className="pb-1">
            <span className="block font-display-serif text-[clamp(3.1rem,8.4vw,7.4rem)] font-light uppercase leading-[0.88] tracking-[-0.02em] text-ivory">
              Let&apos;s build
            </span>
          </MaskedReveal>
          <MaskedReveal delay={0.08} className="pb-5 -mb-3">
            <span className="block font-display-serif text-[clamp(3.1rem,8.4vw,7.4rem)] font-light italic leading-[0.94] tracking-[-0.015em] text-stone-warm">
              something meaningful.
            </span>
          </MaskedReveal>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.8, delay: 0.16, ease: ARCHITECTURAL_EASE }}
            className="max-w-xl pt-2 text-[15px] font-light leading-[1.82] text-stone-warm/90 md:text-[17px]"
          >
            Open to exploring innovative ideas, building intelligent products and collaborating on
            meaningful digital experiences.
          </motion.p>
        </div>

        {/* Direct Channels & Honest Mailto Composer */}
        <div className="grid grid-cols-1 gap-14 border-t border-ivory/20 pt-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Direct Contacts */}
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-stone-warm/80">
                Direct Email
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  data-cursor="MAIL"
                  className="font-display-serif text-[clamp(1.6rem,2.6vw,2.3rem)] font-light text-ivory transition-colors hover:text-stone-warm break-all"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  data-cursor="COPY"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory/25 text-stone-warm transition-colors hover:border-ivory hover:bg-forest"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-stone-warm" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>
              {copied && (
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-warm">
                  Copied to clipboard
                </p>
              )}
            </div>

            <div className="divide-y divide-ivory/20 border-y border-ivory/20">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-5 text-ivory transition-colors hover:text-stone-warm"
              >
                <span className="inline-flex items-center gap-3 text-[15px] font-light">
                  <FaLinkedin className="h-4 w-4 text-stone-warm" />
                  <span>LinkedIn</span>
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-stone-warm/80 group-hover:text-ivory">
                  <span>/in/{PROFILE.linkedinHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-5 text-ivory transition-colors hover:text-stone-warm"
              >
                <span className="inline-flex items-center gap-3 text-[15px] font-light">
                  <FaGithub className="h-4 w-4 text-stone-warm" />
                  <span>GitHub</span>
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-stone-warm/80 group-hover:text-ivory">
                  <span>{PROFILE.githubHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>

              <div className="flex items-center justify-between py-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-warm/80">
                  Based In
                </span>
                <span className="text-[14px] font-light text-ivory">{PROFILE.location}</span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Inquiry Composer on Abyss Navy contrasting panel */}
          <form
            onSubmit={handleComposeMailto}
            className="space-y-8 border border-champagne/30 bg-forest p-6 sm:p-9 lg:col-span-7"
            noValidate
          >
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[10px] uppercase tracking-[0.2em] text-stone-grey"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  required
                  className="w-full border-b border-darkBorder bg-transparent py-3 text-[15px] font-light text-ivory placeholder:text-stone-grey/50 transition-colors focus:border-champagne focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[10px] uppercase tracking-[0.2em] text-stone-grey"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full border-b border-darkBorder bg-transparent py-3 text-[15px] font-light text-ivory placeholder:text-stone-grey/50 transition-colors focus:border-champagne focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-message"
                className="block font-mono text-[10px] uppercase tracking-[0.2em] text-stone-grey"
              >
                Project or Role Inquiry *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the idea, product, or team you are building..."
                required
                className="w-full resize-none border-b border-darkBorder bg-transparent py-3 text-[15px] font-light text-ivory placeholder:text-stone-grey/50 transition-colors focus:border-champagne focus:outline-none"
              />
            </div>

            {notice && (
              <p
                role="status"
                aria-live="polite"
                className="font-mono text-[11px] text-champagne"
              >
                {notice}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <MagneticButton>
                <button
                  type="submit"
                  data-cursor="MAIL"
                  className="group inline-flex items-center gap-3 bg-champagne px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-forest transition-colors duration-300 hover:bg-ivory"
                >
                  <Mail className="h-4 w-4" />
                  <span>Compose Email</span>
                </button>
              </MagneticButton>

              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone-grey">
                Opens your default mail app
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
