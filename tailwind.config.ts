import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#070506",
        burgundy: "#4b111d",
        wine: "#711c31",
        champagne: "#d8bb80",
        cream: "#f3ead8",
        rose: "#b9858f",
        smoke: "#161013"
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Manrope", "Avenir Next", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 60px rgba(216, 187, 128, 0.18)",
        rose: "0 22px 70px rgba(113, 28, 49, 0.42)"
      },
      backgroundImage: {
        grain: "radial-gradient(circle at 20% 20%, rgba(216,187,128,.12), transparent 28%), radial-gradient(circle at 80% 0%, rgba(185,133,143,.14), transparent 34%), linear-gradient(135deg, #070506 0%, #13070b 48%, #070506 100%)"
      }
    }
  },
  plugins: []
};

export default config;
