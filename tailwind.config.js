/** @type {import('tailwindcss').Config} */
export default {
 darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0b0f19",
          soft: "#0e1323",
        },
        accent: {
          1: "#7b2ff7",
          2: "#00f5d4",
        },
      },
      dropShadow: {
        glow: ["0 0 25px rgba(123,47,247,0.35)", "0 0 45px rgba(0,245,212,0.25)"],
      },
    },
  },
  plugins: [],
}

