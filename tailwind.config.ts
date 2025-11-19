import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#FAFAF9",
        surface: "#FFFFFF",
        primary: {
          DEFAULT: "#1F2937", // Text Primary
          light: "#374151",
        },
        secondary: "#6B7280", // Text Secondary
        accent: {
          primary: "#60A5FA", // Soft Blue
          secondary: "#34D399", // Mint Green
          tertiary: "#F3F4F6", // Very Light Gray
        },
        border: {
          light: "#E5E7EB",
          medium: "#D1D5DB",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        hebrew: ["var(--font-heebo)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
