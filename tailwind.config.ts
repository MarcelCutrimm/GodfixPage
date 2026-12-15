import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#0EA5E9", dark: "#0369A1", deep: "#0C4A6E" },
        volt: { DEFAULT: "#22C55E", dark: "#15803D" },
        silver: { DEFAULT: "#E5E7EB", soft: "#F3F4F6" },
      },
      fontFamily: { display: ["var(--font-display)", "sans-serif"], body: ["var(--font-body)", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
