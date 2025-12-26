/** @type {import('tailwindcss').Config} */
module.exports = {
  // Esta línea le dice a Tailwind: "Si ves la clase 'dark' en el <html>, cambia los colores"
  darkMode: 'class', 
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}