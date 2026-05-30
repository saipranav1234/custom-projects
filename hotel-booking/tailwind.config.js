/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#e11d48", // Rose 600 - Warm and welcoming
        primaryHover: "#be123c",
      },
    },
  },
  plugins: [],
}