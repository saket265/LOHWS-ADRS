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
        brand: {
          DEFAULT: "#e8562a",
          dark: "#c4411a",
          terracotta: "#de885d",
        },
        teal: {
          accent: "#0f766e",
          light: "#14b8a6",
        },
        canvas: {
          warm: "#fbf7ee",
          tint: "#fff4ee",
        },
        ink: {
          DEFAULT: "#1f2937",
          dark: "#1c120d",
          muted: "#6b7280",
          line: "#f1dfd4",
        },
        accent: {
          amber: "#f5a623",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "var(--font-mukta)", "sans-serif"],
        heading: ["var(--font-mukta)", "var(--font-poppins)", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px rgba(28, 18, 13, 0.10)",
        hover: "0 18px 40px rgba(28, 18, 13, 0.16)",
      },
      borderRadius: {
        lohw: "16px",
      },
    },
  },
  plugins: [],
};

export default config;
