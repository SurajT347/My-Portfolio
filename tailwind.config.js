/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a0a',
        surface: '#111111',
        card: '#151515',
        border: '#262626',
        muted: '#8a8a8a',
      },
      screens: {
        xs: '420px',
      },
    },
  },
  plugins: [],
}
