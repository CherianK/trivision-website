import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#04070b",
        graphite: "#0c131b",
        slate: "#121d27",
        steel: "#233344",
        cloud: "#d6dde6",
        stone: "#b9aa8d",
        bronze: "#c6a066",
        mist: "#7e8b97",
      },
      boxShadow: {
        panel: "0 28px 80px rgba(0, 0, 0, 0.35)",
      },
      fontFamily: {
        sans: [
          "Suisse Intl",
          "Neue Haas Grotesk Text Pro",
          "Avenir Next",
          "Segoe UI",
          "sans-serif",
        ],
        display: ["Canela", "Iowan Old Style", "Georgia", "serif"],
        mono: ["SFMono-Regular", "Menlo", "Monaco", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
