/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          deep: '#1B5E20',
          primary: '#2E7D4F',
          light: '#E8F3EC',
          mint: '#F4F9F6',
          cream: '#FAF4E6',
          amber: '#F59E0B',
          amberDark: '#D97706',
        },
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Merriweather"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
