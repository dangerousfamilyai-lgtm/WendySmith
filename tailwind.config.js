
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'furg-cream': '#F5F0E1',
        'furg-beige': '#E8DCC4',
        'furg-green': '#3D5941',
        'furg-green-light': '#4A6741',
        'furg-gold': '#B8956A',
        'furg-gold-dark': '#A07D5A',
      },
      fontFamily: {
        serif: ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
