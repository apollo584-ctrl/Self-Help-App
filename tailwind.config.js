/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bloomTeal: "#2A9D8F",
        bloomTealLight: "#D4F1EE",
        bloomPurple: "#6B4FA0",
        bloomPurpleLight: "#EDE7F6",
        bloomWarm: "#F4A261",
        bloomWarmLight: "#FFF3E0",
        bloomNavy: "#264653",
        bloomNavyLight: "#D0E4EE",
        bloomGrayDark: "#2D2D2D",
        bloomGrayMed: "#555555",
        bloomGrayLight: "#F5F5F5",
        bloomMist: "#F8FBFA",
        bloomInk: "#162A2F",
      },
      boxShadow: {
        bloom: "0 20px 45px rgba(38, 70, 83, 0.14)",
      },
    },
  },
  plugins: [],
};
