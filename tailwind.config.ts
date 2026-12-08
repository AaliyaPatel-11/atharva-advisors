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
        navy: "#162134",
        gold: "#B99665",
        "light-grey": "#F3F5F4",
        "brand-grey": "#B3B5B4",
        "deep-purple": "#342F59",
      },
    },
  },
  plugins: [],
};

export default config;
