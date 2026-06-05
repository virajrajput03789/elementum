/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        coral: '#FF6B6B',
        mint: '#A8C5A0',
        lavender: '#C4A8D4',
        cream: '#F5F0E8',
        dark: '#1A1A1A',
      },
    },
  },
  plugins: [],
}
