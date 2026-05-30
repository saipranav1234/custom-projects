/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#059669", // Emerald 600 - Trustworthy and wealth-associated
        primaryHover: "#047857",
      },
    },
  },
  plugins: [],
}