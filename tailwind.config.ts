import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: ["class"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-body)"],
        display: ["var(--font-display)"],
      },
      boxShadow: {
        glow: "0 28px 70px rgba(15, 23, 42, 0.18)",
      },
      backgroundImage: {
        "mesh-light":
          "radial-gradient(circle at top left, rgba(56, 189, 248, 0.15), transparent 24%), radial-gradient(circle at top right, rgba(216, 175, 95, 0.18), transparent 20%), linear-gradient(180deg, rgba(255,255,255,0), rgba(56,189,248,0.05))",
      },
    },
  },
  plugins: [],
} satisfies Config;
