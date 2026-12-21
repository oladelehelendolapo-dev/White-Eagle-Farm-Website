/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: { 50: "#f1f7f3", 100: "#dcece1", 200: "#b9d9c4", 300: "#8bbf9f", 400: "#56a073", 500: "#2f8153", 600: "#1f6841", 700: "#1a5236", 800: "#163f2c", 900: "#0f2d1f", 950: "#0a1f15" },
        cream: { 50: "#fdfbf6", 100: "#f9f4e8", 200: "#f2e9d3" },
        gold: { 300: "#e2c882", 400: "#d2b05c", 500: "#c29d44", 600: "#a38033" },
        charcoal: { 700: "#3a3f3c", 800: "#262a28", 900: "#1a1d1b" },
      },
      fontFamily: {
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      boxShadow: { card: "0 1px 2px rgba(15,45,31,.06), 0 8px 24px -8px rgba(15,45,31,.12)" },
    },
  },
  plugins: [],
};
