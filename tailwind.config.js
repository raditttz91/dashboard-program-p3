/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./*.{js,ts,jsx,tsx}" // Agar file hr_performance_tracking_enhanced.jsx terbaca
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
