import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#05070D",
        midnight: "#090E1A",
        abyss: "#04050A",
        electric: {
          DEFAULT: "#2D8CFF",
          glow: "#52B4FF",
          deep: "#1347A8",
        },
        ember: {
          DEFAULT: "#FF6B1A",
          glow: "#FF9240",
          deep: "#C73E08",
        },
      },
      fontFamily: {
        display: ["var(--font-syne)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-space-mono)", "monospace"],
      },
      backgroundImage: {
        "dual-glow":
          "radial-gradient(circle at 18% 40%, rgba(255, 107, 26, 0.22), transparent 45%), radial-gradient(circle at 82% 50%, rgba(45, 140, 255, 0.24), transparent 48%)",
      },
      animation: {
        "pulse-slow": "pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float-slow": "floatY 7s ease-in-out infinite",
        "spin-slow": "spin 24s linear infinite",
      },
      keyframes: {
        floatY: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
