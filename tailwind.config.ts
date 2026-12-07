import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        /* Vermelho da logo (coração e "RED"): cor principal e CTAs. */
        brand: {
          50: "#FFF1F1",
          100: "#FFE0E1",
          200: "#FFC6C8",
          300: "#FF9DA1",
          400: "#FF5C63",
          500: "#F5222D",
          600: "#E10A17",
          700: "#BC0612",
          800: "#9B0B15",
          900: "#800F18",
          950: "#460307",
        },
        /* Grafite das letras "VIDA": seções escuras. */
        navy: {
          50: "#F5F6F7",
          100: "#E6E8EB",
          200: "#CFD2D8",
          300: "#ADB2BB",
          400: "#848B97",
          500: "#69707C",
          600: "#545A65",
          700: "#3F444D",
          800: "#2A2E35",
          900: "#1C1F24",
          950: "#111316",
        },
        /* Verde-água do anel e da cruz: destaques secundários. */
        accent: {
          50: "#EFFCFA",
          100: "#C8F5EF",
          200: "#93EBE0",
          300: "#56D9CC",
          400: "#26C0B4",
          500: "#12A69B",
          600: "#0B857E",
          700: "#0E6A65",
          800: "#105552",
          900: "#124745",
          950: "#032A29",
        },
        ink: {
          DEFAULT: "#16181D",
          soft: "#454A54",
          muted: "#6B717C",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(22,24,29,.04), 0 8px 24px -12px rgba(22,24,29,.14)",
        card: "0 2px 4px rgba(22,24,29,.04), 0 18px 40px -20px rgba(22,24,29,.22)",
        lift: "0 8px 12px rgba(22,24,29,.05), 0 32px 60px -28px rgba(225,10,23,.32)",
        glow: "0 0 0 1px rgba(225,10,23,.18), 0 22px 60px -24px rgba(225,10,23,.45)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseRing: {
          "0%": { transform: "scale(.85)", opacity: "0.7" },
          "80%,100%": { transform: "scale(1.6)", opacity: "0" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        pulseRing: "pulseRing 2.6s cubic-bezier(.24,.8,.4,1) infinite",
        marquee: "marquee 38s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
