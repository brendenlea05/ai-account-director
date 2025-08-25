/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0b0f1a",
        card: "#0f1424",
        ink: "#ffffff",
        muted: "#a3acba",
        line: "#1c2543",
      },
      borderRadius: { xl: "1rem", "2xl": "1.25rem" },
      boxShadow: { soft: "0 20px 40px rgba(0,0,0,0.35)" }
    },
  },
  plugins: [],
}
