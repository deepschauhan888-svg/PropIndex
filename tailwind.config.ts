import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: {
        "2xl": "1440px",
      },
    },
    extend: {
      colors: {
        // The Void — base background, near-black with a blue undertone
        void: {
          DEFAULT: "#05050A",
          deep: "#020203",
          surface: "#0B0E1A",
          raised: "#11142380",
        },
        // The Gold — data, growth, light-as-truth
        gold: {
          DEFAULT: "#D4AF6A",
          bright: "#F2C879",
          dim: "#8A6F3E",
        },
        // Cool silver — secondary data, decline, neutrality
        silver: {
          DEFAULT: "#8B93A7",
          dim: "#565D70",
          bright: "#C2C8D6",
        },
        // Warm white — Tier 1 typography
        bone: "#F5F1E8",
        border: {
          DEFAULT: "rgba(245, 241, 232, 0.08)",
          strong: "rgba(245, 241, 232, 0.16)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "radial-fade":
          "radial-gradient(60% 60% at 50% 40%, rgba(212,175,106,0.10), transparent 70%)",
        "void-gradient":
          "linear-gradient(180deg, #020203 0%, #05050A 40%, #0B0E1A 100%)",
      },
      keyframes: {
        breathe: {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.06)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        breathe: "breathe 4s ease-in-out infinite",
        "fade-up": "fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        shimmer: "shimmer 3s linear infinite",
      },
      transitionTimingFunction: {
        aura: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
