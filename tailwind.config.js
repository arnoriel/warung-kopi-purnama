/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        'purnama-dark': '#2C2420', // Warna biji kopi gelap
        'purnama-brown': '#8C6B50', // Warna kayu jati
        'purnama-gold': '#D4AF37',  // Aksen emas klasik
        'purnama-cream': '#F9F5F0', // Warna latar (kertas tua/susu)
        'purnama-accent': '#C04A30', // Aksen merah bata (vintage)
      }
    },
  },
  plugins: [],
}