import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        fb: {
          blue: "#0866FF",
          blueHover: "#1877F2",
          green: "#42B72A",
          greenHover: "#36A420",
          bg: "#F0F2F5",
          surface: "#FFFFFF",
          text: "#050505",
          text2: "#65676B",
          border: "#CED0D4",
          hover: "#E4E6EB",
          dark: "#18191A",
          darkSurface: "#242526",
          darkHover: "#3A3B3C",
          darkText: "#E4E6EB"
        }
      },
      boxShadow: {
        fb: "0 2px 4px rgba(0,0,0,.1), 0 8px 16px rgba(0,0,0,.1)",
        card: "0 1px 2px rgba(0,0,0,.1)"
      },
      maxWidth: {
        feed: "680px"
      }
    }
  },
  plugins: []
};
export default config;
