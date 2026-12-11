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
        navy: "#04185A",
        teal: "#0098BB",
        ocean: "#006AA2",
        "light-grey": "#F3F5F4",
        "brand-grey": "#B3B5B4",
      },
    },
  },
  plugins: [],
};

export default config;
