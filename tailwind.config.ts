import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "var(--color-bg-primary)",
          secondary: "var(--color-bg-secondary)",
          surface: "var(--color-bg-surface)"
        },
        text: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)"
        },
        brand: {
          DEFAULT: "var(--color-brand)",
          soft: "var(--color-brand-soft)"
        },
        border: {
          subtle: "var(--color-border-subtle)"
        },
        medal: {
          common: "#9ca3af",
          uncommon: "#3b82f6",
          rare: "#8b5cf6",
          epic: "#f97316",
          legendary: "#facc15",
          absolute: "#7f1d1d"
        }
      },
      borderRadius: {
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(0,0,0,0.45)"
      },
      fontWeight: {
        semibold: "600",
        bold: "700"
      }
    }
  },
  plugins: []
};

export default config;

