import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0c1324",
        "surface-container-lowest": "#070d1f",
        "surface-container": "#191f31",
        "surface-container-high": "#23293c",
        "primary-container": "#9333ea",
        "secondary-container": "#0566d9",
        primary: "#ddb8ff",
        secondary: "#adc6ff",
        tertiary: "#4cd7f6",
        "on-background": "#dce1fb",
        "on-surface": "#dce1fb",
        "on-surface-variant": "#cfc2d7",
        "outline-variant": "#4d4354",
        outline: "#988ca0",
        error: "#ffb4ab",
        "error-container": "#93000a",
        "tertiary-container": "#007589",
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "40px",
        xxl: "64px",
      },
      fontSize: {
        "body-sm": ["14px", { lineHeight: "1.5" }],
        "body-md": ["16px", { lineHeight: "1.6" }],
        "body-lg": ["18px", { lineHeight: "1.6" }],
        h3: ["24px", { lineHeight: "1.3", fontWeight: "600" }],
        h2: ["32px", { lineHeight: "1.2", fontWeight: "700" }],
        h1: ["48px", { lineHeight: "1.1", fontWeight: "800" }],
        "label-caps": [
          "12px",
          { lineHeight: "1.4", letterSpacing: "0.1em", textTransform: "uppercase" },
        ],
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
