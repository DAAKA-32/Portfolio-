import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* Surfaces (warm charcoal — Dossier Sponsoring DA) */
        background: "var(--background)",
        foreground: "var(--foreground)",
        surface: {
          DEFAULT: "var(--surface)",
          2: "var(--surface-2)",
        },
        card: "var(--card)",
        line: "var(--border)",

        /* Primary accent — premium gold */
        accent: {
          DEFAULT: "#FFC93E",
          hover: "#FFD666",
          strong: "#F0B429",
          ink: "#17150F",
        },
        gold: {
          DEFAULT: "#FFC93E",
          soft: "#FFE29A",
          deep: "#F0B429",
        },

        /* Secondary accent — deep petrol teal */
        teal: {
          DEFAULT: "#2E5555",
          bright: "#5E9B94",
          deep: "#213E3E",
        },

        /* Warm neutral text ramp */
        ink: {
          DEFAULT: "#17150F",
          soft: "#C7C0B2",
          muted: "#8F8A80",
          dim: "#6A655C",
        },

        /* Semantic */
        success: "#3FBE74",
        warning: "#FFC93E",
        error: "#E5533D",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Oswald", "Impact", "sans-serif"],
        condensed: ["var(--font-condensed)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        eyebrow: "0.2em",
      },
      boxShadow: {
        gold: "0 10px 30px -6px rgba(255, 201, 62, 0.35)",
        "gold-sm": "0 4px 16px -4px rgba(255, 201, 62, 0.30)",
      },
    },
  },
  plugins: [],
} satisfies Config;
