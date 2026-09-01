import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#060609",
        surface: "#0e0e13",
        accent: "#D4AF37",
        accent2: "#F5E7C1",
        mist: "#9CA3AF",
        goldSoft: "#B8962E",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "serif"],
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
