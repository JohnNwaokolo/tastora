/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#191c27',
        cream: '#dfe0e2',
        amberline: '#f08d1a',
      },
      fontFamily: {
        serifBrand: ['"Playfair Display"', 'Georgia', 'serif'],
        sansUI: ['"Poppins"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
