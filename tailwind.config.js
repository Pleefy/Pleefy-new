/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      borderRadius: { '2xl': '1rem', '3xl': '1.5rem' }
    },
    container: { center: true, padding: "2rem" }
  },
  plugins: [],
};
