import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Expertise from './components/sections/Expertise';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Credentials from './components/sections/Credentials';
import Contact from './components/sections/Contact';
import CustomCursor from './components/ui/CustomCursor';
import EditorialRibbon from './components/ui/EditorialRibbon';

function App() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.12,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Ensure anchor clicks smoothly scroll with Lenis while preserving hash
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const dest = document.querySelector<HTMLElement>(hash);
      if (!dest) return;
      e.preventDefault();
      lenis.scrollTo(dest, { offset: 0 });
    };
    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-forest text-ivory overflow-x-clip">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-champagne focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-forest"
        >
          Skip to main content
        </a>

        {/* Tactile fine architectural paper/stone grain overlay */}
        <div
          aria-hidden="true"
          className="editorial-grain pointer-events-none fixed inset-0 z-[90] no-print"
        />

        {/* Desktop Context-Aware Custom Cursor */}
        <CustomCursor />

        {/* Adaptive Editorial Navigation */}
        <Navbar />

        {/* Continuous Alternating Architectural Exhibition */}
        <main>
          <Hero />
          <About />
          <Expertise />
          <EditorialRibbon />
          <Projects />
          <Experience />
          <Credentials />
          <Contact />
        </main>

        {/* Seamless Minimal Footer */}
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
