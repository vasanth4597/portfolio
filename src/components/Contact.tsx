import { useState } from 'react';
import { Send, Mail, MapPin, CheckCircle2, AlertCircle, Sparkles, Trophy } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import confetti from 'canvas-confetti';
import Interactive3DCard from './3d/Interactive3DCard';
import { audio } from '../utils/audioFX';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    audio.playKey();
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    audio.playClick();

    // Basic Validation
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setErrorMessage('Please fill in all mandatory fields.');
      return;
    }

    setStatus('sending');

    setTimeout(() => {
      setStatus('success');
      audio.playSuccess();
      confetti({
        particleCount: 160,
        spread: 85,
        origin: { y: 0.65 },
        colors: ['#ef4444', '#10b981', '#f59e0b', '#00ffd1', '#bd00ff']
      });
      // Clear form
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <section id="ball-6" className="py-28 relative z-10 px-6 max-w-7xl mx-auto">
      {/* Fallback anchor for legacy #contact links */}
      <span id="contact" className="absolute top-0" />
      
      {/* HEADER */}
      <div className="text-center space-y-4 mb-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-red-500/20 via-yellow-500/15 to-emerald-500/15 border border-yellow-400/40 text-yellow-300 text-xs font-mono font-bold">
          <div className="w-3.5 h-3.5 rounded-full bg-red-500 cricket-ball-shadow flex items-center justify-center text-[8px] text-white font-black">
            6
          </div>
          <span>BALL 6 · FINAL OVER &amp; MATCH-WINNING DELIVERY</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
          Ready for the Next{' '}
          <span className="bg-gradient-to-r from-yellow-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(251,191,36,0.3)]">
            Innings?
          </span>
        </h2>
        <div className="h-1 w-24 bg-gradient-to-r from-yellow-400 via-emerald-400 to-cyan-400 mx-auto rounded-full" />
        <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto">
          Bowl me the next challenge. Let's collaborate to build match-winning software and scalable intelligent platforms.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Contact Info Column */}
        <div className="lg:col-span-5 space-y-6">
          <Interactive3DCard
            maxTilt={8}
            glowColor="rgba(251, 191, 36, 0.25)"
            className="glass-card p-8 rounded-2xl border border-white/10 space-y-8 relative overflow-hidden"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-yellow-400 uppercase tracking-wider">
                <Trophy className="w-4 h-4 text-yellow-400" />
                <span>Squad Acquisition</span>
              </div>
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-yellow-400 animate-pulse" />
                Draft Me for Your Team
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Currently open for software engineering, full-stack developer, and generative AI internship roles or high-impact engineering projects.
              </p>
            </div>

            {/* Direct Channels */}
            <div className="space-y-4">
              <a
                href="mailto:vasanth.ai1931@gmail.com"
                onMouseEnter={() => audio.playHover()}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-yellow-400/40 hover:bg-yellow-400/5 transition-all duration-300 group"
              >
                <div className="p-3 rounded-xl bg-yellow-400/10 border border-yellow-400/20 text-yellow-300 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase font-bold text-slate-400 block">Direct Channel</span>
                  <span className="text-sm font-semibold text-white group-hover:text-yellow-300 transition-colors">
                    vasanth.ai1931@gmail.com
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase font-bold text-slate-400 block">Home Ground</span>
                  <span className="text-sm font-semibold text-white">
                    Vellore, Tamil Nadu, India
                  </span>
                </div>
              </div>
            </div>

            {/* Social Networks */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <span className="text-xs font-mono font-bold text-slate-400 block uppercase tracking-wider">
                Network &amp; Profiles
              </span>
              <div className="flex gap-3">
                <a
                  href="https://github.com/vasanth4597"
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => audio.playHover()}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-yellow-400 hover:border-yellow-400/40 transition-all font-semibold text-xs"
                >
                  <FaGithub className="w-4 h-4" />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/vasantharaj-s45"
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => audio.playHover()}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-emerald-400 hover:border-emerald-400/40 transition-all font-semibold text-xs"
                >
                  <FaLinkedin className="w-4 h-4" />
                  LinkedIn
                </a>
              </div>
            </div>
          </Interactive3DCard>
        </div>

        {/* Transmission Form Column */}
        <div className="lg:col-span-7">
          <Interactive3DCard
            maxTilt={6}
            glowColor="rgba(16, 185, 129, 0.25)"
            className="glass-card p-8 md:p-10 rounded-2xl border border-white/10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-mono font-semibold text-slate-300 block">
                    Your Name <span className="text-yellow-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Rahul Sharma"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:border-yellow-400/50 focus:ring-1 focus:ring-yellow-400 transition-all text-sm font-sans"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono font-semibold text-slate-300 block">
                    Email Address <span className="text-yellow-400">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="recruiter@company.com"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:border-yellow-400/50 focus:ring-1 focus:ring-yellow-400 transition-all text-sm font-sans"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono font-semibold text-slate-300 block">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Software Engineering Role / Project Inquiry"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:border-yellow-400/50 focus:ring-1 focus:ring-yellow-400 transition-all text-sm font-sans"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono font-semibold text-slate-300 block">
                  Match Brief / Message <span className="text-yellow-400">*</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Hi Vasantharaj, we would love to connect regarding an exciting engineering opportunity..."
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:border-yellow-400/50 focus:ring-1 focus:ring-yellow-400 transition-all text-sm font-sans resize-none"
                />
              </div>

              {/* Status alerts */}
              {status === 'error' && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {status === 'success' && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Delivery dispatched! Ball in play — I will respond promptly.</span>
                </div>
              )}

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={status === 'sending'}
                onMouseEnter={() => audio.playHover()}
                className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-red-500 via-yellow-400 to-emerald-400 text-slate-950 font-bold text-sm hover:opacity-95 shadow-[0_0_25px_rgba(251,191,36,0.4)] transition-all duration-300 transform hover:scale-[1.01] focus:outline-none disabled:opacity-50"
              >
                {status === 'sending' ? (
                  <span>Bowling final delivery...</span>
                ) : (
                  <>
                    <span>Send Match Challenge</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </Interactive3DCard>
        </div>

      </div>
    </section>
  );
}

