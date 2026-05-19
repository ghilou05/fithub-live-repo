/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          lime: "#C8F135",
          dark: "#0f0f0f",
          surface: "#1a1a1a",
          border: "#2a2a2a",
        }
      }
    },
  },
  plugins: [],
}