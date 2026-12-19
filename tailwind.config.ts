import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "rgb(var(--bg) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        accent2: "rgb(var(--accent2) / <alpha-value>)",
        mist: "rgb(var(--mist) / <alpha-value>)",
        goldSoft: "rgb(var(--gold-soft) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        goldText: "rgb(var(--gold-text) / <alpha-value>)",
        goldLabel: "rgb(var(--gold-label) / <alpha-value>)",
        onGold: "rgb(var(--on-gold) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(212, 175, 55, 0.18)",
        "glow-lg": "0 0 70px rgba(212, 175, 55, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
