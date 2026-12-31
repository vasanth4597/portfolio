# Vasantharaj S. — Personal Portfolio

Editorial, multi-chapter portfolio for **Vasantharaj S.** (AI-Native Full-Stack Developer · Artificial Intelligence & Data Science), built with React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lenis.

## Features

- **Chapter-by-Chapter Color System**: Distinct curated palette per section — opening and closing in **Sea Glass** (`#0F1F2B` · `#1F4D5A` · `#5EA3A3` · `#D9F1EF` · `#F4FBFA`) with Warm Alabaster, Botanical Moss, Gallery Obsidian, and Editorial Pearl chapters in between, paired with an adaptive morphing navbar.
- **Hero Intro Video & Post-Video Crest**: Faststart-optimized MP4 intro with unmuted audio, a tilted *"Tap Me"* ribbon trigger across the nose & mouth until playback starts, and a rotating `VR` crest showcase after completion.
- **Seamless About Monograph**: Blended studio cutout portrait, education details, development philosophy, verified stats, and coding milestone link.
- **Interactive Technical Ecosystem**: SVG constellation mapping 6 core engineering domains without arbitrary skill bars.
- **Curated Project Exhibition**: 6 distinct case-study plates with verified live/repository links, interactive case-study drawer, live route map, and interactive paint swatch studio.
- **Experience Timeline**: Scroll-linked progress spine with expandable role chapters.
- **Verified Certifications Gallery**: 9 genuine original certificates & badges with category filters, preview modal, PDF downloads, and printable CV view.
- **Glowing Knife Custom Cursor**: Chapter-matched glowing dual-bevel blade cursor for fine-pointer desktop devices (`prefers-reduced-motion` aware).
- **Direct Contact & Mail Composer**: Email copy action, verified social links, and pre-filled `mailto:` composer.

## Project Structure

```text
├── public/
│   ├── certificates/          # Original verified PDF/PNG/JPG certificates
│   ├── media/                 # Faststart hero intro video & frame-0 poster
│   ├── vr-favicon.png         # Browser tab favicon
│   └── vr-apple-touch-icon.png
├── src/
│   ├── assets/                # Bundled VR crest logo & studio portrait cutout
│   ├── components/
│   │   ├── layout/            # Navbar, Footer
│   │   ├── sections/          # Hero, HeroEndState, About, Expertise, Projects,
│   │   │                      # ProjectVisuals, Experience, Credentials, Contact
│   │   └── ui/                # CustomCursor, EditorialRibbon, MagneticButton,
│   │                          # ProjectDrawer, RevealLine
│   ├── data/                  # portfolioData.ts, certifications.ts
│   ├── utils/                 # motion.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── tailwind.config.js
└── vite.config.ts
```

## Scripts

```bash
npm run dev      # Start Vite development server
npm run lint     # Run ESLint across the project
npm run build    # Type-check and build production bundle into dist/
npm run preview  # Preview the production build locally
```
