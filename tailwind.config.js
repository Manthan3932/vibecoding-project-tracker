/** @type {import('tailwindcss').Config} */
// Tokens from DESIGN.md §2 and §3 (PromptPilot).
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Theme F · Neo-brutal
        brand: {
          primary: '#FF6B4A', // coral
          accent: '#FFE45C',  // sunny yellow
        },
        surface: {
          page: '#FFF4E0',    // cream
          card: '#FFFFFF',
        },
        ink: {
          DEFAULT: '#111111', // text-primary + all borders
          muted: '#5C5648',   // text-muted
        },
        pastel: {
          mint: '#B8F2D0',
          pink: '#FFC2D9',
          yellow: '#FFE45C',
          coral: '#FF8A7A',
          lilac: '#D7C8FF',
          stone: '#E8E4DA',
        },
        // M6 tag-style
        feature: '#13A35E',
        bug: '#E8356F',
        // M8 due-tint
        due: {
          safe: '#13A35E',
          warning: '#E0A800',
          overdue: '#E5281E',
          neutral: '#8F8A7C',
        },
      },
      boxShadow: {
        brutal: '3px 3px 0 0 #111111',
        'brutal-lg': '5px 5px 0 0 #111111',
        'brutal-sm': '2px 2px 0 0 #111111',
      },
      keyframes: {
        toast: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        handoff: {
          '0%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-2deg) scale(1.03)' },
          '75%': { transform: 'rotate(2deg) scale(1.03)' },
          '100%': { transform: 'rotate(0deg)' },
        },
      },
      animation: {
        toast: 'toast 200ms ease-out',
        handoff: 'handoff 450ms ease-in-out 3',
        pilot: 'toast 250ms ease-out',
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
