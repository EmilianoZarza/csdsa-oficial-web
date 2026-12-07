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
        aurinegro: {
          yellow: "#FDE100",
          gold: "#E6CC00",
          amber: "#FFB800",
          black: "#09090B",
          obsidian: "#111114",
          charcoal: "#18181D",
          slate: "#26262E",
          light: "#F4F4F6",
        },
      },
      fontFamily: {
        display: [
          '"Barlow Condensed"',
          '"Arial Narrow"',
          "Impact",
          "sans-serif",
        ],
        sans: [
          '"Plus Jakarta Sans"',
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
      boxShadow: {
        yellow: "0 10px 30px -10px rgba(253, 225, 0, 0.35)",
        "yellow-lg": "0 18px 45px -12px rgba(253, 225, 0, 0.45)",
        card: "0 12px 32px -8px rgba(0, 0, 0, 0.45)",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.55", transform: "scale(1.08)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "pulse-glow": "pulse-glow 2.2s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
