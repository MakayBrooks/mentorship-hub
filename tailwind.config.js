/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        base: {
          950: '#08090D',
          900: '#0D0F16',
          850: '#11141D',
          800: '#151925',
          700: '#1D2230',
          600: '#2A3040',
          500: '#3A4155',
        },
        ink: {
          100: '#F5F6FA',
          300: '#C4C8D6',
          400: '#9AA0B4',
          500: '#767C93',
        },
        brand: {
          400: '#8B93FF',
          500: '#6C74F1',
          600: '#5A5FDB',
        },
      },
      boxShadow: {
        card: '0 1px 0 0 rgba(255,255,255,0.03) inset, 0 8px 24px -12px rgba(0,0,0,0.6)',
        glow: '0 0 0 1px rgba(108,116,241,0.4), 0 8px 30px -8px rgba(108,116,241,0.35)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.35s ease-out both',
      },
    },
  },
  plugins: [],
}
