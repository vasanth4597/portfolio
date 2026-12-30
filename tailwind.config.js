/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core colour palette tokens
        forest: {
          DEFAULT: '#17231F',
          deep: '#121C18',
          muted: '#34483C',
          soft: '#22312B',
        },
        stone: {
          warm: '#D9D2C3',
          grey: '#A49B89',
          border: '#D1C9BA',
          mid: '#C5BCAA',
        },
        ivory: {
          DEFAULT: '#F0EEE7',
          bright: '#F7F5EF',
        },
        champagne: {
          DEFAULT: '#D6C6A5',
          muted: '#B8A682',
        },
        charcoal: '#242622',
        mutedText: '#595B52',
        mutedLabel: '#77796F',
        darkBorder: '#39443D',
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
