/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0D0C09',      // glossy vinyl black
        charcoal: '#16140F', // deep panel background
        cream: '#F2EDE1',    // sleeve paper
        amber: '#E8A33D',    // indicator-light accent
        rust: '#8C3B2E',     // secondary accent, warning/sale
        olive: '#5C5940',    // tertiary, muted labels
        groove: '#211E16',   // record label ring
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
        sans: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        vinyl: 'repeating-radial-gradient(circle at center, #1b1913 0px, #1b1913 2px, #0D0C09 3px, #0D0C09 4px)',
      },
      keyframes: {
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'spin-slow': 'spin-slow 6s linear infinite',
      },
    },
  },
  plugins: [],
}
