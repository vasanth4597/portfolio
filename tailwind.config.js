/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Sea Glass official colour palette tokens
        forest: {
          DEFAULT: '#0F1F2B',
          deep: '#0A151E',
          muted: '#1F4D5A',
          soft: '#162C38',
        },
        stone: {
          warm: '#D9F1EF',
          grey: '#89ABB0',
          border: '#B9DBD9',
          mid: '#C5E5E3',
        },
        ivory: {
          DEFAULT: '#F4FBFA',
          bright: '#FAFEFD',
        },
        champagne: {
          DEFAULT: '#5EA3A3',
          muted: '#4A8B8C',
        },
        charcoal: '#0F1F2B',
        mutedText: '#3A5761',
        mutedLabel: '#4B6872',
        darkBorder: '#25404E',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        editorial: '0.18em',
        label: '0.22em',
      },
      transitionTimingFunction: {
        architectural: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
