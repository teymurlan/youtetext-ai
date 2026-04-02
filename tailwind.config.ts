import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090b10",
        pearl: "#f4f5f8",
        glacier: "#a9cbff",
        aura: "#99a1ff"
      },
      boxShadow: {
        halo: "0 0 140px rgba(144, 188, 255, 0.22)",
        panel: "0 10px 80px rgba(0, 0, 0, 0.45)"
      },
      backgroundImage: {
        "hero-radial": "radial-gradient(circle at 20% 20%, rgba(130,182,255,0.18), transparent 40%), radial-gradient(circle at 80% 0%, rgba(166,140,255,0.16), transparent 35%), linear-gradient(180deg, #090b10 0%, #0f1119 45%, #090b10 100%)"
      }
    }
  },
  plugins: []
};

export default config;
