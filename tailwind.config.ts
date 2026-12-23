import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/modules/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Ramp Core Tokens
        highlighter: {
          DEFAULT: "#e4f222",
          yellow: "#e4f222",
        },
        ink: "#0c0a08",
        obsidian: "#1a1919",
        paper: "#ffffff",
        bone: "#f4f2f0",
        ash: "#6d6c6b",
        hairline: "#e5e7eb",
        smoke: "#d3d3d3",

        // Compatibility aliases to seamlessly translate legacy palette to Ramp
        cream: {
          paper: "#f4f2f0",
          canvas: "#f4f2f0",
        },
        frost: "#ffffff",
        chalk: "#f4f2f0",
        ice: "#f4f2f0",
        notebook: "#ffffff",
        charcoal: "#0c0a08",
        pencil: "#6d6c6b",
        graphite: "#6d6c6b",
        silver: "#e5e7eb",
        sky: {
          crayon: "#e4f222",
          DEFAULT: "#e4f222",
        },
        canary: "#e4f222",
        duck: {
          orange: "#0c0a08",
        },
        rainbow: {
          coral: "#0c0a08",
          peach: "#6d6c6b",
          mint: "#1a1919",
          lilac: "#6d6c6b",
          lime: "#e4f222",
          periwinkle: "#1a1919",
          slate: "#6d6c6b",
          marigold: "#e4f222",
        },
      },
      fontFamily: {
        sans: [
          "lausanne",
          "Inter",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        mono: [
          "JetBrains Mono",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
      boxShadow: {
        subtle: "rgba(255, 255, 255, 0.6) 0px 0px 2px 0px inset",
        brutal: "none",
        "brutal-lg": "none",
        "brutal-sm": "none",
        "brutal-left": "none",
      },
      borderRadius: {
        DEFAULT: "6px",
        sm: "6px",
        md: "6px",
        lg: "10px",
        xl: "12px",
        "2xl": "16px",
        full: "9999px",
        tags: "6px",
        buttons: "6px",
        inputs: "10px",
        cards: "16px",
      },
      letterSpacing: {
        caption: "0.018em",
        micro: "0.05em",
        tight: "-0.02em",
      },
    },
  },
  plugins: [],
};

export default config;
