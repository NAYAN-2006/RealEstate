/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        serif: ['Playfair Display', 'ui-serif', 'Georgia'],
      },
      colors: {
        luxury: {
          brown: '#4B2E2B',
          dark: '#2D1B13',
          gold: '#D4AF37',
          cream: '#F8F5F2',
          accent: '#6F4E37',
        },
      },
      boxShadow: {
        premium: '0 8px 32px 0 rgba(31, 38, 135, 0.18)',
      },
    },
  },
  plugins: [],
}

