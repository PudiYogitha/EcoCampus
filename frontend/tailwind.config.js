/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#eff8f1",
          100: "#d9efdd",
          500: "#2f855a",
          600: "#237347",
          700: "#1d5e3b",
          800: "#174c32",
          900: "#123d29",
        },
      },
      boxShadow: {
        card: "0 2px 12px rgba(20, 54, 35, 0.06)",
      },
    },
  },
  plugins: [],
};
