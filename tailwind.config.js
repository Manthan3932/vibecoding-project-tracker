/** @type {import('tailwindcss').Config} */
// Tokens from DESIGN.md §2 and §3 (PromptPilot).
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#5B3DF5',
          accent: '#F5A524',
        },
        surface: {
          page: '#F4F2FA',
          card: '#FFFFFF',
        },
        ink: {
          DEFAULT: '#1C1733', // text-primary
          muted: '#6E6A85',   // text-muted
        },
        // M6 tag-style
        feature: '#0E9F8E',
        bug: '#D6457A',
        // M8 due-tint
        due: {
          safe: '#3E9B6A',
          warning: '#E8930C',
          overdue: '#D92D20',
          neutral: '#A3A0B5',
        },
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
