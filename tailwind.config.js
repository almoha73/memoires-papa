/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'color-1': '#4a3728',
        'color-2': '#6b503a',
        'color-3': '#c1663f',
        'color-4': '#d9a066',
        'color-5': '#e6d3b3',
        'paper': '#f4ead7',
        'paper-light': '#fdfbf5',
        'paper-dark': '#e8dcc4',
        'ink': '#3b2a1a',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
        handwritten: ['Caveat', 'cursive'],
        typewriter: ['"Special Elite"', '"Courier New"', 'monospace'],
      },
      boxShadow: {
        polaroid: '0 1px 2px rgba(0,0,0,0.08), 0 10px 22px -10px rgba(60,40,20,0.45)',
        paper: '0 14px 34px -18px rgba(74,55,40,0.5)',
        tape: '0 2px 6px rgba(0,0,0,0.12)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease both',
      },
    },
  },
  plugins: [],
}
