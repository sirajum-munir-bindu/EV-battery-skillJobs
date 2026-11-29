/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0D1117",
        midnight: "#121820",
        slateDark: "#18222E",
        cardBg: "rgba(24, 34, 46, 0.75)",
        // New signature brand colors from Logo:
        ecoGreen: "#22C55E",      // Vibrant Eco Green
        brightGreen: "#10B981",   // Emerald Green
        neonGreen: "#39E05B",     // High-voltage Electric Leaf Green
        forestGreen: "#15803D",
        softGrey: "#A3B1C2",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-space)", "sans-serif"],
        editorial: ["var(--font-manrope)", "sans-serif"],
      },
    },
  },
  plugins: [],
}
