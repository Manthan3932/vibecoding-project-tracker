/** @type {import('tailwindcss').Config} */
// Tokens from DESIGN.md §2 and §3 (PromptPilot).
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Theme "Clay" · soft pastel
        brand: {
          primary: '#FF6B57', // coral
          accent: '#FFD66B',  // butter
        },
        // These switch between light and dark mode (CSS variables in index.css).
        surface: {
          page: 'rgb(var(--surface-page) / <alpha-value>)',
          card: 'rgb(var(--glass) / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'rgb(var(--ink) / <alpha-value>)',
          muted: 'rgb(var(--ink-muted) / <alpha-value>)',
        },
        glass: 'rgb(var(--glass) / <alpha-value>)', // frosted panels: white in light, deep navy in dark
        edge: 'rgb(var(--edge) / <alpha-value>)',   // glass borders
        night: '#1E2235',                            // fixed dark text on pastel pills
        pastel: {
          mint: '#C9F0DE',
          pink: '#FFD6DC',
          yellow: '#FFEAA8',
          coral: '#FF8C7A',
          lilac: '#DED7FA',
          peach: '#FFDCC2',
          sky: '#CFE6FD',
          stone: 'rgb(var(--stone) / <alpha-value>)',
        },
        // M6 tag-style
        feature: '#25A86F',
        bug: '#EE5A6F',
        // M8 due-tint
        due: {
          safe: '#25A86F',
          warning: '#E9A800',
          overdue: '#EE4B3A',
          neutral: '#9CA0B4',
        },
      },
      boxShadow: {
        // kept the old names so every component picks up the soft look
        brutal: '0 6px 18px -8px rgba(30,34,53,0.22)',
        'brutal-lg': '0 16px 32px -12px rgba(30,34,53,0.28)',
        'brutal-sm': '0 2px 8px -3px rgba(30,34,53,0.16)',
        clay: '0 10px 24px -10px rgba(30,34,53,0.22), inset 0 -3px 0 rgba(30,34,53,0.05)',
        glow: '0 8px 20px -6px rgba(255,107,87,0.55)',
      },
      keyframes: {
        cardin: {
          '0%': { opacity: '0', transform: 'translateY(14px) scale(0.97)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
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
        cardin: 'cardin 420ms cubic-bezier(0.22,1,0.36,1) both',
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
