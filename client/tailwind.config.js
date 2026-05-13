/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#6366f1",
          hover: "#4f46e5",
        },
        bg: "#0f172a",
        card: "rgba(30, 41, 59, 0.7)",
      },
      backdropBlur: {
        glass: '12px',
      }
    },
  },
  plugins: [],
}
