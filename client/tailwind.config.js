/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#f3e4cf',
          dark: '#e8d3b3',
          darker: '#dcc29d',
        },
        ink: '#3a2f28',
      },
      fontFamily: {
        hand: ['"Caveat"', 'cursive'],
        display: ['"Poppins"', 'sans-serif'],
      },
      boxShadow: {
        polaroid: '0 4px 10px rgba(58, 47, 40, 0.28)',
        panel: '0 12px 30px rgba(58, 47, 40, 0.18)',
      },
    },
  },
  plugins: [],
};
