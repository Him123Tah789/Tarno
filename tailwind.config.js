/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#101D32',
        deep: '#173B65',
        skybrand: '#3989D9',
        cloud: '#E9F3FC',
        gold: '#E8BA5A',
        cockpit: '#0B1526',
      },
      fontFamily: {
        display: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(16, 29, 50, 0.06), 0 1px 4px -1px rgba(16, 29, 50, 0.04)',
        'card-hover': '0 10px 28px -4px rgba(23, 59, 101, 0.12), 0 2px 8px -2px rgba(16, 29, 50, 0.06)',
        glow: '0 0 24px rgba(57, 137, 217, 0.25)',
        'gold-glow': '0 0 24px rgba(232, 186, 90, 0.22)',
      },
    },
  },
  plugins: [],
};
