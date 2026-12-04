import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/utils/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        background:
          "color-mix(in srgb, var(--background) calc(100% * <alpha-value>), transparent)",
        foreground:
          "color-mix(in srgb, var(--foreground) calc(100% * <alpha-value>), transparent)",
        secondary:
          "color-mix(in srgb, var(--color-secondary) calc(100% * <alpha-value>), transparent)",
      },
      borderColor: {
        DEFAULT: "var(--border-color)",
      },
      animation: {
        "diagonal-scroll": "diagonal-scroll 20s linear infinite",
      },
      keyframes: {
        "diagonal-scroll": {
          "0%": { transform: "translate(0, 0)" },
          "100%": { transform: "translate(33.3333%, -33.3333%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
