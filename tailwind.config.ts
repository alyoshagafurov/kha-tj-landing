import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm luxury palette
        cream: {
          DEFAULT: "#FAF6F1",
          50: "#FDFBF9",
          100: "#FAF6F1",
          200: "#F5EDE4",
          300: "#EFE3D6",
        },
        nude: {
          DEFAULT: "#E4D0BE",
          light: "#EFE0D2",
          dark: "#D4B79F",
        },
        rosegold: {
          DEFAULT: "#B98E80",
          light: "#CDA193",
          dark: "#A6766A",
          soft: "#E7C9BE",
        },
        blush: {
          DEFAULT: "#EBC9C5",
          light: "#F6E3E0",
        },
        espresso: {
          DEFAULT: "#2A211C",
          light: "#3D332C",
          soft: "#5A4D44",
        },
        ink: "#16110E",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        luxe: "0.22em",
        wide2: "0.32em",
      },
      maxWidth: {
        container: "1280px",
        prose2: "62ch",
      },
      boxShadow: {
        luxe: "0 30px 80px -30px rgba(91, 64, 51, 0.35)",
        "luxe-sm": "0 18px 40px -22px rgba(91, 64, 51, 0.4)",
        glow: "0 0 0 1px rgba(255,255,255,0.6), 0 20px 60px -20px rgba(166, 118, 106, 0.5)",
        card: "0 24px 60px -28px rgba(42, 33, 28, 0.28)",
      },
      backgroundImage: {
        "rose-gradient":
          "linear-gradient(135deg, #CDA193 0%, #B98E80 45%, #A6766A 100%)",
        "cream-radial":
          "radial-gradient(120% 120% at 50% 0%, #FDFBF9 0%, #F5EDE4 55%, #EFE0D2 100%)",
        "noise":
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
      },
      transitionTimingFunction: {
        luxe: "cubic-bezier(0.16, 1, 0.3, 1)",
        "out-expo": "cubic-bezier(0.19, 1, 0.22, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-22px) rotate(2deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.9s cubic-bezier(0.16,1,0.3,1) forwards",
        marquee: "marquee 38s linear infinite",
        "marquee-reverse": "marquee-reverse 38s linear infinite",
        float: "float 6s ease-in-out infinite",
        "float-slow": "float-slow 9s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
