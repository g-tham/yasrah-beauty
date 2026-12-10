/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        ink: '#2a1c16',
        bone: '#f5f0e7',
        ash: '#e8e0d5',
        taupe: '#806d5c',
        smoke: '#49362b',
        champagne: '#c6b7a6',
        'sea-mist': '#d6dad6'
      },
      letterSpacing: {
        luxury: '0.18em',
      },
      boxShadow: {
        soft: '0 18px 60px rgba(0,0,0,0.16)'
      }
    },
  },
  plugins: [],
}
