/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: '#c9a84c',
        'gold-dim': 'rgba(201,168,76,0.3)',
        dark: '#000000',
        'dark-2': '#0a0a0a',
        'dark-3': '#111111',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        rajdhani: ['Rajdhani', 'sans-serif'],
      }
    }
  },
  plugins: []
}
