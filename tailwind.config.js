/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        body: ["var(--font-body)", "ui-sans-serif", "sans-serif"],
      },
      colors: {
        void: "hsl(220 26% 6%)",
        surface: "hsl(222 24% 10%)",
        "surface-2": "hsl(222 22% 13%)",
        line: "hsl(220 18% 20%)",
        ink: "hsl(210 20% 92%)",
        "ink-muted": "hsl(217 14% 68%)",
        node: "hsl(156 58% 55%)",
        reactc: "hsl(193 58% 61%)",
        amber: "hsl(38 72% 64%)",
        cde: "hsl(262 60% 68%)",
      },
      borderRadius: {
        lg: "var(--radius)",
      },
    },
  },
  plugins: [],
}
