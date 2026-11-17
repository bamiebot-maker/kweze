/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FAFBF6',
          100: '#F6F7F0',
          200: '#ECEEE0',
          300: '#DFE2CD',
        },
        forest: {
          900: '#0C281C',
          800: '#133E2B',
          700: '#1C533A',
          600: '#266C4C',
          500: '#348B63',
          100: '#E4EFE8',
        },
        lime: {
          neon: '#D6F830',
          hover: '#C2E524',
          subtle: '#F0FDC2',
        },
        mint: {
          card: '#AEE6E6',
          dark: '#2A5858',
        },
        sage: {
          card: '#244535',
          light: '#E2E9E2',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 8px 30px rgba(0, 0, 0, 0.04)',
        'card': '0 12px 32px rgba(19, 62, 43, 0.08)',
        'neon': '0 0 20px rgba(214, 248, 48, 0.45)',
      }
    },
  },
  plugins: [],
}
