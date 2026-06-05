/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        app: {
          background: "#F7F3EE",
          card: "#F3EEE8",
          raised: "#FFF8F0",
          text: "#2B2B2F",
          muted: "#77727A",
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
        clay:
          "12px 18px 30px rgba(120, 101, 82, 0.16), -10px -10px 24px rgba(255, 255, 255, 0.9), inset 1px 1px 1px rgba(255, 255, 255, 0.95)",
        "clay-soft":
          "8px 12px 22px rgba(120, 101, 82, 0.12), -8px -8px 18px rgba(255, 255, 255, 0.86), inset 1px 1px 1px rgba(255, 255, 255, 0.85)",
        inset:
          "inset 7px 9px 18px rgba(142, 119, 96, 0.16), inset -7px -8px 18px rgba(255, 255, 255, 0.9)",
      },
    },
  },
  plugins: [],
};
