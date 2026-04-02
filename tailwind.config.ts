import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#080A11",
        moon: "#F4F6FF",
        haze: "#AFC8FF",
        iris: "#A78BFA",
        mint: "#5BE4C7"
      },
      boxShadow: {
        card: "0 20px 70px rgba(3, 6, 12, 0.52)",
        glow: "0 0 120px rgba(120, 160, 255, 0.2)"
      },
      backgroundImage: {
        "brand-depth":
          "radial-gradient(circle at 8% 10%, rgba(104, 132, 255, 0.24), transparent 32%), radial-gradient(circle at 90% 4%, rgba(167, 139, 250, 0.16), transparent 30%), radial-gradient(circle at 50% 100%, rgba(91, 228, 199, 0.12), transparent 40%), linear-gradient(180deg, #080A11 0%, #0C1020 52%, #080A11 100%)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" }
        }
      },
      animation: {
        float: "float 8s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
