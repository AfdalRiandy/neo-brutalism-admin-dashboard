/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./pages/**/*.html", "./js/**/*.js"],
  theme: {
    extend: {
      colors: {
        primary: "#FF6B6B",
        secondary: "#4ECDC4",
        accent: "#FFE66D",
        success: "#6BCB77",
        warning: "#FFA726",
        danger: "#EF476F",
        dark: "#2D3748",
        "pastel-pink": "#FFD1DC",
        "pastel-blue": "#A2D2FF",
        "pastel-green": "#B5EAD7",
        "pastel-yellow": "#FEEAA1",
      },
      boxShadow: {
        brutal: "8px 8px 0 0 rgba(0, 0, 0, 1)",
        "brutal-sm": "4px 4px 0 0 rgba(0, 0, 0, 1)",
        "brutal-lg": "12px 12px 0 0 rgba(0, 0, 0, 1)",
      },
    },
  },
  plugins: [],
};
