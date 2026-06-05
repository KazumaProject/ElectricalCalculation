/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        app: {
          background: "var(--color-app-background)",
          card: "var(--color-app-card)",
          raised: "var(--color-app-raised)",
          text: "var(--color-app-text)",
          muted: "var(--color-app-muted)",
        },
        quantity: {
          power: "#FF6B8A",
          current: "#5BA7FF",
          voltage: "#65C98A",
          resistance: "#F4A64D",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      boxShadow: {
        clay: "var(--shadow-clay)",
        "clay-soft": "var(--shadow-clay-soft)",
        inset: "var(--shadow-inset)",
      },
    },
  },
  plugins: [],
};
