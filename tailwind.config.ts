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
        cream: {
          paper: "#f4efea",
          canvas: "#f4efea",
        },
        frost: "#ffffff",
        chalk: "#f8f8f7",
        ice: "#ebf9ff",
        notebook: "#f9fbe7",
        charcoal: "#383838",
        pencil: "#a1a1a1",
        graphite: "#818181",
        silver: "#c0c0c0",
        sky: {
          crayon: "#6fc2ff",
          DEFAULT: "#6fc2ff",
        },
        canary: "#ffde00",
        duck: {
          orange: "#ff9538",
        },
        rainbow: {
          coral: "#f38e84",
          peach: "#f5b161",
          mint: "#38c1b0",
          lilac: "#b291de",
          lime: "#b3c419",
          periwinkle: "#7597ee",
          slate: "#84a6bc",
          marigold: "#e1c427",
        },
      },
      fontFamily: {
        mono: [
          "JetBrains Mono",
          "Space Mono",
          "IBM Plex Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace",
        ],
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      boxShadow: {
        brutal: "4px 4px 0px 0px #383838",
        "brutal-lg": "6px 6px 0px 0px #383838",
        "brutal-sm": "2px 2px 0px 0px #383838",
        "brutal-left": "-6px 6px 0px 0px #383838",
      },
      borderRadius: {
        DEFAULT: "2px",
        sm: "2px",
        md: "2px",
        lg: "2px",
        full: "9999px",
      },
      letterSpacing: {
        mono: "0.02em",
      },
    },
  },
  plugins: [],
};

export default config;
