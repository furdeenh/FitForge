import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#0F1115",
          secondary: "#1A1D23",
          tertiary: "#22262E",
          card: "#1E2128",
          card2: "#252A33",
        },
        accent: {
          lime: "#D7FF00",
          cyan: "#00FFCC",
        },
        brand: {
          red: "#FF4757",
          orange: "#FF7F50",
        },
      },
      fontFamily: {
        bebas: ["var(--font-bebas)", "sans-serif"],
        sans: ["var(--font-dm-sans)", "sans-serif"],
      },
      borderRadius: {
        "2xl": "16px",
        "3xl": "24px",
      },
    },
  },
  plugins: [],
};

export default config;
